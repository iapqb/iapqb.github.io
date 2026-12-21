# Fraud risk scores in public benefits: three European cases

**What the Netherlands, Sweden and France did after welfare and student grant fraud scores were found to pick out some groups more often**

IAPQB Report No. 105 · Case file · Published 21 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- From at least 2012 until June 2023, the Dutch student finance agency DUO chose students for home visits with a risk profile based on age, distance from the parents' address and level of education. In 2024 the government found indirect discrimination against students with a migration background, and in 2026 it set compensation of €500 or €2,000 per student [1, 3, 4, 5].
- Sweden's social insurance agency used a machine-learning model to pick claims of temporary parental benefit for fraud checks from at least 2013. After journalists reported in 2024 that it over-selected women, migrants, people on low incomes and people without a degree, the agency took the model out of use in 2025 [7, 8, 9, 10].
- In France, 15 organisations asked the Conseil d'État in October 2024 to stop the family allowances fund's (CNAF) risk score; 25 organisations were in the case by January 2026, when CNAF published its new model [11, 12, 13].
- Before a risk score chooses people for checks, compare who it selects with everyone eligible, group by group, at each step after the score. If you do not hold the data to do that, get it before launch [3, 14].

## 1. A familiar situation

A benefits team receives a ranked list each month: the files a model rates most likely to contain an error. Checks go to the top of the list. The team finds errors there, and that seems to show the list works. Nobody compares the people on the list with everyone who receives the benefit, and nobody records what happened to the people who were checked and found to have done nothing wrong.

## 2. Why it happens

A fraud score is built from past cases and from data the agency already holds. Some of that data, such as distance from home, level of education, income or being a single parent, can stand in for characteristics the law protects. An agency that does not record origin cannot easily test whether its selection treats people of different origins differently. DUO said it does not look at origin, so its follow-up study used migration data from the national statistics office [3, 6].

People were investigated because a score put them near the top. In Sweden, a high enough score triggered an investigation, and investigators could look at social media, request school and bank data and talk to neighbours [8, 10]. According to Lighthouse Reports, the agency's supervisor argued that being investigated was not a disadvantage because a person made the final decision [7].

> **IAPQB view.** In the Netherlands and Sweden, the first public evidence about who the score selected came from reporters; in France, the legal challenge came from civil society groups [2, 7, 11]. Each agency then had to answer questions about its own selection that it had not answered in public before. A person reviewing each flagged case does not test the list itself; in the Dutch follow-up, the skew continued into the home visits [3].

## 3. Three cases

### 3.1 Netherlands, 2012 to 2023: DUO's checks on the living-away grant

DUO pays a higher grant to students who live away from their parents. To check that they did, it selected students for home visits through a risk-based process. The government's 2024 announcement dates this process from January 2012 to June 2023; the 2026 compensation rule covers checks from 2009 [1, 5]. According to the Dutch data protection authority (AP), selection relied on three criteria: age, distance and level of education [1].

After reporting by NOS op 3 and Investico in 2023, the education minister stopped the system, and DUO ended the risk-based checks in the summer of 2023 [1, 2]. On 1 March 2024, the minister told parliament that research by PwC showed indirect discrimination, and apologised [3]. A follow-up study by the foundation Algorithm Audit, published by DUO on 22 May 2024, found that students with a migration background had been indirectly discriminated against. Students with a non-European migration background were over-represented at several steps, apparently including the home visits, and made up 86% of the students who lodged an objection [3, 6].

On 11 November 2024, the government announced that more than 10,000 current and former students checked between January 2012 and June 2023 would get all fines and recoveries back, because the decisions rested on unlawfully obtained evidence; it reserved €61 million. The same announcement said the AP had found unlawful, discriminatory processing under the GDPR [1, 2]. DUO began the first revisions and repayments in September 2025 [5].

On 2 April 2026, the minister announced compensation: €500 for about 12,000 students who were visited without any measure, and €2,000 for about 10,000 students who received a measure such as a lower grant. About 4,000 students from a pilot phase have to register themselves. The government set aside €80 million, including €4 million for legal aid [4]. The policy rule, dated 6 November 2026, was published in the Government Gazette on 24 November 2026. It adds statutory interest for the second group and up to €333 for legal help. Students in that group who turn down the €2,000 offer can choose an individual assessment instead, with up to €333 more for legal help; that choice is final [5].

