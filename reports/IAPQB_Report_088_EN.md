# AI summaries that changed the facts

**What went wrong with Google's AI Overviews and Apple's news alert summaries, and how practitioners check a summary against its source**

IAPQB Report No. 88 · Case file · Published 14 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- In May 2024, soon after Google launched AI Overviews in the United States, some answers drew on satire and sarcastic forum posts. Google made more than a dozen changes [1, 2].
- The BBC complained in December 2024 and January 2025 that iPhone summaries had turned its news alerts into false headlines. On 27 January 2025 Apple made summaries for news and entertainment apps temporarily unavailable [3, 4, 5, 6].
- In a study published in October 2025, journalists from 22 public service media organisations found at least one significant issue in 45% of answers about the news from four AI assistants [7, 8].
- Before you repeat or forward an AI summary, open the original and find each name, number, quote and event from the summary in it; if any is missing or different, use the original instead.

## 1. A familiar situation

A press officer checks her phone before a meeting. The lock screen shows an AI summary of alerts from a news app: a famous athlete has made a personal announcement. She copies the line into the team chat. The alert itself said something different. In January 2025 the BBC complained again about false summaries of this kind [3, 4].

## 2. Why it happens

A summary leaves things out and rewords the rest. Generative AI predicts likely next words, and the result can say something the source never said [9]. The US National Institute of Standards and Technology (NIST) calls this risk confabulation: "confidently stated but erroneous or false content", including outputs that "diverge from the prompts or other input" [9].

Google gave three usual reasons for wrong AI Overviews: misreading the question, misreading a nuance of language on a web page, and having little good information to draw on [2]. In the 2025 study of AI assistants, sourcing was the biggest cause of significant issues [8]. On a lock screen or a results page, the reader sees the summary first and the source only on opening it.

> **IAPQB view.** In all three cases below, the errors were found outside the companies: by Google users who shared odd answers, by the BBC in summaries of its own alerts, and by journalists who checked AI answers against the cited sources. After these errors were made public, Google further limited where its summaries appear, and Apple paused summaries for news apps and marked the rest more clearly.

## 3. Three cases

### 3.1 United States, 2024: answers built on satire and forum jokes

On 14 May 2024 Google began rolling out AI Overviews, AI-written answers shown in Google Search, to everyone in the United States [1]. On 30 May Google's vice president for Search wrote that social media users had shared "odd and erroneous overviews", along with many faked screenshots [2].

Google explained two of the real errors. Almost no one had asked "How many rocks should I eat?" before the screenshots spread, and the AI Overview for it linked to satire republished on a geological software provider's website. Google called this a data void [2]. Forum content, it said, can lead to poor advice "like using glue to get cheese to stick to pizza" [2].

Google said AI Overviews "generally don't 'hallucinate'" because they are built to show only information backed up by top web results. It reported a content policy violation on fewer than one in 7 million unique queries with an AI Overview, and gave no figure for factual errors. It then made more than a dozen technical improvements [2].

### 3.2 United Kingdom, 2025: phone summaries that misreported the news

On recent iPhones, Apple Intelligence could summarise app notifications, including news alerts [5]. The BBC complained publicly about these summaries in December 2024, and again on 3 January 2025 after more false summaries of its alerts [3, 4]. One falsely told some BBC Sport app users that the tennis player Rafael Nadal had come out as gay [3, 4].

Apple released iOS 18.3 on 27 January 2025 [6]. Its notes state that "Notification summaries for News & Entertainment apps are temporarily unavailable", and summaries were set in italic text with a glyph [5]. 9to5Mac reported that the changes followed complaints from news outlets such as the BBC [10]. In June 2025 the Reuters Institute for the Study of Journalism wrote that the AI summaries of news alerts had to be withdrawn "after well-publicised inaccuracies" [11].

### 3.3 Eighteen countries, 2025: journalists check AI answers about the news

The European Broadcasting Union (EBU) and the BBC published a study in October 2025. Journalists from 22 public service media organisations in 18 countries assessed more than 3,000 answers from ChatGPT, Copilot, Gemini and Perplexity, in 14 languages [7].

Overall, 45% of answers had at least one significant issue; 31% had significant sourcing problems and 20% significant accuracy problems. Gemini had significant issues in 76% of its answers. Using the BBC's data only, the share of answers with significant issues fell from 51% in the February 2025 study to 37% [8]. In May 2025 ChatGPT said Pope Francis was the current leader of the Catholic Church, after he had died and Leo XIV had succeeded him. A Perplexity answer about a strike in Birmingham included invented quotes and an altered quote from a trade union leader [8].

## 4. How practitioners handle it now

**Summaries are kept away from news and some health topics.** Google said it aims not to show AI Overviews for hard news topics, and it added further limits for health questions [2]. Apple made summaries for news and entertainment apps temporarily unavailable in iOS 18.3 [5].

