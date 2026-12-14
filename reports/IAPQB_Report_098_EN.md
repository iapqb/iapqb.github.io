# What an ISO/IEC 42001 certificate shows

**How to read a vendor's claim of certification to the AI management system standard**

IAPQB Report No. 98 · Rule explainer · Published 14 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- ISO/IEC 42001 (December 2023) sets requirements for how an organisation manages its work with AI. It does not look at specific AI applications in detail, and ISO issues no certificates itself [1, 2].
- Certification bodies issue certificates; accreditation bodies check those bodies [2, 3]. AWS, Microsoft and Anthropic named both bodies; AWS and Microsoft listed the services covered and said customers do not inherit the certificate [4, 5, 6, 7, 8].
- A certificate does not show that outputs are correct. Four months after Anthropic announced its certificate, a US court struck part of a declaration filed by Anthropic, because a citation formatted with Claude had the wrong title and authors [8, 9, 10].
- Before relying on a vendor's ISO/IEC 42001 claim, check that the exact product you are buying is named in the certificate's scope, and test that product on your own tasks before it goes live.

## 1. A familiar situation

A purchasing officer is comparing two AI tools that draft customer replies. One vendor's slides say "ISO/IEC 42001 certified". The other has no certificate and offers a free trial on the team's own emails. The manager asks whether the certificate means the first tool writes correct replies. Nobody in the meeting knows which products the certificate names, who issued it, or what the auditors checked.

## 2. Why the certificate is easy to misread

ISO describes ISO/IEC 42001 as a standard for an AI management system: the policies, objectives and processes an organisation uses to develop, provide or use AI responsibly. It does not look at the details of specific AI applications [1].

ISO "does not perform certification or issue certificates" [2]. Certification bodies give written assurance that a product, service or system meets set requirements; here, the system is the management system. Accreditation bodies check the certification bodies [2], and since July 2025 ISO/IEC 42006 has set AI-specific rules for certification bodies [3].

So a certificate answers one question: did an auditor find that this organisation's AI management system met the standard, within the scope on the certificate? Whether a product is in that scope, whether its outputs are accurate, and whether the customer's own use is well managed are separate questions. AWS and Microsoft make the first and third points themselves [5, 7].

> **IAPQB view.** AWS, Microsoft and Anthropic each described their certificate as an independent check of how they manage AI risk [4, 6, 8]. When a certified provider's tool produced a wrong citation, the court examined the lawyers' own check and found that it had failed [10]. Checking a particular output remained the job of the people who used it.

## 3. Three cases

### 3.1 United States, 2024: one certificate, four named services

On 25 November 2024, Amazon Web Services (AWS) announced ISO/IEC 42001 certification for four AI services: Amazon Bedrock, Amazon Q Business, Amazon Textract and Amazon Transcribe. Schellman Compliance, LLC, accredited by the ANSI National Accreditation Board (ANAB), issued the certificate [4]. AWS's FAQ says the certification covers its AI management process for a specified scope of services listed in the certificate, and that a customer is "not automatically certified by association" [5]. The first surveillance audit, in November 2025, ended with no findings; AWS's post did not say which services it covered [11].

### 3.2 United States, 2025: a longer list with different names

On 25 March 2025, Microsoft announced that Mastermind, accredited by the International Accreditation Service (IAS), had certified Microsoft 365 Copilot and Microsoft 365 Copilot Chat. The certificate and report went on Microsoft's Service Trust Portal [6]. By September 2026, Microsoft's compliance page listed nine AI services in scope, including GitHub Copilot and Microsoft Foundry. The list includes Microsoft Copilot and Microsoft Copilot Chat, and the name Microsoft 365 Copilot does not appear [7].

### 3.3 Northern California, 2025: a certified provider and a wrong citation

On 13 January 2025, Anthropic announced ISO/IEC 42001 certification from Schellman, accredited by ANAB, as independent validation of "a comprehensive framework to identify, assess and mitigate potential risks". It did not list products [8].

In April 2025, in a music publishers' copyright case in the federal court for the Northern District of California, Anthropic filed a declaration by one of its data scientists [9, 10]. A footnote had the correct link to a real article, with the wrong title and authors. A Latham & Watkins lawyer for Anthropic said she had asked Claude.ai to format the citation from the correct link, and that the firm's manual citation check missed the error [9, 12, 13]. On 23 May 2025, Magistrate Judge Susan van Keulen called it "a plain and simple AI hallucination", struck the paragraph and said the issue "undermines the overall credibility" of the declaration [10, pp. 5-6].