### 3.2 Sweden, 2013 to 2025: a model for temporary parental benefit

Försäkringskassan, the Swedish Social Insurance Agency, used a machine-learning risk profile to choose claims of temporary parental benefit, the payment for parents who stay home with a sick child, for targeted checks. It was in use from at least 2013 [8, 10].

On 27 November 2024, Lighthouse Reports and Svenska Dagbladet published an analysis of data on more than 6,000 people the model flagged in 2017. They found that women, migrants, people on low incomes and people without a university education were over-selected, and that people in these groups who had done nothing wrong were more likely to be wrongly flagged [7]. Amnesty International said the same day that the system must be discontinued immediately [8].

The data protection authority IMY opened a supervision in June 2025. In its reply of 5 September 2025, the agency said it had taken the model out of use a little over a month earlier and had no plans to reinstate it. On 18 November 2025, IMY closed the case without further investigation because the processing had stopped. The decision records that a machine-learning profile was used but makes no finding on whether it complied with the law, and sets no fine [9]. The agency told Computer Weekly it stopped using the profile to assess whether it complies with the new European AI regulation, and that it now receives absence data from employers [10].

### 3.3 France, 2024 to 2026: the CNAF risk score in the Conseil d'État

Each month, CNAF's algorithm analyses data on more than 32 million people in households receiving a benefit and calculates more than 13 million scores; the higher the score, the more likely a check [11]. CNAF's ethics committee recorded that the top 1% of scores are checked almost exhaustively, that under the 2018 model single-parent households made up 49% of that top 1%, and that there were about 160,000 such checks in 2024 [14]. Amnesty International France says low income, unemployment and the RSA and AAH benefits (minimum income and adult disability allowance) raise the score [11].

On 15 October 2024, 15 organisations filed a case at the Conseil d'État on data protection and non-discrimination grounds [11, 13]. On 15 January 2026, CNAF published the source code of its current model, which it calls the 2025 model; ten more organisations joined the case on 20 January 2026, bringing the total to 25 [12, 13]. The claimants' last brief IAPQB could find is dated 30 January 2026; the coalition expected a public hearing in spring 2026 [12, 13].

CNAF's ethics committee wrote in November 2025 that it is for CNAF to show that its models are not discriminatory, recommended documentation of the model in plain language, and described the 2025 model as transitional [14].

## 4. How practitioners handle it now

Testing selection by group with data from outside the system. DUO's follow-up used national statistics on migration background because DUO did not hold it [3, 6].

Checking each step after the score. The Dutch follow-up looked at selection, home visits and objections separately, and found over-representation at more than one step [3].

Publishing the model and its documentation. CNAF published its 2025 model in January 2026, and its ethics committee asked for plain-language documentation [12, 13, 14].

Stopping a model to review it against new rules. Försäkringskassan said it stopped its profile to assess it against the European AI regulation; IMY then closed its supervision because the processing had ended [9, 10].

Budgeting for repair. In the Dutch case, repayments began about two years after the system stopped, and the compensation rule followed in November 2026 [1, 5].

## 5. What to take from this

- Errors found among the people a score selects do not show that the selection was fair. Compare the selected group with everyone eligible, by the groups the law protects, before launch and at fixed intervals.
- Run the same comparison for each step after the score: who is visited, who gets a measure, who objects. The Dutch study found the skew in later steps too [3].
- If you do not hold the data for that comparison, arrange it before launch, from a statistics office or an independent auditor [3, 6].
- Write down in advance which result will stop the model, and who signs that decision.

## 6. Limits of this report

This report covers three public agencies in three countries and uses official documents, a supervisory decision, a party's court filing, news reports and NGO statements. Dutch, Swedish and French sources were translated by IAPQB. The Swedish findings on who was over-selected come from the journalists' analysis; IMY did not assess them [7, 9]. The French figures on checks come from CNAF's ethics committee and Amnesty International France; the claimants' brief is one party's argument [11, 13, 14]. IAPQB found no Conseil d'État decision in the case as of 21 December 2026. The start year of the Dutch checks differs between sources (2009 or 2012) [1, 5].

## References

