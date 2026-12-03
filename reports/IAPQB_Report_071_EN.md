# Explaining credit denials made with complex models

**What two US circulars asked of lenders, what still applies after their 2025 withdrawal, and how lenders give specific reasons**

IAPQB Report No. 71 · Rule explainer · Published 3 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- A US lender that refuses credit or worsens an account must give the specific main reasons, or say how to get them. In 2022 the Consumer Financial Protection Bureau (CFPB) said this holds for complex algorithms, and that an opaque model is no defence [1].
- In 2023 the CFPB said a lender may not tick the closest reason on a sample form when it is not the real reason [2].
- The CFPB withdrew both circulars in May 2025, and the Regulation B text on reasons was unchanged on 19 November 2026. In July 2025 Massachusetts settled with a student lender whose alleged violations included inaccurate decline notices linked to its AI models [3, 4, 5, 6, 7].
- Before a decline notice goes out, check that each reason on it names a factor the model actually used for that applicant, and write that factor in plain words when no reason on the form fits.

## 1. A familiar situation

A credit analyst at an online lender reviews applications that a new machine-learning model has declined. The notice system offers a fixed menu of reasons from a sample form. For one applicant, the model's strongest negative factor is a variable about the applicant's school. The menu has no entry for it. The closest option is "income insufficient for amount of credit requested".

## 2. Why it happens

Under the Equal Credit Opportunity Act (ECOA) and its Regulation B, a lender that refuses an application, closes an account or worsens its terms must notify the applicant within 30 days [5, §§ 1002.2(c) and 1002.9(a)]. The reasons "must be specific and indicate the principal reason(s)"; statements that the action was based on internal standards or policies, or on a failed qualifying score, are insufficient [5, § 1002.9(b)(2)]. They must "relate to and accurately describe the factors actually considered or scored" [5, comment 9(b)(2)-2].

For a credit scoring system, the official comments describe acceptable ways to select those factors [5, comment 9(b)(2)-5]. A complex model combines many variables, and its reasons may come from a separate explanation method; the CFPB said such explanations "approximate models" [1, footnote 1]. If the notice system's fixed list lacks the model's variables, staff may pick the nearest entry.

> **IAPQB view.** In the Massachusetts case below, the alleged errors arose where the model's output met the notice: the menu lacked some variables the models used, staff picked other reasons, and the reason model sometimes gave none [7]. The 2023 circular described this failure [2]. Its withdrawal left unchanged the Regulation B text that both relied on [3, 5, 7].

## 3. What happened

### 3.1 Washington, 2022: a model too complex to explain is no defence

Circular 2022-03, released on 26 May 2022, said creditors must give specific reasons even when complex algorithms make them hard to identify. The notice rules "apply equally to all credit decisions, regardless of the technology used to make them", and a creditor's lack of understanding of its own methods "is therefore not a cognizable defense" [1].

### 3.2 Washington, 2023: checklist reasons must be the real reasons

Circular 2023-03 followed on 19 September 2023. Regulation B includes sample notice forms with a checklist of common reasons. Creditors that "simply select the closest, but nevertheless inaccurate, identifiable factors" from it are "not in compliance with the law"; they must edit the form, or tick "other" and explain [2]. In one example, a lender cuts or closes a credit line because of the type of shop or goods a consumer chooses. "Purchasing history" would likely be insufficient, and the notice would likely need details such as the type or location of the business [2].

### 3.3 Washington, 2025 and 2026: guidance withdrawn, reasons rule unchanged

On 12 May 2025 the CFPB withdrew 67 guidance documents, including both circulars [3]. It said the withdrawal "is not necessarily final", and that it would "deprioritize enforcement" against parties whose conduct did not conform to the withdrawn guidance [3]. On 22 November 2026 the CFPB's Withdrawn Guidance page listed both circulars [4]. The CFPB page for Circular 2023-03 showed an "Archived content" notice in place of the text, while the page for Circular 2022-03 still showed the full text with no withdrawal notice [8, 9].

