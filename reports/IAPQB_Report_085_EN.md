# Knowing what is inside an AI system

**What CERT-In's AI bill of materials lists, who is asked to supply it, and how buyers can check it**

IAPQB Report No. 85 · Rule explainer · Published 14 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- CERT-In, India's computer emergency response team, issued guidelines in July 2025 that include an AI bill of materials (AIBOM), with 19 minimum elements from model name and version to datasets, known vulnerabilities and a digital signature [1].
- AI solutions supplied to government, public sector and essential services bodies "must be accompanied by AIBOM", but the guidelines name no legal basis and no penalty [1]. Delhi told its departments to comply strictly [2]. The securities regulator SEBI makes ordinary software bills of materials binding, with no AI-specific list [3].
- G7 cyber agencies, including the US agency CISA, published a similar list in May 2026 and said it is not mandatory [4, 5].
- Before an AI system goes live, get its AIBOM, check that the model name, version and hash or signature match the installed model, and run each listed component through the usual vulnerability checks.

## 1. A familiar situation

A city department is about to launch a supplier's AI assistant, and its IT officer must sign the go-live note. She can test the chat screen, but cannot see which model runs behind it, which version, what data trained it, or which libraries it loads. If one part is reported compromised next month, she has no list to check.

## 2. Why it happens

An AI system is assembled from parts, many made by others: a base model, extra training, datasets, frameworks, libraries and hardware. CERT-In defines an AIBOM as "a comprehensive list of components used in building, training, and deploying AI models" [1]. An ordinary software bill of materials (SBOM) lists code components; the AIBOM adds the model and its data.

Between 25 and 30 December 2022, people who installed the nightly build of PyTorch, an AI framework, on Linux with pip received a malicious package, torchtriton, from the public Python package index instead of PyTorch's own repository. When imported, it sent out system details and files, including those in the user's .ssh folder; stable-release users were not affected [6]. To know whether a machine was exposed, a team needed the build, install method, date and package source.

> **IAPQB view.** In the CERT-In, SEBI and G7 documents below, the bill of materials helps only when someone compares it with something: the delivered model, a new advisory or the next version. CERT-In asks buyers to feed the AIBOM into vulnerability management [1], and the G7 agencies write that the list "by itself is not sufficient" [5].

## 3. Four cases

### 3.1 India, 2025: CERT-In sets out an AI bill of materials

CERT-In, part of the Ministry of Electronics and Information Technology, issued version 2.0 of its guidelines on software, quantum and cryptographic, AI and hardware bills of materials, dated 9 July 2025 [1]. Information given to the Lok Sabha on 29 July 2026 confirmed the July 2025 issue [7].

The 19 AIBOM elements are: model name, version, type and developer; licences; software dependencies; models and algorithms; performance metrics; data source; datasets; hardware; security requirements; input; output; intended use; out-of-scope use; environmental impact; known vulnerabilities; and attestations, meaning a digital signature for the model or the AIBOM [1, table 10].

The guidelines are addressed "especially" to software exporters and service firms and to government, public sector and essential services bodies [1]. AI solutions supplied to the latter "must be accompanied by AIBOM". Those bodies must keep an AIBOM for every AI system they use, buy or develop, and the AIBOM format should follow a standard such as SPDX or CycloneDX [1, 9.4.1].

On legal status, the executive summary says organisations "are encouraged to make" SBOMs "a mandatory standard practice" in software procurement and development [1, section 1]. The "must" sentences sit under "Recommendations", and the document names no Indian law as its basis and sets no penalty [1]. A CERT-In blueprint of May 2026 again says organisations "should" adopt SBOMs and AIBOMs [8], and CERT-In still listed version 2.0 on 22 November 2026 [9].

### 3.2 Delhi, 2025: the Delhi government tells departments to comply

On 26 September 2025, the Delhi government's IT Department sent a circular to all Delhi government departments, local bodies, boards and commissions. It listed six CERT-In documents, including the bill-of-materials guidelines, asked that compliance be "given TOP PRIORITY" and told heads of department to ensure they "are strictly complied with". It does not say how compliance will be checked [2].

