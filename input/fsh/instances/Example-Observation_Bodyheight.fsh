Instance: mii-exa-bildgebung-bodyheight
InstanceOf: http://fhir.de/StructureDefinition/observation-de-vitalsign-koerpergroesse
Usage: #example
Title: "MII Example Bildgebung Körpergewicht"
Description: "Synthetische Beispiel-Ressource für eine Observation für das Körpergewicht"
* meta.profile = "http://fhir.de/StructureDefinition/observation-de-vitalsign-koerpergroesse"
* partOf = Reference(Procedure/mii-exa-bildgebung-radiologische-befundungsprozedur)
* status = #final
* category[VSCat] = $observation-category#vital-signs "Vital Signs"
* code = $loinc#8302-2 "Body height"
* subject = Reference(Patient/mii-exa-bildgebung-radiologischer-patient)
* effectiveDateTime = "2026-07-19T12:22:45+02:00"
* valueQuantity.value = 182
* valueQuantity.unit = "cm"
* valueQuantity.code = #cm
* valueQuantity.system = "http://unitsofmeasure.org"
* derivedFrom = Reference(ImagingStudy/mii-exa-bildgebung-bildgebungsstudie-ct)