Section 1002.9, Appendix C and the official comments on section 1002.9 read the same on 19 November 2026 as on 1 January 2025 [5]. A separate rule, in force since 21 July 2026, states that ECOA does not authorise disparate-impact liability for neutral practices that fall harder on a protected group [10]. That rule left section 1002.9 unchanged [5].

### 3.4 Boston, 2025: a decline menu that lacked the model's variables

On 10 July 2025 the Massachusetts Attorney General announced a $2.5 million settlement with the student lender Earnest Operations LLC, which the office said uses "artificial intelligence models, specifically algorithmic models" to make lending decisions. It alleged "inaccurate adverse action notices that prevented applicants from understanding their own creditworthiness" [6]. According to the settlement, staff declining applications manually chose reasons from a drop-down menu, and some versions left out variables the models used, such as school rank and degree type. When a reason was missing, staff chose another. When the model gave no specific reason, the file went to an employee who could not see why the model had declined it [7, paras 52 and 53]. Earnest denied the allegations [7, para 7]. It agreed to adopt methods to ensure the use of "interpretable models for credit underwriting" and to validate each reason on every notice [7, para 78].

## 4. How practitioners handle it now

**Reasons come from the factors the model scored for that applicant.** Regulation B requires that reasons from a scoring system relate only to factors actually scored, with no principal factor left out, even when its link to creditworthiness "may not be clear to the applicant" [5, comment 9(b)(2)-4]. One accepted method picks the factors on which the applicant fell furthest below the average of applicants who just passed [5, comment 9(b)(2)-5].

**The reason list matches the model's inputs.** Appendix C of Regulation B tells lenders to add or substitute the reasons they commonly use, and says a lender will not satisfy the notice requirement "by simply checking the closest identifiable factor listed" [5, Appendix C, paras 3 and 4].

**Explanation methods are tested, or a simpler model is used.** The 2022 circular said post-hoc explanations approximate models and that creditors must be able to validate them, which "may not be possible with less interpretable models" [1, footnote 1]. The Earnest settlement requires both reason validation and interpretable models [7, para 78].

**Existing customers get reasons too.** Closing an account or worsening its terms, when this does not affect all or substantially all of a class of accounts, is adverse action, with notice due within 30 days [5, §§ 1002.2(c) and 1002.9(a)(1)(iii)].

## 5. What to take from this

**For staff who prepare or send decline notices.** Before release, compare each reason on the notice with the top factors in the model's output for that file. If the strongest factor has no menu entry, tick "other" and name it in plain words. If the model gave no reason, hold the notice until the credit manager records the reason and signs the release, still within the 30-day limit. The Earnest errors were alleged at this step [7, para 52].

**For managers and model owners.** At each model release, compare the model's list of variables with the reason list in the notice system, and add a plain reason text for every variable that can be a principal reason. Then check a sample of recent declines to confirm that the generated reasons match the factors that drove each score. The model validation team signs the comparison, and compliance approves the reason texts [1, footnote 1; 7, paras 52 and 78].

**For compliance officers and trainers.** When a policy or course cites CFPB guidance, check it against the CFPB's Withdrawn Guidance page and label it as regulation, withdrawn guidance or state settlement. The CFPB's own page for Circular 2022-03 does not show that it was withdrawn [4, 9]. The compliance officer signs this check at each policy review.

## 6. Limits of this report

This report covers US federal rules and one state settlement. The circulars called themselves general statements of policy that impose no legal requirements on outside parties [1, 2]. Earnest denied the allegations, and no court ruled on them; the settlement, which shows no date, was read through a web tool because direct download was refused [7]. Later state actions, court challenges to the 2026 rule and non-US rules are not covered.

## References

[1] Bureau of Consumer Financial Protection (14 June 2022). Consumer Financial Protection Circular 2022-03: Adverse Action Notification Requirements in Connection With Credit Decisions Based on Complex Algorithms. Federal Register, 87 FR 35864 (FR Doc. 2022-12729; released on the CFPB website on 26 May 2022). https://www.govinfo.gov/content/pkg/FR-2022-06-14/html/2022-12729.htm

