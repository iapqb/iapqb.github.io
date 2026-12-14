# ICMR's ethical guidelines for AI in healthcare

**What India's 2023 guidelines ask of researchers, developers, clinicians and hospitals, and which rules bind**

IAPQB Report No. 84 · Rule explainer · Published 14 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- In March 2023 the Indian Council of Medical Research (ICMR) issued ethical guidelines for AI in biomedical research and healthcare, with ten principles, duties for each group involved and a 17-item checklist [1, 2, 3].
- They ask for validation on independent data and at each new site, a clinician who can override the tool, disclosure to patients and liability defined before use. They say they "may be followed", so they are guidance [1].
- Binding law covered here is narrower: a licence for software that counts as a medical device, and the Digital Personal Data Protection Act, 2023, whose duties are being phased in. Regulator guidance and a national strategy from 2026 add advice [4, 5, 6, 7].
- Before a hospital switches on an AI tool, test it on a sample of its own patients against the usual reference test, compare the results with the maker's figures, and have a named clinician or committee sign the decision.

## 1. A familiar situation

A district hospital buys an AI tool that flags possible tuberculosis on chest X-rays. The supplier quotes high accuracy from studies elsewhere. Before go-live, the head of radiology asks whether anyone has tested it on this hospital's patients, and who answers if it misses a case. The purchase file answers neither. India's ethical guidelines on medical AI cover both questions.

## 2. Why it happens

An AI tool learns from the data it was built on. In a setting with different patients, machines or routines, accuracy can fall [8], and ICMR notes that tools trained on different data can disagree [1].

Indian rules split the problem. Software that counts as a medical device needs a licence before sale, a duty on the maker or importer [4]. Local testing, clinical oversight and the split of responsibility are left to hospitals, under guidance [1, 6]. The ICMR text says "must" about 100 times, and a note at the front says it "may be followed" [1]. No document opened for this report names a body that checks how hospitals use AI tools after purchase; the 2026 national strategy recommends AI units in health institutions [6].

> **IAPQB view.** In the Indian cases below, binding duties attach to the product and to personal data. The duties that would catch a tool failing in one hospital, such as local testing, named responsibility for harm and a clinician able to override, sit in guidelines and recommendations [1, 6, 7]. In Michigan, a hospital's own test found a gap the developer's figures had not shown [8].

## 3. Four cases

### 3.1 New Delhi, 2023: ten principles and a checklist

News of the ICMR guidelines appeared on 20 and 22 March 2023 [2, 3]. In short, the ten principles are autonomy, safety, trustworthiness, data privacy, accountability, data quality, equity, collaboration, fairness and validity [1]. Researchers need ethics approval even to use existing patient data to build or validate a tool. Validation should use separately collected data, preferably in a prospective study, and be repeated locally before deployment [1]. Patients should be told, and the resulting document must say how far and why AI was used. "Human oversight and manual override mechanisms must be made compulsory" for tools that could cause severe or bodily injury [1]. Harm from faulty functioning may fall on the developer, and harm from faulty implementation on the user or organisation. If bias is alleged, use must stop until a bias-free tool is shown to a "competent authority", which the text does not name [1]. ICMR's web page still offered this edition on 22 November 2026 [9].

### 3.2 New Delhi, 2025 and 2026: the regulator explains software licensing

The Central Drugs Standard Control Organization (CDSCO), India's device regulator, issued a draft guidance on medical device software on 21 October 2025 [10]. The final version, CDSCO/MD/GD/MDSW/01/2026, was reported in late July 2026 [4, 11, 12]. It says such software must be licensed for manufacture or import under the Medical Devices Rules, 2017, in risk classes A to D set by intended use [4]. Makers of AI-enabled device software should show performance in settings that match the intended use, and must give evidence on bias across sub-populations relevant to India and monitor drift after deployment. The document itself says it is "aimed only for creating public awareness" [4].

### 3.3 New Delhi, 2026: a national strategy and a test platform

