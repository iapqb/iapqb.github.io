# Checking a vendor's sepsis alert on local patients

**What two hospital studies found when they tested the Epic Sepsis Model against its maker's figures, and what changed afterwards**

IAPQB Report No. 76 · Case file · Published 5 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- In 2021, University of Michigan researchers found that the Epic Sepsis Model, used at hundreds of US hospitals, had an accuracy score (AUC) of 0.63 on their patients, against 0.76 to 0.83 in Epic's documentation, and missed 67% of sepsis cases [1, 2].
- Epic disputed the findings and later overhauled the model. A 2023 study said a forthcoming update recommends training it on local data before clinical use [3, 4, 5].
- At nine hospitals in one network, accuracy ranged from 0.55 to 0.73 [5]. A US rule of October 2026 removes, from 28 December 2026, the requirement that certified health record software support "model card" information [6, 7].
- Before switching on a vendor's alert, run it silently on the hospital's own recent patients, compare its accuracy and alert count at the planned threshold with the vendor's figures, and go live only after the clinical committee that owns the alert signs off on the local result.

## 1. A familiar situation

A ward nurse gets a page: a patient's sepsis score has crossed the alert line. The chart shows blood cultures ordered an hour ago and antibiotics started. It is her third sepsis page of the shift, and the first two patients did not have sepsis. Nobody on the ward knows how the alert, supplied with the electronic health record, performs on this hospital's patients.

## 2. Why the vendor's figure may not hold locally

An accuracy figure describes one group of patients. Epic built its sepsis model on 405,000 patient encounters at three health systems from 2013 to 2015, and its internal documentation reported an AUC of 0.76 to 0.83 [1]. The AUC measures how well a model ranks patients by risk: 0.5 is chance, and 1.0 is perfect [1]. Hospitals with different patients, testing habits or sepsis definitions can get different results. Across nine hospitals in one network, accuracy was lower where more patients had sepsis, other illnesses or cancer [5].

The practical question is whether an alert finds patients whom clinicians have not yet recognised. The US Food and Drug Administration (FDA) notes that when action is urgent, "automation bias increases" because there is too little time to weigh other information [8]. The model is proprietary, and "only limited information is publicly available about the model's performance", the Michigan authors wrote [1].

> **IAPQB view.** In both studies below, researchers found the gap between the vendor's figure and the local result by testing the model on their hospitals' patients with their own sepsis definition [1, 5]. Epic's later advice to train the model on each hospital's own data before clinical use agrees with this [5].

## 3. What happened

### 3.1 Michigan, 2021: lower accuracy than the vendor reported

Michigan Medicine had used the model's alerts on two units since 11 March 2019 [1]. University of Michigan researchers checked its scores for 38,455 hospital stays of 27,697 adults from December 2018 to October 2019; 2,552 stays (7%) involved sepsis. The model's AUC was 0.63 [1].

The hospital's operations committee had set the alert threshold at 6, within Epic's suggested range of 5 to 8. At that level the model flagged 33% of sepsis cases, missed 1,709 (67%) and alerted in 18% of stays; 12% of alerted stays were sepsis. It flagged 183 of the 2,552 sepsis patients (7%) who had not received timely antibiotics. Even if it alerted only once per patient, clinicians would need to evaluate 8 patients to find one who developed sepsis [1]. STAT reported that hundreds of hospitals had added the algorithm [2].

### 3.2 United States, 2021 to 2023: the vendor responds

Epic disputed the findings and said its customers could see how the model worked; a company blog post said clinicians had "transparency into how it works" [3, 4]. In October 2022, STAT reported that Epic had overhauled the algorithm [4]. A study published in April 2023 described a forthcoming update with "a recommendation for training on a hospital's own data before clinical use" and a new definition of when sepsis starts [5].

### 3.3 Nine US hospitals, 2023: one model, nine results