## 4. How practitioners handle it now

**The scope on the certificate decides what is covered.** AWS lists the covered services in the certificate itself [5]. Microsoft's published list grew from two services to nine within eighteen months [6, 7], so the check is made against the current certificate.

**ISO advises checking the issuer's accreditation.** ISO says accreditation gives independent confirmation of competence, though it is not compulsory, and points to national accreditation bodies and the International Accreditation Forum's CertSearch database [2]. UKAS has ended its pilot and accredits against ISO/IEC 17021-1 and ISO/IEC 42006 [14]; BSI said in November 2025 that it was the first certification body UKAS accredited for ISO/IEC 42001 [15].

**Audits continue after the certificate is issued.** AWS reported a surveillance audit a year after certification [11]. Microsoft says its AI systems undergo regular independent audits and shares the reports on its Service Trust Portal [7].

**The certificate does not pass to the customer.** AWS says customers are not automatically certified by association [5]. Microsoft says customers who need certification for their own use of its AI systems must engage their own assessor [7].

**Product evidence is a separate request.** A pilot by the Standards Council of Canada, an accreditation body, had two tracks: an organisational assessment using ISO/IEC 17021-1 and reviews of AI-enabled products and services aligned to ISO/IEC 17065 [16]. In 2022, AWS introduced AI Service Cards for individual services, with intended uses, limitations and performance practices, and encouraged customers "to test on their own datasets" [17].

**The people who use an output still answer for it.** In the Anthropic case, the district judge's standing order required a certification "that lead trial counsel has personally verified the content's accuracy", and the court found that "Neither the certification nor verification has occurred here" [10, pp. 5-6]. After its check failed, Latham & Watkins told the court it had put new procedures in place [9, 13].

## 5. What to take from this

**For people who buy or approve AI tools.** At the quote stage, compare the product names in the certificate's scope with those in the quote. Where they differ, as Microsoft's names did between 2025 and 2026 [6, 7], get the vendor to confirm in writing which product is covered. Check the issuing body in CertSearch or with the accreditation body named on the certificate [2]. The person who signs the purchase order files both results with the contract.

**For managers who bring an AI tool into a team.** Before go-live, run the tool on a sample of the team's real tasks, as AWS encouraged its customers to do with their own datasets [17], and have a named reviewer check each output against its source. In the Anthropic case, a wrong citation passed a manual check and came to light only after filing [9, 10]. The manager signs off on the sample results, whatever certificate the vendor holds.

**For compliance and risk teams.** Record each vendor certificate in the supplier register with its issuer, accreditation body, scope, dates and latest audit, and compare that entry each year with the vendor's current certificate and audit result [7, 11]. Keep it apart from the organisation's own status, since AWS and Microsoft say it does not transfer [5, 7]. The head of compliance signs off on the register once a year.

## 6. Limits of this report

All three companies are US firms that chose to announce their certificates, and this report saw no published audit that found problems. This report did not see the certificates themselves, which sit in AWS Artifact, the Service Trust Portal and Anthropic's Trust Center [5, 7, 8]. The paid text of ISO/IEC 42001 was not read; ISO's public pages were read at committee.iso.org because www.iso.org blocked automated access [1, 2, 3]. The Anthropic case is one output from one tool; it does not measure the accuracy of any certified product. The EU AI Act and other laws are not covered.

## References

[1] International Organization for Standardization. ISO/IEC 42001:2023 - AI management systems. https://committee.iso.org/standard/42001 (accessed 2026-11-22; the same page at https://www.iso.org/standard/42001 blocked automated access)

[2] International Organization for Standardization. ISO - Certification. https://committee.iso.org/certification.html (accessed 2026-11-22)

[3] International Organization for Standardization. [Standard page for ISO/IEC 42006:2025, Information technology, Artificial intelligence, Requirements for bodies providing audit and certification of artificial intelligence management systems; published July 2025]. https://committee.iso.org/standard/42006 (accessed 2026-11-22)

[4] Duffer, S., Singh, A., & Hallinan, P. (25 November 2024). AWS achieves ISO/IEC 42001:2023 Artificial Intelligence Management System accredited certification. Amazon Web Services blog. https://aws.amazon.com/blogs/machine-learning/aws-achieves-iso-iec-420012023-artificial-intelligence-management-system-accredited-certification

