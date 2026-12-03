# Clearview AI and the European fines

**What European regulators and courts decided about a face database built from internet photos, and what it means for organisations that use such tools**

IAPQB Report No. 67 · Case file · Published 3 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- Between 2022 and 2024, regulators in Italy, Greece, France and the Netherlands fined Clearview AI €90.5 million in total for building a face search database from internet photos without a legal basis [1, 2, 3, 4].
- In the UK, a tribunal overturned the regulator's £7.5 million fine in 2023. A higher tribunal reversed that ruling in 2025, and the Court of Appeal heard Clearview's appeal in October 2026 [5, 6].
- Users are exposed too: the Dutch regulator says using Clearview is illegal [4], and a Swedish court upheld a fine on the police after employees used Clearview without approval [7, 8].
- Before anyone uploads a photo of a person to an outside search or recognition tool, even for a free test, check that the tool is on the approved list and that the data protection officer has signed an impact assessment for that use.

## 1. A familiar situation

A fraud investigator has a still from a security camera and needs a name. A colleague mentions a website that finds the same face across the internet and offers a free trial. The investigator uploads the image and gets social media profiles. Nobody has asked where the site found its photos, or whether the organisation may use it.

## 2. Why it happens

To a user, Clearview looks like an ordinary search engine for faces: the user uploads a photo, and the service returns web addresses of matching images scraped from the open internet [8]. The images, more than 30 billion by 2024, come from news sites, social media and online videos [1, 4].

The regulators saw three problems. Clearview had no legal basis for collecting the photos [1, 3, 9]. The people in them were not properly informed [1, 2, 9]. And the face codes used for matching are biometric data, which the GDPR prohibits collecting and using unless an exception applies [4, 9].

Clearview says it has no place of business or customers in the EU, and called the Dutch decision "unenforceable" [10]. The Dutch regulator turned to users at home: Dutch organisations that use Clearview "may therefore expect hefty fines" [4].

> **IAPQB view.** Four EU regulators fined the company that built the database, and none of the sources here shows that it stopped or paid [3, 4, 11]. The one sanction here that a court has upheld fell on a user: the Swedish police, over a tool that a few employees had used without approval [7, 8].

## 3. Four cases

### 3.1 Rome, Athens and Paris, 2022: three fines of €20 million

Italy's data protection authority fined Clearview €20 million in a decision of 10 February 2022. It rejected the company's claim of a "legitimate interest", banned further collection and processing of data on people in Italy and ordered that data erased [1]. Greece's authority imposed the same fine and similar orders in July 2022 [2]. France's CNIL fined Clearview €20 million in October 2022 and gave it two months to stop processing data on people in France without a legal basis and to delete it, or pay €100,000 for each day of delay. Clearview "did not send any proof of compliance", so on 13 April 2023 the CNIL imposed an overdue penalty payment of €5.2 million. In May 2023, the CNIL said Clearview had paid none of its penalties [3, 12].

### 3.2 The Hague, 2024: the largest fine and a warning to users

The Dutch regulator fined Clearview €30.5 million in a decision of 16 May 2024, announced on 3 September 2024 [4, 9]. Because Clearview had not stopped, the regulator added orders with penalties of up to €5.1 million in total. Clearview did not object, so it cannot appeal. The regulator's chairman said that "Clearview breaks the law, and this makes using the services of Clearview illegal" [4]. In October 2025, the privacy group noyb filed a criminal complaint against Clearview in Austria, saying the fines have not been paid [11].

### 3.3 London, 2022 to 2026: a fine still in court

In May 2022, the UK Information Commissioner's Office (ICO) fined Clearview £7.5 million and told it to stop scraping and using UK residents' data and to delete it [5, 6]. In 2023, the First-tier Tribunal ruled that the processing fell outside UK data protection law because Clearview's clients were foreign law enforcement and government bodies [5, 6]. On 6 October 2025, the Upper Tribunal disagreed, finding that the processing "is related to monitoring of behaviour of UK residents", and sent the case back [5, 13]. Clearview was given permission to appeal, and the Court of Appeal heard the case in October 2026 [5, 6]. No judgment was found by 22 November 2026.

### 3.4 Stockholm, 2021: the police as the user