Washington University researchers in St Louis studied the model while it ran silently, hidden from clinicians, at nine BJC HealthCare hospitals from January 2020 to June 2022: 806,696 encounters [5]. Sepsis rates (Sepsis-3 criteria, with onset when clinicians ordered cultures or antibiotics) ranged from 4.1% to 12% by hospital in the letter's table. Accuracy (the C-statistic, the same measure as the AUC) ranged from 0.55 at the largest hospital to 0.73, which the authors called close to the developer's 0.76 to 0.83 [5].

### 3.4 United States, 2026: a transparency requirement is removed

The US certification criterion for "decision support interventions" in health record software lists "source attributes" for predictive tools, such as who did the external testing and how validity "is monitored over time" [9]. In October 2026, the Office of the National Coordinator for Health IT (ONC) issued the final HTI-5 rule, revising the criterion from 28 December 2026 [6, 7]. ONC's slides say it "Removes 'model card' requirements" and "Ends required source attribute support, access, and modification". Their reason: "There is no evidence of use or improved patient care from these requirements" [7].

## 4. How practitioners handle it now

**The model first runs silently on local patients, hospital by hospital.** The nine-hospital study did this and found accuracy from 0.55 to 0.73 within one network [5]. The README of Epic's open-source evaluation tool, seismometer, says standards need to be "used to test models on the local patient populations", and offers tools to keep monitoring performance [10].

**The local test states its outcome, onset time and threshold.** Both studies stated their sepsis definition and onset rule, and Michigan tested the threshold it used [1, 5]. The World Health Organization says that validating data externally and being clear about intended use "helps assure safety and facilitate regulation" [11].

**Teams count what an alert adds and costs, and record who set the threshold.** Michigan counted the sepsis patients the model flagged who had not received timely antibiotics, and the patients to evaluate for each true case. Its hospital operations committee selected the threshold [1].

**The FDA counts sepsis alarm software as a device function.** Its clinical decision support guidance of 29 January 2026 lists software that detects "a life-threatening condition, such as stroke or sepsis" and alerts a clinician as a device function, because it gives a specific diagnostic output, including an alarm that "supports time-critical decision-making" [8]. The guidance is nonbinding [8].

**Hospitals are encouraged to ask the vendor for the evidence.** In the HTI-5 rule, ONC encourages users of certified health IT to ask their developers for information such as training data, limitations, performance and known risks [6].

## 5. What to take from this

**For clinicians and nurses who receive the alerts.** For one month, note for each sepsis alert whether cultures or antibiotics had already been ordered when it fired, and send the tally to the committee that set the threshold, which decides whether the alert stays as set. At Michigan, only 7% of sepsis patients were both flagged and without timely antibiotics [1].

**For managers and the committee that switches alerts on.** Before go-live in each hospital, require a silent run on its recent admissions and a one-page comparison with the vendor's figures at the planned threshold: AUC, share of sepsis cases flagged, share of alerts that were sepsis, and alerts per 100 stays. If the local AUC is below the vendor's range, as at Michigan and all nine BJC hospitals, the alert stays off until the committee chair signs a decision on what changes first [1, 5].

**For procurement and informatics teams.** Before signing, require the vendor to state for each accuracy figure the hospitals and years behind it, its sepsis and onset definitions, and its results by site; the informatics lead then signs a comparison with local data. Epic's model was built on 2013 to 2015 data, and the update described in 2023 includes a new onset definition [1, 5].

## 6. Limits of this report

Both studies come from US health systems and tested the model before Epic's update. No independent test of the updated version was among the sources opened, and a 2024 NEJM AI study of sepsis models before treatment could not be opened. Epic's 2021 statements come from STAT, read up to its paywalls, and Fierce Healthcare. Figures from the 2021 study are as corrected in August 2021, when the number needed to evaluate changed from 15 to 8 [12]. The nine-hospital letter's text gives 4.8% as the lowest sepsis rate. This report does not say whether any product needs FDA authorisation.

