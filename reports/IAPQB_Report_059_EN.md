# A news agency's case against ChatGPT

**What the Delhi High Court has decided so far in ANI v OpenAI, and how to check AI text that may copy the news**

IAPQB Report No. 59 · Case file · Published 3 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- In November 2024, the news agency ANI sued OpenAI in the Delhi High Court. It says OpenAI copied its stories to train ChatGPT, and that ChatGPT reproduces them and attributes made-up stories to ANI [1, 2].
- On 24 July 2026, the court refused an interim injunction. In its first view, storage for training was fair dealing and ANI's examples showed no substantial copying [2]. ANI's appeal is listed for December 2026 [3, 4, 5].
- A Munich court held OpenAI liable for song lyrics that ChatGPT reproduced on simple prompts [6]. In New York, a judge let publishers' claims against the AI company Cohere over copied and invented articles go ahead [7].
- Before publishing AI-written text about a news event, open the report it draws on, compare the two side by side, and remove copied wording and any quote or claim the report does not contain [2, 7].

## 1. A familiar situation

A communications officer asks an AI chatbot what a minister said at a morning press conference, for the staff newsletter. The answer includes a direct quote and names a news agency as its source. Nothing on the screen shows whether the answer copies the agency's story, rewrites it, or contains a quote the agency never reported.

## 2. Why it happens

A chatbot answers from what its model learned in training, which ends on a fixed date. With retrieval-augmented generation (RAG), it can also fetch outside sources, such as a news website, before answering [2, paras 26, 82 and 84]. Publishers allege that an answer built from a fetched page can copy its wording, and that a model can invent an article under a real publisher's name [7]. A model can also repeat memorised text [6].

Copyright protects how a story is written; there is no copyright in facts [2, para 97]. The Delhi court set a higher bar for copying claims over news than over song lyrics [2, para 122].

> **IAPQB view.** The courts in Delhi and Munich compared the AI answers with the original texts, and the New York judge relied on the publishers' examples of copied text [2, 6, 7]. A writer with the source story open can make the same comparison before publishing.

## 3. Three court cases

### 3.1 New Delhi, 2024: ANI sues OpenAI

Reuters reported on 19 November 2024 that ANI accused OpenAI of training ChatGPT on its content without permission and of attributing fabricated stories to ANI [1]. OpenAI said it uses publicly available data "in a manner protected by fair use and related principles" [1].

At the first hearing that day, the court appointed two amici curiae and framed four questions: whether storing ANI's news for training infringes, whether using it to generate answers infringes, whether the use is fair dealing under section 52 of the Copyright Act, and whether Indian courts can hear the case when OpenAI's servers are in the United States [2, paras 9 and 28]. Later, publishers' and music industry bodies intervened broadly for ANI; an AI start-up and two think tanks, for OpenAI [2, paras 29 and 30].

### 3.2 New Delhi, 2026: no interim injunction, then an appeal

On 24 July 2026, Justice Amit Bansal refused ANI an interim injunction, though in his first view the court has jurisdiction [2, paras 55 and 273]. Training had ended in April 2022 (GPT-4) or April 2024 (GPT-4o), before ANI's example articles appeared, so the answers looked like "live links, perhaps reflecting RAG technique" [2, paras 82 and 84]. In ANI's main example, an interview with an Olympic medallist's mother, the only close match came when ANI asked for "exactly" what she said: part of her quote, which in the court's first view she owns. The court found no substantial similarity [2, paras 99 to 106, 111 and 125].

Storage for training, in his first view, is "private or personal use, including research" under section 52(1)(a), even for a commercial user [2, paras 179, 219 and 256]. ANI could have blocked OpenAI's crawlers, OpenAI said it had blocked ANI's site, and ANI had offered OpenAI a licence for USD 7.5 million, so money could cover any loss [2, paras 262 and 265]. An injunction would harm OpenAI and the public; these views do not bind the final decision [2, paras 272 and 274].