In February 2021, Sweden's data protection authority, IMY, found that the police had used Clearview several times. According to the police, "a few employees have used the application without any prior authorisation". There was no impact assessment, organisational measures were not sufficient, and biometric data had been processed unlawfully. IMY fined the police SEK 2,500,000 (about €250,000) and ordered training, information to the people affected where confidentiality rules allow, and steps to have the uploaded data erased [7]. On 30 September 2021, the Administrative Court in Stockholm rejected the police's appeal in full and found the fine well balanced and deterrent [8].

## 4. How practitioners handle it now

**The organisation answers for what its staff upload.** The Stockholm court held the police responsible as controller for a tool that the authority had neither supplied nor approved [8]. IMY's decision says the police must have clear rules on which IT tools staff may use [8].

**An impact assessment comes before the first search, and a test counts.** The police argued that a few employees had only tried a free app for a short time. The court found no exception to the duty to carry out an impact assessment before processing begins [8].

**Staff rules name biometric data and facial recognition.** The police guidelines did not deal with either in any detail, and the court said a guideline does not in itself meet the legal duty. The police began revising its training to say that outside applications need a prior legal assessment [8].

**The vendor's data source is checked against the EU ban on face scraping.** Since 2 February 2025, Article 5(1)(e) of the EU AI Act has banned placing on the market, putting into service for this specific purpose, or using AI systems that create or expand facial recognition databases through "the untargeted scraping of facial images from the internet or CCTV footage" [14, 15]. The Digital Omnibus on AI of 8 July 2026 added two new bans and delayed the main high-risk rules, but left this ban unchanged [14, 15].

## 5. What to take from this

**For staff who use AI and search tools at work.** Before uploading a photo of a person to any outside search or recognition tool, compare the tool's name with the organisation's approved list. If it is not there, do not upload, even for a free test, and send the name to the data protection officer. In Sweden, what the police called a short test of a free app ended in a fine on the whole authority [7, 8].

**For managers and buyers.** At the purchase step, ask the vendor in writing where its images came from and on what legal basis, and compare the answer with these decisions. Photos scraped from websites and social media without a legal basis fail this check [1, 3, 9, 14]. The impact assessment is finished before the first search, including any trial [8], and the data protection officer signs it.

**For trainers, compliance teams and employers.** At the next review of staff guidelines and training, check that they name biometric data and facial recognition and require a legal assessment before any outside application is used [8]. Where this is missing, add it, with a named person who approves exceptions.

## 6. Limits of this report

The Italian, Greek and Dutch decisions are described from the regulators' summaries, and the French ones from news reports quoting the CNIL, whose pages on the case no longer open. The Swedish judgment was read in full; no later ruling was found. On payment, the latest statements found are from 2023 and 2025 [3, 11]. The Swedish case was decided under Sweden's Criminal Data Act, not the GDPR [7]. A November 2025 proposal to amend the GDPR was still a proposal; the Council agreed its negotiating position on 21 October 2026 [16]. The cases cover one company and European regulators and courts only.

## References

[1] Garante per la protezione dei dati personali (9 March 2022). Riconoscimento facciale: il Garante privacy sanziona Clearview per 20 milioni di euro. Vietato l’uso dei dati biometrici e il monitoraggio degli italiani [press release with English text headed "Facial recognition: Italian SA fines Clearview AI eur 20 million"]. https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/9751323

[2] Hellenic Data Protection Authority (13 July 2022). Imposition of fine on Clearview AI, Inc [Decision 35/2022]. https://www.dpa.gr/en/en/enimerwtiko/prakseisArxis/imposition-fine-clearview-ai-inc

[3] Lomas, N. (10 May 2023). Clearview fined again in France for failing to comply with privacy orders. TechCrunch. https://techcrunch.com/2023/05/10/clearview-ai-another-cnil-gspr-fine/ (quotes the CNIL press release "Facial recognition: the CNIL imposes a penalty payment on CLEARVIEW AI", which no longer opens at https://www.cnil.fr/en/facial-recognition-cnil-imposes-penalty-payment-clearview-ai)

[4] Autoriteit Persoonsgegevens (Dutch DPA) (3 September 2024). Dutch DPA imposes a fine on Clearview because of illegal data collection for facial recognition. https://www.autoriteitpersoonsgegevens.nl/en/current/dutch-dpa-imposes-a-fine-on-clearview-because-of-illegal-data-collection-for-facial-recognition

