# The crash report that left out the dragging

**What the 2023 Cruise robotaxi case shows about reporting incidents to regulators**

IAPQB Report No. 77 · Case file · Published 5 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- On 2 October 2023, a driverless Cruise car in San Francisco ran over a pedestrian and dragged her about 20 feet (6 metres). Cruise's first report to the US road safety regulator, the National Highway Traffic Safety Administration (NHTSA), left out the dragging [1, 2].
- California's Department of Motor Vehicles (DMV) suspended Cruise's driverless permits, citing safety and misrepresentation [3]. In 2024, Cruise agreed to a $1.5 million civil penalty from NHTSA [4] and admitted a federal charge of submitting a false record [1].
- A review Cruise commissioned found no proof of intent to deceive and blamed poor leadership and an "us versus them" attitude towards officials [5]. GM later decided to stop funding Cruise's robotaxi work [6].
- Before an incident report on an AI system goes to a regulator, check it against every action of the system in the full video and system log, and have the person who checked sign it.

## 1. A familiar situation

A safety engineer at a robotaxi company is preparing for a call with a regulator the morning after a crash. The company's public statement says, correctly, that another car hit the pedestrian first. The engineer has seen the full video, which shows what the company's own vehicle did next. The plan is to play it during the call. The written report is due that afternoon.

## 2. Why it happens

After a crash, the operator of an automated vehicle holds the video, sensor data and system logs. Regulators depend on the company's own report, which NHTSA requires to include "pre-crash, crash, and post-crash details" [2]. The company is also answering press questions about who caused the crash. The review Cruise commissioned found its leaders "fixated on correcting the inaccurate media narrative" that the Cruise vehicle had caused it [5]. That story concerned the first impact; the omitted facts concerned what Cruise's own vehicle did next.

> **IAPQB view.** The dragging was known inside Cruise before it met officials [5]. It was missing from the spoken summary to NHTSA and from two written reports, and the part of the video showing it did not play [1, 4]. Of the three government actions below, two concerned what Cruise reported to NHTSA, and the third cited misrepresentation as well as safety [1, 3, 4].

## 3. What happened

### 3.1 San Francisco, 2023: a crash report without the dragging

On 2 October 2023, a driverless Cruise vehicle ran over a pedestrian "who had been thrown into the autonomous vehicle's path" by a human-driven car [1]. It stopped, then tried to pull over with the woman underneath it, dragging her about 20 feet [1, 2].

Before Cruise met NHTSA, the DMV and other officials on 3 October, more than 100 employees, including members of the teams that briefed officials, had been told about the dragging [5]. In the videoconference with NHTSA, staff gave a spoken summary "that did not include a description of the dragging", and the part of the video showing it did not play because of technical difficulties [1]. That afternoon's one-day report left out the dragging, although it had to describe "post-crash details" [1]. So did the ten-day report of 11 October [4]. An update on 3 November 2023 described the movement after the first stop [4].

On 24 October 2023, the DMV suspended Cruise's deployment and driverless testing permits "effective immediately". Its grounds included vehicles "not safe for the public's operation" and the rule for a manufacturer that "has misrepresented any information related to safety" [3].

### 3.2 San Francisco, 2024: the company's own review

Cruise hired the law firm Quinn Emanuel to review the incident and Cruise's communications, and the engineering firm Exponent to find the technical cause [5]. Exponent found that the vehicle had wrongly classified the collision as a side impact, so it pulled over instead of making an emergency stop. Quinn Emanuel found that the evidence to date did not establish an intent to deceive regulators. Staff had tried, with mixed success, to show the full video and did not mention the dragging aloud. The review blamed poor leadership, mistakes in judgment, lack of coordination, an "us versus them" mentality and a basic misunderstanding of regulatory requirements [5].

### 3.3 Washington, 2024: a federal penalty for incomplete reports

On 30 September 2024, NHTSA announced a consent order, saying it "discovered Cruise had omitted details from its crash reports after viewing video it requested" [2]. Cruise agreed to a $1.5 million civil penalty, a corrective action plan, regular reports on its operations and quarterly meetings, for a base term of two years [2, 4]. The order resolved the issues "administratively" and does not say that Cruise admitted NHTSA's assertions [4].

### 3.4 San Francisco, 2024: a false-record charge

On 14 November 2024, federal prosecutors announced that Cruise had agreed to resolve a charge of providing a false record to NHTSA "with the intent to impede, obstruct, or influence the investigation of a crash" [1]. Under a deferred prosecution agreement filed in court the next day, Cruise agreed to pay a $500,000 fine and "admits and accepts responsibility" for the charge [1, 7]. On 10 December 2024, GM, Cruise's majority owner, said it "will no longer fund Cruise's robotaxi development work" [6].

## 4. How practitioners handle it now

**The first report covers the whole event, quickly.** NHTSA requires post-crash details in crash reports [2, 8]. Since 16 June 2025, under an amended order, reports on the most severe crashes are due within five days [8].

**New facts lead to an updated report.** New information after the first report requires an updated report [8]. Under regulations approved on 28 April 2026, California's DMV requires a collision to be reported to it "as a 5-day, update, and monthly report" [9, 10].

**The report describes what the automated system did.** NHTSA's consent order required Cruise's corrective action plan to cover "promoting objective reporting of incidents" by presenting facts in a way that "describes the role or performance of the ADS", the automated driving system [4].