### 3.3 Mumbai, 2024: a regulator makes software lists binding

SEBI's Cybersecurity and Cyber Resilience Framework of 20 August 2024 makes standard GV.SC.S5 mandatory for all regulated entities. They must obtain SBOMs for existing critical systems within six months and for new critical software at procurement, with licences, supplier, encryption and component hashes. If no SBOM can be obtained for a legacy or proprietary system, the board, partners or proprietor must approve the gap "with proper limitation, rationale, and risk management approach". The standard does not mention AI models or an AIBOM [3]. The National Stock Exchange's cyber audit checklist of 7 October 2026 asks whether trading members have obtained these SBOMs [10].

### 3.4 G7 countries, 2026: a similar list that says it is voluntary

On 12 May 2026, CISA and the cyber agencies of the other G7 countries, with the European Commission, released joint guidance on the minimum elements of an SBOM for AI [4, 5]. Like CERT-In's list, it asks for each model's name, version, producer and licence, and adds hash values for models and datasets. The elements "are not mandatory; do not create requirements, standards, or legislation" [5].

## 4. How practitioners handle it now

**Buyers write the list into the purchase.** CERT-In asks the organisations it addresses to include AIBOM requirements "in all AI-related procurements and solutions", with a signature among the elements [1]. SEBI requires SBOMs at procurement, and market institutions such as stock exchanges must include SBOMs in their criteria for approving application software vendors [3].

**The delivered model is matched against the list.** CERT-In's AI Security Auditing Guidelines of 4 November 2026 say an organisation "shall maintain an AIBOM for production AI systems", including, as applicable, each model's version and cryptographic hash, datasets, system prompts, plugins and a responsible owner [11, 8.3]. Auditors verify the origin, version, integrity and authorised source of third-party models [11, 8.9]. The guidelines say they apply to all organisations operating AI systems in India, scaled by risk tier [11].

**The list feeds vulnerability work.** CERT-In asks organisations to link AIBOM data to vulnerability databases, CERT-In vulnerability notes and vendor advisories, and to suppliers' VEX notes on whether a product is affected [1, 9.4.1]. The G7 agencies say the list must be connected to scanning tools and advisories [5].

**The list changes when the model changes.** CERT-In asks for AIBOM updates whenever models are added or updated, with records of versions and retraining [1]. SEBI requires SBOMs to be kept updated "with every upgrade or change" [3].

## 5. What to take from this

**For people who buy AI systems.** Put CERT-In's 19 AIBOM elements and an SPDX or CycloneDX format into the tender [1]. At delivery, compare the model name, version and hash or signature in the AIBOM with those of the installed model [1, 11]. The officer who signs the acceptance note records the match, and does not sign if any of them differ.

**For IT and security teams.** Before go-live, load the AIBOM's models and dependencies into the tool used for SBOM checks, and compare each entry with CERT-In vulnerability notes and vendor advisories [1]. Record each component's version and download source, as the PyTorch case turned on where a package came from [6]. A component marked "Affected" in a VEX note or advisory holds the release until the supplier fixes it, and the chief information security officer signs the release.

**For heads of department and boards.** If a supplier cannot provide an AIBOM, treat it as SEBI treats a missing SBOM: an exception approved by the board or head of department, with the limitation, reason and risk management approach stated [3]. Keep these exceptions in one register for the next cyber audit, as the NSE checklist now audits SBOMs [10].

## 6. Limits of this report

This report reads published texts; it does not measure whether suppliers deliver AIBOMs or whether Delhi's departments comply. It uses the PDF date of 9 July 2025, though CERT-In's page shows 3 October 2024 [9]. It found no Indian law or regulation naming the AIBOM as a requirement, and it did not review every sector regulator. CISA's page would not open, so the G7 text was read in the BSI copy, and SEBI's circular in the NSE copy.

## References

