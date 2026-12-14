Instance: mii-exa-bildgebung-radiologischer-befund
InstanceOf: MII_PR_Bildgebung_Radiologischer_Befund
Usage: #example
Title: "MII Example Bildgebung Diagnostic Report"
Description: "Synthetische Beispiel-Ressource für einen Befundbericht"
* basedOn = Reference(ServiceRequest/mii-exa-bildgebung-anforderung-bildgebung)
* status = #final
//* category.coding[sct] =  $sct-no-ver#4201000179104 "Imaging report"
* code =  $sct-no-ver#4231000179109 "Mammography report"
* subject = Reference(Patient/mii-exa-bildgebung-radiologischer-patient)
* encounter = Reference(Encounter/mii-exa-bildgebung-radiologischer-fall)
* effectiveDateTime = "2024-07-19T12:03:30+02:00"
* issued = "2024-07-19T12:03:30+02:00"
* result = Reference (Observation/mii-exa-bildgebung-radiologische-beobachtung)
* imagingStudy = Reference (ImagingStudy/mii-exa-bildgebung-bildgebungsstudie-ct)
* conclusion = "There are suspicious microcalcifications in the upper outer quadrant in the left breast"
* conclusionCode =  $sct-no-ver#44771000 "Microcalcifications of the breast (disorder)"