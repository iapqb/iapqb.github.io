# When an AI chat tool became a way in

**How stolen Drift chatbot keys opened companies' Salesforce data, and how practitioners now limit and renew such keys**

IAPQB Report No. 90 · Case file · Published 14 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- In August 2025, attackers used tokens (digital keys) stolen from Drift, an AI chatbot that companies link to Salesforce, to copy data from numerous companies' Salesforce systems and search it for passwords [1, 2, 3].
- Salesloft, which ran Drift, said the attacker had entered its GitHub account months earlier and taken the tokens from Drift's cloud environment [3]. One victim, Cloudflare, found 104 Cloudflare API tokens in its stolen support tickets [4].
- In November 2026, Salesforce switched off five other providers' connected apps after suspicious activity. One case proved a false positive, and two providers were still cut off in the latest updates [5, 6, 7, 8, 9].
- Before you allow an AI tool to connect to email, files or customer records, compare the access it asks for with what the task needs, and send any request for more to the system's administrator.

## 1. A familiar situation

A marketing manager wants a website chat assistant that adds new leads straight to the customer database. An administrator approves the vendor's request to connect in one click. The tool now holds a key that works day and night without a password, and the vendor stores that key. A year later, nobody remembers what it can open. In August 2025, keys like this, stolen from the chat tool Drift, were used to copy data [2, 3].

## 2. Why it happens

A chat tool that logs leads needs standing access to the customer database. In Salesforce, such a tool is a connected app: once an administrator or another user with enough rights approves it, it signs in with OAuth tokens [1]. The vendor keeps these tokens for its customers, so one break-in at the vendor can reach many companies [2, 3]. The Internet Engineering Task Force (IETF) warns that a refresh token, which a tool uses to renew its access, carries "the full scope of access granted" to the tool [10].

The FBI notes that a malicious app that staff were tricked into approving bypasses defences such as multi-factor authentication, and that its activity "can look like it's from a trusted integration" [1]. The US National Institute of Standards and Technology (NIST) lists "improper supplier vetting" among the value chain risks of generative AI [11].

> **IAPQB view.** In the Drift case, each victim had approved a chat tool's standing access to its customer records, and the tokens were taken from the vendor [2, 3]. What the attackers could copy then depended on the victim's side: how much that access allowed, and what secrets people had typed into the records. Cloudflare's stolen tickets held 104 Cloudflare API tokens [4].

## 3. Three cases

### 3.1 Worldwide, 2025: a chatbot's tokens used to copy Salesforce data

The FBI describes Drift as "an AI chatbot that can be integrated with Salesforce" [1]. Google Threat Intelligence Group (GTIG) reported that from as early as 8 August to at least 18 August 2025, an actor it tracks as UNC6395 used compromised Drift tokens to export large volumes of data from numerous corporate Salesforce instances. It searched the data for secrets such as Amazon Web Services (AWS) access keys, passwords and Snowflake-related tokens, and deleted its query jobs [2]. On 20 August, Salesloft and Salesforce revoked all active Drift access and refresh tokens [2]. On 28 August GTIG added that Drift's email tokens had been used to access a very small number of Google Workspace mailboxes, and advised treating every token stored in or connected to Drift as potentially compromised [2].

Salesloft said its investigator, Mandiant, found that the attacker accessed Salesloft's GitHub account between March and June 2025, then reached Drift's AWS environment and obtained customers' OAuth tokens [3]. Salesloft rotated the client keys behind the tokens, took Drift offline on 5 September and brought it back on 16 September [3]. By November 2026, Salesloft's Drift page said: "We've transitioned from Drift to 1mind" [12].

### 3.2 Cloudflare, 2025: keys left in support tickets

Cloudflare, which says it was one of hundreds of targets, used Drift to let website visitors contact it, and Drift was connected to its Salesforce support system [4]. With a stolen credential of the Salesloft integration, the attacker got in on 12 August 2025 and on 17 August copied the text of support cases in a little over three minutes [4]. Salesforce and Salesloft notified Cloudflare on 23 August, three days after Salesloft revoked the connections. Customers sometimes paste keys into support cases, and Cloudflare found 104 Cloudflare API tokens in the stolen text. It rotated them all and reissued the secrets of all its Salesforce integrations, which it now rotates weekly. It wrote that it is "responsible for the choice of tools" it uses [4].