[5] Amazon Web Services. ISO 42001 Artificial Intelligence Management System - Amazon Web Services (AWS) [FAQ page]. https://aws.amazon.com/compliance/iso-42001-faqs/ (accessed 2026-11-22)

[6] Bell, O. (25 March 2025). Microsoft 365 Copilot Achieves ISO/IEC 42001:2023 Certification. Microsoft Community Hub, Microsoft Copilot Blog. https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/microsoft-365-copilot-achieves-isoiec-420012023-certification/4397144

[7] Microsoft. ISO/IEC 42001:2023 Artificial intelligence management system. Microsoft Learn. https://learn.microsoft.com/compliance/regulatory/offering-iso-42001 (accessed 2026-11-22; page last updated 2026-09-11)

[8] Anthropic (13 January 2025). Anthropic achieves ISO 42001 certification for responsible AI. https://www.anthropic.com/news/anthropic-achieves-iso-42001-certification-for-responsible-ai

[9] Claburn, T. (15 May 2025). Anthropic’s law firm throws Claude under the bus over citation errors in court filing. The Register. https://www.theregister.com/2025/05/15/anthopics_law_firm_blames_claude_hallucinations/

[10] Concord Music Group, Inc., et al. v. Anthropic PBC, No. 24-cv-03811-EKL (SVK) (N.D. Cal.), Order on Joint Discovery Submissions, ECF No. 377, filed 23 May 2025. https://storage.courtlistener.com/recap/gov.uscourts.cand.431519/gov.uscourts.cand.431519.377.0.pdf

[11] Patil, A. (26 February 2026). AWS successfully completed its first surveillance audit for ISO 42001:2023 with no findings. AWS Security Blog, Amazon Web Services. https://aws.amazon.com/blogs/security/aws-successfully-completed-its-first-surveillance-audit-for-iso-420012023-with-no-findings

[12] Zeff, M. (15 May 2025). Anthropic’s lawyer was forced to apologize after Claude hallucinated a legal citation. TechCrunch. https://techcrunch.com/2025/05/15/anthropics-lawyer-was-forced-to-apologize-after-claude-hallucinated-a-legal-citation

[13] Concord Music Group, Inc., et al. v. Anthropic PBC, No. 5:24-cv-03811-EKL-SVK (N.D. Cal.), Declaration of Ivana Dukanovic Related to ECF No. 365, ECF No. 371, filed 15 May 2025. https://storage.courtlistener.com/recap/gov.uscourts.cand.431519/gov.uscourts.cand.431519.371.0.pdf

[14] United Kingdom Accreditation Service. Artificial Intelligence Management Systems (AIMS) | New Projects. https://www.ukas.com/accreditation/about/developing-new-programmes/development-programmes/aims/ (accessed 2026-11-22; page last modified 2026-08-25)

[15] BSI (17 November 2025). BSI first to gain UKAS and RvA accreditation to certify ISO/IEC 42001. https://www.bsigroup.com/en-IL/insights-and-media/media-centre/press-releases/2025/november/bsi-becomes-the-first-certification-body-accredited-by-ukas-and-rva-to-deliver-certification-for-isoiec-42001/

[16] Sartoretto, E., Standards Council of Canada (30 September 2025). Pilot-First Pathway to AI Management Systems Accreditation Readiness. International Accreditation Forum, IAF news. https://iaf.news/2025/09/30/pilot-first-pathway-to-ai-management-systems-accreditation-readiness/

[17] Philomin, V., & Hallinan, P. (30 November 2022). Introducing AWS AI Service Cards: A new resource to enhance transparency and advance responsible AI. Amazon Web Services blog. https://aws.amazon.com/blogs/machine-learning/introducing-aws-ai-service-cards-a-new-resource-to-enhance-transparency-and-advance-responsible-ai

## How to cite

IAPQB (2026). What an ISO/IEC 42001 certificate shows: how to read a vendor's claim of certification to the AI management system standard. IAPQB Report No. 98. International AI Practice Qualification Board. https://iapqb.org/research/098-iso-42001-certification.html

## About this report

Prepared by IAPQB. Each fact comes from the sources listed, and each source was opened and checked on 22 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
