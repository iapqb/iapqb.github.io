# When the computer is presumed right

**What the Post Office Horizon cases show about checking and disclosing system output**

IAPQB Report No. 91 · Case file · Published 14 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- From 2000 to 2013, the Post Office prosecuted sub-postmasters on figures from Horizon, its accounting system supplied by Fujitsu. The public inquiry's chair estimates that about 1,000 people in the UK were convicted on Horizon evidence [1].
- In 2019 the High Court found that bugs in Horizon could and did cause false shortfalls. In 2021 the Court of Appeal quashed the convictions of 39 people because the Post Office had failed to investigate or disclose Horizon's problems [2, 3].
- Parliament quashed more convictions in 2024. In 2025 the Ministry of Justice began reviewing the presumption that computers work correctly, with AI in scope; on 22 November 2026 its page listed no outcome [4, 5].
- Before acting against a person on a computer system's figure, check it against a record the system did not produce, and give that person the supplier's fault records for that period.

## 1. A familiar situation

A regional manager at a retail chain sees that the till system shows £3,000 missing at one shop. The shop manager says the cash was counted twice and nothing is gone. Head office has always trusted the system, and managers must pay for losses. Nobody has asked the supplier about faults that month. The regional manager must decide whether to discipline the shop manager.

## 2. Why it happens

On screen, a shortfall caused by a bug looks the same as one caused by theft. The High Court found that Horizon did not warn sub-postmasters of its bugs, some of which "lay undiscovered in the Horizon system for years" [2, para 973]. Fujitsu staff could also insert transactions into branch accounts, and these "would look as though the SPM [sub-postmaster] had done it" [2, paras 1003 to 1004].

Since 2000, courts in England and Wales have presumed that a computer was working correctly unless there is evidence to the contrary. The Ministry of Justice sums it up as "'the computer is always right', unless someone can show it is not" [5].

> **IAPQB view.** In the Horizon cases, a number on a screen was the only evidence of a loss, and the Post Office did not disclose the Fujitsu records that could test it [3, paras 18, 123 and 137]. The Ministry of Justice proposed treating output from AI and automated fraud detection software as the same kind of evidence as Horizon data [5]. A person flagged by such a tool faces the same difficulty if the organisation keeps the tool's error records to itself.

## 3. Four cases

### 3.1 London, 2019: the High Court finds the bugs

About 555 sub-postmasters sued the Post Office together [1, para 1.12; 2, para 1]. Its defence said that Fujitsu's Known Error Log was outside its control and, to its knowledge, held nothing that could affect a branch's accounts [2, para 31]. On 16 December 2019 the trial judge found that bugs could cause false shortfalls, and that this "actually has happened, and on numerous occasions" [2, para 969]. He identified 25 such bugs, 22 of them with evidence of lasting effect [3, para 48].

### 3.2 London, 2021: convictions of 39 people quashed

On 23 April 2021 the Court of Appeal quashed the convictions of 39 of the 42 people whose cases the Criminal Cases Review Commission had referred [3, paras 1 and 447]. In the 39 cases, "there was no evidence of a shortfall other than the Horizon data" [3, para 123]. The Post Office knew of serious problems with Horizon and, as far as the court was aware, disclosed none of Fujitsu's fault reports or error logs [3, paras 18 and 121]. The Post Office had "effectively sought to reverse the burden of proof" [3, para 137]. A fair trial had been impossible, even for those who pleaded guilty, and the prosecutions were "an affront to the conscience of the court" [3, paras 125, 126 and 137].

### 3.3 London, 2024: Parliament quashes convictions by law

The Post Office (Horizon System) Offences Act 2024 quashed convictions in England, Wales and Northern Ireland on the day it was passed, 24 May 2024. It covers offences such as theft and false accounting alleged between 23 September 1996 and 31 December 2018 against people working in post offices that used Horizon (any version except HNG-A). The Post Office, the Crown Prosecution Service or a named Northern Ireland authority must have brought the case, and the Court of Appeal must not have considered it [4, sections 1, 2, 10 and 11]. On 22 November 2026, legislation.gov.uk listed no known outstanding changes to the Act [4].

### 3.4 England and Wales, 2025: the government reopens the presumption

On 21 January 2025 the Ministry of Justice opened a call for evidence on the presumption. Before 2000, anyone relying on a computer statement had to show that the computer was operating properly. Now, if someone shows that the software may not have worked correctly, the party relying on the evidence must prove that it did [5]. The Ministry proposed that reform cover evidence "generated by software, including Artificial Intelligence and algorithms", such as Horizon and automated fraud detection software, and leave out material merely recorded by a device, such as text messages. The call closed on 15 April 2025, and on 22 November 2026 its page listed no summary of responses [5].

## 4. How practitioners handle it now

**The side that relies on a system's figures must look for its faults.** Prosecutors must disclose material that "might reasonably be considered capable of undermining the case for the prosecution", even after conviction [3, paras 60 to 61]. The Attorney General's guidelines require reasonable lines of inquiry "whether they point towards or away from the suspect", including material held by third parties [6, para 28].

**Courts ask what else shows the loss.** In the three appeals that failed, other evidence, such as Girobank payment data or admissions, carried the case [3, paras 384, 412 to 415, 441 and 446].

