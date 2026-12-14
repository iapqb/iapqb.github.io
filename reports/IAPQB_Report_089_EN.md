# A forgotten test account in a hiring chatbot

**What the McHire and Microsoft cases show about checking vendors' test accounts**

IAPQB Report No. 89 · Case file · Published 14 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- In 2025, two security researchers got into a test account on McHire, Paradox.ai's chatbot hiring platform used by McDonald's franchisees, with "123456" as username and password. A second flaw let them open other applicants' records [1, 2].
- The researchers wrote that the flaws allowed access to the personal data of more than 64 million applicants. Paradox.ai said they downloaded seven records, five with candidate details [1, 2, 3].
- In January 2024, Microsoft said a Russian state-sponsored group had reached some of its corporate email accounts through an old test account without multi-factor authentication [4, 5].
- Before signing or renewing a contract with an HR technology vendor, get a list of every test and administrator account that can reach applicant data, with last login dates, and have unused accounts closed.

## 1. A familiar situation

An HR manager at a restaurant group is renewing the contract for its hiring chatbot. The vendor sends its security certificates and a summary of its latest penetration test. The security questionnaire asks about encryption and backups. It does not ask how many test accounts the vendor keeps in the live system, or when their passwords last changed. The manager cannot see those accounts.

## 2. Why it happens

Vendors create test accounts to set up and test their systems, and these accounts can sit inside live systems. The McHire test restaurant sat in the same system as real applicants' chats, and Microsoft's test account led attackers to a test application with elevated access [1, 5]. When the work ends, the account may have no owner, and later changes to password rules can pass it by. Paradox.ai said the McHire test account's password was never updated when its standards changed, and that nobody had logged into the account since 2019 [2].

Routine checks can miss such accounts, because certificates and penetration tests cover a set scope at a set time. In 2019 Paradox.ai said it had completed ISO 27001 and SOC 2 Type II audits [6]. In 2025 it said none of its penetration tests had found the API flaw [2].

> **IAPQB view.** In both cases below, the way in was an old test account that each company's current security standards had not reached [2, 4]. In neither case did a client's check find it. Outside researchers found the first. Microsoft's own security team found the second, after the attack had been running since late November 2023 [1, 4].

## 3. Two cases

### 3.1 United States, 2025: a test account with the password 123456

According to the researchers, 90% of McDonald's franchisees use McHire, where applicants chat with Olivia, a bot made by Paradox.ai [1]. On the sign-in page, a login behind a smaller "Paradox team members" link accepted "123456" as username and password, making the researchers administrators of a test restaurant staffed by Paradox.ai employees [1]. Lowering their test applicant's ID number, about 64,185,742, returned other applicants' names, email addresses, phone numbers, addresses and application answers, and a token that opened their chat messages [1].

The researchers wrote that the two flaws allowed them to retrieve the personal data of more than 64 million applicants [1]. Paradox.ai said the system held chat interactions, "NOT job applications", and that most were not tied to a candidate. It said the researchers downloaded seven records, five with US candidates' names, email addresses, phone numbers and IP addresses, and that, by its records, no other third party had accessed the test account [2].

The researchers reported the flaws to both companies on 30 June 2025, emailing people at random because they found no public security contact [1]. McDonald's replied within the hour, the test login stopped working within two hours, and Paradox.ai confirmed the fixes the next evening [1]. Paradox.ai said it took responsibility and announced a security contact and a bug bounty programme [2].

### 3.2 Microsoft, 2024: an old test account and a state-sponsored attack

Microsoft detected an attack on its corporate systems on 12 January 2024 and named the attacker as Midnight Blizzard, a Russian state-sponsored group [4]. From late November 2023 the group had used password spraying, a method that tries a few popular passwords against many accounts, to enter an old test account outside Microsoft's production systems. The account had no multi-factor authentication [4, 5]. Through an old test application with elevated access, the group reached a very small percentage of corporate email accounts, including those of senior leaders. It took some emails and attached documents [4, 5]. Microsoft promised to apply its current security standards to its legacy systems, even if this disrupted business processes [4].

Customers were affected too. In April 2024 the US Cybersecurity and Infrastructure Security Agency (CISA) ordered the affected federal agencies to act. The group had taken their email with Microsoft and was using "authentication details shared between Microsoft customers and Microsoft by email" to try to enter customer systems [7].

## 4. How practitioners handle it now

**Test accounts are closed when the work ends.** Paradox.ai revoked the test account's credentials and said the account, unused since 2019, "should have been decommissioned" [2]. Microsoft's guidance tells defenders to audit the privilege level of all identities, users and service principals [5].

**New passwords are checked against a blocklist.** NIST's digital identity guidelines, final since July 2025, say verifiers "SHALL compare the prospective secret against a blocklist that contains known commonly used, expected, or compromised passwords" [8]. A password used on its own must have at least 15 characters [8].

**Buyers question the vendor before signing.** The Secure by Demand guide from CISA and the FBI tells buyers to ask whether multi-factor authentication is on by default at no cost, and: "Has the software manufacturer eliminated default passwords in its products?" [9]. For AI recruitment tools, the UK Information Commissioner's Office (ICO) expects a data protection impact assessment, "ideally at the procurement stage". The recruiter should also establish how it will check that the provider follows its written instructions [10].

**Vendors publish a way to report flaws.** McHire had no public security contact until Paradox.ai announced one [1, 2]. RFC 9116 (April 2022) defines a security.txt file at a fixed web address that tells researchers where to report vulnerabilities, because "proper reporting channels are often lacking" [11]. The CISA and FBI guide asks buyers to check for a published vulnerability disclosure policy [9].

