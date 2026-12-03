# Face scanning at the shop door

**What the Rite Aid and Bunnings cases show about running facial recognition in shops**

IAPQB Report No. 66 · Case file · Published 3 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- The US Federal Trade Commission (FTC) said the pharmacy chain Rite Aid used facial recognition in hundreds of stores from 2012 to 2020. It said the system produced thousands of false matches, and staff acting on them searched customers or called the police [1, 2].
- The FTC said Rite Aid did not test accuracy before use, kept almost no training records and could not track false matches [2]. Rite Aid disagreed, and settled [3, 4].
- A 2024 order bans Rite Aid from facial recognition for five years, with conditions for any later biometric system [4, 5]. In Australia in 2026, a tribunal accepted the retailer Bunnings' use of facial recognition against serious retail crime, but upheld findings that it had not properly told customers [6, 7].
- Before a vendor's AI system goes live, compare the vendor's contract terms on accuracy with the operator's own test results, and keep the system off until a named owner signs that comparison.

## 1. A familiar situation

A pharmacy security worker gets a phone alert: a shopper at the entrance matches a photo in the store's database. The alert shows two photos and the instruction "Approach and Identify", which at Rite Aid meant asking the person to leave and calling the police if they refused [2]. It does not say how close the match is.

## 2. Why it happens

A shop's facial recognition system compares each face at the door with enrolled photos and alerts staff when the match score passes a threshold. The vendor supplies the software, but the shop decides which photos are enrolled, what staff do next and whether anyone counts errors. Rite Aid also set the alert threshold with its vendors [2].

At Rite Aid, the FTC said, staff were trained to "push for as many enrollments as possible", many images were of low quality, and alerts generally did not show the confidence score [1, 2]. The first vendor's contract said it "MAKES NO REPRESENTATIONS OR WARRANTIES AS TO THE ACCURACY AND RELIABILITY OF THE PRODUCT" [2]. Errors can also fall unevenly: FTC Commissioner Alvaro Bedoya wrote that such systems "can perform less effectively for people with darker skin and women" [8].

> **IAPQB view.** In both cases below, the authorities faulted the retailer for checks it skipped itself, such as testing, risk assessment, staff training and notice to customers [2, 7]. The first vendor's contract had already left the risk of wrong matches with Rite Aid [2].

## 3. What happened

### 3.1 United States, 2023: thousands of false matches

On 19 December 2023, the FTC sued Rite Aid in a federal court in Pennsylvania [1, 2]. It said Rite Aid used technology from two vendors in hundreds of stores from 2012 to 2020 and enrolled at least tens of thousands of people [1, 2]. In five days, a single enrolment produced over 900 alerts in over 130 stores. Staff acting on matches banned people, searched or detained them, accused them in front of others and called the police. Customers were not told about the system [2].

The complaint said Rite Aid "failed to test or assess the technology's accuracy before deploying" it. Policy called for one to two hours of training, but in nearly all cases there was no record of it, and the materials mentioned false matches briefly or not at all. Staff did not have to check identification before requiring people to leave, and Rite Aid "had no way to track false positives" [2]. About 60% of the stores using the system were in plurality non-White areas, although about 80% of all its stores were in plurality-White areas [2].

Rite Aid said it was "pleased to reach an agreement" and that "we fundamentally disagree with the facial recognition allegations" [3]. In the order, it neither admitted nor denied them [4].

### 3.2 United States, 2024: a five-year ban with conditions

A federal judge signed the order on 23 February 2024, after bankruptcy court approval [5]. It bars Rite Aid for five years from using facial recognition in any retail store, retail pharmacy or online retail platform. Rite Aid had to delete the images and any models or algorithms derived from them. Any later biometric system needs the monitoring programme described in section 4 [4]. Commissioner Bedoya called the order "a baseline for what a comprehensive algorithmic fairness program should look like" [8].

Rite Aid filed for bankruptcy again in May 2025 and closed its last stores in early October 2025 [9, 10]. The FTC's case page lists no change to the order since 8 March 2024 [11].

### 3.3 Australia, 2026: entitled to scan, faulted on safeguards

Bunnings used facial recognition technology (FRT) on customers entering more than 60 stores in New South Wales and Victoria over three years to November 2021 [6, 12]. In November 2024, the Privacy Commissioner found breaches of privacy law on consent, notice and Bunnings' privacy policy [12, 13].

