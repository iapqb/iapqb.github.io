# Using the NIST generative AI profile in a small team

**What NIST AI 600-1 says, where it stands, and how its actions become checks at work**

IAPQB Report No. 97 · Rule explainer · Published 14 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- NIST AI 600-1, the Generative AI Profile of the US National Institute of Standards and Technology (July 2024), is voluntary guidance. It names 12 risks, including confabulation, information security, intellectual property and harmful bias, and suggests more than 200 actions [1].
- On 22 November 2026 the profile was still published with no revision notice [2]. NIST said the framework it accompanies "is being revised as part of the White House AI Action Plan" [3, 4].
- Four cases match four of these risks: an airline chatbot, an email-borne flaw in Microsoft 365 Copilot, a German ruling on song lyrics, and AI models whose CV rankings changed with the name [5, 6, 7, 8].
- Before an AI-drafted statement of a price, rule, date or source goes to a customer, open the document it relies on, compare the two, and correct the draft wherever they differ.

## 1. A familiar situation

The leader of a six-person sales team wants rules for the AI assistant in their email software. She opens NIST's Generative AI Profile: 64 pages, with actions coded like GV-1.6-001, some written for firms that build AI models. By evening there are no rules, and staff already use the assistant for customer replies from the shared inbox.

## 2. Why it happens, and where the profile stands

The profile is a "companion resource" to NIST's AI Risk Management Framework (AI RMF 1.0), which is "intended for voluntary use" [1, 3]. Four of its 12 risks are covered here. Confabulation is "confidently stated but erroneous or false content", which NIST calls "a natural result of the way generative models are designed". Information security includes indirect prompt injection: instructions planted in data that an AI system is likely to retrieve. Intellectual property risk includes outputs that reproduce memorised copyrighted works. Harmful bias includes outputs and performance that differ between groups, which can lead to discrimination [1, section 2].

The actions are sorted by framework function and tagged by risk, so a small team must pick the few that fit. NIST expects this: "suggested actions relevant to GAI developers may not be relevant to GAI deployers" [1, section 3].

NIST wrote the profile under Executive Order 14110 [1], which was revoked on 20 January 2025 [9]. The July 2025 AI Action Plan recommended revising the AI RMF "to eliminate references to misinformation, Diversity, Equity, and Inclusion, and climate change" [4]. The profile covers misinformation under its information integrity risk [1]. Its NIST page, updated 8 April 2026, showed no revision notice [2], and NIST's Cyber AI Profile of December 2025 was still a preliminary draft [10].

> **IAPQB view.** In two cases below, a tribunal and a court held the company offering the AI tool responsible for its output [5, 7]. In the other two, outside researchers found the flaw by deliberate testing [6, 8]. For a small team, the matching actions are a person assigned to oversee each tool, and tests before and during use [1, GV-1.6-003, GV-1.2-002].

## 3. Four cases, four named risks

### 3.1 British Columbia, 2024: an airline answers for its chatbot

In November 2022 a customer whose grandmother had died asked Air Canada's website chatbot about bereavement fares. It said the reduced fare could be claimed after travelling, within 90 days of ticket issue. The bereavement page it linked to said the policy did not apply after travel [5, paras 13-17]. Air Canada refused the claim. Before the Civil Resolution Tribunal, it argued it was not liable for information from its agents, including a chatbot. The tribunal called this "a remarkable submission": "It should be obvious to Air Canada that it is responsible for all the information on its website" [5, para 27]. On 14 February 2024 it ordered the airline to pay CA$812.02 [5, para 44].

### 3.2 Microsoft 365 Copilot, 2025: an email that gives the assistant orders

On 11 June 2025 a Copilot flaw was published as CVE-2025-32711, which Microsoft's advisory called "AI command injection in M365 Copilot" [6, 11]. Aim Security reported the flaw, known as EchoLeak: an email the user never opened could carry instructions. When the user later asked about a related topic, Copilot would retrieve the email and follow its instructions. It would collect information from earlier chats and send it to the attacker's server [6]. Microsoft rated the flaw critical, fixed it on its servers and said customers did not need to act [6].

