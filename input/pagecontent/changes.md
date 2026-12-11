<!-- markdownlint-disable MD041 -->
<!-- Default-language (English) page. Structure ported from kerndatensatz-basis
     input/pagecontent/changes.md (branch main) — one section per version,
     newest first — and from the MII IG release-notes template
     (kerndatensatz-meta/implementation-guides/MedizininformatikInitiative-ImplementationGuide-Template/
     MII-IG-Modul--Modul/Release-notes.page.md), which prescribes Keep a Changelog.
     German mirror: input/translations/de/pagecontent/changes.md — both files
     must say the same thing.

     Maintenance rule: add a new `#### Version <x>` section on top for every
     release, in BOTH languages, as part of the release pull request. Never edit
     a released section afterwards. -->

This page records the changes between the released versions of the
**Bildgebung (Imaging)** module, newest version first. It follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the KDS calendar
versioning scheme described on the [Versioning](version-history.html) page.

Each version gets its own section with the release date and the changes grouped
by category:

- **Added** — new profiles, extensions, value sets, search parameters, pages.
- **Changed** — modified constraints, bindings, guidance or documentation.
- **Deprecated** — artifacts that still exist but should no longer be used.
- **Removed** — artifacts that were withdrawn.
- **Fixed** — corrections of defects.
- **Security** — changes with a security or data-protection impact.

Leave out the categories with nothing to report. Where a change is driven by an
issue or a pull request, link it.

---

#### Version 2027.0.0

**Date:** 2026-12-19

- **Fixed**: Slicing-system changed to SNOMED CT without version
- **Added**: CRMI added to all Ressources
- **Breaking Change:** Corrected canonical URL of `ValueSet/mii-vs-bildgebung-instance-image-type-us-implementation` (previous URL contained a typo: `implemantation`).
- **Breaking Change:** Corrected canonical URL of the Logical Model from `StructureDefinition/LogicalModel/Bildgebung` to `StructureDefinition/mii-lm-bildgebung`.
- **Fixed:** Added a dedicated ValueSet for imaging observables and applied it as a required binding to `Observation.code` in `MeasurementObservation` profile. This separation ensures that the codes used for the measurements correspond to the intended ValueSet and that no invalid codes from the previous Findings ValueSet are used.

#### Version 2027.0.0-ballot.1

**Date:** 2026-09-15

- **Changed**: Update dependencies

#### Version 2027.0.0-ballot

- **Added**: body weight and height can be represented at study level via extensions based on the German base profiles
- **Changed**: SOP class binding simplified to extensible
- **Added**: specification of Observation.valueQuantity and Observation.valueCodeableConcept
- **Added**: dedicated Observation for radiological measurements
- **Added**: exampleressource for Patient, Condition and Encounter

#### Version 2026.0.0

- **Changed:** renamed to module Bildgebung
- **Changed:** SliceThickness usable at series and instance level
- **Changed:** repaired slice rules in the Composition and in the PT extension
- **Changed:** new ValueSet for LocationQualifier
- **Fixed:** restored page content of the NM extension
- **Added:** ConvolutionalKernel added to the CT extension
- **Changed:** revised module description
- **Added:** Conformance page added
- **Changed:** search parameters integrated into the Core Dataset module Meta from v2026 on
- **Changed:** extension SupportingInfo in DiagnosticReport now taken from the HL7 package
- **Changed:** extension BodyStructure in Observation now taken from the HL7 package
- **Fixed:** corrected invalid codes
- **Fixed:** moved the BodyStructure extension of Observation to Observation.bodySite

#### Version 2026.0.0-ballot

- Newly added:
  - new modality extension for ultrasound
  - new series-level extension to represent the slice thickness analogously to the instance-details extension when the instance level is not implemented
  - added ConvolutionalKernel to the CT modality extension
  - added burnedInAnnotation to the instance-details extension
- Adjustments for a better representation in the FDPG:
  - cardinality of codes in DiagnosticReport.conclusionCode.coding restricted to "0..1"
  - cardinality of DiagnosticReport.code.coding for LOINC and Diagnostic Service Section restricted to "0..1"
  - cardinality of ContrastBolus in the ContrastAdministration extension restricted to "1..1"
  - fixed codes for categories, codes and bodySite in the profiles
  - cardinality of value in Observation restricted to "1..1"
  - translations of terminologies for the FDPG display
  - new ValueSets for ServiceRequest, DiagnosticReport, Observation
  - ValueSet binding set to "required" for all ValueSets
- Bug fixes:
  - fixed the slicing discriminator in the instance-details extension
  - corrected spelling errors and broken IG links
- LogicalModel, UML diagrams and search parameters aligned with the current profiles
- R5 backport extensions in DiagnosticReport and Observation modelled independently as a workaround until an HL7 solution is available
- In this release, resources use SNOMED CT version http://snomed.info/sct/900000000000207008/version/20250701 across all modules to ensure stable ValueSet expansion.

#### Version 2025.0.2

- Fixed the availability of the R5 extension package

#### Version 2025.0.1

- Reworked translations for better display and readability in the FDPG
- Fixed typos in SNOMED CT ValueSets
- Improved the cardinality of the reference from the Observation profile to the BodyStructure profile

#### Version 2025.0.0

- Additional separate UML diagrams for report and metadata for better understanding
- Additional abstract UML diagram for the module
- Device profile to identify the device, instead of an extension in the ImagingStudy
- Additional attributes for the MR extension (echoTime, repetitionTime, inversionTime, flipAngle)
- Additional attributes for the MG_CR_DX extension (viewPosition)
- Separate extensions for PT and NM
- Changed and additional attributes for the PT extension (radiopharmaceutical, radionuclide, tracerExposureTime, units, seriesType)
- Changed data type of ScanningSequence, -Variant and ImageType from string to CodeableConcept
- Code systems for MR ScanningSequence, MR ScanningSequenceVariant, PT SeriesType, instance ImageType
- ValueSets for the newly created own code systems
- Composite search parameters for ImagingStudy-modality and ImagingStudy-bodysite
- Contrast-media reference in the ImagingStudy extended to MedicationAdministration
- In this release, resources use SNOMED CT version http://snomed.info/sct/900000000000207008/version/20240701 across all modules to ensure stable ValueSet expansion.