On 4 February 2026, the Administrative Review Tribunal found that Bunnings "was entitled to use FRT for the limited purpose of combatting very significant retail crime" [6, 14]. It departed from the consent finding but upheld findings that Bunnings breached Australian Privacy Principles 1 and 5, on governance and notice [6, 7]. It said Bunnings should have completed a "formal, structured and documented" risk assessment [7]. The Privacy Commissioner did not appeal [6]. Releasing updated guidance, the Privacy Commissioner said: "A precautionary approach to the deployment of FRT is required under Australian law" [13].

## 4. How practitioners handle it now

**Risks are assessed in writing before switch-on.** The Rite Aid order requires a written risk assessment before use and every 12 months [4]. Australia's Privacy Commissioner expects "a detailed risk assessment specific to their circumstances before deploying the technology" [6].

**Vendor claims are checked against local tests.** In 2023 the FTC said it would consider whether a business failed to "evaluate the practices and capabilities" of vendors [15]. The Rite Aid order bars any system without "competent and reliable scientific evidence" of accuracy, and requires tests under conditions like actual use, before use and every 12 months, including for "any statistically significant variation" in errors between demographic groups [4].

**Training covers what a match means.** The FTC named failure to provide "appropriate training for employees and contractors" [15]. The Rite Aid order requires yearly training on known limitations and on biases "such as automation bias and confirmation bias" [4].

**People are told, and they can complain.** The FTC named "surreptitious and unexpected collection or use" of biometric data [15]. The Rite Aid order requires written notice to enrolled people and to people facing action, before the action where possible, and answers to complaints within 30 days of acknowledgement [4].

**Use is reviewed, and it stops while risks remain.** The FTC named failure to conduct "ongoing monitoring" [15]. The Rite Aid order requires a programme review at least every 12 months and bars use while risks of substantial injury remain [4].

## 5. What to take from this

**For people who act on AI alerts at work.** Before anyone approaches a flagged person, compare the enrolled photo with the live image and check the confidence score. If the score is missing or the photo is poor, treat the alert as unconfirmed and only observe; the duty manager decides any request to leave and records it. Rite Aid's alerts generally showed no score, and staff did not have to check identity [2].

**For managers.** At go-live, put the vendor contract's accuracy terms next to the operator's own test results from its stores, split by demographic group. If the contract disclaims accuracy and there are no local results, the system stays off. A named owner signs the comparison and repeats it every 12 months, the interval the Rite Aid order sets for its assessment [2, 4].

**For employers and training providers.** Grant access to the alert screen only after a dated record shows training on false matches and automation bias, renewed every year. The person who grants access signs the record. Rite Aid kept no training record in nearly all cases [2].

## 6. Limits of this report

The Rite Aid facts are FTC allegations that no court tested [4]. Order terms are quoted from the version proposed in December 2023 [4]. Rite Aid has closed its stores, and how the order now applies is unclear [9, 11]. The FTC's page for its 2023 biometric policy statement showed no withdrawal notice on 2026-11-22 [16]. The Bunnings decision could not be opened. Lawyers Weekly dates it to 4 February 2026, the Privacy Commissioner's later release says March 2026, and sources give 62 or 63 stores [12, 13, 14]. The report covers two countries and tests no system.

## References

[1] Federal Trade Commission (19 December 2023). Rite Aid Banned from Using AI Facial Recognition After FTC Says Retailer Deployed Technology without Reasonable Safeguards. Press release. https://www.ftc.gov/news-events/news/press-releases/2023/12/rite-aid-banned-using-ai-facial-recognition-after-ftc-says-retailer-deployed-technology-without

[2] Federal Trade Commission v. Rite Aid Corporation and Rite Aid Hdqtrs. Corp., No. 2:23-cv-05023 (E.D. Pa.). Complaint For Permanent Injunction and Other Relief, Document 1, filed 19 December 2023. https://www.ftc.gov/system/files/ftc_gov/pdf/2023190_riteaid_complaint_filed.pdf

[3] Valinsky, J. (20 December 2023). Rite Aid's 'reckless' use of facial recognition got it banned from using the technology in stores. CNN Wire, as published by ABC7 Los Angeles. https://abc7.com/rite-aid-facial-recognition-ban/14206439/

