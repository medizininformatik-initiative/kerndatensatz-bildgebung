<!-- markdownlint-disable MD041 -->
<!-- markdownlint-disable MD041 -->
<!-- Deutsche Übersetzung der Standardsprachseite input/pagecontent/changes.md
     — beide Dateien müssen dasselbe aussagen. Struktur aus kerndatensatz-basis
     input/pagecontent/changes.md (Branch main) — ein Abschnitt je Version,
     neueste zuerst — und aus der MII-Release-Notes-Vorlage
     (kerndatensatz-meta/implementation-guides/MedizininformatikInitiative-ImplementationGuide-Template/
     MII-IG-Modul--Modul/Release-notes.page.md), die "Keep a Changelog" vorgibt.

     Pflegeregel: Für jedes Release oben einen neuen Abschnitt
     `#### Version <x>` ergänzen, in BEIDEN Sprachen, als Teil des
     Release-Pull-Requests. Einen veröffentlichten Abschnitt danach nicht mehr
     ändern. -->

Diese Seite hält die Änderungen zwischen den veröffentlichten Versionen des
Moduls **Bildgebung** fest, die neueste Version zuerst. Sie folgt
[Keep a Changelog](https://keepachangelog.com/de/1.1.0/) und dem
KDS-CalVer-Schema, das die Seite [Versionierung](version-history.html)
beschreibt.

Jede Version erhält einen eigenen Abschnitt mit dem Release-Datum und den nach
Kategorien gruppierten Änderungen:

- **Hinzugefügt** — neue Profile, Extensions, ValueSets, Suchparameter, Seiten.
- **Geändert** — geänderte Einschränkungen, Bindings, Hinweise oder
  Dokumentation.
- **Abgekündigt** — Artefakte, die noch existieren, aber nicht mehr genutzt
  werden sollen.
- **Entfernt** — zurückgezogene Artefakte.
- **Behoben** — Korrekturen von Fehlern.
- **Sicherheit** — Änderungen mit Auswirkung auf Sicherheit oder Datenschutz.

Kategorien ohne Inhalt werden weggelassen. Geht eine Änderung auf ein Issue oder
einen Pull-Request zurück, wird darauf verlinkt.

---

#### Version 2027.0.0

**Datum:** 2026-12-19

- **Behoben:** Slicing-System umgestellt auf SNOMED CT ohne Versionsangabe
- **Hinzugefügt:** CRMI in allen Ressourcen hinzugefügt
- **Breaking Change:** Korrektur der Canonical URL des `ValueSet/mii-vs-bildgebung-instance-image-type-us-implementation` (die vorherige URL enthielt einen Schreibfehler: `implemantation`).
- **Breaking Change:** Korrektur der Canonical URL des Logical Models von `StructureDefinition/LogicalModel/Bildgebung` zu `StructureDefinition/mii-lm-bildgebung`.
- **Behoben:** Neues ValueSet für Imaging Observables erstellt und als verpflichtendes Binding für `Observation.code` im `MeasurementObservation`-Profil festgelegt. Durch die Trennung wird sichergestellt, dass die verwendeten Codes für die Messungen dem vorgesehenen ValueSet entsprechen und keine unzulässigen Codes aus dem bisherigen Findings-ValueSet verwendet werden.

#### Version 2027.0.0-ballot.1

**Datum:** 2026-09-15

- **Geändert:** Abhängigkeiten zu anderen Profilen angepasst auf ballot-Stand

#### Version 2027.0.0-ballot

- **Hinzugefügt:** Körpergewicht und Größe auf Studienebene über Extension abbildbar mit DE-Basisprofile
- **Geändert:** SOP-Class Binding vereinfacht auf extensible
- **Hinzugefügt:** Spezifikation von Observation.valueQuantity und Observation.valueCodeableConcept
- **Hinzugefügt:** Spezifische Observation für radiologische Messungen
- **Hinzugefügt:** Beispielressourcen für Patient, Condition und Encounter

#### Version 2026.0.0

- **Geändert:** Umbenennung in Modul Bildgebung
- **Geändert:** SliceThickness auf Serien- und Instanzebene verwendbar
- **Geändert:** Regeln für Slices in der Composition und Extension PT repariert
- **Geändert:** Neues ValueSet für LocationQualifier
- **Behoben:** Seiteninhalt Extension NM wiederhergestellt
- **Hinzugefügt:** ConvolutionalKernel hinzugefügt zu Extension CT
- **Geändert:** Anpassung der Modulbeschreibung
- **Hinzugefügt:** Conformance-Seite hinzugefügt
- **Geändert:** Suchparameter ab v2026 im Kerndatensatzmodul Meta integriert
- **Geändert:** Extension SupportingInfo in DiagnosticReport jetzt aus HL7 Package
- **Geändert:** Extension BodyStructure in Observation jetzt aus HL7 Package
- **Behoben:** Ungültige Codes ausgebessert
- **Behoben:** Extension BodyStructure von Observation auf Observation.bodySite umgehängt

#### Version 2026.0.0-ballot

- Neu hinzugefügt:
  - Neue Modalität-Extension für Ultraschall
  - Neue Extension auf Serien-Ebene, um die Schichtdicke analog zur Instanzdetails-Extension abzubilden, falls die Instanz-Ebene nicht umgesetzt wird
  - Hinzufügen von ConvolutinalKernel in der Modalität-Extension für CT
  - Hinzufügen von burnedinAnnotation in der Instanzdetails-Extension
- Anpassungen für eine bessere Abbildung im FDPG:
  - Kardinalität für Codes in DiagnosticReport.conclusionCode.coding eingeschränkt auf "0..1"
  - Kardinalität für DiagnosticReport.code.coding für Loinc und Diagnostic-Service-Section eingeschränkt auf "0..1"
  - Kardinalität für ContrastBolus in ContrastAdministration-Extension eingeschränkt auf "1..1"
  - Festlegung von Codes für Kategorien, Codes und BodySite in den Profilen
  - Kardinalität für Value in Observation eingeschränkt auf "1..1"
  - Übersetzungen für Terminologien für FDPG-Darstellung
  - Neue ValueSets für ServiceRequest, DiagnosticReport, Observation
  - ValueSets-Binding für alle ValueSets auf "required" gesetzt
- Fehlerbehebung:
  - Fehlerbehebung in Slicing-Discriminator in Instanzdetails-Extension
  - Ausbesserung von Rechtschreibfehlern und fehlerhaften IG-Links
- Anpassung des LogicalModels, der UML-Diagramme sowie der Suchparameter an die aktuellen Profile
- R5 Backport-Extensions in DiagnosticReport und Observation als Workaround eigenständig ausmodeliert, bis HL7 Lösung verfügbar
- Ressourcen verwenden in diesem Release modulübergreifend SNOMED CT in der Version http://snomed.info/sct/900000000000207008/version/20250701, um eine stabile ValueSet-Expansion sicherzustellen.

#### Version 2025.0.2

- Problemlösung zur Verfügbarkeit des R5-Extension-Package

#### Version 2025.0.1

- Überarbeitung Translations für bessere Darstellung und Lesbarkeit im FDPG
- Verbesserung von Tippfehlern in SNOMED CT ValueSets
- Verbesserung der Kardinalität der Referenz vom Profil Observation auf das Profil BodyStructure

#### Version 2025.0.0

- Zusätzliche UMLs gesondert für Befund und Metadaten zum besseren Verständnis
- Zusätzliches abstraktes UML für das Modul
- Device-Profil zur Identifikation des Geräts, anstatt Extension in der ImagingStudy
- Zusätzliche Attribute für MR-Extension (echoTime, repetitionTime, inversionTime, flipAngle)
- Zusätzliche Attribute für MG_CR_DX-Extension (viewPosition)
- Getrennte Extension für PT und NM
- Geänderte und zusätzliche Attribute für PT-Extension (radiopharmaceutical, radionuclide, tracerExposureTime, units, seriesType)
- Geänderter Datentyp für ScanningSequence, -Variant und ImageType von string auf CodeableConcept
- CodeSysteme für MR-ScanningSequence, MR-ScanningSequenceVariant, PT-SeriesType, Instanz-ImageType
- ValueSets für neu angelegte eigene CodeSysteme
- Composite-Suchparameter für ImagingStudy-modality und ImagingStudy-bodysite
- Kontrastmittelreferenz in der ImagingStudy ergänzt auf MedicationAdministration
- Ressourcen verwenden in diesem Release modulübergreifend SNOMED CT in der Version http://snomed.info/sct/900000000000207008/version/20240701, um eine stabile ValueSet-Expansion sicherzustellen.
