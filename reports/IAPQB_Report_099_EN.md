# Singapore's generative AI framework and AI Verify testing

**What the 2024 framework asks, what a 2025 testing pilot found, and how to use both**

IAPQB Report No. 99 · Rule explainer · Published 14 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- The Model AI Governance Framework for Generative AI, finalised by Singapore's Infocomm Media Development Authority (IMDA) and the AI Verify Foundation on 30 May 2024, covers nine dimensions, including accountability, testing and content provenance [1, 2, 3]. It gives guidelines and builds on a voluntary 2020 framework; the AI Verify toolkit and a 2026 testing starter kit are called voluntary [2, 4, 5, 6, 7].
- In a 2025 pilot, 16 specialist firms tested generative AI applications deployed by 17 organisations; their most common problem was finding realistic test data [8, 9].
- Tests of a bank's email drafter, a bank's internal chatbot and an interview-scoring tool each covered only the risks chosen for that use, and none of the reports gives scores [10, 11, 12].
- Before an AI tool is used for real work, write down the risks that matter for that use and a pass mark for each, test it on realistic cases from your own work, and have the manager who owns it sign the result.

## 1. A familiar situation

A team leader at a bank wants to switch on an AI tool that drafts client emails. The vendor says it follows Singapore's AI governance framework. The compliance officer reads the framework: nine dimensions, and no line that says when a tool is ready. Her questions are narrower: which risks were tested, against what pass mark, on whose data, and who signed off.

## 2. Why it happens, and what the framework says

IMDA and the Foundation proposed the framework on 16 January 2024 and finalised it on 30 May 2024, after more than 70 responses [1, 3]. Its nine dimensions are accountability, data, trusted development and deployment, incident reporting, testing and assurance, security, content provenance, safety and alignment research, and AI for the public good. It suggests sharing responsibility "based on the level of control" each party has, and says outside testing should be independent [2].

The framework expands the 2020 Model Framework, a "voluntary" framework whose adoption does not excuse firms from current laws [2, 4, 13]. In May 2026 Singapore's digital ministry told Parliament that the 2024 framework "provides guidelines", while laws such as the Online Criminal Harms Act cover harm from AI output [5]. The government has called AI Verify "a voluntary testing framework and software toolkit" [6], and IMDA calls its January 2026 testing starter kit "a set of voluntary guidelines" [7].

The framework sets no pass marks for testing. It says benchmark tests and red teaming (deliberate attacks) "still fall far short" of a sound assessment, and calls for common standards [2]. The starter kit concludes that "each organisation must determine its own safety threshold" [7].

> **IAPQB view.** In all three tests below, the deployer and tester chose the risks and built the test data; only the interview-scoring test reports a fixed pass mark [10, 11, 12]. In two, the tester could check only part of what staff would use: one tool was still in a pilot phase, and the other ran in a sandbox without its real prompts [10, 11].

## 3. Three tests from the 2025 pilot

IMDA and the Foundation launched the Global AI Assurance Pilot at the AI Action Summit in Paris in February 2025 [14]. Until May 2025 it paired 17 deployers with 16 outside testing firms, and most testers used a few hundred test cases [8, 9].

### 3.1 Standard Chartered, 2025: testing an email drafter

Standard Chartered Bank built a tool that drafts client emails for relationship managers from client data and the bank's market views [10]. PwC tested it for content that was invented or contradicted the input data, for drafts that changed between runs, and for breaches of internal rules such as promissory words. An AI model rated the drafts; human experts rated a subset for comparison [10]. The tool was still in a pilot phase, so some features could not be tested, and the findings stayed confidential [10].

### 3.2 UOB, 2025: an internal chatbot tested in a sandbox

UOB's internal chatbot answers staff questions from public documents, and staff review its answers [11]. PwC tested accuracy, completeness and consistency across runs, and left out bias and transparency, rated low to medium because users can check the sources and review each output [11]. Because of confidentiality, the tester wrote its own reference answers for 10 companies and used questions resembling staff prompts, so the case study calls the results only "a proxy" for the deployed tool. To avoid disrupting existing use, tests ran in a sandbox [11].

### 3.3 Mind Interview, 2025: an interview-scoring tool tested for bias

Mind Interview, a Taiwan-based HR start-up, scores candidates' answers to an employer's top three interview questions for hiring managers [12]. Its tester, Fairly AI (now Asenion), created synthetic candidates who differed only in sex, race or both and gave identical answers, then compared scores using the four-fifths rule, following New York City's Local Law 144 guidance [7, 12]. It also checked for age-related questions, and repeated runs because scores varied. The case study says these methods "cannot eliminate risk completely" [12].

