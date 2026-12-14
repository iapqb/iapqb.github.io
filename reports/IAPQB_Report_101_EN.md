# The UK's new rules on automated decisions

**What changed on 5 February 2026, and what courts and the regulator look for in human review**

IAPQB Report No. 101 · Rule explainer · Published 14 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- Since 5 February 2026, UK law allows significant decisions about people to be solely automated in more situations, with four safeguards: information, a chance to make representations, human intervention and a way to contest the decision [1, 2, 3].
- In draft guidance, the Information Commissioner's Office (ICO) says meaningful human involvement needs a reviewer with authority to change the decision, acting before it is applied, every time [4, 5].
- Courts and the regulator have looked at practice: a credit score counted as the decision when the lender drew strongly on it [6], refusing to fix a known fault in an automated benefit calculation was irrational [7], and some AI hiring tools had informal human review, typically by untrained staff [8].
- Before an automated score is applied to a person, check that the reviewer can see the data behind it and can change the result; if not, treat the decision as solely automated and provide the four safeguards.

## 1. A familiar situation

A recruitment coordinator must approve two lists before noon: 300 applicants for warehouse jobs that a screening tool has scored and split into "progress" and "reject". She can see the scores. She cannot see the answers behind them, and nobody has said whether she may move anyone between the lists. The privacy notice says that a person makes every hiring decision.

## 2. Why it happens

Until 5 February 2026, Article 22 of the UK GDPR gave people "the right not to be subject to solely automated decisions" with legal or similarly significant effects, except for contract, law or explicit consent [9]. On that date, section 80 of the Data (Use and Access) Act 2025, law since 19 June 2025, replaced it with Articles 22A to 22D [1, 2, 10]. Earlier decisions under the old safeguards keep them [2]. The government calls the result "a more permissive framework" [3].

A decision is solely automated "if there is no meaningful human involvement in the taking of the decision" [1]. Such decisions with significant effects are now allowed with the four safeguards in Article 22C. Those based on special category data, such as health data, also need explicit consent, or a contract or legal ground with a substantial public interest condition. No such decision may rely on the "recognised legitimate interest" lawful basis [1, 4, 11].

The human step therefore decides which rules apply: a decision with meaningful human involvement "is not solely automated", even when its effects are significant [12]. The ICO warns against thinking "the ADM provisions do not apply when they actually do" [13].

> **IAPQB view.** In each case below, an automated output shaped decisions about people while the organisation pointed elsewhere: a department to the needs of its automated system, a credit agency to the lenders using its score, AI providers to the recruiters using their tools [6, 7, 8]. The court or the regulator looked at practice: whether the software could be changed, whether lenders relied on the score, whether reviewers were trained.

## 3. Three cases

### 3.1 London, 2020: a calculator the department would not change

For four working claimants on Universal Credit, a benefit assessed monthly, a payday on a weekend or bank holiday came early, so one period held two salaries and the next none [7, paras 2, 60]. One claimant's award swung between about £480 and over £900, and each time the claimants lost a work allowance for good [7, paras 52, 60 to 61]. Counsel for the Secretary of State said the system "is intended to be automated", and the department's evidence put a manual fix at about 1.5 hours per claimant [7, paras 39, 78]. On 22 June 2020 the Court of Appeal found the refusal to solve "this very specific problem" irrational [7, para 107]. Lady Justice Rose wrote: "I cannot accept that the programme cannot be modified" [7, para 82].

### 3.2 Luxembourg, 2023: when the score is the decision

A person was refused a loan after SCHUFA, a German credit information agency, sent the lender negative information. SCHUFA withheld the factors and their weighting as trade secrets and said its partners made the actual decisions [6, paras 15 to 16]. On 7 December 2023 the Court of Justice of the European Union held that, under the EU GDPR, producing the score is itself automated decision-making when the lender "draws strongly" on it [6, 14]. A narrower reading would risk "a lacuna in legal protection" [6, para 61].

### 3.3 United Kingdom, 2024: human review in AI hiring tools

