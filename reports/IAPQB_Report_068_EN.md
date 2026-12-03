# Italy's €15 million fine on OpenAI

**What Italy's privacy regulator found about ChatGPT, why a court annulled the fine, and what chatbot deployers can check**

IAPQB Report No. 68 · Case file · Published 3 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- In March 2023, Italy's data protection authority, the Garante, temporarily limited OpenAI's use of Italian users' data, citing training without a legal basis and the lack of an age check. ChatGPT returned four weeks later with a privacy notice, objection forms and an age question [1, 2, 3].
- In December 2024, the Garante fined OpenAI €15 million for training without first identifying a legal basis, breaking transparency rules, having no age verification and not reporting a data breach [4].
- In March 2026, the Court of Rome annulled the decision without ruling on these findings, because OpenAI's EU establishment in Ireland had made the Irish regulator the lead authority [5, 6].
- Before signing a chatbot contract, get the vendor's written answer on whether users' conversations will train its models and on what legal basis, and check that the privacy notice says the same.

## 1. A familiar situation

A product manager at an online shop is asked to add a chatbot to the website. The contract has a long data annex. Nobody asks whether customer conversations will train the vendor's model, what the privacy notice says about the chatbot, or whether anything enforces the age limit in the terms. In 2023, Italy's data protection authority raised the same issues with the maker of ChatGPT [1].

## 2. Why it happens

A chatbot takes in whatever people type, including personal data. Training a model on those conversations needs its own legal basis [2, 4]. The European Data Protection Board (EDPB) said in December 2024 that a conversational agent can rely on legitimate interest, "but only if the processing is shown to be strictly necessary and the balancing of rights is respected" [7]. If a model was developed with unlawfully processed personal data, this "could have an impact on the lawfulness of its deployment, unless the model has been duly anonymised" [7].

An age limit in the terms is not enforced unless the sign-up checks it. In 2023, OpenAI's terms addressed users over 13, with no age verification [1]. Replika's maker had declared minors excluded and, until February 2023, had no age verification [8].

> **IAPQB view.** The Court of Rome annulled the OpenAI decision because the Garante was not the competent authority, without examining the findings [5]. The same gaps in legal basis, privacy notices and age checks appear in the Garante's 2023 conditions for OpenAI and in its Replika decision [2, 8]. The ruling concerned only which regulator could decide the case and left the findings untested [9].

## 3. What happened

### 3.1 Rome, 2023: four weeks of limitation

On 30 March 2023, the Garante imposed "an immediate temporary limitation on the processing of Italian users' data by OpenAI" [1]. It cited a breach reported on 20 March affecting conversations and payment information, missing information for the people concerned, "no legal basis underpinning the massive collection and processing of personal data" for training, and no age verification [1]. On 11 April, it ordered a clear notice, consent or legitimate interest for training, easy ways to object, an age gate, and age verification by 30 September 2023 [2, 3]. On 28 April, it announced that OpenAI had reinstated the service with a notice, objection forms and an age question [3].

### 3.2 Rome, 2024: a €15 million fine on four grounds

Decision No. 755 of 2 November 2024, announced on 20 December, found that OpenAI had not notified the March 2023 breach and had "processed users' personal data to train ChatGPT without first identifying an appropriate legal basis" [4]. It had also broken transparency duties and lacked age verification, so children under 13 risked inappropriate answers. The fine took account of OpenAI's "cooperative attitude", and a six-month media campaign, including on how to object to training, was ordered [4]. As OpenAI had set up its European headquarters in Ireland, the Garante sent the file to the Irish Data Protection Commission for any ongoing infringements [4]. OpenAI called the decision "disproportionate" and said it would appeal [6].

### 3.3 Rome, 2025 to 2026: the court annuls the decision

On 21 March 2025, the Court of Rome suspended the fine on condition of a guarantee for the full amount, and the campaign order was suspended automatically [5]. On 18 March 2026, in judgment No. 4153/2026, it annulled the whole decision [4, 5, 9].