**Fault records are treated as evidence.** The High Court used Fujitsu's problem reports and Known Error Log as evidence of errors [2, para 116]. In 2013 a barrister advised the Post Office to collect all Horizon defects and complaints in one hub for future disclosure. He was then told that minutes of one resulting call had been ordered destroyed [3, para 88].

**Software used in an investigation is recorded.** The Attorney General's guidelines accept algorithms and predictive coding for reviewing digital material, with a record of the software used, who ran it and when. The defence should usually receive the search terms [6, Annex A, paras 41, 43 and 47].

**Public bodies publish what their algorithmic tools do.** Government departments, and arm's-length bodies that deliver public or frontline services or deal directly with the public, must use the UK's Algorithmic Transparency Recording Standard [7].

## 5. What to take from this

**For people who use AI or other automated tools at work.** Before a system output, such as a shortfall or a fraud flag, is used against a named person, compare it with a record the system did not produce, such as a cash count or a bank statement. If none exists, mark it unconfirmed, and the manager signs off any decision in writing. In the 39 successful appeals there was "no independent evidence of an actual shortfall" [3, para 121].

**For managers who decide on discipline or a police referral.** Before signing, ask the system's owner or supplier in writing for every logged fault and remote change affecting that account in the period. Check the dates against the alleged loss, give a copy to the person accused, and sign that this was done. As far as the court knew, none of Fujitsu's fault records reached the 42 appellants [3, para 18].

**For IT and procurement leads who buy or run such systems.** At signing or renewal, check that the contract obliges the supplier to log all faults and remote changes to customer data, and to hand the log over within a fixed number of days. The IT lead does not sign until it does. Fujitsu kept no full central record of faults found through sub-postmasters' reports, and its staff could change branch data unseen [2, paras 971 and 1003].

## 6. Limits of this report

All four cases come from one scandal, mostly in England and Wales, and do not cover Scotland or compensation. The figure of about 1,000 convictions is an estimate [1, para 3.24]. Only Volume 1 of the Inquiry's final report is out; in July 2026 the chair said he was "still some months away" from completing the rest [8, 9]. Today's version of Horizon, HNG-A, which the chair has raised doubts about, is not assessed [1, para 1.6].

## References

[1] Post Office Horizon IT Inquiry (8 July 2025). Post Office Horizon IT Inquiry Report: Volume 1 (HC 1119). https://www.postofficehorizoninquiry.org.uk/sites/default/files/2025-07/Post%20Office%20Horizon%20IT%20Inquiry%20Final%20Report%20Volume%201_0.pdf

[2] Alan Bates and Others v Post Office Limited, Judgment (No.6) "Horizon Issues" [2019] EWHC 3408 (QB), High Court of Justice, Queen's Bench Division, 16 December 2019. Courts and Tribunals Judiciary. https://www.judiciary.uk/wp-content/uploads/2019/12/bates-v-post-office-judgment.pdf

[3] Hamilton & Ors v Post Office Ltd [2021] EWCA Crim 577, Court of Appeal (Criminal Division), 23 April 2021. Find Case Law, The National Archives. https://caselaw.nationalarchives.gov.uk/ewca/crim/2021/577

[4] Post Office (Horizon System) Offences Act 2024 (2024 c. 14), 24 May 2024. legislation.gov.uk. https://www.legislation.gov.uk/ukpga/2024/14/contents (accessed 2026-11-22; status line: "There are currently no known outstanding effects")

[5] Ministry of Justice (21 January 2025). Use of evidence generated by software in criminal proceedings: Call for Evidence. GOV.UK. https://www.gov.uk/government/calls-for-evidence/use-of-evidence-generated-by-software-in-criminal-proceedings/use-of-evidence-generated-by-software-in-criminal-proceedings-call-for-evidence (status from the landing page, https://www.gov.uk/government/calls-for-evidence/use-of-evidence-generated-by-software-in-criminal-proceedings, accessed 2026-11-22)

[6] Attorney General's Office (published 29 February 2024, effective 29 May 2024). Attorney General's Guidelines on Disclosure: For investigators, prosecutors and defence practitioners. GOV.UK. https://assets.publishing.service.gov.uk/media/65e1ab9d2f2b3b00117cd803/Attorney_General_s_Guidelines_on_Disclosure_-_2024.pdf

[7] Government Digital Service (last updated 8 May 2025). Algorithmic Transparency Recording Standard Hub. GOV.UK. https://www.gov.uk/government/collections/algorithmic-transparency-recording-standard-hub (accessed 2026-11-22)

[8] Post Office Horizon IT Inquiry (8 July 2026). Progress Update from Sir Wyn Williams. https://www.postofficehorizoninquiry.org.uk/progress-update-sir-wyn-williams-0

[9] Post Office Horizon IT Inquiry. Reports and statements. https://www.postofficehorizoninquiry.org.uk/reports-and-statements (accessed 2026-11-22)

## How to cite

IAPQB (2026). When the computer is presumed right: what the Post Office Horizon cases show about checking and disclosing system output. IAPQB Report No. 91. International AI Practice Qualification Board. https://iapqb.org/research/091-post-office-horizon.html

## About this report

Prepared by IAPQB. Each fact comes from the sources listed, and each source was opened and checked on 22 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
