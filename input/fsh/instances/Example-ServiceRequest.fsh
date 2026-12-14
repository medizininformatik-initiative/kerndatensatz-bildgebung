Instance: mii-exa-bildgebung-anforderung-bildgebung
InstanceOf: MII_PR_Bildgebung_Anforderung_Bildgebung
Usage: #example
Title: "MII Example Bildgebung Service Request"
Description: "Synthetische Beispiel-Ressource für einen ServiceRequest"
* meta.profile = "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-anforderung-bildgebung"
* status = #completed
* intent = #order
* category =  $sct-no-ver#363679005 "Imaging (procedure)"
* subject = Reference(Patient/mii-exa-bildgebung-radiologischer-patient)
* code =  $sct-no-ver#71651007 "Mammography (procedure)"
* encounter = Reference(Encounter/mii-exa-bildgebung-radiologischer-fall)
* authoredOn = "2024-07-19T12:03:30+02:00"
* requester = Reference(Practitioner/mii-exa-bildgebung-radiologischer-practitioner)
* reasonCode =  $sct-no-ver#53430007 "Pain of breast (finding)"
* reasonReference = Reference(Condition/mii-exa-bildgebung-radiologische-diagnose)
* supportingInfo = Reference(DiagnosticReport/mii-exa-bildgebung-radiologischer-befund)
