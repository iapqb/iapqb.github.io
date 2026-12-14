# When clinicians lean on AI

**What studies in mammography, hospital medicine and colonoscopy found, and how the human check is kept and measured**

IAPQB Report No. 102 · Research digest · Published 14 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- In an experiment published in 2023 with a purported AI system, radiologists rated mammograms correctly less often when its suggestion was wrong: 19.8% against 79.7% for inexperienced readers, 45.5% against 82.3% for very experienced ones [1].
- In a US trial published in 2023 with 457 hospital clinicians, AI predictions biased on purpose lowered diagnostic accuracy by 11.3 percentage points, and explanations did not remove the harm [2].
- At four Polish endoscopy centres, adenomas were found in 28.4% of colonoscopies without AI before AI tools arrived and 22.4% after; the authors say AI exposure "might reduce" detection [3].
- Compare each clinician's results on work done without AI with that clinician's results from before AI arrived, at fixed intervals, and have a named lead review any fall [3].

## 1. A familiar situation

A radiologist works through a list of screening mammograms. Beside each image the software suggests a category, which usually matches what the radiologist sees, so looking twice starts to feel unnecessary. Then one suggestion is too low. Weeks later the software is down, and the radiologist reads alone for the first time in months.

## 2. Why it happens

The US Food and Drug Administration (FDA) defines automation bias as "the propensity of humans to over-rely on a suggestion from an automated system". People may follow wrong advice, or fail to act because no prompt came, and the effect grows when a decision is urgent [4]. Five radiology societies wrote in 2024 that when AI is right most of the time, radiologists "may stop verifying the outputs" [5].

The same societies warned that relying on a tool may lead to de-skilling, which matters when the tool fails and the task must be done by hand [5]. Both risks lie in the person and the tool together, so a tool's own accuracy figures cannot show them. Principles agreed in 2021 by the FDA, Health Canada and the UK's medicines regulator stress "the performance of the Human-AI team" [6].

> **IAPQB view.** In each study below, the effect showed only because the design built in a comparison: suggestions that were wrong on purpose, cases read without AI first, and colonoscopies still done without AI. Routine use produces none of these comparisons unless a service plans for them.

## 3. Three studies

### 3.1 Cologne, 2023: radiologists followed wrong suggestions

Researchers from University Hospital Cologne and four other German and Dutch institutions reported a prospective experiment in Radiology in May 2023 [1]. Twenty-seven radiologists gave a BI-RADS category for each of 50 mammograms, helped by a purported AI system. Its suggestion was correct for the first 10 cases and wrong for 12 of the next 40 [1].

With a correct suggestion, readers were right on 79.7% to 82.3% of mammograms on average. With a wrong one, inexperienced readers were right on 19.8%, moderately experienced readers on 24.8%, and very experienced readers on 45.5% [1]. The authors concluded that readers at all three levels "are prone to automation bias" [1]. The radiology societies cite it when discussing human-computer bias [5].

### 3.2 United States, 2023: biased advice lowered accuracy

A randomised clinical vignette survey study in JAMA ran from April 2022 to January 2023 with hospitalist physicians, nurse practitioners and physician assistants in 13 US states [2]. Clinicians judged the cause of acute respiratory failure in written cases with chest X-rays. Two cases without AI set a baseline. Six more came with AI predictions; clinicians were randomised to see them with or without image-based explanations. Three came from systematically biased models, such as one predicting a high likelihood of pneumonia in patients aged 80 or older [2].

Among the 457 clinicians who completed at least one case, baseline accuracy was 73.0%. Standard AI raised it by 2.9 percentage points (4.4 with explanations). Biased AI lowered it by 11.3 points, or by 9.1 with explanations; the gap between the two was not statistically significant [2]. The authors note that a web-based survey "is inherently different from the clinical setting", and suggest training on the limits of AI and testing models in subgroups [2].

### 3.3 Poland, 2025: lower detection in colonoscopies done without AI