On 17 February 2026, the Union health minister launched the Strategy for Artificial Intelligence in Healthcare for India (SAHI) and BODH, a platform built by IIT Kanpur with the National Health Authority to test AI tools before wide use [13]. SAHI calls itself "a guiding and enabling framework", and a government summary calls it "recommendatory" [6, 7]. It names the data protection act as the legal basis for personal data and the ICMR guidelines as "sector-specific guidance" [6]. It recommends prospective validation for higher-risk tools, AI units in health institutions, "AI-ready" ethics committees, and monitoring that can lead to withdrawal [6].

### 3.4 Ann Arbor, 2021: a hospital tests a widely used model

Researchers at Michigan Medicine, a US academic health system, tested the proprietary Epic Sepsis Model on 38,455 hospital stays from December 2018 to October 2019 [8]. Its area under the curve, a summary accuracy score, was 0.63, against 0.76 to 0.83 reported by the developer. At the alert threshold studied, it missed 1,709 patients with sepsis (67%) while raising alerts in 18% of all stays. The authors wrote that its wide adoption "despite the lack of independent validation raises a fundamental concern" [8].

## 4. How practitioners handle it now

**Local testing comes before go-live.** ICMR calls it prudent to run "a 'pre-deployment testing' process at every new site" [1]. SAHI asks for validation "within the intended real world settings" [6].

**The test counts missed cases.** ICMR says validation compares local results with the developer's claims against a gold standard, and may include a way to report false negatives [1]. A 2023 to 2024 tuberculosis screening study in Chhattisgarh included only patients the AI flagged, so its authors could not measure sensitivity or specificity [14].

**A clinician signs off and can override the tool.** ICMR makes the health professional responsible for using AI and calls for an override on tools that can cause serious injury [1]. For an AI brain CT tool used in over 30 facilities, a government summary says "a radiologist signs-off on the reports" [7].

**Responsibility is written down before use.** ICMR says legal responsibility "needs to be defined before adopting it into clinical or public use", and its checklist asks for the names of those accountable [1]. SAHI ties liability to whether harm came from the developer, deployer, service provider or user [6].

**A licence is required and use is monitored.** CDSCO requires a licence for medical device software and asks makers to monitor performance and drift [4]. ICMR asks for a fallback if the tool fails, and SAHI links monitoring to re-validation or withdrawal [1, 6].

## 5. What to take from this

**For clinicians who use AI tools.** When the AI result and your reading differ, tell the patient both, as ICMR advises [1], and record both. Sign the final report yourself, as the brain CT radiologists do, and note in it that AI was used and why [1, 7].

**For hospital managers.** Before go-live, run the tool on recent local cases with a known diagnosis and compare its sensitivity, specificity or area under the curve with the maker's claimed figures. If the local result is below those figures, as in Michigan, keep the tool off until the gap is explained and the AI unit or ethics committee signs the decision [1, 6, 8].

**For ethics committees.** Approve an AI study only when the protocol contains three things: validation data kept separate from the training data and drawn from the population of intended use; the reference test for a sample of patients the AI marks negative, so missed cases can be counted; and the names of those accountable [1, 14].

## 6. Limits of this report

This report does not measure how far hospitals follow these documents. No ICMR press release was found, so the release month rests on two reports [2, 3]. The CDSCO draft did not open, and the final guidance has no printed date [4, 10]. SAHI was read in a copy hosted by ICTworks [6]. This report does not give start dates for data protection duties; the newest official source opened on them is from November 2025 [5]. The Michigan study covers one US health system and one model [8]. Other possibly relevant laws, such as clinical trial rules, were not reviewed. No AI tool was tested.

## References

[1] Indian Council of Medical Research, DHR-ICMR Artificial Intelligence Cell (2023). Ethical Guidelines for Application of Artificial Intelligence in Biomedical Research and Healthcare. ICMR, New Delhi. ISBN 978-93-5811-343-3. https://www.icmr.gov.in/icmrobject/custom_data/pdf/Ethical-guidelines/Ethical_Guidelines_AI_Healthcare_2023.pdf

[2] Deol, T. (20 March 2023). ICMR releases guidelines for artificial intelligence use in the health sector. Down To Earth. https://www.downtoearth.org.in/health/icmr-releases-guidelines-for-artificial-intelligence-use-in-the-health-sector-88338