**A senior person approves reports, and compliance is checked for years.** In the deferred prosecution agreement, Cruise lists among its remedial measures a new Chief Safety Officer, "required to approve all reports to regulators" [7]. The agreement also requires a Safety Compliance Program and annual reports to the US Attorney's Office for three years. If Cruise fails to perform, prosecutors can proceed with the charge [1, 7].

**Misleading an automated vehicle regulator can be a crime.** Cruise was charged under a US law on falsifying records in federal investigations [7]. Section 24 of the UK Automated Vehicles Act 2024 makes it an offence for a regulated body to give the Secretary of State false or misleading safety information or to withhold required information. On 22 November 2026 the section was still marked "Prospective", not yet in force [11].

## 5. What to take from this

**For people who write incident reports on AI systems.** Before a report is filed, list every action of the system in the full video and system log, and check each one against the narrative. If any action is missing, the report goes back for correction, and the person who checked the full record signs it. Cruise's first two reports did not describe what its vehicle did after it first stopped, although the video showed the dragging [1, 4].

**For managers who brief regulators.** Before a meeting with a regulator, compare the planned spoken summary with the full video and add anything missing. One named person says it aloud and signs a note of what was said, sent to the regulator that day. At Cruise, the accident description in the talking points for the NHTSA call left out the dragging, the part of the video showing it did not play, and no one mentioned it [1, 7].

**For compliance and legal teams.** Before a press statement and a regulatory report go out, compare both with the record. Every recorded fact about what the company's own system did goes into the report, even if the statement leaves it out, and the compliance lead signs only after this check. Cruise's leaders were focused on the media story [5], and a regulatory attorney approved the one-day report that left out the dragging [7].

## 6. Limits of this report

All four cases concern one company in one country. The review's findings come from Cruise's own summary; the full Quinn Emanuel report was not opened [5]. The court copy of the agreement is a scan, read here with optical character recognition [7]. The DMV statement does not say what was misrepresented [3]. Whether NHTSA extended the consent order beyond its base term could not be confirmed [2, 4].

## References

[1] U.S. Attorney's Office, Northern District of California (14 November 2024; updated 15 November 2024). Cruise Admits To Submitting A False Report To Influence A Federal Investigation And Agrees To Pay $500,000. Press release, United States Department of Justice. https://www.justice.gov/usao-ndca/pr/cruise-admits-submitting-false-report-influence-federal-investigation-and-agrees-pay

[2] National Highway Traffic Safety Administration (30 September 2024). NHTSA Announces Consent Order with Cruise After Company Failed to Fully Report Crash Involving Pedestrian. Press release. https://www.nhtsa.gov/press-releases/consent-order-cruise-crash-reporting

[3] California Department of Motor Vehicles (24 October 2023). DMV Statement on Cruise LLC Suspension. https://www.dmv.ca.gov/portal/news-and-media/dmv-statement-on-cruise-llc-suspension/

[4] National Highway Traffic Safety Administration (signed by NHTSA 26 September 2024). In re: Cruise, LLC, Standing General Order 2021-01 Reporting. Consent Order. https://www.nhtsa.gov/document/consent-order-cruise-standing-general-order-reporting

[5] Cruise LLC. Cruise Releases Third-Party Findings Regarding October 2. [Company blog post; no date shown on the page; the web address places it in 2024.] https://getcruise.com/news/blog/2024/cruise-releases-third-party-findings-regarding-october-2/ (accessed 2026-11-22; on 2026-12-26 the site's security certificate had expired, so browsers show a warning first)

[6] General Motors (10 December 2024). GM to refocus autonomous driving development on personal vehicles. https://news.gm.com/home.detail.html/Pages/news/us/en/2024/dec/1210-gm.html

[7] United States of America v. Cruise, LLC, No. 3:24-cr-00572-SI (N.D. Cal.), Deferred Prosecution Agreement, Document 2, filed 15 November 2024. [Scanned court copy, linked as "Cruise LLC Agreement" from the press release in [1]; text read with optical character recognition.] https://www.justice.gov/usao-ndca/media/1377231/dl?inline

[8] National Highway Traffic Safety Administration. Standing General Order on Crash Reporting. https://www.nhtsa.gov/laws-regulations/standing-general-order-crash-reporting (accessed 2026-11-22)

[9] California Department of Motor Vehicles (effective 28 April 2026). AV Reporting Requirements. Autonomous Vehicle Industry Memo AVIM 2026-001A. https://www.dmv.ca.gov/portal/file/avim-2026-001-reporting-requirements-pdf/

[10] California Department of Motor Vehicles. Autonomous Vehicle Milestones. https://www.dmv.ca.gov/portal/vehicle-industry-services/autonomous-vehicles/california-autonomous-vehicle-regulations/autonomous-vehicle-milestones/ (accessed 2026-11-22)

[11] UK Parliament (2024). Automated Vehicles Act 2024, section 24: False or withheld information relevant to vehicle safety. legislation.gov.uk. https://www.legislation.gov.uk/ukpga/2024/10/section/24 (accessed 2026-11-22)

## How to cite

IAPQB (2026). The crash report that left out the dragging: what the 2023 Cruise robotaxi case shows about reporting incidents to regulators. IAPQB Report No. 77. International AI Practice Qualification Board. https://iapqb.org/research/077-cruise-crash-report.html

## About this report

Prepared by IAPQB. Each fact comes from the sources listed, and each source was opened and checked on 22 and 23 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