A retrospective, observational study in The Lancet Gastroenterology & Hepatology (online 12 August 2025) asked how endoscopists who regularly used AI performed without it [3]. Four Polish endoscopy centres in the ACCEPT trial introduced AI tools for polyp detection at the end of 2021, after which colonoscopies were randomly assigned to AI or no AI by examination date. The study compared colonoscopies without AI in the three months before and after [3].

Between 8 September 2021 and 9 March 2022, 1,443 patients had a colonoscopy without AI: 795 before and 648 after. The adenoma detection rate, the main outcome, fell from 28.4% (226 of 795) to 22.4% (145 of 648), an absolute difference of -6.0% (95% CI -10.5 to -1.6) [3]. In multivariable analysis, exposure to AI remained an independent factor (odds ratio 0.69, 95% CI 0.53 to 0.89). The authors wrote that continuous exposure to AI "might reduce" detection, "suggesting a negative effect on endoscopist behaviour" [3].

## 4. How practitioners handle it now

**EU law writes automation bias into the rules.** The EU AI Act requires high-risk AI systems to let their overseers "remain aware of the possible tendency of automatically relying or over-relying on the output" (Article 14(4)(b)), and deployers to give oversight to people with "the necessary competence, training and authority" (Article 26(2)) [7]. AI that is a medical device, or a safety component of one, is high-risk when the device needs third-party conformity assessment [7]. Under the AI Omnibus, Regulation (EU) 2026/1744, in force since 27 July 2026, these rules apply to such products from 2 August 2028 [8, 9].

**The FDA takes automation bias into account, and device regulators ask for the human and the tool to be tested together.** The FDA's clinical decision support guidance of 29 January 2026 weighs automation level and urgency when judging whether clinicians can check a recommendation's basis and not "rely primarily" on it. Image-analysis software, including computer-aided detection, remains a regulated device [4]. The 2021 principles ask that test plans consider "use by the Human-AI team" and that deployed models be monitored [6], and the International Medical Device Regulators Forum released a final document building on them in January 2025 [10].

**Radiology societies ask for training on failure cases and for measuring the combined result.** They recommend continuous education on AI's capabilities and limits, training on scenarios "where AI assistance may falter", measuring radiologist and AI accuracy together with feedback, and re-evaluating every AI model in clinical use at least yearly [5]. In the JAMA trial, AI explanations did not help clinicians recognise biased models [2].

**These studies measured clinicians on work done without AI, or with planted errors.** In Poland, AI was assigned by date, so endoscopists who used AI also worked without it [3]. The JAMA trial measured each clinician without AI first [2], and the Cologne experiment planted wrong suggestions [1].

## 5. What to take from this

**For clinicians who use AI tools.** Write down your own reading, such as the BI-RADS category, before you open the AI suggestion. If the two differ, look at the image again, and record both readings and your final choice in the report you sign. Even very experienced readers in the Cologne experiment were often misled [1].

**For heads of department and quality leads.** Every three months, compare each clinician's results on work done without AI, such as an endoscopist's adenoma detection rate, with the same clinician's figure from before the tool arrived. If it has fallen, the clinical lead reviews it with the clinician and records a decision before AI use continues unchanged. In Poland, this comparison, pooled across four centres, showed the fall [3].

**For training programmes and employers.** Before a trainee reports with AI support unsupervised, give a test set with some suggestions wrong on purpose, as the Cologne experiment did for 12 of 40 cases, and record how often the trainee follows them [1]. The programme director signs off the result. Inexperienced readers were misled most [1].

## 6. Limits of this report

The studies used a purported AI system in an experiment, written cases in an online survey, and a before-and-after comparison in one country; none measured patients' health outcomes. For the mammography and colonoscopy studies only the PubMed abstracts could be opened, so the papers' own discussion of limits was not checked [1, 3]. A November 2025 correction to the colonoscopy paper did not open; the figures here follow the PubMed abstract [3]. Editorials and letters on the papers were not reviewed. FDA guidance is nonbinding [4].

## References

[1] Dratsch, T., Chen, X., Rezazade Mehrizi, M., et al. (2023). Automation Bias in Mammography: The Impact of Artificial Intelligence BI-RADS Suggestions on Reader Performance. Radiology, 307(4), e222176. https://doi.org/10.1148/radiol.222176 (the journal page did not open; abstract read in the PubMed record: https://pubmed.ncbi.nlm.nih.gov/37129490/)