## 4. How practitioners handle it now

**Risks chosen for the use, and a pass mark set before testing.** The pilot's first lesson was "test what matters" [9]. The starter kit says a threshold "should be set before testing" and later changes "must be evidence-based and documented" [7]. Because a 99% accuracy rate can hide "critical or highly dangerous" failures, it asks for failed cases to be reviewed [7]. The interview test set an impact ratio of at least 80% in its design [12].

**Test data made for the use case.** In the pilot, ready-made benchmarks were rarely used except for content safety in public-facing applications, and 13 of 17 use cases had trouble finding relevant test data [9]. Standard Chartered gave PwC 20 synthetic client profiles, and both firms added unusual cases [10].

**AI judges checked against people.** Human review and AI judges were the most common ways to score results; the pilot report says AI judges need "careful design and human calibration", and PwC compared its judge with human experts [9, 10].

**Re-tests after changes, and a person who stays answerable.** The starter kit says to repeat tests after a change of model, system prompts or integrations [7]. IMDA's framework for AI agents, version 1.5 of May 2026, asks for human approval of high-stakes or irreversible actions and suggests tracking how often people override agents [15].

**A check on which laws apply anyway.** In July 2026 the digital ministry said employers using AI tools "must still comply" with fair employment rules in the upcoming Workplace Fairness Act [16]. The Ministry of Manpower said the same of the Tripartite Guidelines on Fair Employment Practices, and that it was still studying AI in employment [17].

## 5. What to take from this

**For people who use AI at work.** Before an AI-drafted email or summary goes to a client or colleague, compare each figure, name and claim with the record it came from, and check for wording your firm's rules forbid. Correct every mismatch before sending it under your name; PwC automated similar checks for the bank's email drafter [10].

**For managers.** Before an AI tool goes live, write one page: the two or three risks that matter for this use, a pass mark for each, and a sample of realistic cases from the team's own work [7, 9]. Read every failed case. The manager who owns the tool signs the page and the result, records any change to a pass mark with its reason, and orders a re-test when the model or prompts change [7].

**For HR teams and employers.** Before an AI tool scores candidates, run identical answers through it under profiles that differ only in sex, race or age, several times each. If any group's pass rate is below 80% of the reference group's, the starter kit says this "may indicate potential bias": stop and investigate before use [7, 12]. The HR head signs the record, since fair employment rules apply to AI tools in any case [16, 17].

## 6. Limits of this report

The cases come from short case studies that the AI Verify Foundation published, at least one written by the participants, and none gives scores [10, 11, 12]. Rules outside Singapore differ. On 22 November 2026 the Foundation still offered the 2024 text [1]; the starter kit and agentic framework are to be revised [7, 15]. In mid-2026 both ministries called the Workplace Fairness Act "upcoming"; its start date was not checked [16, 17]. Case studies published in 2026 are not reviewed [18]. This report does not test any AI tool.

## References

[1] AI Verify Foundation. Model AI Governance Framework for Generative AI [web page; browser title "MGF for GenAI - AI Verify Foundation"]. https://aiverifyfoundation.sg/resources/mgf-gen-ai/ (accessed 2026-11-22)

[2] AI Verify Foundation and Infocomm Media Development Authority (30 May 2024; file version of 19 June 2024). Model AI Governance Framework for Generative AI. https://aiverifyfoundation.sg/wp-content/uploads/2026/06/Model-AI-Governance-Framework-for-Generative-AI-19-June-2024.pdf

[3] Infocomm Media Development Authority (30 May 2024). SG announces Green Data Centre Roadmap for sustainable growth [press release; headline in the page data: "Singapore Invests close to S$300 million in National Quantum Strategy; announces Green Data Centre Roadmap for sustainable growth"; includes the release of the finalised Model AI Governance Framework (Generative AI)]. https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/press-releases/2024/sg-announces-green-data-centre-roadmap

[4] Personal Data Protection Commission (21 January 2020). Model Artificial Intelligence Governance Framework, Second Edition. https://www.pdpc.gov.sg/-/media/Files/PDPC/PDF-Files/Resource-for-Organisation/AI/SGModelAIGovFramework2.pdf

[5] Ministry of Digital Development and Information (7 May 2026). MDDI's Response to PQ on Assessing Laws and Liability Frameworks Given Risk of Serious Harm Arising from Large Language Model Outputs. https://www.mddi.gov.sg/newsroom/mddi-s-response-to-pq-on-assessing-laws-and-liability-frameworks-given-risk-of-serious-harm-arising-from-large-language-model-outputs/