In audits agreed with developers and providers of AI hiring tools, from August 2023 to May 2024, the ICO made 296 recommendations, all accepted or partly accepted [8]. Where human review was informal, staff "were typically not trained" and reviews were inconsistent. One provider relied on recruiters to flag poor matches without telling them or giving them a way to report errors [8]. The ICO advised recruiters not to make automated decisions from fit scores with tools not designed for that, and to offer "a simple way" to challenge automated decisions [8].

## 4. How practitioners handle it now

**The human step is defined and recorded for each decision.** The ICO's draft guidance says the reviewer should act before the decision is applied, have "discretion and authority to alter the decision", understand the system and weigh the relevant data, every time, and that "ad hoc spot-checking isn't sufficient". Organisations should record how the human was involved [4].

**Reviewers get the full file.** When a person asks for human intervention, the reviewer should see "all relevant data and original facts" the system used, weigh the person's new evidence, and be trained on the system's limits and on bias [12].

**People get a reason they can use.** Organisations must give "a concise explanation for the rationale behind the decision" [12]. In 2025 the EU Court of Justice said a person refused a EUR 10 monthly phone contract after an automated credit check could ask for "the procedure and principles actually applied". A complex formula is not enough; trade secrets go to the regulator or court to weigh [15, paras 16, 58 to 59, 74 to 76].

**Challenges are easy to make, and their results are counted.** The Act requires ways to make representations, obtain human intervention and contest the decision [1]. The ICO says the contest process "doesn't have to be complicated", and that frequent changes on review "may indicate issues" with the system [12].

## 5. What to take from this

**For staff who review automated results.** At the approval step, compare the score with the person's own record and anything they have sent in [12]. If the screen shows only a score, or the reviewer cannot change the result, record this and pass the case to the process owner, who decides whether the four safeguards apply [4].

**For managers who own an automated process.** Each month, compare the number of challenged decisions that reviewers changed with the number they upheld [12]. Some audited AI providers already tracked how many AI grades recruiters changed [8]. If the share changed rises, the process owner signs off a fix to the rule, data or model before the next cycle [12].

**For employers and service providers that buy AI tools.** Before signing, compare what the provider says the tool is designed for with how staff will use it [8]. If staff will progress or reject people on its scores alone, the decision is likely to be solely automated, and the data protection lead signs off the launch only when the four safeguards and a usable explanation are ready [1, 4, 15]. The ICO's six procurement questions can serve as the checklist [16].

## 6. Limits of this report

None of the cases was decided under the new rules. The Universal Credit case turned on public law and its own circumstances [7, para 116], the ICO audit applied the old UK rules, and the EU rulings interpret the EU GDPR; UK courts may read the UK rules differently. The ICO guidance is still a draft [5] and may change after its consultation, which closed on 29 May 2026 [17]. On 22 November 2026, legislation.gov.uk showed no outstanding changes to section 80 or Article 22C [1, 18]. This report did not check for regulations under Article 22D [1] and does not cover law enforcement processing.

## References

[1] UK Parliament (19 June 2025). Data (Use and Access) Act 2025, c. 18, section 80: Automated decision-making. legislation.gov.uk (revised version). https://www.legislation.gov.uk/ukpga/2025/18/section/80 (accessed 2026-11-22)

[2] The Data (Use and Access) Act 2025 (Commencement No. 6 and Transitional and Saving Provisions) Regulations 2026, SI 2026/82 (C. 10), made 29 January 2026. legislation.gov.uk. https://www.legislation.gov.uk/uksi/2026/82/made

[3] Department for Digital, Culture, Media and Sport and Department for Science, Innovation and Technology (27 June 2025). Data (Use and Access) Act 2025: data protection and privacy changes. GOV.UK. https://www.gov.uk/guidance/data-use-and-access-act-2025-data-protection-and-privacy-changes

[4] Information Commissioner's Office (draft guidance, latest update 31 March 2026). What does the UK GDPR say about ADM? https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/automated-decision-making/what-does-the-uk-gdpr-say-about-adm/ (accessed 2026-11-22)

