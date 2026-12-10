# MII Example Bildgebung Imaging Study CR - MII IG Kerndatensatz-Modul Bildgebung v2027.0.0

* [**Table of Contents**](toc.md)
* [**Artifacts Summary**](artifacts.md)
* **MII Example Bildgebung Imaging Study CR**

## Example ImagingStudy: MII Example Bildgebung Imaging Study CR

-------

**English**

-------

Profile: [MII PR Bildgebung Bildgebungsstudie](StructureDefinition-mii-pr-bildgebung-bildgebungsstudie.md)

**MII EX Bildgebung Bildgebungsgrund**: Verdacht auf Karzinom

**MII EX Bildgebung Körpergewicht**: [Observation Body weight](Observation-mii-exa-bildgebung-bodyweight.md)

**MII EX Bildgebung Körpergröße**: [Observation Body height](Observation-mii-exa-bildgebung-bodyheight.md)

**status**: Available

**modality**: [DICOM: CR](http://hl7.org/fhir/R4/codesystem-dicom-dcim.html#dicom-dcim-CR) (Computed Radiography)

**subject**: [Erika Beispielpatientin Female, DoB: 1970-01-01](Patient-mii-exa-bildgebung-radiologischer-patient.md)

**encounter**: [Encounter: status = finished; class = AMB (AMB)](Encounter-mii-exa-bildgebung-radiologischer-fall.md)

**basedOn**: [ServiceRequest Mammography (procedure)](ServiceRequest-mii-exa-bildgebung-anforderung-bildgebung.md)

**numberOfSeries**: 1

**numberOfInstances**: 1

**procedureReference**: [Procedure Screening mammography of bilateral breasts (procedure)](Procedure-mii-exa-bildgebung-bildgebungsprozedur.md)

**reasonReference**: [Condition Liver lesion](Condition-mii-exa-bildgebung-radiologische-diagnose.md)

**description**: Thorax auf Station;

> **series**
> **MII EX Bildgebung Modalität MG/CR/DX**
* KVP: 110 kilovolt
* exposure: 38 milliampere second
* exposureTime: 600 milliseconds
* xRayTubeCurrent: 96 milliampere
* viewPosition: Right posterior oblique projection (qualifier value)

> **MII EX Bildgebung Kontrastmittel**
* contrastBolus: false

**uid**: series-example-uid**number**: 1**modality**: [DICOM: CR](http://hl7.org/fhir/R4/codesystem-dicom-dcim.html#dicom-dcim-CR) (Computed Radiography)**description**: X Thorax a.p. liegend**numberOfInstances**: 1**bodySite**: [SNOMED CT: 43799004](http://snomed.info/id/43799004) (Thoracic cavity structure (body structure)) (version = http://snomed.info/sct/900000000000207008/version/20260701 )**laterality**: [SNOMED CT: 66459002](http://snomed.info/id/66459002) (Unilateral) (version = http://snomed.info/sct/900000000000207008/version/20260701 )**started**: 2024-07-19 12:03:30+0200

### Performers

| | |
| :--- | :--- |
| - | **Actor** |
| * | [Device: manufacturer = Siemens](Device-mii-exa-bildgebung-geraet.md) |

### Instances

| | | | | |
| :--- | :--- | :--- | :--- | :--- |
| - | **Extension** | **Uid** | **SopClass** | **Number** |
| * |  | instance-example-uid | IETF RFC 3986: urn:oid:1.2.840.10008.5.1.4.1.1.1 (urn:oid:1.2.840.10008.5.1.4.1.1.1) | 1 |




## Resource Content

```json
{
  "resourceType" : "ImagingStudy",
  "id" : "mii-exa-bildgebung-bildgebungsstudie-cr",
  "meta" : {
    "profile" : ["https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-bildgebungsstudie"]
  },
  "extension" : [{
    "url" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-bildgebungsgrund",
    "valueString" : "Verdacht auf Karzinom"
  },
  {
    "url" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-gewicht",
    "valueReference" : {
      "reference" : "Observation/mii-exa-bildgebung-bodyweight"
    }
  },
  {
    "url" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-groesse",
    "valueReference" : {
      "reference" : "Observation/mii-exa-bildgebung-bodyheight"
    }
  }],
  "status" : "available",
  "modality" : [{
    "system" : "http://dicom.nema.org/resources/ontology/DCM",
    "code" : "CR",
    "display" : "Computed Radiography"
  }],
  "subject" : {
    "reference" : "Patient/mii-exa-bildgebung-radiologischer-patient",
    "identifier" : {
      "type" : {
        "coding" : [{
          "system" : "http://terminology.hl7.org/CodeSystem/v2-0203",
          "code" : "MR",
          "display" : "Medical record number"
        }]
      },
      "system" : "https://system-url",
      "value" : "study-uid"
    }
  },
  "encounter" : {
    "reference" : "Encounter/mii-exa-bildgebung-radiologischer-fall"
  },
  "basedOn" : [{
    "reference" : "ServiceRequest/mii-exa-bildgebung-anforderung-bildgebung"
  }],
  "numberOfSeries" : 1,
  "numberOfInstances" : 1,
  "procedureReference" : {
    "reference" : "Procedure/mii-exa-bildgebung-bildgebungsprozedur"
  },
  "reasonReference" : [{
    "reference" : "Condition/mii-exa-bildgebung-radiologische-diagnose"
  }],
  "description" : "Thorax auf Station;",
  "series" : [{
    "extension" : [{
      "extension" : [{
        "url" : "KVP",
        "valueQuantity" : {
          "value" : 110,
          "unit" : "kilovolt"
        }
      },
      {
        "url" : "exposure",
        "valueQuantity" : {
          "value" : 38,
          "unit" : "milliampere second"
        }
      },
      {
        "url" : "exposureTime",
        "valueQuantity" : {
          "value" : 600,
          "unit" : "milliseconds"
        }
      },
      {
        "url" : "xRayTubeCurrent",
        "valueQuantity" : {
          "value" : 96,
          "unit" : "milliampere"
        }
      },
      {
        "url" : "viewPosition",
        "valueCodeableConcept" : {
          "coding" : [{
            "system" : "http://snomed.info/sct",
            "version" : "http://snomed.info/sct/900000000000207008/version/20260701",
            "code" : "399038007",
            "display" : "Right posterior oblique projection (qualifier value)"
          }]
        }
      }],
      "url" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mg-cr-dx"
    },
    {
      "extension" : [{
        "url" : "contrastBolus",
        "valueBoolean" : false
      }],
      "url" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-kontrastmittel"
    }],
    "uid" : "series-example-uid",
    "number" : 1,
    "modality" : {
      "system" : "http://dicom.nema.org/resources/ontology/DCM",
      "code" : "CR",
      "display" : "Computed Radiography"
    },
    "description" : "X Thorax a.p. liegend",
    "numberOfInstances" : 1,
    "bodySite" : {
      "system" : "http://snomed.info/sct",
      "version" : "http://snomed.info/sct/900000000000207008/version/20260701",
      "code" : "43799004",
      "display" : "Thoracic cavity structure (body structure)"
    },
    "laterality" : {
      "system" : "http://snomed.info/sct",
      "version" : "http://snomed.info/sct/900000000000207008/version/20260701",
      "code" : "66459002",
      "display" : "Unilateral"
    },
    "started" : "2024-07-19T12:03:30+02:00",
    "performer" : [{
      "actor" : {
        "reference" : "Device/mii-exa-bildgebung-geraet"
      }
    }],
    "instance" : [{
      "extension" : [{
        "extension" : [{
          "url" : "imageType",
          "valueCodeableConcept" : {
            "coding" : [{
              "system" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/CodeSystem/mii-cs-bildgebung-instance-image-type",
              "code" : "ORIGINAL"
            },
            {
              "system" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/CodeSystem/mii-cs-bildgebung-instance-image-type",
              "code" : "PRIMARY"
            }]
          }
        }],
        "url" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-instanz-details"
      }],
      "uid" : "instance-example-uid",
      "sopClass" : {
        "system" : "urn:ietf:rfc:3986",
        "code" : "urn:oid:1.2.840.10008.5.1.4.1.1.1"
      },
      "number" : 1
    }]
  }]
}

```