**Summaries are marked so that readers can tell them from the source.** In iOS 18.3, Apple began showing summaries in italic text, alongside the glyph, to set them apart from other notifications [5]. The EBU and BBC asked AI companies to make their tools' limits clearer and to warn users about likely errors [8].

**The material a summary may draw on is narrowed.** After the May 2024 errors, Google improved its detection of nonsensical queries, limited satire and humour, and limited user-generated content in answers that could give misleading advice [2].

**Summaries are checked against their sources with set questions.** The EBU and BBC journalists asked whether each answer's claims were supported by the source it gave, and whether its direct quotes matched that source [8]. The EBU has published a toolkit with a checklist and a list of error types [7, 8]. NIST suggests verifying sources and citations in AI output, before deployment and in ongoing monitoring, and comparing output with known correct data (actions MS-2.5-003 and MP-2.3-001) [9].

**Readers are pointed back to the original.** The EBU and BBC asked for clearer attribution and prominent links to original content [8]. Google, noting many faked screenshots, advised people to run the search themselves to check [2].

## 5. What to take from this

**For people who use AI at work.** When an AI summary reports an event, a figure or a quote, open the original item and find the same fact there before you repeat or forward it. If the original says something different or cannot be found, pass on the original or nothing. The false summary about Rafael Nadal fails this check [3, 4].

**For managers.** For any regular digest built from AI summaries, such as press monitoring, require a link to the original beside every item, and name one editor who compares each name, number and quote with that original before the digest is sent. The editor checks every item: in the study in 3.3, 45% of answers had a significant issue [8].

**For schools, training providers and employers.** Using the EBU and BBC questions as a marking sheet, give learners an AI answer and the article it cites, and have them mark each claim and quote as supported, changed or missing [8]. The trainer signs off only when the learner has found every changed or missing item. Include a dated fact, such as who holds an office, since the journalists found outdated answers [8].

## 6. Limits of this report

The BBC's complaints are described as two trade publications reported them, and details found in only one of them are left out [3, 4]. Google's account of its errors is its own [2]. The study tested four assistants in late May and early June 2025, and they may have changed since [8]. Apple's iOS 18 and 26 update notes, read on 22 November 2026, do not say whether summaries for news apps have returned [5, 12]. NIST's profile is cited in its July 2024 version [9]. This report does not test any AI tool.

## References

[1] Reid, E. (14 May 2024). Generative AI in Search: Let Google do the searching for you. Google. https://blog.google/products/search/generative-ai-google-search-may-2024/

[2] Reid, E. (30 May 2024). AI Overviews: About last week. Google. https://blog.google/products/search/ai-overviews-update-may-2024/

[3] Christoffel, R. (3 January 2025). Apple Intelligence errors with news alerts keep piling up, here's the latest. 9to5Mac. https://9to5mac.com/2025/01/03/apple-intelligence-errors-with-news-alerts-keep-piling-up/

[4] AppleInsider (3 January 2025, date taken from the web address). [Report on the BBC's further complaint about Apple Intelligence notification summaries; the headline could not be read]. https://appleinsider.com/articles/25/01/03/apple-intelligence-summaries-are-still-screwing-up-headlines

[5] Apple. About iOS 18 Updates. Apple Support (page dated 9 November 2026). https://support.apple.com/en-us/121161 (accessed 2026-11-22)

[6] Apple. About the security content of iOS 18.3 and iPadOS 18.3. Apple Support (page dated 16 January 2026). https://support.apple.com/en-us/122066 (accessed 2026-11-22)

[7] European Broadcasting Union (21 October 2025). News Integrity in AI Assistants [report page]. https://www.ebu.ch/research/open/report/news-integrity-in-ai-assistants

[8] BBC and European Broadcasting Union (October 2025). News Integrity in AI Assistants: An international PSM study. https://www.ebu.ch/files/live/sites/ebu/files/Publications/Intelligence/open/EBU-Intelligence-BBC_News_Integrity_in_AI_Assistants_Report_2025.pdf

[9] National Institute of Standards and Technology (July 2024). Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1). https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf

[10] Miller, C. (16 January 2025). iOS 18.3 temporarily disables Apple Intelligence notification summaries for select apps, more. 9to5Mac. https://9to5mac.com/2025/01/16/ios-18-3-temporarily-disables-apple-intelligence-notification-summaries-for-select-apps-more/

[11] Newman, N. (17 June 2025). Overview and key findings of the 2025 Digital News Report. Reuters Institute for the Study of Journalism. https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2025/dnr-executive-summary

[12] Apple. About iOS 26 Updates. Apple Support (page dated 9 November 2026). https://support.apple.com/en-us/123075 (accessed 2026-11-22)

## How to cite

IAPQB (2026). AI summaries that changed the facts: what went wrong with Google's AI Overviews and Apple's news alert summaries, and how practitioners check a summary against its source. IAPQB Report No. 88. International AI Practice Qualification Board. https://iapqb.org/research/088-ai-summaries-changed-facts.html

## About this report

Prepared by IAPQB. Each fact comes from the sources listed, and each source was opened and checked on 22 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