[6] Ministry of Communications and Information (6 November 2023). MCI's Response to PQ on Encouraging Companies to Enrol in IMDA's AI Verify Foundation. Ministry of Digital Development and Information website. https://www.mddi.gov.sg/newsroom/pq-on-encouraging-companies-to-enrol-in-imda/

[7] Infocomm Media Development Authority (January 2026). Starter Kit for Testing LLM-Based Applications for Safety and Reliability: Building a Trusted, Secure and Reliable AI Ecosystem. Version 1.0. https://www.imda.gov.sg/-/media/imda/files/about/emerging-tech-and-research/artificial-intelligence/starter-kit-for-testing-llm-based-applications-for-safety-and-reliability.pdf

[8] AI Verify Foundation. Global AI Assurance Pilot [web page]. https://aiverifyfoundation.sg/ai-assurance-pilot/ (accessed 2026-11-22)

[9] Infocomm Media Development Authority and AI Verify Foundation (2025). Testing Real World GenAI Systems: Main Report [Global AI Assurance Pilot; PDF headed "Testing Real-World Generative AI systems"]. https://aiverifyfoundation.sg/ai-assurance/2025-main-report/ (PDF: https://aiverifyfoundation.sg/wp-content/uploads/2026/08/Assurance-Pilot-Main-Report.pdf; accessed 2026-11-22)

[10] PwC and Standard Chartered Bank (2025). Wealth Relationship Manager Client Engagement Mail [case study, Global AI Assurance Pilot]. AI Verify Foundation. https://aiverifyfoundation.sg/wp-content/uploads/2026/08/StanChart-X-PwC-Solutions.pdf

[11] UOB and PwC (2025). Internal GenAI Chatbot [case study, Global AI Assurance Pilot]. AI Verify Foundation. https://aiverifyfoundation.sg/wp-content/uploads/2026/08/Internal-GenAI-chatbot.pdf

[12] Mind Interview and Fairly AI (2025). AI-enabled Candidate Screening and Evaluation (HR) [case study, Global AI Assurance Pilot]. AI Verify Foundation. https://aiverifyfoundation.sg/wp-content/uploads/2026/08/Fairly-AI-x-Mind.pdf

[13] Infocomm Media Development Authority. Artificial Intelligence in Singapore [web page]. https://www.imda.gov.sg/about-imda/emerging-technologies-and-research/artificial-intelligence (accessed 2026-11-22)

[14] Infocomm Media Development Authority (11 February 2025). SG announces new AI Safety initiatives at the global AI Action Summit in France [press release; headline in the page data: "Singapore announces new AI Safety initiatives at the global AI Action Summit in France"]. https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/press-releases/2025/singapore-ai-safety-initiatives-global-ai-summit-france

[15] Infocomm Media Development Authority (20 May 2026; updated 5 June 2026). Model AI Governance Framework for Agentic AI. Version 1.5. https://www.imda.gov.sg/assets/d1e45a56-d898-4b9f-972e-8ae94be1a5a5.pdf

[16] Ministry of Digital Development and Information (7 July 2026). MDDI's Response to PQ on Key Risk Thresholds to Regulate High-risk AI Deployments and Implementing Mandatory Human Oversight for Fully Automated Decisions Materially Affecting Individuals. https://www.mddi.gov.sg/newsroom/mddi-s-response-to-pq-on-key-risk-thresholds-to-regulate-high-risk-ai-deployments-and-implementing-mandatory-human-oversight-for-fully-automated-decisions-materially-affecting-individuals/

[17] Ministry of Manpower (5 May 2026). Written Answer to PQ on Strengthening Safeguards for Employment-Related AI. https://mom.gov.sg/newsroom/parliament-questions-and-replies/2026/0505-written-answer-to-pq-on-strengthening-safeguards-for-employment-related-ai

[18] AI Verify Foundation. Case Study Compendium [web page; browser title "Case Studies - Global AI Assurance Sandbox"]. https://aiverifyfoundation.sg/ai-assurance/case-studies/ (accessed 2026-11-22)

## How to cite

IAPQB (2026). Singapore's generative AI framework and AI Verify testing: what the 2024 framework asks, what a 2025 testing pilot found, and how to use both. IAPQB Report No. 99. International AI Practice Qualification Board. https://iapqb.org/research/099-singapore-genai-framework-ai-verify.html

## About this report

Prepared by IAPQB. Each fact comes from the sources listed, and each source was opened and checked on 22 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
