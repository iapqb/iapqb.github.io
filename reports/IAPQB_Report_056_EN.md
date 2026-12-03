# What India's central bank has asked of lenders that use AI

**The RBI's FREE-AI recommendations for banks and lenders, and how far they bind in November 2026**

IAPQB Report No. 56 · Rule explainer · Published 3 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- In August 2025 the Reserve Bank of India (RBI) published its FREE-AI committee report: seven principles, called Sutras, and 26 recommendations under six pillars [1, 2].
- For banks and other regulated lenders, it recommends a board-approved AI policy, a model inventory, validation and monitoring, telling customers when they deal with AI, and complaint routes that reach a human [1].
- These recommendations do not bind lenders by themselves. A June 2026 RBI draft on model risk covers several of the same controls, and this report found no final version by 22 November 2026 [3, 4, 5, 6].
- Before an AI model goes live, check that it has an inventory entry, a risk tier and a validation report, and send high-risk models to the board's risk committee first [1, 5, 6].

## 1. A familiar situation

A credit risk manager at an Indian non-bank lender must approve a scoring model from a fintech partner. Before signing, the manager wants to know who answers if the model treats some borrowers unfairly, what a rejected applicant will be told, and whether any RBI rule settles this.

## 2. Why responsibility blurs

A lending model can decide who gets credit and at what price. It learns from past data, can drift, and can be hard to explain. When a bought-in model treats some customers unfairly, the vendor, the data team and the business line can each point to the others. In a 2025 RBI survey, only 20.80% (127) of 612 surveyed entities were using or developing AI systems. Only one-third of respondents, mainly large public sector and private banks, reported some board-level framework for AI oversight [1, sections 3.3.2 and 3.3.11].

The committee's task was "to recommend a framework" [1]; binding rules come through the RBI's own directions. The FREE-AI recommendations name who should act and when, such as "[REs, Medium term]", and Recommendation 6 says "The RBI may consider issuing consolidated AI Guidance" [1]. In June 2026 the RBI issued a separate draft for comment, citing the report as background [3].

> **IAPQB view.** The controls in the FREE-AI report overlap closely with those in the Massachusetts settlement below: a written AI policy, clear accountability, a model inventory and regular testing. In India in November 2026 they were still advice and a draft. In Massachusetts they bound one lender through a settlement under existing consumer protection and fair lending law, agreed while the lender denied the allegations [1, 3, 7, 8].

## 3. What happened

### 3.1 Mumbai, 2025: an RBI committee publishes 26 recommendations

The RBI set up the committee on 26 December 2024 and published its report on 13 August 2025 [2]. Its six pillars are Infrastructure, Policy and Capacity, to enable innovation, and Governance, Protection and Assurance, to reduce risk [1].

Recommendation 14 says regulated entities (REs) "should establish a board-approved AI policy" covering governance structure and accountability [1]. Recommendation 16 asks for model governance across the whole AI model life cycle: documentation, validation, ongoing monitoring and checks for drift [1]. REs should keep a model inventory, and "Any errant model behaviour or incidents must be formally recorded and reported through appropriate channels" [1, para 4.4.48].

The consumer protection text behind Recommendation 18 says "Consumers must be explicitly informed whenever they are interacting with AI systems". They must have effective means of grievance redressal and should be able to escalate AI-related issues to human representatives [1, paras 4.4.54 and 4.4.55]. Recommendation 8 says REs "must continue to remain liable for any loss suffered by customers" [1].

### 3.2 Mumbai, 2026: the RBI drafts guidance on model risk

On 24 June 2026 the RBI released a draft "Guidance on Regulatory Principles for Model Risk Management" for comment until 24 July 2026. It covers all models at banks, NBFCs and other regulated entities, including third-party and AI or machine learning models [3, 4].

Business Standard and Business Today report what the draft would require. The board would approve a model risk framework, and its risk management committee would review high-risk models before deployment. Models would be classified by risk, with the classification reviewed at least once a year, and AI-driven decisions would need human oversight. Customer-facing AI would have to tell users they are dealing with AI and offer a switch to a human [5, 6]. As of 22 November 2026 the RBI pages still show a draft, and this report found no final version [3, 4].

### 3.3 Massachusetts, 2025: a student lender agrees to AI controls

On 10 July 2025 the Massachusetts Attorney General announced a $2.5 million settlement with the student loan company Earnest Operations LLC. The office alleged that Earnest's models used a "Cohort Default Rate" variable, an average default rate linked to each school, which penalised Black and Hispanic applicants more often than White applicants. It also alleged an automatic "Knockout Rule" based on immigration status, a failure to test the models for disparate impact, and inaccurate adverse action notices [7]. Earnest denied the allegations [8].

Under the settlement, Earnest must set up an internal algorithmic oversight team and keep written AI policies. It must inventory its underwriting models and test them for fair lending at least once a year. Its policies must ensure interpretable underwriting models and specific, accurate reasons in adverse action notices. It must drop the Cohort Default Rate variable and the knockout rule, and report to the Attorney General every year for three years [7, 8].

## 4. How practitioners handle it now

**The board approves the AI policy, and a named body oversees models.** FREE-AI recommends a board-approved AI policy [1]. The RBI draft would add review of high-risk models by the board's risk committee before launch [5, 6]. Earnest must run an internal algorithmic oversight team [8].

