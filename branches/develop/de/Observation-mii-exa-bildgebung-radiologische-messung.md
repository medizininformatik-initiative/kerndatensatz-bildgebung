# MII Example Bildgebung Radiologische Messung - MII IG Kerndatensatz-Modul Bildgebung v2027.0.0-ballot.1

* [**Inhaltsverzeichnis**](toc.md)
* [**Artefaktübersicht**](artifacts.md)
* **MII Example Bildgebung Radiologische Messung**

## Beispiel Observation: MII Example Bildgebung Radiologische Messung

-------

**German**

-------

Profile: [MII PR Bildgebung Radiologische Messung](StructureDefinition-mii-pr-bildgebung-radiologische-messung.md)

**MII EX Bildgebung Bildnummer**: example-series-uid

**MII EX Bildgebung SOPInstanz**: example-sop-instance-uid

**partOf**: [Procedure Consultation and report by radiologist (procedure)](Procedure-mii-exa-bildgebung-radiologische-befundungsprozedur.md)

**status**: Final

**category**: Measurement procedure (procedure)

**code**: Diameter of structure by imaging measurement (observable entity)

**subject**: [Erika Beispielpatientin Female, DoB: 1970-01-01](Patient-mii-exa-bildgebung-radiologischer-patient.md)

**issued**: 2024-07-19 12:03:30+0200

**value**: 4.2 millimeter (Details: UCUM codemm = 'mm')

**bodySite**: Breast structure (body structure)

**method**: Measurement technique (qualifier value)

**hasMember**: [Observation Physical findings of Breast](Observation-mii-exa-bildgebung-radiologische-beobachtung.md)

**derivedFrom**: [ImagingStudy: extension = Verdacht auf Karzinom,->Observation Body weight,->Observation Body height; status = available; modality = Computed Tomography (DICOM#CT); numberOfSeries = 2; numberOfInstances = 390; description = whole body aquisition](ImagingStudy-mii-exa-bildgebung-bildgebungsstudie-ct.md)



## Resource Content

```json
{
  "resourceType" : "Observation",
  "id" : "mii-exa-bildgebung-radiologische-messung",
  "meta" : {
    "profile" : ["https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-radiologische-messung"]
  },
  "extension" : [{
    "url" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-series-uid",
    "valueId" : "example-series-uid"
  },
  {
    "url" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-sop-instanz-uid",
    "valueId" : "example-sop-instance-uid"
  }],
  "partOf" : [{
    "reference" : "Procedure/mii-exa-bildgebung-radiologische-befundungsprozedur"
  }],
  "status" : "final",
  "category" : [{
    "coding" : [{
      "system" : "http://snomed.info/sct",
      "version" : "http://snomed.info/sct/900000000000207008/version/20260701",
      "code" : "122869004",
      "display" : "Measurement procedure (procedure)"
    }]
  }],
  "code" : {
    "coding" : [{
      "system" : "http://snomed.info/sct",
      "version" : "http://snomed.info/sct/900000000000207008/version/20260701",
      "code" : "439984002",
      "display" : "Diameter of structure by imaging measurement (observable entity)"
    }]
  },
  "subject" : {
    "reference" : "Patient/mii-exa-bildgebung-radiologischer-patient"
  },
  "issued" : "2024-07-19T12:03:30+02:00",
  "valueQuantity" : {
    "value" : 4.2,
    "unit" : "millimeter",
    "system" : "http://unitsofmeasure.org",
    "code" : "mm"
  },
  "bodySite" : {
    "extension" : [{
      "url" : "http://hl7.org/fhir/StructureDefinition/bodySite",
      "valueReference" : {
        "reference" : "BodyStructure/mii-exa-bildgebung-koerperstruktur"
      }
    }],
    "coding" : [{
      "system" : "http://snomed.info/sct",
      "version" : "http://snomed.info/sct/900000000000207008/version/20260701",
      "code" : "76752008",
      "display" : "Breast structure (body structure)"
    }]
  },
  "method" : {
    "coding" : [{
      "system" : "http://snomed.info/sct|http://snomed.info/sct/900000000000207008/version/20260701",
      "code" : "272391002",
      "display" : "Measurement technique (qualifier value)"
    }]
  },
  "hasMember" : [{
    "reference" : "Observation/mii-exa-bildgebung-radiologische-beobachtung"
  }],
  "derivedFrom" : [{
    "reference" : "ImagingStudy/mii-exa-bildgebung-bildgebungsstudie-ct"
  }]
}

```