[1] Ministerie van Onderwijs, Cultuur en Wetenschap (11 November 2024). Gecontroleerde (oud-)studenten met uitwonendenbeurs krijgen geld terug. Rijksoverheid.nl. https://www.rijksoverheid.nl/actueel/nieuws/2024/11/11/gecontroleerde-oud-studenten-met-uitwonendenbeurs-krijgen-geld-terug

[2] NOS (11 November 2024). Geld terug voor studenten na discriminerende fraudeopsporing. https://nos.nl/artikel/2544123-geld-terug-voor-studenten-na-discriminerende-fraudeopsporing

[3] DUO (22 May 2024). Vervolgonderzoek bevestigt indirecte discriminatie controles uitwonendenbeurs. Press release. https://duo.nl/organisatie/pers/vervolgonderzoek-bevestigt-indirecte-discriminatie-controles-uitwonendenbeurs.jsp

[4] NOS (2 April 2026). Schadevergoeding van 500 of 2000 euro voor studenten vanwege discriminatie DUO. https://nos.nl/artikel/2608857-schadevergoeding-van-500-of-2000-euro-voor-studenten-vanwege-discriminatie-duo

[5] Minister van Onderwijs, Cultuur en Wetenschap (6 November 2026). Beleidsregel schadeafhandeling controle uitwonendenbeurs. Staatscourant 2026, nr. 40977 (24 November 2026). https://zoek.officielebekendmakingen.nl/stcrt-2026-40977.pdf

[6] DUO. Herziening uitwonendenbeurs. https://duo.nl/herziening-uitwonendenbeurs (accessed 2026-12-21)

[7] Lighthouse Reports, with Svenska Dagbladet (27 November 2024). Sweden's Suspicion Machine. https://www.lighthousereports.com/investigation/swedens-suspicion-machine/

[8] Amnesty International (27 November 2024). Sweden: Authorities must discontinue discriminatory AI systems used by welfare agency. https://www.amnesty.org/en/latest/news/2024/11/sweden-authorities-must-discontinue-discriminatory-ai-systems-used-by-welfare-agency/

[9] Integritetsskyddsmyndigheten (18 November 2025). Beslut efter tillsyn enligt dataskyddsförordningen – Försäkringskassan. IMY-2025-11828. https://www.imy.se/globalassets/dokument/beslut/2025/beslut-tillsyn-forsakringskassan.pdf

[10] Klovig Skelton, S. (20 November 2025). Swedish welfare authority suspends 'discriminatory' AI model. Computer Weekly. https://www.computerweekly.com/news/366634703/Swedish-welfare-authorities-suspend-discriminatory-AI-model

[11] Amnesty International France (16 October 2024). L'algorithme de notation de la CNAF attaqué devant le Conseil d'État par 15 organisations. https://www.amnesty.fr/communiques/lalgorithme-de-notation-de-la-cnaf-attaque-devant-le-conseil-detat-par-15-organisations/

[12] La Quadrature du Net (20 January 2026). CNAF's discriminatory scoring algorithm: 10 new organisations join the case before the Conseil d'État in France. EDRi. https://edri.org/our-work/cnafs-discriminatory-scoring-algorithm-10-new-organisations-join-the-case-before-the-conseil-detat-in-france/

[13] La Quadrature du Net and others (30 January 2026). Mémoire en observations, Conseil d'État, case no. 498440. https://www.laquadrature.net/wp-content/uploads/sites/8/2026/02/08_LQDN_Cnaf_Observations.pdf

[14] Caisse nationale des allocations familiales (20 November 2025). Compte rendu de la réunion du 4 novembre 2025 du groupe de travail du comité d'éthique sur le datamining données entrantes (DMDE) 2025. https://www.caf.fr/sites/default/files/medias/cnaf/Professionnels/Nous_connaitre/comite_d_ethique/041125_CR_GT_comite_ethique.pdf

## How to cite

IAPQB (2026). Fraud risk scores in public benefits: three European cases. What the Netherlands, Sweden and France did after welfare and student grant fraud scores were found to pick out some groups more often. IAPQB Report No. 105. International AI Practice Qualification Board. https://iapqb.org/research/105-benefit-fraud-risk-scores.html

## About this report

Prepared by IAPQB. Each fact comes from the sources listed, and each source was opened and checked on 21 December 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