## References

[1] Wong, A., Otles, E., Donnelly, J. P., et al. (2021). External Validation of a Widely Implemented Proprietary Sepsis Prediction Model in Hospitalized Patients. JAMA Internal Medicine, 181(8), 1065-1070 (published online 21 June 2021; figures as corrected, see [12]). https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/2781307

[2] Ross, C. (21 June 2021). A popular algorithm to predict sepsis misses most cases and sends frequent false alarms, study finds. STAT. https://www.statnews.com/2021/06/21/epic-sepsis-prediction-tool/

[3] Fierce Healthcare [byline and date not shown in the page text read]. Epic's widely used sepsis prediction model falls short among Michigan Medicine patients. https://www.fiercehealthcare.com/tech/epic-s-widely-used-sepsis-prediction-model-falls-short-among-michigan-medicine-patients (accessed 2026-11-22)

[4] Ross, C. (24 October 2022). Epic's overhaul of a flawed algorithm shows why AI oversight is a life-or-death issue. STAT. https://www.statnews.com/2022/10/24/epic-overhaul-of-a-flawed-algorithm/

[5] Lyons, P. G., Hofford, M. R., Yu, S. C., Michelson, A. P., Payne, P. R. O., Hough, C. L., & Singh, K. (2023). Factors Associated With Variability in the Performance of a Proprietary Sepsis Prediction Model Across 9 Networked Hospitals in the US. JAMA Internal Medicine, 183(6), 611-612 (research letter, published online 3 April 2023). https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/2803492

[6] Office of the National Coordinator for Health Information Technology, Department of Health and Human Services (28 October 2026). Health Data, Technology, and Interoperability: ONC Deregulatory Actions To Unleash Prosperity. Final rule, Federal Register, 91 FR 67916, document 2026-21943 (DATES; section III.A.2.e, Decision Support Interventions). https://www.govinfo.gov/content/pkg/FR-2026-10-28/pdf/2026-21943.pdf

[7] Office of the National Coordinator for Health Information Technology (29 October 2026). Health Data, Technology, and Interoperability: ONC Deregulatory Actions to Unleash Prosperity (HTI-5) Final Rule [information session slides, "Decision Support Interventions" slide]. HealthIT.gov. https://healthit.gov/wp-content/uploads/2026/10/HTI-5_Final_Rule_info-session_10_29-2026_508.pdf

[8] U.S. Food and Drug Administration (29 January 2026). Clinical Decision Support Software Guidance for Industry and Food and Drug Administration Staff. Section IV (Criterion 4) and section V.C, example 11. https://www.fda.gov/media/109618/download

[9] Office of the National Coordinator for Health Information Technology. Decision support interventions [§ 170.315(b)(11) test method page; page last updated 28 May 2026]. HealthIT.gov. https://www.healthit.gov/test-method/decision-support-interventions (accessed 2026-11-22)

[10] Epic Systems Corporation (epic-open-source). seismometer [repository README]. GitHub. https://github.com/epic-open-source/seismometer (accessed 2026-11-22)

[11] World Health Organization (19 October 2023). WHO outlines considerations for regulation of artificial intelligence for health [news release]. https://www.who.int/news/item/19-10-2023-who-outlines-considerations-for-regulation-of-artificial-intelligence-for-health

[12] JAMA Internal Medicine (August 2021). Errors in Table 2 and Results [correction notice]. JAMA Internal Medicine, 181(8), 1144. https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/2782514

## How to cite

IAPQB (2026). Checking a vendor's sepsis alert on local patients: what two hospital studies found when they tested the Epic Sepsis Model against its maker's figures, and what changed afterwards. IAPQB Report No. 76. International AI Practice Qualification Board. https://iapqb.org/research/076-epic-sepsis-model.html

## About this report

Prepared by IAPQB. Each fact comes from the sources listed, and each source was opened and checked on 22 and 23 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