**Applicant data is kept only as long as needed.** The researchers said the McHire flaw reached records going back years [1, 3]. Auditing AI recruitment tools, the ICO found some that "collected far more personal information than necessary and retained it indefinitely" [10, 12]. It recommended that candidates be told a clear retention period, and the companies accepted or partially accepted all of its almost 300 recommendations [12].

## 5. What to take from this

**For HR and recruiting teams that buy hiring tools.** At each contract signing or renewal, ask the vendor to list every test, demo and administrator account that can reach the company's applicant records, with last login dates and multi-factor status. Compare the list with the people who still need access. Any account with no current user, like the McHire test account unused since 2019 [2], is closed before the HR lead signs.

**For IT and security staff who approve vendors.** Before approval, compare the vendor's written answers with three CISA and FBI questions: default passwords removed, multi-factor authentication on by default, and a published vulnerability disclosure policy [9]. Then look for a security contact on its website or in a security.txt file [11]. If there is none, as at McHire in June 2025 [1], the security lead withholds approval until one is published.

**For companies that build HR technology.** When a client goes live, list every test account made for that client's system. Each is deleted or put under the client accounts' password and multi-factor rules, and the engineering lead signs the list. Repeat the check whenever password rules change, since that is when the McHire test account was missed [2].

## 6. Limits of this report

The researchers and Paradox.ai disagree about the scale of the exposure, and this report does not settle it. Paradox.ai's statement does not name McDonald's, and its claim that no other third party accessed the test account could not be checked [2]. Two reports for which no second source was found are not used: McDonald's statement to Wired [3], and a KrebsOnSecurity report, confirmed by Paradox.ai, that malware on a Paradox.ai developer's personal device exposed company passwords in June 2025; Paradox.ai said few were still valid [13]. The Microsoft case does not involve an HR system. The government rules and guidance cited are American and British. Later changes at the companies are not covered.

## References

[1] Carroll, I., & Curry, S. Would you like an IDOR with that? Leaking 64 million McDonald’s job applications. https://ian.sh/mcdonalds (accessed 2026-11-22; the page shows no publication date, and its disclosure timeline runs from 30 June to 1 July 2025)

[2] Paradox Staff (9 July 2025). Responsible Security Update. Paradox. https://www.paradox.ai/blog/responsible-security-update

[3] Greenberg, A. (9 July 2025). McDonald’s AI Hiring Bot Exposed Millions of Applicants’ Data to Hackers Who Tried the Password ‘123456’. WIRED. https://www.wired.com/story/mcdonalds-ai-hiring-chat-bot-paradoxai/

[4] MSRC (19 January 2024). Microsoft Actions Following Attack by Nation State Actor Midnight Blizzard. Microsoft Security Response Center. https://www.microsoft.com/en-us/msrc/blog/2024/01/microsoft-actions-following-attack-by-nation-state-actor-midnight-blizzard

[5] Microsoft Threat Intelligence (25 January 2024). Midnight Blizzard: Guidance for responders on nation-state attack. Microsoft Security Blog. https://www.microsoft.com/en-us/security/blog/2024/01/25/midnight-blizzard-guidance-for-responders-on-nation-state-attack/

[6] Paradox Staff (19 February 2019). Paradox Receives ISO 27001 And SOC 2 Type II Security Certifications. Paradox. https://www.paradox.ai/news/paradox-receives-iso-27001-and-soc-2-type-ii-security-certifications

[7] Cybersecurity and Infrastructure Security Agency (2 April 2024). ED 24-02: Mitigating the Significant Risk from Nation-State Compromise of Microsoft Corporate Email System. https://www.cisa.gov/news-events/directives/ed-24-02-mitigating-significant-risk-nation-state-compromise-microsoft-corporate-email-system

[8] National Institute of Standards and Technology (July 2025). NIST Special Publication (SP) 800-63B-4, Digital Identity Guidelines: Authentication and Authenticator Management, section 3.1.1.2. https://pages.nist.gov/800-63-4/sp800-63b.html (status and date from https://csrc.nist.gov/pubs/sp/800/63/b/4/final)

[9] Cybersecurity and Infrastructure Security Agency and Federal Bureau of Investigation. Secure by Demand Guide: How Software Customers Can Drive a Secure Technology Ecosystem. https://www.cisa.gov/resources-tools/resources/secure-demand-guide (accessed 2026-11-22)

[10] Information Commissioner's Office (6 November 2024). Thinking of using AI to assist recruitment? Our key data protection considerations. https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2024/11/thinking-of-using-ai-to-assist-recruitment-our-key-data-protection-considerations/

[11] Foudil, E., & Shafranovich, Y. (April 2022). A File Format to Aid in Security Vulnerability Disclosure (RFC 9116). RFC Editor. https://www.rfc-editor.org/rfc/rfc9116

[12] Information Commissioner's Office (6 November 2024). ICO intervention into AI recruitment tools leads to better data protection for job seekers. https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2024/11/ico-intervention-into-ai-recruitment-tools-leads-to-better-data-protection-for-job-seekers/

[13] KrebsOnSecurity (17 July 2025). Poor Passwords Tattle on AI Hiring Bot Maker Paradox.ai. https://krebsonsecurity.com/2025/07/poor-passwords-tattle-on-ai-hiring-bot-maker-paradox-ai/

## How to cite

IAPQB (2026). A forgotten test account in a hiring chatbot: what the McHire and Microsoft cases show about checking vendors' test accounts. IAPQB Report No. 89. International AI Practice Qualification Board. https://iapqb.org/research/089-hiring-chatbot-exposed-records.html

## About this report

Prepared by IAPQB. Each fact comes from the sources listed, and each source was opened and checked on 22 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