### 3.3 Munich, 2025: lyrics stored in a model

GEMA, the German music rights society, sued OpenAI over nine song lyrics that ChatGPT could reproduce [7, 12]. On 11 November 2025 the Munich I Regional Court held that memorising lyrics in a model is reproduction under copyright law. It found the provider controls the process and is liable for infringing outputs. Control can shift to the user when outputs are "provoked", but the court found simple prompts did not do so [7]. It granted an injunction and ordered disclosure and damages. The first-instance judgment was not final when reported [7, 12].

### 3.4 Seattle, 2024: the same CV, a different name

University of Washington researchers had three AI language models rank 554 real CVs against 571 job descriptions, varying only 120 first names linked with white and Black men and women. Across more than three million comparisons, the models favoured white-associated names in 85.1% of bias tests and Black-associated names in 8.6%. They never favoured Black male names over white male names [8, 13]. In August 2026 the authors reported a code error that reversed their gender-only results; the results above were unaffected [13].

## 4. How practitioners handle it now

**A list of approved tools and their known flaws.** The profile suggests an inventory of generative AI systems, noting known issues from databases such as CVE and NVD, and "approved GAI technology and service provider lists" [1, GV-1.6-001, GV-1.6-003, GV-6.1-007]. EchoLeak has an NVD entry linked to Microsoft's advisory [11].

**Checks on claims and borrowed material before use.** The profile suggests that organisations "review and verify sources and citations in GAI system outputs" and sort content by the third-party rights attached to it [1, MS-2.5-003, GV-6.1-001]. The Air Canada tribunal found the airline had not taken reasonable care to ensure its chatbot was accurate [5, para 28]. The Munich court held the provider liable for lyrics from simple prompts [7].

**Name-swap tests for tools that rank people.** The profile suggests measuring performance "across demographic groups and subgroups", including tests with counterfactual prompts [1, MS-2.11-002]. The Washington study changed only the name on otherwise identical CVs [13].

**Written records of tests and errors.** The profile suggests attack tests ("red-teaming") against prompt injection and recording "reported errors, near-misses, and negative impacts" [1, MS-2.7-007, MG-4.3-002]. The Texas Responsible Artificial Intelligence Governance Act took effect on 1 January 2026. A defendant in a state enforcement action may not be found liable if it discovers a violation through red-team testing. The same applies to an internal review while the defendant "substantially complies" with the latest version of the profile or another recognised framework [14].

## 5. What to take from this

**For people who use AI at work.** Before an AI-drafted reply that states a price, refund rule, deadline or source goes to a customer, open the document it relies on: the policy, contract or cited paper. Correct the draft wherever they differ, then send it under your name. Air Canada's chatbot contradicted the airline's policy page, and the airline answered for the chatbot [5; 1, MS-2.5-003].

**For managers and team leads.** Keep a one-page register of approved AI tools, including those inside office software, naming an owner for each and noting whether it reads email or files. Each month the owner checks each tool against vendor security advisories and the NVD and records new entries, and the team lead signs the register [1, GV-1.6-003; 11].

**For HR staff, schools and employers.** Before an AI tool ranks CVs, applications or student work, submit the same document several times with only the name changed. Use names linked with different genders and ethnic groups, and repeat each run [1, MS-2.5-001]. If the rank shifts with the name, the tool is not used for that step. The HR lead or head of department signs the dated test record [1, MS-2.11-002; 13].

## 6. Limits of this report

The profile is voluntary US guidance; rules elsewhere differ. NIST's revision of the AI RMF may change the list of risks [3, 4]. This report did not confirm whether the German judgment was appealed [7, 12]. The Washington study tested three models in 2024 [13]. This report did not check federal action affecting the Texas act [14], and does not test any AI tool.