ANI appealed [3]. On 15 September 2026, a Division Bench asked OpenAI to reply and listed the appeal for December 2026 [4, 5]. ANI argues that OpenAI has no right to exploit its works commercially [4, 5].

### 3.3 Munich, 2025: lyrics in the model and in the answers

GEMA, the German music collecting society, sued OpenAI over nine song lyrics. On 11 November 2025, the Munich Regional Court I essentially upheld the claim [6, 8]. Memorising the lyrics in the model was reproduction, and answers to simple prompts also infringed. As operator, OpenAI was liable, since such prompts did not shift control to users. OpenAI must stop, give information and pay damages; a claim about wrongly attributed altered lyrics failed [6]. The judgment was not final [6, 8]. The Delhi court distinguished it: ANI's articles came after training, and its detailed, repeated prompts even used the word "exactly" [2, para 119].

### 3.4 New York, 2025: publishers' claims against Cohere go ahead

Fourteen publishers, including the Guardian and the Los Angeles Times, sued the AI company Cohere. They allege that its Command models, when using RAG to fetch web pages, deliver verbatim copies, excerpts or "substitutive summaries" of their articles, and with RAG off often invent articles shown with marks indistinguishable from the publishers' trademarks [7]. On 13 November 2025, a federal judge in New York refused Cohere's partial motion to dismiss, writing that trademark law's "nominative fair use" defence does not let a defendant use a plaintiff's trademark "to falsely attribute its own goods to the plaintiff". The court assumed the publishers' facts were true and did not decide whether Cohere infringed [7].

## 4. How practitioners handle it now

**Courts compare the output with the source text.** The Delhi court examined ChatGPT's answers beside ANI's article and separated facts, the speaker's quote and ChatGPT's own additions [2, paras 102 to 105]. The Munich court accepted a comparison of lyrics and output as proof of memorisation [6].

**One news agency told its staff to treat AI output as unvetted.** The August 2023 standards of the Associated Press (AP) say: "Any output from a generative AI tool should be treated as unvetted source material" [9]. AP said staff do not use ChatGPT to create publishable content [9, 10].

**Publishers can license content or block crawlers.** In 2023, AP agreed to license its archive of news stories to OpenAI [10]. The Delhi court gave weight to ANI's ability to block OpenAI's crawlers, which ANI had not used [2, para 262].

**AI providers point to their own safeguards.** OpenAI told the Delhi court that regurgitation is "a rare glitch that is being actively addressed" [2, para 61.14]. In September 2023, Microsoft said it would defend commercial customers sued for copyright infringement over its Copilots or their output, if they used its "guardrails and content filters" [11].

## 5. What to take from this

**For people who use AI at work.** Before an AI answer about the news goes into a draft, open the story it relied on and compare the two side by side. Rewrite matching wording, keep a quote only if the story has it, crediting the outlet, and delete any claim the tool attributes to an outlet whose story lacks it [1, 2, 7]. Paste the story's link beside the paragraph for the editor.

**For editors and managers.** Before publication, the editor records which outlet's story the AI text relied on, and whether the organisation holds a licence for it or uses only short, credited quotes [2, para 265; 10].

**For schools, training providers and employers.** Paragraph 99 of the Delhi judgment shows part of ANI's interview report beside ChatGPT's two answers [2]. Trainees mark the facts, the speaker's quote, the outlet's wording and the AI's additions, then say what needs a credit or a licence. The trainer checks the marking against paragraphs 102 to 106.

## 6. Limits of this report

The Delhi ruling is an interim first view on the examples in ANI's suit and does not address the invented stories [2, paras 98 and 274]. The latest reports used here, of 15 September 2026, show the suit and appeal pending [4, 5]. Munich facts come from a summary and a news report, and neither confirms an appeal [6, 8]. Reuters said in 2024 that it has a minority stake in ANI [1].

## References

