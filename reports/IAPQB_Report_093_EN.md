# When a chatbot invents a crime

**Three complaints about chatbots that falsely accused real people, and how practitioners check such claims**

IAPQB Report No. 93 · Case file · Published 14 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- ChatGPT has said that an Australian mayor was jailed for bribery he had in fact reported [1], and that a Norwegian man was a convicted murderer, though his complaint says he was never accused of any crime [2].
- The mayor dropped his plan to sue [3, 4], a Georgia court granted summary judgment to OpenAI in May 2025 [5], and noyb lists the Norwegian complaint as pending [6].
- In Georgia, the only reader, a journalist, had access to the court filing, confirmed the answer was false and did not republish it; the court relied on these facts [5].
- Before publishing or acting on a chatbot's statement about a named person, find the same fact in a primary record, such as a court file or official register, and leave the statement out if no record confirms it.

## 1. A familiar situation

A reporter asks a chatbot to summarise a lawsuit filed that morning. The summary says the lawsuit accuses a well-known campaigner of taking money from an organisation. The filing says no such thing, and nothing on the screen marks this part as invented. In the Georgia case below, a journalist got such an answer and, with access to the filing, found it was false [5].

## 2. Why chatbots invent crimes

A language model writes by predicting likely words, so it can produce a fluent answer with no record behind it. The US National Institute of Standards and Technology calls this confabulation: "confidently stated but erroneous or false content" [7].

In these cases the invented crime was built around real facts. The mayor had reported the bribery he was said to have committed [1], and the radio host was a spokesperson for the foundation he was said to have embezzled from [5]. The answer about the Norwegian man included his real home town [2].

> **IAPQB view.** In both defamation matters, much depended on who read the false answer and what they did with it [4, 5]. In Georgia, the only reader had access to the filing, confirmed the answer was false and did not republish it, and the court relied on that in two of its three grounds [5]. The Norwegian complaint treats the false output itself as a breach of data protection law [2].

## 3. Three cases

### 3.1 Victoria, Australia, 2023: the whistleblower named as the offender

Members of the public told the mayor of Hepburn Shire that ChatGPT had named him as a guilty party in a foreign bribery scandal of the early 2000s. It also claimed he had served time in prison. In fact he had reported the bribes [1, 4], and his lawyers said he was never charged [1]. On 21 March 2023 they sent OpenAI a concerns notice giving it 28 days to fix the errors or face a possible defamation lawsuit [1, 3].

By February 2024 the mayor had dropped the planned lawsuit, and ChatGPT no longer gave the false answer [3, 4]. He acknowledged that it would be hard to fight a US company and to prove that the answers reached more than the first user [4].

### 3.2 Georgia, United States, 2025: a defamation claim that failed

On 3 May 2023, the editor of a gun-rights news site asked ChatGPT to summarise a lawsuit filed that day by the Second Amendment Foundation. Given a link to the filing, ChatGPT said it could not access the internet. Given the link again, it gave an inaccurate summary about embezzlement. Asked whether it could read the link, it said "yes" and named a nationally syndicated radio host as the accused embezzler. The editor had access to the real complaint, and "within about an hour and a half" he had established that the output "was not true". He did not republish it [5].

In the radio host's defamation suit, Walters v. OpenAI, the Superior Court of Gwinnett County granted OpenAI summary judgment, a ruling without a trial, on 19 May 2025 for three independent reasons [5]. Given the warnings, the inconsistent answers and the editor's access to the filing, no reasonable reader in his position could take the output as fact. The host, whom the court found to be a public figure, had no evidence of negligence or of "actual malice" (awareness that the output was probably false). He could recover no damages, partly because he conceded he had none and had not asked for a correction or retraction, which Georgia law requires before a suit for punitive damages [5].

### 3.3 Norway, 2025: an invented murder conviction

On 20 March 2025, the non-profit noyb filed a complaint for a Norwegian man against OpenAI with Norway's data protection authority, Datatilsynet. ChatGPT had said he had been convicted of murder and sentenced to 21 years in prison. The complaint says he has never been accused or convicted of any crime, and that OpenAI answered his own complaint with a "template-answer" [2].

The complaint argues that the output breaks the accuracy principle of the General Data Protection Regulation (GDPR). It asks the authority to order OpenAI to delete the output and fine-tune its model, and suggests a fine [2]. Since 15 February 2024 the EU's one-stop-shop system, under which one lead authority handles cross-border cases, has applied to OpenAI [8]. On noyb's case page, that authority is Ireland's Data Protection Commission, and on 22 November 2026 the case was pending, with no decision [6].

## 4. How practitioners handle it now

**Newsrooms treat chatbot output as unchecked source material.** In August 2023 the Associated Press said material produced by AI "should be vetted carefully, just like material from any other news source" [9].

**The check is made against the primary document, outside the chatbot.** The Georgia court said the editor's access to a copy of the complaint allowed him "immediately to verify that the output was not true", and that a reasonable user who had been warned would not have believed the output "without attempting to verify it" [5].