[3] IndiaAI (22 March 2023). ICMR releases ethical guidelines for AI in biomedical research and healthcare. IndiaAI. https://indiaai.gov.in/news/icmr-releases-ethical-guidelines-for-ai-in-biomedical-research-and-healthcare

[4] Central Drugs Standard Control Organization, Medical Devices & IVD Division (2026). Guidance Document on Medical Device Software. Doc No. CDSCO/MD/GD/MDSW/01/2026. Ministry of Health and Family Welfare, Government of India. https://www.cdsco.gov.in/opencms/export/sites/CDSCO_WEB/Pdf-documents/Guidance-document-on-Medical-Device-Software-under-MDR-2017.pdf (no date printed in the document; accessed 2026-11-22)

[5] Press Information Bureau (17 November 2025). DPDP Rules, 2025 Notified: A Citizen-Centric Framework for Privacy Protection and Responsible Data Use [backgrounder]. https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf

[6] Ministry of Health and Family Welfare, Government of India (February 2026). Strategy for Artificial Intelligence in Healthcare for India (SAHI). Text read in the copy hosted by ICTworks: https://www.ictworks.org/wp-content/uploads/2026/02/India-Strategy-for-Artificial-Intelligence-in-Healthcare.pdf (the official page https://abdm.gov.in/sahi/ did not open on 2026-11-22)

[7] Press Information Bureau, PIB Research Unit (5 March 2026). Trust, Diversity and Inclusion: AI in Healthcare. https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/mar/doc202635810601.pdf

[8] Wong, A., Otles, E., Donnelly, J. P., et al. (2021). External Validation of a Widely Implemented Proprietary Sepsis Prediction Model in Hospitalized Patients. JAMA Internal Medicine, 181(8), published online 21 June 2021. https://doi.org/10.1001/jamainternmed.2021.2626 (text read at https://pmc.ncbi.nlm.nih.gov/articles/PMC8218233/)

[9] Indian Council of Medical Research. Ethical guidelines for application of Artificial Intelligence in Biomedical Research and Healthcare [guideline page, "Page Update on: 10/11/2025"]. https://www.icmr.gov.in/ethical-guidelines-for-application-of-artificial-intelligence-in-biomedical-research-and-healthcare (accessed 2026-11-22)

[10] IANS (22 October 2025). Industry bodies welcome CDSCO’s draft guidance on medical device software. IANS Live. https://ianslive.in/industry-bodies-welcome-cdscos-draft-guidance-on-medical-device-software--20251022172107

[11] BioSpectrum India (27 July 2026). CDSCO releases guidance document on medical device software. https://www.biospectrumindia.com/public/news/16/28210/cdsco-releases-guidance-document-on-medical-device-software.html

[12] Emergo by UL (30 July 2026). India CDSCO Finalizes Guidance on Medical Device Software. https://www.emergobyul.com/news/india-cdsco-finalizes-guidance-medical-device-software?linkId=987899634

[13] Press Information Bureau, Ministry of Health and Family Welfare (17 February 2026). Union Minister of Health and Family Welfare Shri Jagat Prakash Nadda Launches SAHI and BODH Initiatives to Strengthen Responsible Health AI Ecosystem at the India AI Impact Summit 2026. https://www.pib.gov.in/PressReleasePage.aspx?PRID=2229226&reg=3&lang=1

[14] Gupta, A., et al. (2026). Evaluating the Usefulness of Artificial Intelligence-based Chest X-Ray Screening in Improving Tuberculosis Detection Among the High-Risk Tribal Population of Chhattisgarh, India: A Prospective Multi-Centre Study. Open Forum Infectious Diseases, 13(1), ofaf780, published online 7 January 2026. https://doi.org/10.1093/ofid/ofaf780 (text read at https://pmc.ncbi.nlm.nih.gov/articles/PMC12810203/)

## How to cite

IAPQB (2026). ICMR's ethical guidelines for AI in healthcare: what India's 2023 guidelines ask of researchers, developers, clinicians and hospitals, and which rules bind. IAPQB Report No. 84. International AI Practice Qualification Board. https://iapqb.org/research/084-icmr-ai-healthcare-guidelines.html

## About this report

Prepared by IAPQB. Each fact comes from the sources listed, and each source was opened and checked on 22 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