[4] Federal Trade Commission v. Rite Aid Corporation and Rite Aid Hdqtrs. Corp., No. 2:23-cv-5023 (E.D. Pa.). [Proposed] Stipulated Order for Permanent Injunction and Other Relief, with Attachment A (Decision and Order), Document 2-2, filed 19 December 2023. https://www.ftc.gov/system/files/ftc_gov/pdf/2023190_riteaid_stipulated_order_filed.pdf

[5] Federal Trade Commission v. Rite Aid Corporation and Rite Aid Hdqtrs. Corp., No. 2:23-cv-5023 (E.D. Pa.). Stipulated Order for Permanent Injunction and Other Relief, Document 19, signed 23 February 2024, filed 26 February 2024. https://www.ftc.gov/system/files/ftc_gov/pdf/DE019-StipulatedOrderforPermanentInjunctionandOtherRelief.pdf

[6] Office of the Australian Information Commissioner. Privacy Commissioner statement on Administrative Review Tribunal’s Bunnings decision. https://www.oaic.gov.au/news/media-centre/privacy-commissioner-statement-on-administrative-review-tribunals-bunnings-decision (accessed 2026-11-22)

[7] Office of the Australian Information Commissioner. OAIC statement on Administrative Review Tribunal’s Bunnings decision. https://www.oaic.gov.au/news/media-centre/oaic-statement-on-administrative-review-tribunals-bunnings-decision (accessed 2026-11-22)

[8] Bedoya, A. M. (19 December 2023). Statement of Commissioner Alvaro M. Bedoya On FTC v. Rite Aid Corporation & Rite Aid Headquarters Corporation. Federal Trade Commission, Commission File No. 202-3190. https://www.ftc.gov/system/files/ftc_gov/pdf/2023190_commissioner_bedoya_riteaid_statement.pdf

[9] Bacon, A. (4 October 2025, updated 6 October 2025). Rite Aid closes all remaining stores after 63 years in business. CNN Wire, as published by ABC7 New York. https://abc7ny.com/post/rite-aid-closes-remaining-stores-more-60-years-business/17937848/

[10] Eyewitness News (4 October 2025). Rite Aid closes the last of its stores on Friday after declaring bankruptcy in spring. ABC7 New York (WABC-TV). https://abc7ny.com/post/rite-aid-closes-last-stores-friday-declaring-bankruptcy-spring/17934215/

[11] Federal Trade Commission. Rite Aid Corporation, FTC v. [case page; last updated 8 March 2024]. https://www.ftc.gov/legal-library/browse/cases-proceedings/2023190-rite-aid-corporation-ftc-v (accessed 2026-11-22)

[12] Godde, C., & Sciberras, A. (5 February 2026). Crime 'entitled' Bunnings to snag shoppers' facial data. Australian Associated Press. https://aapnews.aap.com.au/news/crime-entitled-bunnings-to-snag-shoppers-facial-data (date from the page's metadata; no date is shown on the page)

[13] Office of the Australian Information Commissioner. Privacy Commissioner publishes updated guidance on facial recognition in retail spaces. https://www.oaic.gov.au/news/media-centre/privacy-commissioner-publishes-updated-guidance-on-facial-recognition-in-retail-spaces (accessed 2026-11-22)

[14] Tse, C. (11 February 2026). Lessons from Bunnings’ successful face-recognition appeal. Lawyers Weekly. https://www.lawyersweekly.com.au/biglaw/43778-lessons-from-bunnings-successful-face-recognition-appeal

[15] Federal Trade Commission (18 May 2023). FTC Warns About Misuses of Biometric Information and Harm to Consumers. Press release. https://www.ftc.gov/news-events/news/press-releases/2023/05/ftc-warns-about-misuses-biometric-information-harm-consumers

[16] Federal Trade Commission (18 May 2023). Policy Statement of the Federal Trade Commission on Biometric Information and Section 5 of the Federal Trade Commission Act. https://www.ftc.gov/legal-library/browse/policy-statement-federal-trade-commission-biometric-information-section-5-federal-trade-commission (accessed 2026-11-22)

## How to cite

IAPQB (2026). Face scanning at the shop door: what the Rite Aid and Bunnings cases show about running facial recognition in shops. IAPQB Report No. 66. International AI Practice Qualification Board. https://iapqb.org/research/066-rite-aid-facial-recognition.html

## About this report

Prepared by IAPQB. Each fact comes from the sources listed, and each source was opened and checked on 22 and 23 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