**Every model is listed and given a risk tier.** FREE-AI recommends a model inventory and low, medium and high risk classes for AI use cases [1, paras 4.4.44 and 4.4.48]. The RBI draft would have risk classifications reviewed at least once a year [5, 6]. Earnest must inventory its underwriting models at least once a year [8].

**Models are tested before use and checked after.** FREE-AI asks for validation, periodic testing, drift monitoring and a record of incidents [1, para 4.4.48]. Earnest must test its underwriting models for fair lending every year [8].

**Customers are told about AI, given reasons and offered a person.** FREE-AI and the RBI draft both call for AI disclosure and a route to a human [1, 5, 6]. Earnest's policies must ensure interpretable underwriting models and specific, accurate decline reasons [8].

**Bought-in models stay the lender's responsibility.** The RBI draft covers third-party models [3]. RBI outsourcing directions for NBFCs, in force since 28 November 2025, already say outsourcing "does not diminish its obligations", and that the board and senior management "have the ultimate responsibility for the outsourced activity" [9].

## 5. What to take from this

**For staff who use AI in lending or customer service.** Before a decline or pricing notice based on a model goes out, compare the reasons in the notice with the reasons the model recorded for that application. If they differ, hold the notice and pass the file to the credit manager, who signs off the corrected reason. The Earnest settlement requires policies ensuring specific, accurate reasons in decline notices [8].

**For managers and model owners.** At the go-live step, compare the model with the inventory: it needs an entry signed by the model owner, a risk tier and a validation report. A high-risk model waits until the board's risk management committee has reviewed the validation report, as the RBI draft proposes [5, 6].

**For boards and compliance officers.** List the FREE-AI recommendations that apply to the firm and mark each binding (in an RBI direction), proposed (in the June 2026 draft) or advisory (only in the report). At each board risk committee meeting, compare the list with the RBI's latest notifications and minute a decision on each advisory item [1, 3].

## 6. Limits of this report

The full report PDF could not be opened; the report was read on the RBI's web page [1]. The draft guidance could not be opened either: its scope and dates come from the RBI [3, 4], and its contents from two news outlets, one of them partly citing The Economic Times [5, 6]. Status was checked up to 22 November 2026, and a later or missed RBI instruction would change it. The Massachusetts case is a settlement under US law, and no court ruled on the facts. AI rules of other Indian financial regulators are not covered.

## References

[1] Reserve Bank of India (13 August 2025). FREE-AI Committee Report - Framework for Responsible and Ethical Enablement of Artificial Intelligence. https://rbi.org.in/Scripts/PublicationReportDetails.aspx?ID=1306 (report text as shown on this page; the PDF version at https://rbidocs.rbi.org.in/rdocs/PublicationReport/Pdfs/FREEAIR130820250A24FF2D4578453F824C72ED9F5D5851.PDF could not be opened)

[2] Reserve Bank of India (13 August 2025). Report of the Committee to develop a Framework for Responsible and Ethical Enablement of Artificial Intelligence (FREE-AI) in the Financial Sector. Press Release 2025-2026/902. https://rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=61018

[3] Reserve Bank of India (24 June 2026). RBI issues draft ‘Guidance on Regulatory Principles for Model Risk Management’. Press Release 2026-2027/528. https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=63006

[4] Reserve Bank of India (24 June 2026). RBI invites public comments on the draft ‘Guidance on Regulatory Principles for Model Risk Management, 2026’ [Connect 2 Regulate page]. https://m.rbi.org.in/scripts/Bs_Connect2RegulateDetails.aspx?prid=487 (accessed 2026-11-22)

[5] Jain, A. (24 June 2026). RBI sets compliance blueprint for AI-driven finance under draft framework. Business Standard. https://www.business-standard.com/finance/news/rbi-propose-norms-to-manage-ai-ml-related-risks-for-regulated-entities-126062401168_1.html

[6] Business Today Desk (25 June 2026). RBI wants banks to have an AI ‘kill switch’: Here’s what it means for customers. Business Today. https://www.businesstoday.in/industry/banks/story/rbi-wants-banks-to-have-an-ai-kill-switch-heres-what-it-means-for-customers-539193-2026-06-25

[7] Massachusetts Office of the Attorney General (10 July 2025). AG Campbell Announces $2.5 Million Settlement With Student Loan Lender For Unlawful Practices Through AI Use, Other Consumer Protection Violations. https://www.mass.gov/news/ag-campbell-announces-25-million-settlement-with-student-loan-lender-for-unlawful-practices-through-ai-use-other-consumer-protection-violations

[8] Massachusetts Office of the Attorney General. [Assurance of Discontinuance with Earnest Operations LLC under G.L. c. 93A, filed in the Massachusetts Superior Court; the published copy shows no filing date]. https://www.mass.gov/doc/earnest-aod/download (accessed 2026-11-22)

[9] Reserve Bank of India (28 November 2025). Reserve Bank of India (Non-Banking Financial Companies - Managing Risks in Outsourcing) Directions, 2025. RBI/DOR/2025-26/363. https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=12941

## How to cite

IAPQB (2026). What India's central bank has asked of lenders that use AI: the RBI's FREE-AI recommendations for banks and lenders, and how far they bind in November 2026. IAPQB Report No. 56. International AI Practice Qualification Board. https://iapqb.org/research/056-rbi-free-ai-framework.html

## About this report

Prepared by IAPQB. Each fact comes from the sources listed, and each source was opened and checked on 22 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