**Output about a person is kept out of decisions about that person.** OpenAI's Terms of Use for individuals outside the European Economic Area, Switzerland and the UK forbid using output relating to a person for any purpose that could have "a legal or material impact on that person", such as credit, employment or housing decisions [10].

**European data protection authorities have said a warning is not enough.** In its preliminary views, the European Data Protection Board's ChatGPT taskforce said warnings help users avoid misreading output but "are not sufficient to comply with the data accuracy principle" [8].

**People who are falsely described ask for a correction first and keep the record.** The mayor's lawyers gave OpenAI 28 days to fix the errors [1]. In Georgia, the host's failure to ask for a correction or retraction ruled out punitive damages [5]. Both the Norwegian complaint and the Georgia court relied on a saved record of the chat [2, 5].

## 5. What to take from this

**For journalists and editors.** A chatbot's statement about a named person stays out of the copy until the reporter attaches the primary document that says the same thing, such as the court filing. Before sign-off, the editor reads the sentence against that document and cuts it if the document does not support it. Asking the chatbot again does not count as a check [5].

**For HR, compliance and anyone who screens people.** A chatbot's answer about a candidate, tenant or business contact stays out of the screening file. If it mentions a crime or a court case, the screener looks up the official record, and the manager who signs the decision cites that record alone. ChatGPT gave the mayor and the Norwegian man criminal records they did not have [1, 2], and OpenAI's Terms of Use forbid this use of its output [10].

**For lawyers acting for someone a chatbot has described falsely.** On the first day, the lawyer saves the conversation link, date, product name and screenshots, then sends the provider a written correction request with a deadline. The supervising lawyer checks that both are on file before any claim is drafted. In Georgia, the missing request ruled out punitive damages [5].

## 6. Limits of this report

The cases come from three legal systems, and rules elsewhere differ. The Australian facts come from published reports and the mayor's account [1, 3, 4]. The Georgia ruling is a trial court order, and this report did not confirm whether it was appealed. The Norwegian facts are noyb's allegations [2, 6]. The European Commission's Digital Omnibus proposal of 19 November 2025 would amend the GDPR. The European Parliament's tracker, updated on 25 October 2026, still showed its status as "Tabled" [11].

## References

[1] Kaye, B. (5 April 2023). Australian mayor readies world's first defamation lawsuit over ChatGPT content. Reuters, as published by Kitco News. https://www.kitco.com/news/off-the-wire/2023-04-05/australian-mayor-readies-worlds-first-defamation-lawsuit-over-chatgpt

[2] noyb (European Center for Digital Rights) (20 March 2025). [Complaint to Datatilsynet against OpenAI OpCo, LLC under Article 5(1)(d) GDPR, redacted version]. https://noyb.eu/sites/default/files/2025-03/OpenAI_complaint_redacted.pdf

[3] Silvester, B. (20 February 2024). Mayor reveals why he dropped world first AI defamation lawsuit. The Courier (Ballarat). https://www.thecourier.com.au/story/8526421/hepburn-shire-mayor-brian-hood-drops-lawsuit-against-tech-giant/

[4] Wilding, D. (16 February 2024). Test case tanks. Centre for Media Transition, University of Technology Sydney. https://www.uts.edu.au/news/2024/02/test-case-tanks

[5] Walters v. OpenAI, L.L.C., Civil Action No. 23-A-04860-2 (Superior Court of Gwinnett County, Georgia). Order Granting Summary Judgment in Favor of Defendant OpenAI, L.L.C., signed and filed 19 May 2025. Copy published at reason.com. https://reason.com/wp-content/uploads/2025/05/WaltersvOpenAISJOrder.pdf

[6] noyb (European Center for Digital Rights). C097 OpenAI OpCo, LLC [case page]. https://noyb.eu/en/project/artificial-intelligence/c097 (accessed 2026-11-22)

[7] National Institute of Standards and Technology (July 2024). Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1), section 2. https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf

[8] European Data Protection Board (23 May 2024). Report of the work undertaken by the ChatGPT Taskforce. https://www.edpb.europa.eu/system/files/documents/2024-05/edpb_20240523_report_chatgpt_taskforce_en.pdf

[9] Associated Press (16 August 2023). AP, other news organizations develop standards for use of artificial intelligence. As published by the Indianapolis Business Journal. https://www.ibj.com/articles/ap-other-news-organizations-develop-standards-for-use-of-artificial-intelligence

[10] OpenAI (1 January 2026). Terms of Use. https://openai.com/policies/terms-of-use/

[11] European Parliament, Legislative Train Schedule. The Digital Omnibus Regulation Proposal. https://www.europarl.europa.eu/legislative-train/theme-a-new-plan-for-europe-s-sustainable-prosperity-and-competitiveness/file-digital-package (accessed 2026-11-22; information updated as of 25 October 2026)

## How to cite

IAPQB (2026). When a chatbot invents a crime: three complaints about chatbots that falsely accused real people, and how practitioners check such claims. IAPQB Report No. 93. International AI Practice Qualification Board. https://iapqb.org/research/093-chatbot-invents-crime.html

## About this report

Prepared by IAPQB. Each fact comes from the sources listed, and each source was opened and checked on 22 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
