# MII Example Bildgebung Körpergewicht - MII IG Kerndatensatz-Modul Bildgebung v2027.0.0-ballot.1

* [**Inhaltsverzeichnis**](toc.md)
* [**Artefaktübersicht**](artifacts.md)
* **MII Example Bildgebung Körpergewicht**

## Beispiel Observation: MII Example Bildgebung Körpergewicht

-------

**German**

-------

Profile: [Observation-Profil Körpergewicht](https://simplifier.net/resolve?scope=de.basisprofil.r4@1.6.0&canonical=http://fhir.de/StructureDefinition/observation-de-vitalsign-koerpergewicht)

**partOf**: [Procedure Consultation and report by radiologist (procedure)](Procedure-mii-exa-bildgebung-radiologische-befundungsprozedur.md)

**status**: Final

**category**: Vital Signs

**code**: Body weight

**subject**: [Erika Beispielpatientin Female, DoB: 1970-01-01](Patient-mii-exa-bildgebung-radiologischer-patient.md)

**effective**: 2026-07-19 12:22:45+0200

**value**: 75 kg (Details: UCUM codekg = 'kg')

**derivedFrom**: [ImagingStudy: extension = Verdacht auf Karzinom,->Observation Body weight,->Observation Body height; status = available; modality = Computed Tomography (DICOM#CT); numberOfSeries = 2; numberOfInstances = 390; description = whole body aquisition](ImagingStudy-mii-exa-bildgebung-bildgebungsstudie-ct.md)



## Resource Content

```json
{
  "resourceType" : "Observation",
  "id" : "mii-exa-bildgebung-bodyweight",
  "meta" : {
    "profile" : ["http://fhir.de/StructureDefinition/observation-de-vitalsign-koerpergewicht"]
  },
  "partOf" : [{
    "reference" : "Procedure/mii-exa-bildgebung-radiologische-befundungsprozedur"
  }],
  "status" : "final",
  "category" : [{
    "coding" : [{
      "system" : "http://terminology.hl7.org/CodeSystem/observation-category",
      "code" : "vital-signs",
      "display" : "Vital Signs"
    }]
  }],
  "code" : {
    "coding" : [{
      "system" : "http://loinc.org",
      "code" : "29463-7",
      "display" : "Body weight"
    }]
  },
  "subject" : {
    "reference" : "Patient/mii-exa-bildgebung-radiologischer-patient"
  },
  "effectiveDateTime" : "2026-07-19T12:22:45+02:00",
  "valueQuantity" : {
    "value" : 75,
    "unit" : "kg",
    "system" : "http://unitsofmeasure.org",
    "code" : "kg"
  },
  "derivedFrom" : [{
    "reference" : "ImagingStudy/mii-exa-bildgebung-bildgebungsstudie-ct"
  }]
}

```