[5] Information Commissioner's Office (8 October 2025; updated 19 December 2025). UK Upper Tribunal hands down judgment on Clearview AI Inc. https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/10/uk-upper-tribunal-hands-down-judgment-on-clearview-ai-inc

[6] Harris-Davison, R. (20 October 2026). Clearview AI fights £7.5m UK privacy fine over scraped web photos. City AM. https://www.cityam.com/clearview-ai-fights-7-5m-uk-privacy-fine-over-scraped-web-photos/

[7] Integritetsskyddsmyndigheten (IMY) (11 February 2021; updated 6 May 2021). Police unlawfully used facial recognition app. https://www.imy.se/en/about-us/arkiv/nyhetsarkiv/police-unlawfully-used-facial-recognition-app/

[8] Förvaltningsrätten i Stockholm (30 September 2021). Dom, mål nr 4756-21 [judgment, Polismyndigheten v Integritetsskyddsmyndigheten, in Swedish, with IMY's decision of 10 February 2021 attached]. Copy published by Publikt. https://www.publikt.se/sites/publikt/files/2021-10/Stockholm%20FR%204756-21%20Aktbil%2027%2C%20DOM%20-%20Integritetsskyddsmyndigh.pdf

[9] Autoriteit Persoonsgegevens (Dutch SA) (3 September 2024). Dutch Supervisory Authority imposes a fine on Clearview because of illegal data collection for facial recognition. European Data Protection Board, national news. https://www.edpb.europa.eu/news/dutch-supervisory-authority-imposes-a-fine-on-clearview-because-of-illegal-data-collection-for_en

[10] Speed, R. (3 September 2024). Data watchdog fines Clearview AI $33M for 'illegal' data collection. The Register. https://www.theregister.com/software/2024/09/03/data-watchdog-fines-clearview-ai-33m/1298822

[11] Foo, Y. C., & Marchandon, L. (28 October 2025). Clearview AI faces criminal complaint in Austria for suspected privacy violations. Reuters, as published by The Star. https://www.thestar.com.my/tech/tech-news/2025/10/28/clearview-ai-faces-criminal-complaint-in-austria-for-suspected-privacy-violations

[12] Clavey, M. (15 May 2023). La CNIL inflige 5 millions d’euros d’astreinte à Clearview, mais comment contraindre à payer ? Next. https://next.ink/1126/la-cnil-inflige-5-millions-deuros-dastreinte-a-clearview-mais-comment-contraindre-a-payer/

[13] Clearview AI Inc v The Information Commissioner, Court of Appeal (Civil Division) (14 January 2026). Appellant's appeal skeleton argument. Published at judiciary.uk. https://www.judiciary.uk/wp-content/uploads/2026/10/WC-2026.10.19-Clearview-Appellant.pdf

[14] European Commission, AI Act Service Desk. Article 5: Prohibited AI practices [consolidated text as at 27 July 2026]. https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5 (accessed 2026-11-22)

[15] European Parliament and Council of the European Union (8 July 2026). Regulation (EU) 2026/1744 of the European Parliament and of the Council of 8 July 2026 amending Regulations (EU) 2024/1689, (EU) 2018/1139 and (EU) 2023/1230 as regards the simplification of the implementation of harmonised rules on artificial intelligence (Digital Omnibus on AI). EUR-Lex. https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng (text read in the final adopted version, PE-CONS 30/1/26 REV 1: https://data.consilium.europa.eu/doc/document/PE-30-2026-REV-1/en/pdf)

[16] European Parliament. The Digital Omnibus Regulation Proposal [legislative train page]. https://www.europarl.europa.eu/legislative-train/theme-a-new-plan-for-europe-s-sustainable-prosperity-and-competitiveness/file-digital-package (accessed 2026-11-22; information updated as of 25 October 2026)

## How to cite

IAPQB (2026). Clearview AI and the European fines: what European regulators and courts decided about a face database built from internet photos, and what it means for organisations that use such tools. IAPQB Report No. 67. International AI Practice Qualification Board. https://iapqb.org/research/067-clearview-ai-european-fines.html

## About this report

Prepared by IAPQB. Each fact comes from the sources listed, and each source was opened and checked on 22 and 23 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