The full reasons, made public on 28 May 2026, concern jurisdiction only [5, 9]. From 15 February 2024, OpenAI's Irish company was its single EU establishment, so the Irish regulator became the lead authority, and the open Italian case should have gone to Ireland. This also covered infringements already over, which in the Garante's view included the unreported breach [5, 9, 10]. The court did not examine the findings or the fine [5]. The Garante's website says the decision was "temporaneamente rimosso" (temporarily removed) [4]. Commentators wrote that the Garante could still appeal to the Court of Cassation [9, 10].

### 3.4 Rome, 2025: a €5 million fine on the maker of Replika

On 10 April 2025, the Garante fined Luka Inc., the US company behind the chatbot Replika, €5 million [8]. Until 2 February 2023, Luka had identified no legal basis for the processing. Its privacy policy was "inadequate in several respects", and until that date it had no age verification "despite having declared that minors were excluded from potential users". The check in use at the time of the decision "continues to be deficient in several respects" [8].

## 4. How practitioners handle it now

**The legal basis for training on conversations is chosen and recorded before training starts.** The Garante required consent or legitimate interest in 2023 and faulted OpenAI in 2024 for not identifying a basis first [2, 4]. The EDPB says a three-step test helps assess legitimate interest [7].

**Users and non-users get a notice they can find and a simple way to object.** To return to Italy, OpenAI published a notice for both groups and an "online, easily accessible ad-hoc form" for objections [3]. The Garante found Replika's privacy policy inadequate [8].

**Age checks are in place before launch and are tested afterwards.** The 2023 conditions required an age gate at first access and age verification by 30 September 2023 [2]. In 2025, the Garante reported that Replika's current check was still deficient [8].

**Breaches that may put people at risk are reported to the regulator within 72 hours.** The GDPR expects notification "where feasible, not later than 72 hours after having become aware of it" [11, recital 85]. The Garante faulted OpenAI for not notifying the March 2023 breach [4]. A Commission proposal of 19 November 2025 would extend this to 96 hours [12]. In its negotiating mandate of 21 October 2026, the Council backed a longer deadline; the European Parliament's tracker still listed the proposal as tabled [13].

## 5. What to take from this

**For teams that launch or run a chatbot.** At the final check before launch, compare the minimum age in the terms with what the sign-up actually checks. If nothing enforces the limit, the launch waits. The product owner records the comparison, and the data protection officer signs it. OpenAI in 2023 and Luka both stated an age limit without verifying age [1, 8].

**For managers and buyers.** Before signing, get the vendor's written answer on whether users' conversations will train models and on what legal basis, and compare it with the privacy notice. If no basis is named, or the contract allows training that the notice does not mention, the contract waits. The buyer and the data protection officer sign off together. The Garante's 2023 order and both fines concerned a missing legal basis [1, 4, 8].

**For data protection officers.** List the chatbot and its conversation logs as a named system in the breach response plan. When the vendor reports an incident affecting conversations or payment data, the data protection officer decides at once whether to notify the regulator, so that any notice meets the 72-hour limit, and signs a record of the reasons [11]. OpenAI's March 2023 breach affected both, and the Garante found it was not notified [1, 4].

## 6. Limits of this report

The Garante's findings are the regulator's view; the court did not examine them [5]. The 2024 decision is described from the Garante's press release [4]. By 22 November 2026, this report found no news on a Cassation appeal or on the Irish regulator's follow-up. The Replika decision is described from the regulator's summary, and this report did not find whether Luka appealed [8]. The Commission's proposal was not law when read for this report [12, 13]. The EU AI Act is not covered.

## References

[1] Garante per la protezione dei dati personali (31 March 2023). Artificial intelligence: stop to ChatGPT by the Italian SA. Personal data is collected unlawfully, no age verification system is in place for children [English version of the press release, doc. web 9870847]. https://www.garanteprivacy.it/garante/doc.jsp?ID=9870847

[2] Garante per la protezione dei dati personali (12 April 2023). ChatGPT: Italian SA to lift temporary limitation if OpenAI implements measures. 30 April set as deadline for compliance [English version of the press release, doc. web 9874751]. https://www.garanteprivacy.it/home/docweb/-/docweb-display/print/9874751