[1] Reuters (19 November 2024). Indian news agency sues OpenAI for unsanctioned content use in AI training. Reuters, as published by Dawn. https://dawn.com/news/1873459

[2] ANI Media Pvt. Ltd. v. Open AI OpCo LLC, I.A. 45300/2024 in CS(COMM) 1028/2024, High Court of Delhi, judgment of 24 July 2026 (Justice Amit Bansal), with the correction order of 27 July 2026. Copy published at scobserver.in: https://www.scobserver.in/wp-content/uploads/2026/08/DHC-OpenAI-v-ANI-Judgement.pdf (uncorrected copy published by Bar & Bench: https://images.assettype.com/barandbench/2026-07-24/x4nplmxn/ANI_Vs_OpenAI.pdf)

[3] Jha, P. (7 September 2026). ANI files appeal before Delhi HC challenging denial of interim relief in case against OpenAI. Bar & Bench. https://www.barandbench.com/news/ani-files-appeal-before-delhi-hc-challenging-denial-of-interim-relief-in-case-against-openai

[4] Mishra, B. (15 September 2026). Delhi High Court seeks OpenAI reply on ANI challenge to copyright ruling. Business Standard. https://www.business-standard.com/india-news/delhi-high-court-seeks-openai-reply-on-ani-challenge-to-copyright-ruling-126091501292_1.html

[5] India Legal, Legal Desk (15 September 2026). Delhi High Court seeks OpenAI's stand on ANI's appeal in Copyright infringement case. India Legal. https://indialegallive.com/constitutional-law-news/courts-news/delhi-high-court-seeks-openais-stand-on-anis-appeal-in-copyright-infringement-case/

[6] Meese, C. [DE] Munich Regional Court upholds GEMA's claim against OpenAI for unauthorised reproduction of song lyrics. IRIS 2025-10:1/6. European Audiovisual Observatory (IRIS Merlin). https://merlin.obs.coe.int/article/10428 (accessed 2026-11-22)

[7] Advance Local Media LLC et al. v. Cohere Inc., No. 1:25-cv-01305-CM (S.D.N.Y.), Decision and Order Denying Defendant's Partial Motion to Dismiss, Document 59, filed 13 November 2025. https://cases.justia.com/federal/district-courts/new-york/nysdce/1:2025cv01305/636920/59/0.pdf

[8] Buchholz, J. (11 November 2025). LG München I: GEMA siegt gegen OpenAI im Streit um Liedtexte. Legal Tribune Online. https://www.lto.de/recht/nachrichten/n/42o1413924-lg-muenchen-i-gema-openai-chatgpt-songtexte-ki

[9] Scire, S. (16 August 2023). “Not a replacement of journalists in any way”: AP clarifies standards around generative AI. Nieman Lab. https://www.niemanlab.org/2023/08/not-a-replacement-of-journalists-in-any-way-ap-clarifies-standards-around-generative-ai/ (AP's own post, https://blog.ap.org/standards-around-generative-ai, could not be opened.)

[10] Associated Press (17 August 2023). AP, other news organizations develop standards for use of artificial intelligence in newsrooms. Associated Press, as published by Gulf News. https://gulfnews.com/world/americas/ap-other-news-organizations-develop-standards-for-use-of-artificial-intelligence-in-newsrooms-1.1692258408506

[11] Smith, B., & Nowbar, H. (7 September 2023). Microsoft announces new Copilot Copyright Commitment for customers. Microsoft On the Issues. https://blogs.microsoft.com/on-the-issues/2023/09/07/copilot-copyright-commitment-ai-legal-concerns/

## How to cite

IAPQB (2026). A news agency's case against ChatGPT: what the Delhi High Court has decided so far in ANI v OpenAI, and how to check AI text that may copy the news. IAPQB Report No. 59. International AI Practice Qualification Board. https://iapqb.org/research/059-ani-v-openai.html

## About this report

Prepared by IAPQB. Each fact comes from the sources listed, and each source was opened and checked on 22 and 23 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