## References

[1] National Institute of Standards and Technology (July 2024). Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1). https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf

[2] National Institute of Standards and Technology (26 July 2024; page updated 8 April 2026). Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile [publication page]. https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence (accessed 2026-11-22)

[3] National Institute of Standards and Technology. AI Risk Management Framework [web page]. https://www.nist.gov/itl/ai-risk-management-framework (accessed 2026-11-22)

[4] The White House (July 2025). Winning the Race: America’s AI Action Plan. https://www.whitehouse.gov/wp-content/uploads/2025/07/Americas-AI-Action-Plan.pdf

[5] Moffatt v. Air Canada, 2024 BCCRT 149, Civil Resolution Tribunal (British Columbia), decision of 14 February 2024. https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do

[6] Kovacs, E. (12 June 2025). 'EchoLeak' AI Attack Enabled Theft of Sensitive Data via Microsoft 365 Copilot. SecurityWeek. https://www.securityweek.com/echoleak-ai-attack-enabled-theft-of-sensitive-data-via-microsoft-365-copilot/

[7] Meese, C. (2025). Munich Regional Court upholds GEMA's claim against OpenAI for unauthorised reproduction of song lyrics. IRIS 2025-10:1/6, European Audiovisual Observatory. https://merlin.obs.coe.int/article/10428

[8] Milne, S. (31 October 2024). AI tools show biases in ranking job applicants’ names according to perceived race and gender. UW News, University of Washington. https://www.washington.edu/news/2024/10/31/ai-bias-resume-screening-race-gender/

[9] Executive Order 14148 of January 20, 2025. Initial Rescissions of Harmful Executive Orders and Actions. Federal Register, Vol. 90, No. 17, pp. 8237-8241 (28 January 2025). https://govinfo.gov/content/pkg/FR-2025-01-28/html/2025-01901.htm

[10] Megas, K., Cuthill, B., et al. (16 December 2025). Cybersecurity Framework Profile for Artificial Intelligence (Cyber AI Profile): NIST Community Profile. NIST IR 8596, Initial Preliminary Draft. https://csrc.nist.gov/pubs/ir/8596/iprd (accessed 2026-11-22)

[11] National Institute of Standards and Technology, National Vulnerability Database. CVE-2025-32711 [vulnerability record, published 11 June 2025, last modified 17 June 2026]. https://nvd.nist.gov/vuln/detail/CVE-2025-32711 (record read through the NVD API: https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2025-32711; accessed 2026-11-22)

[12] World Intellectual Property Organization, WIPO Lex. Munich I Regional Court (Landgericht München I), Germany [2025]: GEMA v OpenAI, Case No. 42 O 14139/24, Germany. https://www.wipo.int/wipolex/en/judgments/details/3889 (accessed 2026-11-22)

[13] Wilson, K., & Caliskan, A. (2024). Gender, Race, and Intersectional Bias in Resume Screening via Language Model Retrieval. arXiv:2407.20371 (v1 of 29 July 2024; v3 of 30 August 2026, which adds the authors' errata note of 29 August 2026); Proceedings of the 2024 AAAI/ACM Conference on AI, Ethics, and Society. https://arxiv.org/abs/2407.20371v3

[14] Texas Legislature (2025). H.B. No. 149, 89th Legislature, Regular Session: Texas Responsible Artificial Intelligence Governance Act, enrolled version. https://capitol.texas.gov/tlodocs/89R/billtext/html/HB00149F.HTM

## How to cite

IAPQB (2026). Using the NIST generative AI profile in a small team: what NIST AI 600-1 says, where it stands, and how its actions become checks at work. IAPQB Report No. 97. International AI Practice Qualification Board. https://iapqb.org/research/097-nist-genai-profile-small-team.html

## About this report

Prepared by IAPQB. Each fact comes from the sources listed, and each source was opened and checked on 22 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