[1] Indian Computer Emergency Response Team (CERT-In), Ministry of Electronics and Information Technology (9 July 2025). Technical Guidelines on SBOM, QBOM & CBOM, AIBOM and HBOM Version 2.0 (title as listed on CERT-In's guidelines page; the cover separates the terms with vertical bars). https://www.cert-in.org.in/PDF/TechnicalGuidelines-on-SBOM,QBOM&CBOM,AIBOM_and_HBOM_ver2.0.pdf

[2] Government of NCT of Delhi, Information Technology Department (26 September 2025). CERT-In Guidelines and Cyber awareness [circular F.No. E-17/4/2022/Dir (DeGS), signed by the Chief Information Security Officer, Delhi]. https://it.delhi.gov.in/sites/default/files/2025-09/cert-in_guidelines_and_cyber_awarness_circular.pdf

[3] Securities and Exchange Board of India (20 August 2024). Cybersecurity and Cyber Resilience Framework (CSCRF) for SEBI Regulated Entities (REs). Circular SEBI/HO/ITD-1/ITD_CSC_EXT/P/CIR/2024/113. Copy published by the National Stock Exchange of India. https://nsearchives.nseindia.com/content/circulars/INSP63502.pdf

[4] Cybersecurity and Infrastructure Security Agency (12 May 2026). CISA & G7 Partners Release Joint Guidance on the Minimum Elements of a Software Bill of Materials for Artificial Intelligence [email bulletin]. https://content.govdelivery.com/accounts/USDHSCISA/bulletins/416bd74

[5] BSI, ACN, ANSSI, CSE, CISA, NCSC and NCO, in collaboration with the European Commission (12 May 2026). Software Bill of Materials (SBOM) for Artificial Intelligence - Minimum Elements. Federal Office for Information Security (BSI). https://www.bsi.bund.de/SharedDocs/Downloads/EN/BSI/KI/SBOM-for-AI_minimum-elements.html

[6] PyTorch Foundation (31 December 2022, last updated 14 November 2024). Compromised PyTorch-nightly dependency chain between December 25th and December 30th, 2022. PyTorch blog. https://pytorch.org/blog/compromised-nightly-dependency/

[7] Press Information Bureau, Ministry of Electronics & IT (30 July 2026). Government Strengthens Cyber Resilience Against AI-Enabled Cyber Threats through AI-Driven Detection, Vulnerability Assessment and Threat Intelligence [information submitted in the Lok Sabha on 29 July 2026]. https://pib.gov.in/PressReleasePage.aspx?PRID=2291652

[8] CERT-In (25 May 2026). Blueprint for Reducing Exposure and Defending against AI-Assisted Vulnerabilities Exploitation in Digital Infrastructure, Version 1.0, section 7. https://www.cert-in.org.in/PDF/Blueprint_for_Defending_against_AI_Assisted_Exploitation.pdf

[9] CERT-In. Guidelines [list of CERT-In Security Guidelines; entry CISG-2024-02]. https://www.cert-in.org.in/s2cMainServlet?pageid=GUIDLNVIEW01 (accessed 2026-11-22; page last updated 22 November 2026)

[10] National Stock Exchange of India (7 October 2026). Cyber Security and Cyber Resilience Audit of Trading Members. Circular NSE/INSP/76768. https://nsearchives.nseindia.com/content/circulars/INSP76768.pdf

[11] CERT-In Working Group on Indian Standards for Cybersecurity Auditing, Sub-group 03 (4 November 2026). Artificial Intelligence (AI) Security Auditing Guidelines: Framework for Secure, Ethical and Auditable Artificial Intelligence Systems, v1.0. CERT-In. https://www.cert-in.org.in/PDF/AI_Security_Auditing_Guidelines.pdf

## How to cite

IAPQB (2026). Knowing what is inside an AI system: what CERT-In's AI bill of materials lists, who is asked to supply it, and how buyers can check it. IAPQB Report No. 85. International AI Practice Qualification Board. https://iapqb.org/research/085-cert-in-ai-bill-of-materials.html

## About this report

Prepared by IAPQB. Each fact comes from the sources listed, and each source was opened and checked on 22 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