[2] Consumer Financial Protection Bureau (17 April 2024). Consumer Financial Protection Circular 2023-03: Adverse Action Notification Requirements and Proper Use of Sample Forms. Federal Register, 89 FR 27361 (FR Doc. 2024-08003; released on the CFPB website on 19 September 2023). https://www.govinfo.gov/content/pkg/FR-2024-04-17/html/2024-08003.htm

[3] Consumer Financial Protection Bureau (12 May 2025). Interpretive Rules, Policy Statements, and Advisory Opinions; Withdrawal. Federal Register, 90 FR 20084 (FR Doc. 2025-08286). https://www.govinfo.gov/content/pkg/FR-2025-05-12/html/2025-08286.htm (also at https://www.federalregister.gov/documents/2025/05/12/2025-08286/interpretive-rules-policy-statements-and-advisory-opinions-withdrawal)

[4] Consumer Financial Protection Bureau. Withdrawn Guidance (page last modified 22 July 2026). https://www.consumerfinance.gov/compliance/guidance/withdrawn-guidance/ (accessed 2026-11-22)

[5] Electronic Code of Federal Regulations (up to date as of 19 November 2026). Title 12, Chapter X, Part 1002, Equal Credit Opportunity Act (Regulation B): §§ 1002.2 and 1002.9, Appendix C to Part 1002 (Sample Notification Forms) and Supplement I to Part 1002 (Official Interpretations). https://www.ecfr.gov/current/title-12/chapter-X/part-1002 (accessed 2026-11-22)

[6] Massachusetts Office of the Attorney General (10 July 2025). AG Campbell Announces $2.5 Million Settlement With Student Loan Lender For Unlawful Practices Through AI Use, Other Consumer Protection Violations. https://www.mass.gov/news/ag-campbell-announces-25-million-settlement-with-student-loan-lender-for-unlawful-practices-through-ai-use-other-consumer-protection-violations

[7] Massachusetts Office of the Attorney General. [Assurance of Discontinuance with Earnest Operations LLC under G.L. c. 93A, filed in the Suffolk County Superior Court; the published copy shows no date]. https://www.mass.gov/doc/earnest-aod/download (accessed 2026-11-22)

[8] Consumer Financial Protection Bureau (19 September 2023). Consumer Financial Protection Circular 2023-03: Adverse action notification requirements and the proper use of the CFPB’s sample forms provided in Regulation B [web page marked "Archived content"; last modified 11 April 2025]. https://www.consumerfinance.gov/compliance/circulars/circular-2023-03-adverse-action-notification-requirements-and-the-proper-use-of-the-cfpbs-sample-forms-provided-in-regulation-b/ (accessed 2026-11-22)

[9] Consumer Financial Protection Bureau (26 May 2022). Consumer Financial Protection Circular 2022-03: Adverse action notification requirements in connection with credit decisions based on complex algorithms [web page; last modified 28 August 2024]. https://www.consumerfinance.gov/compliance/circulars/circular-2022-03-adverse-action-notification-requirements-in-connection-with-credit-decisions-based-on-complex-algorithms/ (accessed 2026-11-22)

[10] Consumer Financial Protection Bureau (22 April 2026). Equal Credit Opportunity Act (Regulation B) [final rule, effective 21 July 2026]. Federal Register, 91 FR 21620 (FR Doc. 2026-07804). https://www.govinfo.gov/content/pkg/FR-2026-04-22/html/2026-07804.htm

## How to cite

IAPQB (2026). Explaining credit denials made with complex models: what two US circulars asked of lenders, what still applies after their 2025 withdrawal, and how lenders give specific reasons. IAPQB Report No. 71. International AI Practice Qualification Board. https://iapqb.org/research/071-credit-denial-reasons.html

## About this report

Prepared by IAPQB. Each fact comes from the sources listed, and each source was opened and checked on 22 and 23 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
