Instance: mii-exa-bildgebung-behandlungsempfehlung
InstanceOf: MII_PR_Bildgebung_Behandlungsempfehlung
Usage: #example
Title: "MII Example Bildgebung Care Plan"
Description: "Synthetische Beispiel-Ressource für eine Behandlungsempfehlung"
* meta.profile = "https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-behandlungsempfehlung"
* status = #completed
* intent = #proposal
* description = "The patient must receive vacuum biopsy"
* subject = Reference(Patient/mii-exa-bildgebung-radiologischer-patient)
* supportingInfo = Reference(DiagnosticReport/mii-exa-bildgebung-radiologischer-befund)