### 3.3 Salesforce customers, 2026: five providers cut off in ten days

Between 10 and 20 November 2026, Salesforce disabled the connected apps of Talent Rover, GoFundMe Pro, ComplianceQuest, RB2B and Airbyte after suspicious token use or other suspicious activity [5, 6, 7, 8, 9]. Each notice said the issue did not come from a Salesforce platform vulnerability and that the apps would stay off until the provider completed security work. Talent Rover and ComplianceQuest were back within a week [5, 7]. On 20 November Salesforce said the suspicious RB2B activity was a false positive [8]. The same day, GoFundMe Pro's connected apps were still off and Airbyte's had just been cut [6, 9]. Apart from RB2B, the notices do not say whether any data was taken.

## 4. How practitioners handle it now

**A list of connected tools and what each can read.** NIST suggests that organisations "inventory all third-party entities with access to organizational content" [11]. The FBI advises reviewing all third-party integrations [1], and Salesforce suggests checking who can manage connected apps and allowlisting known safe apps [13].

**The narrowest access that does the job.** GTIG told customers to give connected apps only the minimum permissions they need and to avoid full-access scopes [2]. The IETF says token privileges should be limited to the minimum the use case requires [10], and Cloudflare advises against giving vendors admin accounts [4].

**Keys that work only from known addresses.** GTIG advised enforcing IP restrictions on connected apps and setting session timeouts [2]. Salesloft told partners that a Drift token used from an address outside Drift's published list should be treated as suspect [3].

**Revocation at once, rotation on a schedule.** Salesforce advises revoking OAuth tokens and connected app sessions immediately when unauthorised access is suspected [14]. Cloudflare now rotates its integration secrets weekly [4].

**Searches for secrets, and alerts on bulk exports.** GTIG listed strings to search for in Salesforce records, such as "AKIA" for AWS keys, and told customers to check event logs for the Drift user's queries [2]. Salesforce recommends alerts on bulk API operations and approval steps for large data exports [14].

## 5. What to take from this

**For people who use AI tools at work.** When an AI tool asks to connect to your email, files or customer records, compare the access on the permission screen with what the task needs. If it asks for more, such as all your mail for a tool that only books meetings, leave it unapproved and send the request to the system's administrator, who decides. In the Drift case, only mailboxes connected to the tool could have been read [2].

**For managers who own a business system.** When the vendor of a connected tool reports a security incident, treat every token it holds for your system as stolen that day. Have the tokens revoked and reissued, and the records the tool could read searched for keys and passwords. The system owner signs off when both are done. Cloudflare learned of its exposure three days after the vendor acted [4].

**For IT and security teams.** Approve a new connection only if the tool has its own integration user that can read only what the task needs, IP restrictions match the vendor's published addresses, and the scopes and next key rotation date are in the list of connected tools. The security lead signs off. GTIG, Salesloft, Cloudflare and NIST describe these controls [2, 3, 4, 11].

## 6. Limits of this report

All facts come from the companies involved, Salesloft's investigator, the FBI and standards bodies; no news reports, court rulings or regulators' findings were used. Dates for Salesloft's posts come from their text, since its trust centre shows later timestamps [3]. Salesloft's trust centre gives no count of affected customers. Four of the five November 2026 advisories were still marked active on 22 November [6, 7, 8, 9]. This report does not test any AI tool.

## References

[1] Federal Bureau of Investigation (12 September 2025). Cyber Criminal Groups UNC6040 and UNC6395 Compromising Salesforce Instances for Data Theft and Extortion. FLASH-20250912-001, coordinated with DHS/CISA. https://www.ic3.gov/CSA/2025/250912.pdf

[2] Larsen, A., Lin, M., McLellan, T., & ElAhdan, O. (26 August 2025; update of 28 August 2025). Widespread Data Theft Targets Salesforce Instances via Salesloft Drift. Google Threat Intelligence Group and Mandiant, Google Cloud Blog. https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift

[3] Salesloft (August to September 2025). Drift/Salesforce Security Notification, with the later posts on the same page, including "Drift/Salesforce Security Update", "Update on Mandiant Drift and Salesloft Application Investigations", "Notice: Drift Temporarily Offline Effective Friday, September 5, 2025 at 6 a.m. ET.", "Third-Party Drift Integration Partners FAQ (9:00PM ET)" and "Drift Is Now Back Online". Clari/Salesloft Trust Center. https://trust.salesloft.com/?uid=Drift%2FSalesforce+Security+Notification (accessed 2026-11-22)

[4] Zaman, S., Strubhart, C., & Bourzikas, G. (2 September 2025). The impact of the Salesloft Drift breach on Cloudflare and our customers. Cloudflare Blog. https://blog.cloudflare.com/response-to-salesloft-drift-incident/

[5] Salesforce (10 November 2026; update of 11 November 2026). Security Advisory: Salesforce Disables Talent Rover Integrations. Salesforce Trust Status. https://status.salesforce.com/generalmessages/20000271 (text read through the site's public API at https://api.status.salesforce.com/v1/generalMessages/20000271; accessed 2026-11-22)

[6] Salesforce (11 November 2026; update of 20 November 2026). Security Advisory: GoFundMe Pro Connected Applications. Salesforce Trust Status. https://status.salesforce.com/generalmessages/20000272 (text read through the site's public API at https://api.status.salesforce.com/v1/generalMessages/20000272; accessed 2026-11-22)

[7] Salesforce (13 November 2026; updates of 14 and 18 November 2026). Security Advisory: ComplianceQuest Connected Applications. Salesforce Trust Status. https://status.salesforce.com/generalmessages/20000273 (text read through the site's public API at https://api.status.salesforce.com/v1/generalMessages/20000273; accessed 2026-11-22)

[8] Salesforce (19 November 2026; updates of 19 and 20 November 2026). Security Advisory: RB2B Connected Applications. Salesforce Trust Status. https://status.salesforce.com/generalmessages/20000277 (text read through the site's public API at https://api.status.salesforce.com/v1/generalMessages/20000277; accessed 2026-11-22)

[9] Salesforce (20 November 2026). Security Advisory: Airbyte Connected Applications. Salesforce Trust Status. https://status.salesforce.com/generalmessages/20000278 (text read through the site's public API at https://api.status.salesforce.com/v1/generalMessages/20000278; accessed 2026-11-22)

[10] Lodderstedt, T., Bradley, J., Labunets, A., & Fett, D. (January 2025). Best Current Practice for OAuth 2.0 Security. RFC 9700 (BCP 240), sections 2.3 and 4.14. Internet Engineering Task Force. https://www.rfc-editor.org/rfc/rfc9700.txt

[11] National Institute of Standards and Technology (July 2024). Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1), section 2 and action GV-6.1-007. https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf

[12] Salesloft. AI Chat Agent for B2B Sales [page reached from the Drift product address]. https://www.salesloft.com/platform/drift (redirects to https://www.salesloft.com/platform/chat-agents; accessed 2026-11-22)

[13] Salesforce Security (12 March 2025; updated 14 March 2025). Protect Your Salesforce Environment from Social Engineering Threats. Salesforce. https://www.salesforce.com/blog/protect-against-social-engineering

[14] Salesforce Security (28 January 2026). Protecting Salesforce Data After an Identity Compromise. Salesforce. https://www.salesforce.com/blog/protecting-salesforce-data-after-an-identity-compromise/

## How to cite

IAPQB (2026). When an AI chat tool became a way in: how stolen Drift chatbot keys opened companies' Salesforce data, and how practitioners now limit and renew such keys. IAPQB Report No. 90. International AI Practice Qualification Board. https://iapqb.org/research/090-ai-chat-integration-breach.html

## About this report

Prepared by IAPQB. Each fact comes from the sources listed, and each source was opened and checked on 22 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