[2] Jabbour, S., Fouhey, D., Shepard, S., et al. (19 December 2023). Measuring the Impact of AI in the Diagnosis of Hospitalized Patients: A Randomized Clinical Vignette Survey Study. JAMA, 330(23), 2275-2284. https://doi.org/10.1001/jama.2023.22295 (full text read in PubMed Central: https://pmc.ncbi.nlm.nih.gov/articles/10731487)

[3] Budzyń, K., Romańczyk, M., Kitala, D., et al. (2025). Endoscopist deskilling risk after exposure to artificial intelligence in colonoscopy: a multicentre, observational study. The Lancet Gastroenterology & Hepatology, 10(10), 896-903; published online 12 August 2025. https://doi.org/10.1016/S2468-1253(25)00133-5 (the journal page did not open; abstract read in the PubMed record: https://pubmed.ncbi.nlm.nih.gov/40816301/). Correction published online 11 September 2025, in 10(11), e12 (November 2025): https://doi.org/10.1016/S2468-1253(25)00294-8 (record seen; text not opened)

[4] U.S. Food and Drug Administration (29 January 2026). Clinical Decision Support Software: Guidance for Industry and Food and Drug Administration Staff. https://www.fda.gov/media/109618/download (guidance page: https://www.fda.gov/regulatory-information/search-fda-guidance-documents/clinical-decision-support-software)

[5] Brady, A. P., Allen, B., Chong, J., et al. (22 January 2024). Developing, purchasing, implementing and monitoring AI tools in radiology: practical considerations. A multi-society statement from the ACR, CAR, ESR, RANZCR & RSNA. Insights into Imaging, 15, 16. https://doi.org/10.1186/s13244-023-01541-3 (full text read in PubMed Central, PMC10800328)

[6] U.S. Food and Drug Administration, Health Canada and Medicines and Healthcare products Regulatory Agency (October 2021). Good Machine Learning Practice for Medical Device Development: Guiding Principles. https://www.fda.gov/media/153486/download

[7] European Parliament and Council of the European Union (13 June 2024). Regulation (EU) 2024/1689 of the European Parliament and of the Council of 13 June 2024 laying down harmonised rules on artificial intelligence and amending Regulations (EC) No 300/2008, (EU) No 167/2013, (EU) No 168/2013, (EU) 2018/858, (EU) 2018/1139 and (EU) 2019/2144 and Directives 2014/90/EU, (EU) 2016/797 and (EU) 2020/1828 (Artificial Intelligence Act). Official Journal of the European Union. https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32024R1689

[8] European Parliament and Council of the European Union (8 July 2026). Regulation (EU) 2026/1744 of the European Parliament and of the Council of 8 July 2026 amending Regulations (EU) 2024/1689, (EU) 2018/1139 and (EU) 2023/1230 as regards the simplification of the implementation of harmonised rules on artificial intelligence (Digital Omnibus on AI). Official Journal of the European Union, published 24 July 2026. https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202601744

[9] European Commission. AI Act [policy page, Shaping Europe's digital future; last update 19 October 2026]. https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai (accessed 2026-11-22)

[10] U.S. Food and Drug Administration. Good Machine Learning Practice for Medical Device Development: Guiding Principles [page on the IMDRF final document of January 2025; content current as of 19 December 2025]. https://www.fda.gov/medical-devices/artificial-intelligence-enabled-medical-devices/good-machine-learning-practice-medical-device-development-guiding-principles (accessed 2026-11-22)

## How to cite

IAPQB (2026). When clinicians lean on AI: what studies in mammography, hospital medicine and colonoscopy found, and how the human check is kept and measured. IAPQB Report No. 102. International AI Practice Qualification Board. https://iapqb.org/research/102-clinicians-over-reliance-ai.html

## About this report

Prepared by IAPQB. Each figure comes from the sources listed, and each source was opened and checked on 22 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