[5] Information Commissioner's Office (draft guidance, latest update 31 March 2026). Automated decision-making, including profiling. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/automated-decision-making/ (accessed 2026-11-22)

[6] Court of Justice of the European Union (7 December 2023). Judgment of the Court (First Chamber) of 7 December 2023. OQ v Land Hessen. Request for a preliminary ruling from the Verwaltungsgericht Wiesbaden. Case C-634/21. EUR-Lex. https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:62021CJ0634

[7] Secretary of State for Work And Pensions v Johnson & Ors [2020] EWCA Civ 778, Court of Appeal (Civil Division), 22 June 2020. The National Archives, Find Case Law. https://caselaw.nationalarchives.gov.uk/ewca/civ/2020/778

[8] Information Commissioner's Office (November 2024). AI tools in recruitment. Audit outcomes report. https://ico.org.uk/media2/migrated/4031620/ai-in-recruitment-outcomes-report.pdf

[9] Information Commissioner's Office (17 October 2022). Automated decision-making and profiling, version 1.1.9 [previous guidance, kept online as a PDF until the updated guidance is final]. https://ico.org.uk/media2/bibhz1gs/existing-guidance-automated-decision-making-and-profiling.pdf

[10] Department for Business, Innovation, Science and Trade and Department for Science, Innovation and Technology (25 July 2025, last updated 12 October 2026). Data Use and Access Act 2025: plans for commencement. GOV.UK. https://www.gov.uk/guidance/data-use-and-access-act-2025-plans-for-commencement

[11] Information Commissioner's Office (draft guidance, latest update 31 March 2026). When can we use special category data in our ADM? https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/automated-decision-making/when-can-we-use-special-category-data-in-our-adm/ (accessed 2026-11-22)

[12] Information Commissioner's Office (draft guidance, latest update 31 March 2026). What are the ADM safeguards? https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/automated-decision-making/what-are-the-adm-safeguards/ (accessed 2026-11-22)

[13] Information Commissioner's Office (draft guidance, latest update 31 March 2026). What is ADM? https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/automated-decision-making/what-is-adm/ (accessed 2026-11-22)

[14] Court of Justice of the European Union (7 December 2023). The General Data Protection Regulation (GDPR) opposes two data processing practices by credit information agencies. Press release No 186/23. https://curia.europa.eu/jcms/upload/docs/application/pdf/2023-12/cp230186en.pdf

[15] Court of Justice of the European Union (27 February 2025). Judgment of the Court (First Chamber) of 27 February 2025. CK v Magistrat der Stadt Wien. Request for a preliminary ruling from the Verwaltungsgericht Wien. Case C-203/22. EUR-Lex. https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:62022CJ0203

[16] Information Commissioner's Office (6 November 2024). Thinking of using AI to assist recruitment? Our key data protection considerations. https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2024/11/thinking-of-using-ai-to-assist-recruitment-our-key-data-protection-considerations/

[17] Information Commissioner's Office (31 March 2026). ICO consultation on the draft guidance about automated decision-making, including profiling. https://ico.org.uk/about-the-ico/ico-and-stakeholder-consultations/2026/03/ico-consultation-on-the-draft-guidance-about-automated-decision-making-including-profiling/

[18] Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 on the protection of natural persons with regard to the processing of personal data and on the free movement of such data (United Kingdom General Data Protection Regulation) (Text with EEA relevance), Article 22C: Safeguards for automated decision-making. legislation.gov.uk (revised version). https://www.legislation.gov.uk/eur/2016/679/article/22C (accessed 2026-11-22)

## How to cite

IAPQB (2026). The UK's new rules on automated decisions: what changed on 5 February 2026, and what courts and the regulator look for in human review. IAPQB Report No. 101. International AI Practice Qualification Board. https://iapqb.org/research/101-uk-automated-decision-rules.html

## About this report

Prepared by IAPQB. Each fact comes from the sources listed, and each source was opened and checked on 22 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
