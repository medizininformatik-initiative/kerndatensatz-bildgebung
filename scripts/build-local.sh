#!/usr/bin/env bash
# build-local.sh — build the IG locally with EXACTLY the toolchain CI pins.
#
# WHY THIS EXISTS
#   The HL7 stock scripts (_build.sh, _genonce.sh) download the LATEST IG
#   Publisher, and a bare `npx sushi` takes the latest SUSHI. A local build then
#   runs a different toolchain than CI, and its qa.txt says nothing about what CI
#   will report. This script reads the pins CI uses instead of restating them —
#   there is no further copy to drift — and verifies the publisher's checksum.
#
# WHERE THE PINS COME FROM (first match wins)
#   1. .github/workflows/ig-publisher.yml carries PUBLISHER_VERSION /
#      PUBLISHER_SHA256 / SUSHI_VERSION in its env: block (a module that still
#      has the full build workflow).
#   2. .github/workflows/ig-publisher.yml calls the reusable build
#      (`uses: <owner>/<repo>/.github/workflows/ci_build.yml@<ref>`): the pins
#      are read from ci_build.yml at exactly that ref (fetched from
#      raw.githubusercontent.com; BUILD_LOCAL_RAW_BASE overrides the base URL).
#   3. .github/workflows/ci_build.yml in this checkout (the template itself).
#   An unreadable pin is an error, never a silent fallback to "latest".
#
# USAGE
#   scripts/build-local.sh [--sushi-only] [--tx <url>] [--print-pins] [-- <extra publisher args>]
#     --sushi-only   run the pinned SUSHI and stop (fast FSH check)
#     --tx <url>     terminology server (default: the public HL7 server, which
#                    is also CI's fallback when the SU-TermServ cert is absent;
#                    the local SU-TermServ proxy is http://127.0.0.1:8090/fhir)
#     --print-pins   print the resolved pins and their source, then exit
#   Extra arguments after `--` go to the IG Publisher, e.g. `-- -no-sushi`.
set -euo pipefail

repo_root="$(cd "$(dirname "$0")/.." && pwd)"
cd "${repo_root}"

CALLER=".github/workflows/ig-publisher.yml"
LOCAL_CI_BUILD=".github/workflows/ci_build.yml"
RAW_BASE="${BUILD_LOCAL_RAW_BASE:-https://raw.githubusercontent.com}"
TX="https://tx.fhir.org"
SUSHI_ONLY="false"
PRINT_PINS="false"
extra_args=()
while [ $# -gt 0 ]; do
  case "$1" in
    --sushi-only) SUSHI_ONLY="true"; shift ;;
    --tx) TX="${2:?--tx needs a URL}"; shift 2 ;;
    --print-pins) PRINT_PINS="true"; shift ;;
    --) shift; extra_args=("$@"); break ;;
    -h|--help) sed -n '2,29p' "$0"; exit 0 ;;
    *) echo "unknown argument: $1" >&2; exit 2 ;;
  esac
done

# Read one `KEY: "value"` pin out of a workflow's env: block; empty if absent.
pin_from() {
  sed -n -E "s/^[[:space:]]*$1:[[:space:]]*\"?([^\"[:space:]]+)\"?[[:space:]]*$/\1/p" "$2" | head -1
}

pins_file=""
pins_source=""
tmp_ci_build=""
cleanup() { [ -n "${tmp_ci_build}" ] && rm -f "${tmp_ci_build}"; return 0; }
trap cleanup EXIT

if [ -f "${CALLER}" ] && [ -n "$(pin_from PUBLISHER_VERSION "${CALLER}")" ]; then
  pins_file="${CALLER}"
  pins_source="${CALLER}"
elif [ -f "${CALLER}" ] && uses="$(sed -n -E 's#^[[:space:]]*uses:[[:space:]]*([^[:space:]@]+/\.github/workflows/ci_build\.yml)@([^[:space:]]+).*#\1@\2#p' "${CALLER}" | head -1)" && [ -n "${uses}" ]; then
  path="${uses%@*}"                 # <owner>/<repo>/.github/workflows/ci_build.yml
  ref="${uses##*@}"
  owner_repo="${path%%/.github/*}"
  url="${RAW_BASE}/${owner_repo}/${ref}/.github/workflows/ci_build.yml"
  tmp_ci_build="$(mktemp)"
  curl --fail --silent --show-error --location "${url}" --output "${tmp_ci_build}" || {
    echo "ERROR: could not fetch ${url} (the reusable build ${CALLER} calls)" >&2; exit 1; }
  pins_file="${tmp_ci_build}"
  pins_source="${owner_repo} ci_build.yml@${ref}"
