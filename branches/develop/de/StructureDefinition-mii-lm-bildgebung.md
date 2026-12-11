# MII LM Bildgebung - MII IG Kerndatensatz-Modul Bildgebung v2027.0.0

* [**Inhaltsverzeichnis**](toc.md)
* [**Artefaktübersicht**](artifacts.md)
* **MII LM Bildgebung**

## Logisches Modell: MII LM Bildgebung 

| | |
| :--- | :--- |
| *Offizielle URL*:https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-lm-bildgebung | *Version*:2027.0.0 |
| Active Stand: 2026-12-19 | *Maschinenlesbarer Name*:MII_LM_Bildgebung |

 
MII LogicalModel Modul Bildgebung 

**Usages:**

* This Logical Model is not used by any profiles in this Specification

You can also check for [usages in the FHIR IG Statistics](https://packages2.fhir.org/xig/resource/de.medizininformatikinitiative.kerndatensatz.bildgebung|current/StructureDefinition/StructureDefinition-mii-lm-bildgebung.json)

### Formale Ansichten des Profilinhalts

 [Beschreibung von Profilen, Differentials, Snapshots und deren Repräsentationen](http://build.fhir.org/ig/FHIR/ig-guidance/readingIgs.html#structure-definitions). 

*  [Schlüsselelemente-Tabelle](#tabs-key) 
*  [Differential-Tabelle](#tabs-diff) 
*  [Snapshot-Tabelle](#tabs-snap) 
*  [Statistiken/Referenzen](#tabs-summ) 
*  [Alle](#tabs-all) 

#### Constraints

Diese Struktur ist abgeleitet von [Element](http://hl7.org/fhir/R4/datatypes.html#Element) 

#### Constraints

Diese Struktur ist abgeleitet von [Element](http://hl7.org/fhir/R4/datatypes.html#Element) 

** Summary **

Mandatory: 0 element(51 nested mandatory elements)

**Structures**

This structure refers to these other structures:

* [Observation-Profil Körpergewicht (http://fhir.de/StructureDefinition/observation-de-vitalsign-koerpergewicht)](https://simplifier.net/resolve?scope=de.basisprofil.r4@1.6.0&canonical=http://fhir.de/StructureDefinition/observation-de-vitalsign-koerpergewicht)
* [Observation-Profil Körpergröße (http://fhir.de/StructureDefinition/observation-de-vitalsign-koerpergroesse)](https://simplifier.net/resolve?scope=de.basisprofil.r4@1.6.0&canonical=http://fhir.de/StructureDefinition/observation-de-vitalsign-koerpergroesse)
* [SimpleQuantity (http://hl7.org/fhir/StructureDefinition/SimpleQuantity)](http://hl7.org/fhir/R4/datatypes.html#SimpleQuantity)

 **Schlüsselelemente-Ansicht** 

#### Constraints

 **Differential-Ansicht** 

Diese Struktur ist abgeleitet von [Element](http://hl7.org/fhir/R4/datatypes.html#Element) 

 **Snapshot-AnsichtView** 

#### Constraints

Diese Struktur ist abgeleitet von [Element](http://hl7.org/fhir/R4/datatypes.html#Element) 

** Summary **

Mandatory: 0 element(51 nested mandatory elements)

**Structures**

This structure refers to these other structures:

* [Observation-Profil Körpergewicht (http://fhir.de/StructureDefinition/observation-de-vitalsign-koerpergewicht)](https://simplifier.net/resolve?scope=de.basisprofil.r4@1.6.0&canonical=http://fhir.de/StructureDefinition/observation-de-vitalsign-koerpergewicht)
* [Observation-Profil Körpergröße (http://fhir.de/StructureDefinition/observation-de-vitalsign-koerpergroesse)](https://simplifier.net/resolve?scope=de.basisprofil.r4@1.6.0&canonical=http://fhir.de/StructureDefinition/observation-de-vitalsign-koerpergroesse)
* [SimpleQuantity (http://hl7.org/fhir/StructureDefinition/SimpleQuantity)](http://hl7.org/fhir/R4/datatypes.html#SimpleQuantity)

 

Weitere Repräsentationen des Profils: [CSV](../StructureDefinition-mii-lm-bildgebung.csv), [Excel](../StructureDefinition-mii-lm-bildgebung.xlsx) 



## Resource Content

```json
{
  "resourceType" : "StructureDefinition",
  "id" : "mii-lm-bildgebung",
  "meta" : {
    "extension" : [{
      "extension" : [{
        "url" : "packageId",
        "valueId" : "de.medizininformatikinitiative.kerndatensatz.bildgebung"
      },
      {
        "url" : "version",
        "valueString" : "2027.0.0"
      },
      {
        "url" : "uri",
        "valueUri" : "https://www.medizininformatik-initiative.de/fhir/modul-bildgebung"
      }],
      "url" : "http://hl7.org/fhir/StructureDefinition/package-source"
    }],
    "profile" : ["http://hl7.org/fhir/uv/crmi/StructureDefinition/crmi-shareablestructuredefinition",
    "http://hl7.org/fhir/uv/crmi/StructureDefinition/crmi-publishablestructuredefinition"]
  },
  "extension" : [{
    "url" : "http://hl7.org/fhir/StructureDefinition/artifact-versionAlgorithm",
    "valueCoding" : {
      "system" : "http://hl7.org/fhir/version-algorithm",
      "code" : "semver",
      "display" : "SemVer"
    }
  },
  {
    "url" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-ex-meta-license-codeable",
    "valueCodeableConcept" : {
      "coding" : [{
        "system" : "http://hl7.org/fhir/spdx-license",
        "code" : "CC-BY-4.0",
        "display" : "Creative Commons Attribution 4.0 International"
      }]
    }
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/cqf-knowledgeCapability",
    "valueCode" : "shareable"
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/cqf-knowledgeCapability",
    "valueCode" : "publishable"
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/artifact-versionPolicy",
    "valueCodeableConcept" : {
      "coding" : [{
        "system" : "http://terminology.hl7.org/CodeSystem/artifact-version-policy-codes",
        "version" : "3.0.0",
        "code" : "package",
        "display" : "Package"
      }]
    }
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/artifact-usage",
    "valueMarkdown" : "Use this logical model as the module-specific information model for the Medical Informatics Initiative core dataset. The model describes clinically or administratively relevant information in a domain-oriented form and provides a bridge between the conceptual content specification and the corresponding technical FHIR profiles. It is a pattern for describing the intended content model and is not intended to be exchanged as a concrete FHIR resource instance. Implementers should use it to understand the scope, semantics, and structure of the module before applying the related FHIR profiles and mappings."
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/resource-approvalDate",
    "valueDate" : "2026-08-12"
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/resource-effectivePeriod",
    "valuePeriod" : {
      "start" : "2027"
    }
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/artifact-topic",
    "valueCodeableConcept" : {
      "coding" : [{
        "system" : "http://ncicb.nci.nih.gov/xml/owl/EVS/Thesaurus.owl",
        "code" : "C115715"
      }]
    }
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/artifact-author",
    "valueContactDetail" : {
      "telecom" : [{
        "system" : "email",
        "value" : "kds-bildgebung@medizininformatik-initiative.de"
      }]
    }
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/artifact-editor",
    "valueContactDetail" : {
      "name" : "Taskforce Core Data Set"
    }
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/artifact-reviewer",
    "valueContactDetail" : {
      "name" : "Interoperability Working Group",
      "telecom" : [{
        "system" : "url",
        "value" : "https://www.medizininformatik-initiative.de/en/collaboration/interoperability-working-group"
      }]
    }
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/artifact-reviewer",
    "valueContactDetail" : {
      "name" : "National Steering Committee",
      "telecom" : [{
        "system" : "url",
        "value" : "https://www.medizininformatik-initiative.de/en/collaboration/national-steering-committee"
      }]
    }
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/artifact-endorser",
    "valueContactDetail" : {
      "name" : "Interoperability Working Group",
      "telecom" : [{
        "system" : "url",
        "value" : "https://www.medizininformatik-initiative.de/en/collaboration/interoperability-working-group"
      }]
    }
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/artifact-endorser",
    "valueContactDetail" : {
      "name" : "National Steering Committee",
      "telecom" : [{
        "system" : "url",
        "value" : "https://www.medizininformatik-initiative.de/en/collaboration/national-steering-committee"
      }]
    }
  }],
  "url" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-lm-bildgebung",
  "version" : "2027.0.0",
  "name" : "MII_LM_Bildgebung",
  "_name" : {
    "extension" : [{
      "extension" : [{
        "url" : "lang",
        "valueCode" : "en-US"
      },
      {
        "url" : "content",
        "valueString" : "MII_LM_Bildgebung"
      }],
      "url" : "http://hl7.org/fhir/StructureDefinition/translation"
    }]
  },
  "title" : "MII LM Bildgebung",
  "_title" : {
    "extension" : [{
      "extension" : [{
        "url" : "lang",
        "valueCode" : "en-US"
      },
      {
        "url" : "content",
        "valueString" : "MII LM Bildgebung"
      }],
      "url" : "http://hl7.org/fhir/StructureDefinition/translation"
    }]
  },
  "status" : "active",
  "experimental" : false,
  "date" : "2026-12-19",
  "publisher" : "Medizininformatik Initiative",
  "_publisher" : {
    "extension" : [{
      "extension" : [{
        "url" : "lang",
        "valueCode" : "de"
      },
      {
        "url" : "content",
        "valueString" : "Medizininformatik Initiative"
      }],
      "url" : "http://hl7.org/fhir/StructureDefinition/translation"
    }]
  },
  "contact" : [{
    "name" : "Medizininformatik Initiative",
    "telecom" : [{
      "system" : "url",
      "value" : "https://www.medizininformatik-initiative.de/"
    }]
  }],
  "description" : "MII LogicalModel Modul Bildgebung",
  "_description" : {
    "extension" : [{
      "extension" : [{
        "url" : "lang",
        "valueCode" : "en-US"
      },
      {
        "url" : "content",
        "valueString" : "MII LogicalModel Module Bildgebung"
      }],
      "url" : "http://hl7.org/fhir/StructureDefinition/translation"
    }]
  },
  "jurisdiction" : [{
    "coding" : [{
      "system" : "urn:iso:std:iso:3166",
      "code" : "DE",
      "display" : "Germany"
    }]
  }],
  "fhirVersion" : "4.0.1",
  "mapping" : [{
    "identity" : "FHIR",
    "name" : "Bildgebung LogicalModel FHIR Mapping"
  },
  {
    "identity" : "KDS-Profile",
    "name" : "Bildgebung LogicalModel KDS-Profile Mapping"
  }],
  "kind" : "logical",
  "abstract" : false,
  "type" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-lm-bildgebung",
  "baseDefinition" : "http://hl7.org/fhir/StructureDefinition/Element",
  "derivation" : "specialization",
  "differential" : {
    "element" : [{
      "id" : "mii-lm-bildgebung",
      "path" : "mii-lm-bildgebung",
      "short" : "Das Erweiterungsmodul Bildgebung enthält Datenelemente zur Dokumentation Bildgebungsstudien und radiologischen Befundberichten",
      "definition" : "MII LogicalModel Modul Bildgebung"
    },
    {
      "id" : "mii-lm-bildgebung.Koerperstruktur",
      "path" : "mii-lm-bildgebung.Koerperstruktur",
      "short" : "Körperstruktur",
      "definition" : "untersuchte Körperstruktur",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "BodyStructure"
      },
      {
        "identity" : "KDS-Profile",
        "map" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-koerperstruktur"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Koerperstruktur.Morphologie",
      "path" : "mii-lm-bildgebung.Koerperstruktur.Morphologie",
      "short" : "Morphologie",
      "definition" : "Morphologie der Körperstruktur",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "BodyStructure.morphology"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Koerperstruktur.Lokalisation",
      "path" : "mii-lm-bildgebung.Koerperstruktur.Lokalisation",
      "short" : "Lokalisation",
      "definition" : "Lokalisation der Körperstruktur im Bild.",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "BodyStructure.location"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Koerperstruktur.naehereLokalisation",
      "path" : "mii-lm-bildgebung.Koerperstruktur.naehereLokalisation",
      "short" : "nähere Lokalisation",
      "definition" : "explizite Beschreibung der Lokalisation.",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "BodyStructure.locationQualifier"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Koerperstruktur.Person",
      "path" : "mii-lm-bildgebung.Koerperstruktur.Person",
      "short" : "Person",
      "definition" : "Person, an der sich die untersuchte Körperstruktur befindet. Hier soll das MII KDS-Modul Person verwendet werden.",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Patient"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "BodyStructure.patient"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Empfehlung",
      "path" : "mii-lm-bildgebung.Empfehlung",
      "short" : "Empfehlung",
      "definition" : "Therapieempfehlungen aus vorherigen Behandlungen",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "CarePlan"
      },
      {
        "identity" : "KDS-Profile",
        "map" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-behandlungsempfehlung"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Empfehlung.Status",
      "path" : "mii-lm-bildgebung.Empfehlung.Status",
      "short" : "Status",
      "definition" : "Status der Behandlungsempfehlung",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Coding"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "CarePlan.status"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Empfehlung.ArtEmpfehlung",
      "path" : "mii-lm-bildgebung.Empfehlung.ArtEmpfehlung",
      "short" : "Art der Empfehlung",
      "definition" : "Beschreibt die Art und Absicht der Empfehlung.",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Coding"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "CarePlan.intent"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Empfehlung.FreitextEmpfehlung",
      "path" : "mii-lm-bildgebung.Empfehlung.FreitextEmpfehlung",
      "short" : "Freitextempfehlung",
      "definition" : "Behandlungsempfehlung in Freitextform.",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "string"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "CarePlan.description"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Empfehlung.Person",
      "path" : "mii-lm-bildgebung.Empfehlung.Person",
      "short" : "Person",
      "definition" : "Person, auf die sich die Empfehlung bezieht. Hier soll das MII KDS-Modul Person verwendet werden.",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Patient"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "CarePlan.subject"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Empfehlung.Zusatzinformation",
      "path" : "mii-lm-bildgebung.Empfehlung.Zusatzinformation",
      "short" : "Zusatzinformation",
      "definition" : "Zusatzinformation für einen Befundbericht.",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/DiagnosticReport"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "CarePlan.supportingInfo"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument",
      "path" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument",
      "short" : "Semistrukturiertes Befunddokument",
      "definition" : "Abbildung des Befunds über generische Composition.",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Composition"
      },
      {
        "identity" : "KDS-Profile",
        "map" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-semistrukt-befundbericht"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Status",
      "path" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Status",
      "short" : "Status",
      "definition" : "Status des semistrukturierten Befundberichts.",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Coding"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Composition.status"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Typ",
      "path" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Typ",
      "short" : "Typ",
      "definition" : "bestimmte Dokumentenart in LOINC codiert.",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Composition.type"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Person",
      "path" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Person",
      "short" : "Person",
      "definition" : "Person, auf die sich das Dokument bezieht. Hier sollte das MII KDS-Profil Person referenziert werden.",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Patient"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Composition.subject"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.DatumUhrzeit",
      "path" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.DatumUhrzeit",
      "short" : "Datum und Uhrzeit der Bearbeitung",
      "definition" : "Datum und Uhrzeit der Bearbeitung",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "dateTime"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Composition.date"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Autor",
      "path" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Autor",
      "short" : "Autor",
      "definition" : "Referenz auf den Autor der Beschreibung.",
      "min" : 1,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Practitioner"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Composition.author"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Titel",
      "path" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Titel",
      "short" : "Titel",
      "definition" : "Titel des Befunddokuments",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "string"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Composition.title"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Befundabschnitt",
      "path" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Befundabschnitt",
      "short" : "Befundabschnitt",
      "definition" : "Befundabschnitt des semistrukturierten Befunddokuments. Der erste Abschnitt ist immer ein Befundbericht. Alle weiteren Abschnitte können Freitext oder codierte Beobachtungen sein.",
      "min" : 1,
      "max" : "*",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Composition.section"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Befundabschnitt.Titel",
      "path" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Befundabschnitt.Titel",
      "short" : "Titel",
      "definition" : "Titel des Befundabschnitts.",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "string"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Composition.section.title"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Befundabschnitt.Art",
      "path" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Befundabschnitt.Art",
      "short" : "Art",
      "definition" : "Art des Befundabschnitts.",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Composition.section.code"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Befundabschnitt.Autor",
      "path" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Befundabschnitt.Autor",
      "short" : "Autor",
      "definition" : "Autor des jeweiligen Befundabschnitts. Kann auch von einer KI generiert werden.",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Practitioner",
        "http://hl7.org/fhir/StructureDefinition/Device"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Composition.section.author"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Befundabschnitt.Text",
      "path" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Befundabschnitt.Text",
      "short" : "Text",
      "definition" : "Textueller Inhalt des Befundabschnitts.",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Narrative"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Composition.section.text"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Befundabschnitt.Eintrag",
      "path" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Befundabschnitt.Eintrag",
      "short" : "Eintrag",
      "definition" : "Referenz auf eine Observation, die zum Eintrag des Befundabschnitts gehört.",
      "min" : 1,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/DiagnosticReport",
        "http://hl7.org/fhir/StructureDefinition/Observation"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Composition.section.entry"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Befundabschnitt.Unterabschnitt",
      "path" : "mii-lm-bildgebung.SemistrukturiertesBefunddokument.Befundabschnitt.Unterabschnitt",
      "short" : "Unterabschnitt",
      "definition" : "Referenz auf einen weiteren Unterabschnitt.",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Composition.section.section"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Geraet",
      "path" : "mii-lm-bildgebung.Geraet",
      "short" : "Gerät",
      "definition" : "Gerät zur Bildgebung",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Device"
      },
      {
        "identity" : "KDS-Profile",
        "map" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-geraet"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Geraet.Hersteller",
      "path" : "mii-lm-bildgebung.Geraet.Hersteller",
      "short" : "Hersteller",
      "definition" : "Hersteller des Geräts",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "string"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Device.manufacturer"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Geraet.Geraetename",
      "path" : "mii-lm-bildgebung.Geraet.Geraetename",
      "short" : "Gerätename",
      "definition" : "Name des Geräts",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "string"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Device.deviceName"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundbericht",
      "path" : "mii-lm-bildgebung.Befundbericht",
      "short" : "Befundbericht",
      "definition" : "Bericht einer radiologischen Befundung",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "DiagnosticReport"
      },
      {
        "identity" : "KDS-Profile",
        "map" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-radiologischer-befund"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundbericht.AnforderndeMassnahme",
      "path" : "mii-lm-bildgebung.Befundbericht.AnforderndeMassnahme",
      "short" : "Anfordernde Maßnahme",
      "definition" : "Basiert auf einer ServiceRequest-Anfrage.",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/ServiceRequest"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "DiagnosticReport.basedOn"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundbericht.Status",
      "path" : "mii-lm-bildgebung.Befundbericht.Status",
      "short" : "Status",
      "definition" : "Status des Befundberichts.",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Coding"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "DiagnosticReport.status"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundbericht.Kategorie",
      "path" : "mii-lm-bildgebung.Befundbericht.Kategorie",
      "short" : "Kategorie",
      "definition" : "Kategorisiert die Untersuchungsart",
      "min" : 1,
      "max" : "*",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "DiagnosticReport.category"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundbericht.Code",
      "path" : "mii-lm-bildgebung.Befundbericht.Code",
      "short" : "Code",
      "definition" : "Festgelegter Code des Befundberichts. Hier Radiologischer Befund",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Coding"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "DiagnosticReport.code"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundbericht.Person",
      "path" : "mii-lm-bildgebung.Befundbericht.Person",
      "short" : "Personen-Identifikation",
      "definition" : "Die Person, für die der Befundbericht erstellt wurde. Hier sollte das MII KDS-Modul Person referenziert werden",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Patient"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "DiagnosticReport.subject"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundbericht.Fall",
      "path" : "mii-lm-bildgebung.Befundbericht.Fall",
      "short" : "Fall-Referenz",
      "definition" : "Referenz über Fall auf den Versorgungsstellenkontakt. Hier soll das MII KDS-Modul Fall in Stufe 3 referenziert werden",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Encounter"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "DiagnosticReport.encounter"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundbericht.Zeitpunkt",
      "path" : "mii-lm-bildgebung.Befundbericht.Zeitpunkt",
      "short" : "Klinisch relevanter Zeitpunkt",
      "definition" : "Klinisch relevanter Zeitpunkt, auf den sich der Bericht bezieht.",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "dateTime"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "DiagnosticReport.effectiveDateTime"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundbericht.Periode",
      "path" : "mii-lm-bildgebung.Befundbericht.Periode",
      "short" : "Klinisch relevante Periode",
      "definition" : "Klinisch relevante Periode, auf die sich der Bericht bezieht.",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Period"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "DiagnosticReport.effectivePeriod"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundbericht.ZeitpunktErstellung",
      "path" : "mii-lm-bildgebung.Befundbericht.ZeitpunktErstellung",
      "short" : "Zeitpunkt der Erstellung",
      "definition" : "Zeitpunkt der Erstellung des Berichts.",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "dateTime"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "DiagnosticReport.issued"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundbericht.Beobachtung",
      "path" : "mii-lm-bildgebung.Befundbericht.Beobachtung",
      "short" : "Beobachtung",
      "definition" : "Referenz auf die generische Beobachtung.",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Observation"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "DiagnosticReport.result"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundbericht.Studienbezug",
      "path" : "mii-lm-bildgebung.Befundbericht.Studienbezug",
      "short" : "Studienbezug",
      "definition" : "Bezug auf die zugehörige(n) Bildgebungsstudie(n).",
      "min" : 1,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/ImagingStudy"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "DiagnosticReport.study"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundbericht.InterpretationBeobachtung",
      "path" : "mii-lm-bildgebung.Befundbericht.InterpretationBeobachtung",
      "short" : "Interpretation",
      "definition" : "Freitextinterpretation der Beobachtung.",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "markdown"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "DiagnosticReport.conclusion"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundbericht.StrukturierteInterpretation",
      "path" : "mii-lm-bildgebung.Befundbericht.StrukturierteInterpretation",
      "short" : "Strukturierte Interpretation",
      "definition" : "Strukturierte Interpretation der Beobachtung.",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "DiagnosticReport.conclusionCode"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundbericht.Zusatzinformation",
      "path" : "mii-lm-bildgebung.Befundbericht.Zusatzinformation",
      "short" : "Zusatzinformation",
      "definition" : "Referenz auf weitere Befundberichte zum Patienten. Backport aus FHIR R5",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/DiagnosticReport",
        "http://hl7.org/fhir/StructureDefinition/Procedure"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "DiagnosticReport.supportingInfo.reference"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundbericht.Dokumentenanhang",
      "path" : "mii-lm-bildgebung.Befundbericht.Dokumentenanhang",
      "short" : "Dokumentenanhang",
      "definition" : "Anhang der Dokumente und Bilder.",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "Attachment"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "DiagnosticReport.presentedForm"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Bildgebungsprozedur",
      "path" : "mii-lm-bildgebung.Bildgebungsprozedur",
      "short" : "Bildgebungsprozedur",
      "definition" : "Beschreibt eine Bildgebungsprozedur.",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Procedure"
      },
      {
        "identity" : "KDS-Profile",
        "map" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-bildgebungsprozedur"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Bildgebungsprozedur.AnforderndeMassnahme",
      "path" : "mii-lm-bildgebung.Bildgebungsprozedur.AnforderndeMassnahme",
      "short" : "Anfordernde Maßnahme",
      "definition" : "Anforderung einer Bildgebungsprozedur",
      "min" : 1,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/ServiceRequest"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Procedure.basedOn"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Bildgebungsprozedur.Status",
      "path" : "mii-lm-bildgebung.Bildgebungsprozedur.Status",
      "short" : "Status",
      "definition" : "Status der Befundungsprozedur",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Coding"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Procedure.status"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Bildgebungsprozedur.Kategorie",
      "path" : "mii-lm-bildgebung.Bildgebungsprozedur.Kategorie",
      "short" : "Kategorie",
      "definition" : "Kategorisiert die Prozedur",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Procedure.category"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Bildgebungsprozedur.Code",
      "path" : "mii-lm-bildgebung.Bildgebungsprozedur.Code",
      "short" : "Code",
      "definition" : "Definiert einen spezifischen Code für die Prozedur nach LOINC",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Coding"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Procedure.code"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Bildgebungsprozedur.Person",
      "path" : "mii-lm-bildgebung.Bildgebungsprozedur.Person",
      "short" : "Person",
      "definition" : "Zu untersuchende Person. Hier soll das MII KDS-Profil Person verwendet werden.",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Patient"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Procedure.subject"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Bildgebungsprozedur.Zeitpunkt",
      "path" : "mii-lm-bildgebung.Bildgebungsprozedur.Zeitpunkt",
      "short" : "Zeitpunkt der Prozedur",
      "definition" : "Zeitpunkt an dem die Prozedur durchgeführt wurde.",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "dateTime"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Procedure.performed[x]"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie",
      "path" : "mii-lm-bildgebung.Studie",
      "short" : "Studie",
      "definition" : "Bildgebungsstudie",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy"
      },
      {
        "identity" : "KDS-Profile",
        "map" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-bildgebungsstudie"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Status",
      "path" : "mii-lm-bildgebung.Studie.Status",
      "short" : "Status",
      "definition" : "Status der Bildgebungsstudie- Info darüber, ob die Studie gültig, ungültig, zurückgezogen, etc. ist.",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Coding"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.status"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Modalitaeten",
      "path" : "mii-lm-bildgebung.Studie.Modalitaeten",
      "short" : "Modalitaeten",
      "definition" : "Set/Liste aller verschiedenen Modalitaeten, die in dieser DICOM-Studie enthalten sind.",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "Coding"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.modality"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Person",
      "path" : "mii-lm-bildgebung.Studie.Person",
      "short" : "Person",
      "definition" : "Person, auf die sich die Bildgebungsstudie bezieht. Hier soll das MII KDS-Modul Person referenziert werden.",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Patient"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.subject"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Fall",
      "path" : "mii-lm-bildgebung.Studie.Fall",
      "short" : "Fall-Referenz",
      "definition" : "Referenz zum dazugehörigen Fall der Bildgebungsstudie. Hier soll das MII KDS-Modul Fall in Stufe 3 referenziert werden.",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Encounter"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.encounter"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Beginn",
      "path" : "mii-lm-bildgebung.Studie.Beginn",
      "short" : "Beginn",
      "definition" : "Datum und Zeitpunkt, an dem die Studie gestartet wurde (z.B. Zeitpunkt des Beginns der CT-Untersuchung).",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "dateTime"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.started"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.AnforderndeMassnahme",
      "path" : "mii-lm-bildgebung.Studie.AnforderndeMassnahme",
      "short" : "Anfordernde Maßnahme",
      "definition" : "Referenz auf die anfordernde Maßnahme dieser Bildgebungsstudie",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/ServiceRequest"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.basedOn"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.QuellePACS",
      "path" : "mii-lm-bildgebung.Studie.QuellePACS",
      "short" : "Quelle zum PACS-Bild",
      "definition" : "Referenz auf den Speicherort der Bildgebungsstudie im PACS",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Endpoint"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.endpoint"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.AnzahlSerien",
      "path" : "mii-lm-bildgebung.Studie.AnzahlSerien",
      "short" : "Anzahl der Serien",
      "definition" : "Anzahl der in der Bildgebungsstudie enthaltenen Serien, z.B. 5",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "unsignedInt"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.numberOfSeries"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.AnzahlInstanzen",
      "path" : "mii-lm-bildgebung.Studie.AnzahlInstanzen",
      "short" : "Anzahl der SOP Instanzen",
      "definition" : "Anzahl der in der Bildgebungsstudie enthaltenen SOP Instanzen, z.B. 127",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "unsignedInt"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.numberOfInstances"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Bildgebungsprozedur",
      "path" : "mii-lm-bildgebung.Studie.Bildgebungsprozedur",
      "short" : "Bildgebungsprozedur",
      "definition" : "Referenz auf die dazugehörige bildgebende Prozedur der Studie. Hier soll auf das MII KDS-Modul Prozedur referenziert werden.",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Procedure"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.procedureReference"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Bildgebungsgrund",
      "path" : "mii-lm-bildgebung.Studie.Bildgebungsgrund",
      "short" : "Bildgebungsgrund",
      "definition" : "Grund, aus dem die Prozedur angefordert wurde",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "string"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-bildgebungsgrund)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Koerpergewicht",
      "path" : "mii-lm-bildgebung.Studie.Koerpergewicht",
      "short" : "Gewicht",
      "definition" : "Körpergewicht des Patienten",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://fhir.de/StructureDefinition/observation-de-vitalsign-koerpergewicht"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-gewicht)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Koerpergroesse",
      "path" : "mii-lm-bildgebung.Studie.Koerpergroesse",
      "short" : "Größe",
      "definition" : "Körpergröße des Patienten",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://fhir.de/StructureDefinition/observation-de-vitalsign-koerpergroesse"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-groesse)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Indikation",
      "path" : "mii-lm-bildgebung.Studie.Indikation",
      "short" : "Indikation",
      "definition" : "Indikation der Bildgebungsstudie, d.h. der Grund, aus dem diese Bildgebung angefertigt wurde.",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Condition",
        "http://hl7.org/fhir/StructureDefinition/Observation"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.reasonReference"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.StudienBeschreibung",
      "path" : "mii-lm-bildgebung.Studie.StudienBeschreibung",
      "short" : "Studien-Beschreibung",
      "definition" : "Beschreibung der Bildgebungsstudie",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "string"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.description"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien",
      "path" : "mii-lm-bildgebung.Studie.Serien",
      "short" : "Serien",
      "definition" : "Die Serien der DICOM-Studie",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.SerienUID",
      "path" : "mii-lm-bildgebung.Studie.Serien.SerienUID",
      "short" : "Serien-UID",
      "definition" : "UID der DICOM-Serie",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "id"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.uid"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.SerienNummer",
      "path" : "mii-lm-bildgebung.Studie.Serien.SerienNummer",
      "short" : "Serien-Nummer",
      "definition" : "Nummer der jeweiligen DICOM-Serie",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "unsignedInt"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.number"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.Modalitaet",
      "path" : "mii-lm-bildgebung.Studie.Serien.Modalitaet",
      "short" : "Modalitaet",
      "definition" : "Modalitaet der DICOM-Serie, z.B. 'MR' oder 'CR'",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Coding"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.modality"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.Serienbeschreibung",
      "path" : "mii-lm-bildgebung.Studie.Serien.Serienbeschreibung",
      "short" : "Serien-Beschreibung",
      "definition" : "Beschreibung der jeweiligen Serie",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "string"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.description"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.AnzahlInstanzen",
      "path" : "mii-lm-bildgebung.Studie.Serien.AnzahlInstanzen",
      "short" : "Anzhal der SOP Instanzen",
      "definition" : "Anzahl der in der Serie enthaltenen SOP Instanzen, z.B. 28",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "unsignedInt"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.numberOfInstances"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.Koerperregion",
      "path" : "mii-lm-bildgebung.Studie.Serien.Koerperregion",
      "short" : "Körperregion",
      "definition" : "Codierte Information über die untersuchte Körperregion der Serie",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Coding"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.bodySite"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.Koerperseite",
      "path" : "mii-lm-bildgebung.Studie.Serien.Koerperseite",
      "short" : "Körperseite/Lateralität",
      "definition" : "Information über die Körperseite der untersuchten Körperregion, z.B. linksseitig",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Coding"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.laterality"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.Beginn",
      "path" : "mii-lm-bildgebung.Studie.Serien.Beginn",
      "short" : "Beginn",
      "definition" : "Datum und Zeitpunkt, an dem die Serie gestartet wurde (z.B. Zeitpunkt des Beginns der jeweiligen Serienaufnahme).",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "dateTime"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.started"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.Ausfuehrender",
      "path" : "mii-lm-bildgebung.Studie.Serien.Ausfuehrender",
      "short" : "Ausführender der Serie",
      "definition" : "Person oder Gerät das die Serie ausführt",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.performer"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.Ausfuehrender.Akteur",
      "path" : "mii-lm-bildgebung.Studie.Serien.Ausfuehrender.Akteur",
      "short" : "Geraet",
      "definition" : "Genutztes Geraet in der Serie",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Device"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.performer.actor"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.Schichtdicke",
      "path" : "mii-lm-bildgebung.Studie.Serien.Schichtdicke",
      "short" : "Schichtdicke",
      "definition" : "Schichtdicke über die gesamte Serie hinweg",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-serie-schichtdicke/sliceThickness)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.Kontrastmittelgabe",
      "path" : "mii-lm-bildgebung.Studie.Serien.Kontrastmittelgabe",
      "short" : "Kontrastmittelgabe",
      "definition" : "Information darüber, ob bei der Serie Kontrastmittel genutzt wurde oder nicht",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "boolean"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-kontrastmittel/contrastBolus)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.Kontrastmitteldetails",
      "path" : "mii-lm-bildgebung.Studie.Serien.Kontrastmitteldetails",
      "short" : "Kontrastmitteldetails",
      "definition" : "Details zur Kontrastmittelgabe über das MedicationStatement oder MedicationAdministration. Hier soll auf das MII KDS-Modul Medikation referenziert werden",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/MedicationStatement",
        "http://hl7.org/fhir/StructureDefinition/MedicationAdministration"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-kontrastmittel/contrastBolusDetails)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetDX",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetDX",
      "short" : "Modalitaet DX",
      "definition" : "Modalitaet klassisches Röntgen",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mg-cr-dx)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetDX.KVP",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetDX.KVP",
      "short" : "Maximale Röntgenröhrenspannung",
      "definition" : "Maximale Röntgenröhrenspannung in kV",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mg-cr-dx/KVP)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetDX.Expositionszeit",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetDX.Expositionszeit",
      "short" : "Expositionszeit",
      "definition" : "Expositionszeit in ms",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mg-cr-dx/exposureTime)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetDX.Exposition",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetDX.Exposition",
      "short" : "Exposition",
      "definition" : "Exposition in MAs",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mg-cr-dx/exposure)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetDX.Roentgenroehrenstrom",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetDX.Roentgenroehrenstrom",
      "short" : "Röntgenröhrenstrom",
      "definition" : "Röntgenröhrenstrom in mA",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mg-cr-dx/xRayTubeCurrent)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetDX.Blickposition",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetDX.Blickposition",
      "short" : "Blickposition",
      "definition" : "Position der Aufnahme, z.B. medio-lateral",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "CodeableConcept"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCR",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCR",
      "short" : "Modalitaet CR",
      "definition" : "Modalitaet klassisches Röntgen",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mg-cr-dx)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCR.KVP",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCR.KVP",
      "short" : "Maximale Röntgenröhrenspannung",
      "definition" : "Maximale Röntgenröhrenspannung in kV",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mg-cr-dx/KVP)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCR.Expositionszeit",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCR.Expositionszeit",
      "short" : "Expositionszeit",
      "definition" : "Expositionszeit in ms",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mg-cr-dx/exposureTime)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCR.Exposition",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCR.Exposition",
      "short" : "Exposition",
      "definition" : "Exposition in MAs",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mg-cr-dx/exposure)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCR.Roentgenroehrenstrom",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCR.Roentgenroehrenstrom",
      "short" : "Röntgenröhrenstrom",
      "definition" : "Röntgenröhrenstrom in mA",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mg-cr-dx/xRayTubeCurrent)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCR.Blickposition",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCR.Blickposition",
      "short" : "Blickposition",
      "definition" : "Position der Aufnahme, z.B. medio-lateral",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "CodeableConcept"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMG",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMG",
      "short" : "Modalitaet MG",
      "definition" : "Modalitaet Mammographie",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mg-cr-dx)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMG.KVP",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMG.KVP",
      "short" : "Maximale Röntgenröhrenspannung",
      "definition" : "Maximale Röntgenröhrenspannung in kV",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mg-cr-dx/KVP)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMG.Expositionszeit",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMG.Expositionszeit",
      "short" : "Expositionszeit",
      "definition" : "Expositionszeit in ms",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mg-cr-dx/exposureTime)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMG.Exposition",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMG.Exposition",
      "short" : "Exposition",
      "definition" : "Exposition in MAs",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mg-cr-dx/exposure)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMG.Roentgenroehrenstrom",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMG.Roentgenroehrenstrom",
      "short" : "Röntgenröhrenstrom",
      "definition" : "Röntgenröhrenstrom in mA",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mg-cr-dx/xRayTubeCurrent)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMG.Blickposition",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMG.Blickposition",
      "short" : "Blickposition",
      "definition" : "Position der Aufnahme, z.B. medio-lateral",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mg-cr-dx/viewPosition)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCT",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCT",
      "short" : "Modalitaet CT",
      "definition" : "Modalitaet Computertomographie",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-ct)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCT.CTDIVolume",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCT.CTDIVolume",
      "short" : "CTDIvolume",
      "definition" : "CTDIvolume in mGy",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-ct/CTDIvol)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCT.KVP",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCT.KVP",
      "short" : "Maximale Röntgenröhrenspannung",
      "definition" : "Maximale Röntgenröhrenspannung in kV",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-ct/KVP)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCT.Expositionszeit",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCT.Expositionszeit",
      "short" : "Expositionszeit",
      "definition" : "Expositionszeit in ms",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-ct/exposureTime)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCT.Exposition",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCT.Exposition",
      "short" : "Exposition",
      "definition" : "Exposition in MAs",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-ct/exposure)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCT.Roentgenroehrenstrom",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCT.Roentgenroehrenstrom",
      "short" : "Röntgenröhrenstrom",
      "definition" : "Röntgenröhrenstrom in mA",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-ct/xRayTubeCurrent)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCT.Filterkern",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetCT.Filterkern",
      "short" : "Filterkern",
      "definition" : "Genutzter Filterkern in der Reskonstruktion",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "string"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-ct/convolutionalKernel)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMR",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMR",
      "short" : "Modalitaet MR",
      "definition" : "Modalitaet Kernspintomographie",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mr)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMR.ScanningSequenz",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMR.ScanningSequenz",
      "short" : "Scanning Sequenz",
      "definition" : "Code der aktuellen Scanning Sequenz",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mr)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMR.ScanningSequenzUntervariante",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMR.ScanningSequenzUntervariante",
      "short" : "Scanning Sequenz Untervariante",
      "definition" : "Code der aktuellen Scanning Sequenz Untervariante",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mr)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMR.MagnetischeFeldstaerke",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMR.MagnetischeFeldstaerke",
      "short" : "Magnetische Feldstärke",
      "definition" : "Magnetische Feldstärke des Kernspins in T",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mr)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMR.Echozeit",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMR.Echozeit",
      "short" : "Echozeit (TE)",
      "definition" : "Zeitintervall zwischen der Anregung und der Messung des MR-Signals in ms",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mr)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMR.Repetitionszeit",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMR.Repetitionszeit",
      "short" : "Repetitionszeit (TR)",
      "definition" : "Zeit, die bei der MRT zwischen zwei Anregungspulsen vergeht in ms",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mr)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMR.Inversionszeit",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMR.Inversionszeit",
      "short" : "Inversionszeit (TI)",
      "definition" : "Zeit, die beim MRT zwischen dem 180°-Umkehrpuls und dem eigentlichen 90°-Anregungspuls vergeht in ms",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mr)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMR.Kippwinkel",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetMR.Kippwinkel",
      "short" : "Kippwinkel",
      "definition" : "Ausmaß an Rotation in Winkelmaß (°)",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-mr)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetPT",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetPT",
      "short" : "Modalitaet PT",
      "definition" : "Modalitaet PET-Scan",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-pt)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetPT.Radiopharmakon",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetPT.Radiopharmakon",
      "short" : "Radiopharmakon",
      "definition" : "Genutztes Radiopharmakon",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-pt/radiopharmaceutical)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetPT.Radionuklid",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetPT.Radionuklid",
      "short" : "Radionuklid",
      "definition" : "Genutztes Radionuklid",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-pt/radionuclide)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetPT.TracerExpositionszeit",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetPT.TracerExpositionszeit",
      "short" : "Tracer-Expositionszeit",
      "definition" : "Zeit die der Tracer im Körper einwirken konnte",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-pt/tracerExposureTime)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetPT.Skalierungseinheit",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetPT.Skalierungseinheit",
      "short" : "Skalierungseinheit",
      "definition" : "Einheit die zur Skalierung genutzt wird",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-pt/units)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetPT.GesamteRadionukliddosis",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetPT.GesamteRadionukliddosis",
      "short" : "Gesamte Radionukliddosis",
      "definition" : "Gesamte verabreichte Radionukliddosis in MBq",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-pt/radionuclideTotalDose)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetPT.Halbwertszeit",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetPT.Halbwertszeit",
      "short" : "Halbwertszeit",
      "definition" : "Halbwertszeit des Radionuklids in s",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-pt/radionuclideHalfLife)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetPT.Serientyp",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetPT.Serientyp",
      "short" : "Serientyp",
      "definition" : "Angabe, um welchen Typ von Serie es sich handelt",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-nm/seriesType)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetNM",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetNM",
      "short" : "Modalitaet NM",
      "definition" : "Modalitaet Nuklearmedizin",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-nm)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetNM.Radiopharmakon",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetNM.Radiopharmakon",
      "short" : "Radiopharmakon",
      "definition" : "Genutztes Radiopharmakon",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-nm/radiopharmaceutical)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetNM.Radionuklid",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetNM.Radionuklid",
      "short" : "Radionuklid",
      "definition" : "Genutztes Radionuklid",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-nm/radionuclide)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetNM.TracerExpositionszeit",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetNM.TracerExpositionszeit",
      "short" : "Tracer-Expositionszeit",
      "definition" : "Zeit die der Tracer im Körper einwirken konnte",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-nm/tracerExposureTime)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetNM.Skalierungseinheit",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetNM.Skalierungseinheit",
      "short" : "Skalierungseinheit",
      "definition" : "Einheit die zur Skalierung genutzt wird",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-nm/units)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetNM.GesamteRadionukliddosis",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetNM.GesamteRadionukliddosis",
      "short" : "Gesamte Radionukliddosis",
      "definition" : "Gesamte verabreichte Radionukliddosis in MBq",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-nm/radionuclideTotalDose)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetNM.Halbwertszeit",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetNM.Halbwertszeit",
      "short" : "Halbwertszeit",
      "definition" : "Halbwertszeit des Radionuklids in s",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-nm/radionuclideHalfLife)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetUS",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetUS",
      "short" : "Modalitaet US",
      "definition" : "Modalitaet Ultraschall",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-us)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetUS.Schallkopftyp",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetUS.Schallkopftyp",
      "short" : "Schallkopftyp",
      "definition" : "Typ des genutzten Schallkopfes",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-us/transducerType)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetUS.Schallkopffrequenz",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetUS.Schallkopffrequenz",
      "short" : "Schallkopffrequenz",
      "definition" : "Frequenz des genutzten Schallkopfes",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-us/transducerFrequency)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetUS.Impulsfolgefrequenz",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetUS.Impulsfolgefrequenz",
      "short" : "Impulsfolgefrequenz",
      "definition" : "Frequenz der aufeinanderfolgenden Impulse des Schallkopfes",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-us/pulseRepetitionFrequency)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.ModalitaetUS.Ultraschallfarbe",
      "path" : "mii-lm-bildgebung.Studie.Serien.ModalitaetUS.Ultraschallfarbe",
      "short" : "Ultraschallfarbe",
      "definition" : "Angabe, ob der Ultraschall in Farbe aufgenommen wurde",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "boolean"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-modalitaet-us/ultrasoundColor)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.Instanzen",
      "path" : "mii-lm-bildgebung.Studie.Serien.Instanzen",
      "short" : "Instanzen",
      "definition" : "Alle Instanzen dieser DICOM-Serie.",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.instance"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.Instanzen.SOPInstanz",
      "path" : "mii-lm-bildgebung.Studie.Serien.Instanzen.SOPInstanz",
      "short" : "SOP-Instanz UID",
      "definition" : "UID der jeweiligen SOP-Instanz",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "id"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.instance.uid"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.Instanzen.SOPKlasse",
      "path" : "mii-lm-bildgebung.Studie.Serien.Instanzen.SOPKlasse",
      "short" : "SOP-Klasse",
      "definition" : "SOP-Klasse der jeweiligen SOP-Instanz",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Coding"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.instance.sopClass"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.Instanzen.InstanzNummer",
      "path" : "mii-lm-bildgebung.Studie.Serien.Instanzen.InstanzNummer",
      "short" : "Instanz-Nummer",
      "definition" : "Nummer der jeweiligen Instanz",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "unsignedInt"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.instance.number"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.Instanzen.Titel",
      "path" : "mii-lm-bildgebung.Studie.Serien.Instanzen.Titel",
      "short" : "Titel des Bilds",
      "definition" : "Titel des Bilds",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "string"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.instance.title"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.Instanzen.Bildtyp",
      "path" : "mii-lm-bildgebung.Studie.Serien.Instanzen.Bildtyp",
      "short" : "Bildtyp",
      "definition" : "Bildtyp der Instanz",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.instance.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-instanz-details/imageType)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.Instanzen.Schichtdicke",
      "path" : "mii-lm-bildgebung.Studie.Serien.Instanzen.Schichtdicke",
      "short" : "Schichtdicke in mm",
      "definition" : "Schichtdicke der SOP-Instanz in mm",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.instance.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-instanz-details/sliceThickness)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.Instanzen.PixelabstandX",
      "path" : "mii-lm-bildgebung.Studie.Serien.Instanzen.PixelabstandX",
      "short" : "Pixelabstand in x-Richtung in mm",
      "definition" : "Pixelabstand in x-Richtung in mm",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.instance.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-instanz-details/pixelSpacingX)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.Instanzen.PixelabstandY",
      "path" : "mii-lm-bildgebung.Studie.Serien.Instanzen.PixelabstandY",
      "short" : "Pixelabstand in y-Richtung in mm",
      "definition" : "Pixelabstand in y-Richtung in mm",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.instance.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-instanz-details/pixelSpacingY)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Studie.Serien.Instanzen.EingebrannteAnnotation",
      "path" : "mii-lm-bildgebung.Studie.Serien.Instanzen.EingebrannteAnnotation",
      "short" : "Eingebrannte Annotation",
      "definition" : "Information über das Vorhandensein einer eingebrannten Annotation in dieser SOP-Instanz",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "boolean"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ImagingStudy.series.instance.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-instanz-details/burnedInAnnotation)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.GenerischeBeobachtung",
      "path" : "mii-lm-bildgebung.GenerischeBeobachtung",
      "short" : "Befundabschnitt",
      "definition" : "Befundabschnitt des semistrukturierten Befunddokuments.",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Observation"
      },
      {
        "identity" : "KDS-Profile",
        "map" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-radiologische-beobachtung"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.GenerischeBeobachtung.Bildnummer",
      "path" : "mii-lm-bildgebung.GenerischeBeobachtung.Bildnummer",
      "short" : "Bildnummer",
      "definition" : "DICOM Series UID der zugehörigen Serie.",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "string"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Observation.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-series-uid)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.GenerischeBeobachtung.Schichtposition",
      "path" : "mii-lm-bildgebung.GenerischeBeobachtung.Schichtposition",
      "short" : "Schichtposition",
      "definition" : "DICOM Instance UID der zugehörigen SOP Instance.",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "string"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Observation.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-sop-instanz-uid)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.GenerischeBeobachtung.ErweiterteKoerperstruktur",
      "path" : "mii-lm-bildgebung.GenerischeBeobachtung.ErweiterteKoerperstruktur",
      "short" : "Erweiterte Körperstruktur",
      "definition" : "Backport der R5 Referenz auf das BodyStructure-Profil.",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/BodyStructure"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Observation.extension(https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-ex-bildgebung-observation-imaging)"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.GenerischeBeobachtung.TeilEinerBefundungsprozedur",
      "path" : "mii-lm-bildgebung.GenerischeBeobachtung.TeilEinerBefundungsprozedur",
      "short" : "Teil einer Befundungsprozedur",
      "definition" : "Hier soll auf das MII KDS-Modul Prozedur referenziert werden",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Procedure"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Observation.partOf"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.GenerischeBeobachtung.Status",
      "path" : "mii-lm-bildgebung.GenerischeBeobachtung.Status",
      "short" : "Status",
      "definition" : "Status der Beobachtung.",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Coding"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Observation.status"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.GenerischeBeobachtung.Beobachtungsklassifizierung",
      "path" : "mii-lm-bildgebung.GenerischeBeobachtung.Beobachtungsklassifizierung",
      "short" : "Beobachtungsklassifizierung",
      "definition" : "Klassifiziert eine Beobachtung",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Observation.category"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.GenerischeBeobachtung.Beobachtungstyp",
      "path" : "mii-lm-bildgebung.GenerischeBeobachtung.Beobachtungstyp",
      "short" : "Beobachtungstyp",
      "definition" : "Typ der Beobachtung.",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Observation.code"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.GenerischeBeobachtung.Person",
      "path" : "mii-lm-bildgebung.GenerischeBeobachtung.Person",
      "short" : "Person",
      "definition" : "Person, auf die sich die Beobachtung bezieht. Hier soll das MII KDS-Modul Person verwendet werden.",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Patient"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Observation.subject"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.GenerischeBeobachtung.Beobachtungszeitpunkt",
      "path" : "mii-lm-bildgebung.GenerischeBeobachtung.Beobachtungszeitpunkt",
      "short" : "Beobachtungszeitpunkt",
      "definition" : "Zeitpunkt an dem die Beobachtung gemacht wird.",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "dateTime"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Observation.issued"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.GenerischeBeobachtung.Beschreibung",
      "path" : "mii-lm-bildgebung.GenerischeBeobachtung.Beschreibung",
      "short" : "Beschreibung",
      "definition" : "Detaillierte Beschreibung der Beobachtung mit value[x].",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Observation.value[x]"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.GenerischeBeobachtung.Koerperregion",
      "path" : "mii-lm-bildgebung.GenerischeBeobachtung.Koerperregion",
      "short" : "Körperregion",
      "definition" : "Codierte Körperregion der Beobachtung",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Observation.bodySite"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.GenerischeBeobachtung.WeitereBeobachtung",
      "path" : "mii-lm-bildgebung.GenerischeBeobachtung.WeitereBeobachtung",
      "short" : "Weitere Beobachtung(en)",
      "definition" : "Weitere Beobachtung(en) als Referenz auf weitere Observation(s).",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Observation"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Observation.hasMember"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.GenerischeBeobachtung.Studienbezug",
      "path" : "mii-lm-bildgebung.GenerischeBeobachtung.Studienbezug",
      "short" : "Studienbezug",
      "definition" : "Bezug auf die zugehörige(n) Bildgebungsstudie(n).",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/ImagingStudy"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Obervation.derivedFrom"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.GenerischeBeobachtung.ErweiterteBeschreibung",
      "path" : "mii-lm-bildgebung.GenerischeBeobachtung.ErweiterteBeschreibung",
      "short" : "Erweiterte Beschreibung",
      "definition" : "Kann mehrere Beschreibungen strukturiert abbilden.",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Observation.component"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Kontrastmittelgabe",
      "path" : "mii-lm-bildgebung.Kontrastmittelgabe",
      "short" : "Kontrastmittelgabe",
      "definition" : "Erfassung der Kontrastmittelgabe aus dem RIS",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "MedicationAdministration"
      },
      {
        "identity" : "KDS-Profile",
        "map" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-kontrastmittelgabe"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Kontrastmittelgabe.TeilVon",
      "path" : "mii-lm-bildgebung.Kontrastmittelgabe.TeilVon",
      "short" : "Teil von",
      "definition" : "Teil einer Prozedur oder einer Medikationsgabe",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/MedicationAdministration",
        "http://hl7.org/fhir/StructureDefinition/Procedure"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "MedicationAdministration.partOf"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Kontrastmittelgabe.Status",
      "path" : "mii-lm-bildgebung.Kontrastmittelgabe.Status",
      "short" : "Status",
      "definition" : "Status der Kontrastmittelgabe",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Coding"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "MedicationAdministration.status"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Kontrastmittelgabe.Medikament",
      "path" : "mii-lm-bildgebung.Kontrastmittelgabe.Medikament",
      "short" : "Medikament",
      "definition" : "Beschreibung des verwendeten Medikament",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "MedicationAdministration.medication[x]"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Kontrastmittelgabe.Person",
      "path" : "mii-lm-bildgebung.Kontrastmittelgabe.Person",
      "short" : "Person",
      "definition" : "Person der das Medikament verabreicht wird. Hier soll das MII KDS-Modul Person verwendet werden.",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Patient"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "MedicationAdministration.subject"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Kontrastmittelgabe.Medikationsdauer",
      "path" : "mii-lm-bildgebung.Kontrastmittelgabe.Medikationsdauer",
      "short" : "Medikationsdauer",
      "definition" : "Dauer über die das Medikament verabreicht worden ist.",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Period"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "MedicationAdministration.effectivePeriod"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Kontrastmittelgabe.Dosierung",
      "path" : "mii-lm-bildgebung.Kontrastmittelgabe.Dosierung",
      "short" : "Dosierung",
      "definition" : "Dosierung der Medikation",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "MedicationAdministration.dosage"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Kontrastmittelgabe.Dosierung.Dosis",
      "path" : "mii-lm-bildgebung.Kontrastmittelgabe.Dosierung.Dosis",
      "short" : "Dosis",
      "definition" : "Dosis des Medikaments",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Quantity",
        "profile" : ["http://hl7.org/fhir/StructureDefinition/SimpleQuantity"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "MedicatinAdministration.dosage.dose"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundungsprozedur",
      "path" : "mii-lm-bildgebung.Befundungsprozedur",
      "short" : "Befundungsprozedur",
      "definition" : "Befundungsprozedur",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Procedure"
      },
      {
        "identity" : "KDS-Profile",
        "map" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-radiologische-befundungsprozedur"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundungsprozedur.Status",
      "path" : "mii-lm-bildgebung.Befundungsprozedur.Status",
      "short" : "Status",
      "definition" : "Status der Befundungsprozedur",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Coding"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Procedure.status"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundungsprozedur.Kategorie",
      "path" : "mii-lm-bildgebung.Befundungsprozedur.Kategorie",
      "short" : "Kategorie",
      "definition" : "Kategoriesierung der Befundungsprozedur",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Procedure.category"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundungsprozedur.Code",
      "path" : "mii-lm-bildgebung.Befundungsprozedur.Code",
      "short" : "Code",
      "definition" : "Code",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Procedure.code"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundungsprozedur.Person",
      "path" : "mii-lm-bildgebung.Befundungsprozedur.Person",
      "short" : "Person",
      "definition" : "Person, auf die sich die Befundungsprozedur bezieht. Hier soll das MII KDS-Profil Person verwendet werden.",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Patient"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Procedure.subject"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundungsprozedur.Befundungszeit",
      "path" : "mii-lm-bildgebung.Befundungsprozedur.Befundungszeit",
      "short" : "Befundungszeit",
      "definition" : "Befundungszeit",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Procedure.peformed[x]"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Befundungsprozedur.Bericht",
      "path" : "mii-lm-bildgebung.Befundungsprozedur.Bericht",
      "short" : "Bericht",
      "definition" : "Referenz auf den Bericht",
      "min" : 1,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/DiagnosticReport",
        "http://hl7.org/fhir/StructureDefinition/Composition",
        "http://hl7.org/fhir/StructureDefinition/DocumentReference"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "Procedure.report"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Anforderung",
      "path" : "mii-lm-bildgebung.Anforderung",
      "short" : "Anforderung",
      "definition" : "Anfoderung der jeweiligen Bildgebungsmaßnahme",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "BackboneElement"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ServiceRequest"
      },
      {
        "identity" : "KDS-Profile",
        "map" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-anforderung-bildgebung"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Anforderung.Status",
      "path" : "mii-lm-bildgebung.Anforderung.Status",
      "short" : "Status",
      "definition" : "Status der Anforderung",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Coding"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ServiceRequest.status"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Anforderung.Anforderungsabsicht",
      "path" : "mii-lm-bildgebung.Anforderung.Anforderungsabsicht",
      "short" : "Anforderungsabsicht",
      "definition" : "Absicht in der die Anforderung gestellt worden ist.",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Coding"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ServiceRequest.intent"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Anforderung.Anforderungsklassifizierung",
      "path" : "mii-lm-bildgebung.Anforderung.Anforderungsklassifizierung",
      "short" : "Klassifizierung",
      "definition" : "Klassifizierung der Anfrage",
      "min" : 1,
      "max" : "*",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ServiceRequest.category"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Anforderung.ArtAnfrage",
      "path" : "mii-lm-bildgebung.Anforderung.ArtAnfrage",
      "short" : "Art der Anfrage",
      "definition" : "Art der Anfrage",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ServiceRequest.code"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Anforderung.Person",
      "path" : "mii-lm-bildgebung.Anforderung.Person",
      "short" : "Person",
      "definition" : "Bezug zur Person, für den die Anfoderung besteht. Hier soll auf das MII KDS-Modul Person referenziert werden.",
      "min" : 1,
      "max" : "1",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Patient"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ServiceRequest.subject"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Anforderung.Versorgungsstellenkontakt",
      "path" : "mii-lm-bildgebung.Anforderung.Versorgungsstellenkontakt",
      "short" : "Versorgungsstellenkontakt",
      "definition" : "Kontakt einer Versorgungsstelle. Hier soll das MII KDS-Modul Fall verwendet werden",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Encounter"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ServiceRequest.encounter"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Anforderung.Zeitpunkt",
      "path" : "mii-lm-bildgebung.Anforderung.Zeitpunkt",
      "short" : "Zeitpunkt",
      "definition" : "Zeitpunkt, zu der die Anforderung authorisiert wurde.",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "dateTime"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ServiceRequest.authoredOn"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Anforderung.Anforderer",
      "path" : "mii-lm-bildgebung.Anforderung.Anforderer",
      "short" : "Anforderer",
      "definition" : "Person, die die Anforderung stellt.",
      "min" : 0,
      "max" : "1",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Practitioner"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ServiceRequest.requester"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Anforderung.Anforderungsgrund",
      "path" : "mii-lm-bildgebung.Anforderung.Anforderungsgrund",
      "short" : "Anforderungsgrund",
      "definition" : "Anforderungsgrund",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "CodeableConcept"
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ServiceRequest.reasonCode"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Anforderung.Anforderungsbezug",
      "path" : "mii-lm-bildgebung.Anforderung.Anforderungsbezug",
      "short" : "Anforderungsbezug",
      "definition" : "Anforderungsbezug",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/Condition"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ServiceRequest.reasonReference"
      }]
    },
    {
      "id" : "mii-lm-bildgebung.Anforderung.Zusatzinformation",
      "path" : "mii-lm-bildgebung.Anforderung.Zusatzinformation",
      "short" : "Zusatzinformation",
      "definition" : "Zusatzinformation zur jeweiligen Anfoderung",
      "min" : 0,
      "max" : "*",
      "type" : [{
        "code" : "Reference",
        "targetProfile" : ["http://hl7.org/fhir/StructureDefinition/DiagnosticReport",
        "http://hl7.org/fhir/StructureDefinition/ImagingStudy"]
      }],
      "mapping" : [{
        "identity" : "FHIR",
        "map" : "ServiceRequest.supportingInfo"
      }]
    }]
  }
}

```