[3] Garante per la protezione dei dati personali (28 April 2023). ChatGPT: OpenAI reinstates service in Italy with enhanced transparency and rights for european users and non-users [English version of the press release, doc. web 9881490]. https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/9881490

[4] Garante per la protezione dei dati personali (20 December 2024). ChatGPT, The Italian Data Protection Authority closes the preliminary investigation. OpenAI will have to carry out a six-month information campaign and pay a fine of EUR 15 million [English version of the press release, doc. web 10085432, with a notice added after the Court of Rome judgment of 2026]. https://www.garanteprivacy.it/home/docweb/-/docweb-display/print/10085432

[5] Tribunale Ordinario di Roma, Sezione Diritti della Persona e Immigrazione (18 March 2026). [Judgment in case R.G. n. 4785/2025, OpenAI v Garante per la protezione dei dati personali, in Italian; judgment No. 4153/2026]. Copy published by Sapienza University of Rome. https://dei.web.uniroma1.it/sites/default/files/allegati/2026-05/Trib_Roma_OpenAI_Garante_2026.pdf

[6] Piscioneri, F., & Pollina, E. (19 March 2026). Italian court scraps 15-million-euro privacy watchdog fine on ChatGPT-maker OpenAI. Reuters, as published by Yahoo Finance. https://finance.yahoo.com/sectors/technology/articles/italian-court-scraps-15-million-125926950.html

[7] European Data Protection Board (18 December 2024). EDPB opinion on AI models: GDPR principles support responsible AI. https://www.edpb.europa.eu/news/edpb-opinion-on-ai-models-gdpr-principles-support-responsible-ai_en

[8] Garante per la protezione dei dati personali (21 May 2025). AI: the Italian Supervisory Authority fines company behind chatbot “Replika”. European Data Protection Board, national news. https://www.edpb.europa.eu/news/ai-the-italian-supervisory-authority-fines-company-behind-chatbot-replika_en

[9] Christakis, T., & Monga, G. (4 June 2026). Establish, Then Escape? How the Court of Rome, the One-Stop-Shop and a Single Word Opened an AI Enforcement Gap. European Law Blog. https://europeanlawblog.eu/establish-then-escape-how-the-court-of-rome-the-one-stop-shop-and-a-single-word-opened-an-ai-enforcement-gap/ (DOI 10.21428/9885764c.281d569f)

[10] Bozzo, A. (3 June 2026). ChatGPT, il Tribunale di Roma annulla la sanzione da 15 milioni del Garante: decide l’autorità capofila. NT+ Diritto, Il Sole 24 Ore. https://ntplusdiritto.ilsole24ore.com/art/chatgpt-tribunale-roma-annulla-sanzione-15-milioni-garante-decide-l-autorita-capofila-AI88UIRD

[11] European Parliament and Council of the European Union (27 April 2016). Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 on the protection of natural persons with regard to the processing of personal data and on the free movement of such data, and repealing Directive 95/46/EC (General Data Protection Regulation), recital 85. EUR-Lex. https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679

[12] European Parliament, Legislative Observatory. Document summary [summary of the Commission's Digital Omnibus proposal, procedure 2025/0360(COD), document dated 19 November 2025]. https://oeil.europarl.europa.eu/oeil/en/document-summary?id=1866785 (accessed 2026-11-22)

[13] European Parliament. The Digital Omnibus Regulation Proposal [Legislative Train Schedule page, information updated as of 25 October 2026]. https://www.europarl.europa.eu/legislative-train/theme-a-new-plan-for-europe-s-sustainable-prosperity-and-competitiveness/file-digital-package (accessed 2026-11-22)

## How to cite

IAPQB (2026). Italy's €15 million fine on OpenAI: what Italy's privacy regulator found about ChatGPT, why a court annulled the fine, and what chatbot deployers can check. IAPQB Report No. 68. International AI Practice Qualification Board. https://iapqb.org/research/068-italy-openai-fine.html

## About this report

Prepared by IAPQB. Each fact comes from the sources listed, and each source was opened and checked on 22 and 23 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