elif [ -f "${LOCAL_CI_BUILD}" ]; then
  pins_file="${LOCAL_CI_BUILD}"
  pins_source="${LOCAL_CI_BUILD}"
else
  echo "ERROR: no pins found: ${CALLER} has neither an env: block with the pins nor a call of ci_build.yml, and ${LOCAL_CI_BUILD} does not exist" >&2
  exit 1
fi

read_pin() {
  local value
  value="$(pin_from "$1" "${pins_file}")"
  [ -n "${value}" ] || { echo "ERROR: no $1 pin in ${pins_source}" >&2; exit 1; }
  printf '%s' "${value}"
}
PUBLISHER_VERSION="$(read_pin PUBLISHER_VERSION)"
PUBLISHER_SHA256="$(read_pin PUBLISHER_SHA256)"
SUSHI_VERSION="$(read_pin SUSHI_VERSION)"

if [ "${PRINT_PINS}" = "true" ]; then
  printf 'source=%s\nPUBLISHER_VERSION=%s\nPUBLISHER_SHA256=%s\nSUSHI_VERSION=%s\n' \
    "${pins_source}" "${PUBLISHER_VERSION}" "${PUBLISHER_SHA256}" "${SUSHI_VERSION}"
  exit 0
fi
echo "Pins from ${pins_source}: publisher=${PUBLISHER_VERSION} sushi=${SUSHI_VERSION}"

# sha256, portably: macOS ships shasum, Linux runners sha256sum.
sha256_of() {
  if command -v sha256sum >/dev/null 2>&1; then sha256sum "$1" | cut -d' ' -f1
  else shasum -a 256 "$1" | cut -d' ' -f1; fi
}

# --- SUSHI, pinned -----------------------------------------------------------
echo "==> SUSHI ${SUSHI_VERSION}"
npx --yes "fsh-sushi@${SUSHI_VERSION}" .

if [ "${SUSHI_ONLY}" = "true" ]; then
  echo "--sushi-only: stopping before the IG Publisher."
  exit 0
fi

# --- IG Publisher, pinned and checksum-verified ------------------------------
# Cached in input-cache/ (git-ignored). The checksum is verified on every run,
# not only after a download: it catches a jar left behind by another script or
# an earlier pin.
jar="input-cache/publisher.jar"
mkdir -p input-cache
if [ -f "${jar}" ] && [ "$(sha256_of "${jar}")" = "${PUBLISHER_SHA256}" ]; then
  echo "==> IG Publisher ${PUBLISHER_VERSION} (cached, checksum ok)"
else
  [ -f "${jar}" ] && echo "==> cached jar is NOT the pinned ${PUBLISHER_VERSION} — replacing it"
  url="https://github.com/HL7/fhir-ig-publisher/releases/download/${PUBLISHER_VERSION}/publisher.jar"
  echo "==> downloading IG Publisher ${PUBLISHER_VERSION}"
  curl --fail --location --progress-bar "${url}" --output "${jar}.tmp"
  actual="$(sha256_of "${jar}.tmp")"
  if [ "${actual}" != "${PUBLISHER_SHA256}" ]; then
    rm -f "${jar}.tmp"
    echo "ERROR: checksum mismatch for publisher ${PUBLISHER_VERSION}" >&2
    echo "  expected ${PUBLISHER_SHA256} (${pins_source})" >&2
    echo "  actual   ${actual}" >&2
    exit 1
  fi
  mv "${jar}.tmp" "${jar}"
fi

# -fhir-settings: the same file CI passes. It allowlists the local SU-TermServ
# proxy (http://127.0.0.1:8090) and lists the trusted IG template, which IG
# Publisher 3.x requires before it runs a template's scripts.
SETTINGS=".github/fhir-settings.json"
[ -f "${SETTINGS}" ] || { echo "ERROR: missing ${SETTINGS}" >&2; exit 1; }

echo "==> IG Publisher build (-tx ${TX})"
java -Xmx6g -jar "${jar}" -ig ig.ini -tx "${TX}" \
  -fhir-settings "${repo_root}/${SETTINGS}" ${extra_args[@]+"${extra_args[@]}"}

test -s output/index.html
echo "Build complete — output/index.html"
