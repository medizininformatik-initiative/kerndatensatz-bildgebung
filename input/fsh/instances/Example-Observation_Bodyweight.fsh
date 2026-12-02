Instance: mii-exa-bildgebung-bodyweight
InstanceOf: http://fhir.de/StructureDefinition/observation-de-vitalsign-koerpergewicht
Usage: #example
Title: "MII Example Bildgebung Körpergewicht"
Description: "Synthetische Beispiel-Ressource für eine Observation für das Körpergewicht"
* meta.profile = "http://fhir.de/StructureDefinition/observation-de-vitalsign-koerpergewicht"
* partOf = Reference(Procedure/mii-exa-bildgebung-radiologische-befundungsprozedur)
* status = #final
* category[VSCat] = $observation-category#vital-signs "Vital Signs"
* code = $loinc#29463-7 "Body weight"
* subject = Reference(Patient/mii-exa-bildgebung-radiologischer-patient)
* effectiveDateTime = "2026-07-19T12:22:45+02:00"
* valueQuantity.value = 75
* valueQuantity.unit = "kg"
* valueQuantity.code = #kg
* valueQuantity.system = "http://unitsofmeasure.org"
* derivedFrom = Reference(ImagingStudy/mii-exa-bildgebung-bildgebungsstudie-ct)
