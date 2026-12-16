Instance: mii-exa-bildgebung-koerperstruktur
InstanceOf: MII_PR_Bildgebung_Koerperstruktur
Usage: #example
Title: "MII Example Bildgebung BodyStructure"
Description: "Synthetische Beispiel-Ressource für eine BodyStructure"
* meta.profile = "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-koerperstruktur"
* morphology =  $sct-no-ver#12747003 "Microcalcification, calcified structure (morphologic abnormality)"
* location =  $sct-no-ver#76752008 "Breast structure (body structure)"
* locationQualifier =  $sct-no-ver#49370004 "Lateral (qualifier value)"
* patient = Reference(Patient/mii-exa-bildgebung-radiologischer-patient)