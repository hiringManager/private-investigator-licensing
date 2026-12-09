/* PI Academy · Forms & Templates
   Educational starting points. Adapt to your jurisdiction, contracts, and counsel's guidance. */
window.PI_RESOURCES = [
  {
    id: "client-intake-form",
    title: "Client Intake Form",
    description: "A structured first-call record capturing goals, facts, legal context, budget, conflicts, and red flags.",
    body: `CLIENT INTAKE RECORD
Agency: ______________________________  Case no.: ______________
Date/time: ____________________  Taken by: ____________________

1. CLIENT
Name: ______________________________  Entity (if any): ____________________
Address: ____________________________________________________________
Phone: ________________  Email: ________________  Preferred contact: ______
Who is the decision-maker on this matter? ______________________________

2. MATTER
Type (domestic / insurance / corporate / litigation / missing person / other): ______
Jurisdiction / court / claim no.: ______________________________________
Deadline or hearing date: ____________________________________________
Opposing party / subject: ______________________________________________
Opposing counsel (if known): __________________________________________

3. PURPOSE
What decision will this investigation inform? __________________________
Ideal deliverable and recipient: ______________________________________

4. FACTS (separate verified facts from assumptions)
Known: ______________________________________________________________
Assumed / suspected: __________________________________________________
Already investigated by: ______________________________________________
Documents available: __________________________________________________

5. LEGAL & RISK SCREEN
Lawful objective?  Y / N     Recording/consent issues?  Y / N
Safety concerns / protective order / weapons / minors?  _______________
Conflict check completed?  Y / N   Notes: ______________________________

6. BUDGET
Retainer: $__________  Hourly rate: $__________  Expense cap: $__________
Billing increments: ________  Expected total range: $__________
Authorization for additional work: ____________________________________

7. AGREEMENT & NEXT STEPS
Engagement letter sent: ____  Signed: ____  Retainer received: ____
Intake complete: ____  File opened: ____  Assigned to: ______________

8. NOTES / RED FLAGS
______________________________________________________________________
______________________________________________________________________`
  },
  {
    id: "engagement-letter",
    title: "Engagement Letter Outline",
    description: "The clauses that keep scope, billing, confidentiality, and liability expectations aligned.",
    body: `[LETTERHEAD]

Date: ________________
Re: Investigation services agreement

Dear ________________,

This letter confirms the terms of our engagement.

1. Client and matter. [Client legal name] retains [Agency] for [matter/case no.].
2. Scope. We will perform: [specific services]. Explicitly excluded: [e.g., no
   recording without consent, no access to financial accounts, no service in
   jurisdictions where we are not authorized].
3. Deliverables. Written report in [format], delivered to [recipient] by [date].
4. Fees. $____/hour; minimum engagement of ____ hours; retainer of $____,
   replenished when balance falls below $____. Surveillance day rate: $____.
5. Expenses. Mileage at $____/mile, records fees, database charges, court
   costs, and subcontractors are billed at cost with documentation.
6. Billing. Invoices issued [weekly/monthly], due in ____ days. Work may be
   suspended if the retainer is exhausted or an invoice is overdue.
7. No guarantee. Investigations depend on available evidence; we cannot
   guarantee a particular outcome or finding.
8. Confidentiality. We will protect client information and case materials
   using reasonable safeguards, subject to legal disclosure requirements.
9. Legal limits. We conduct lawful investigations only. We do not provide
   legal advice and do not act as a law enforcement agency.
10. Termination. Either party may terminate in writing; fees for work
    performed and expenses incurred remain due. [Kill fee terms.]
11. Liability. [Limitation of liability, subject to applicable law.]
12. Governing law. [State/Country].

Please sign below to authorize this engagement.

Client: ______________________  Date: __________
Agency: ______________________  Date: __________`
  },
  {
    id: "surveillance-log",
    title: "Surveillance Log",
    description: "A field-ready chronological log with conditions, exhibit references, and a continuity section.",
    body: `SURVEILLANCE LOG

Case: ____________________  Investigator: ____________________
Date: __________  Shift: __________  Vehicle: __________  Plate: ______
Weather / visibility: ______________________________________________
Equipment: __________________________________________________________

TIME | LOCATION | OBSERVATION / ACTION | SUBJECT / VEHICLE | EXHIBIT
_____|__________|______________________|__________________|_________
_____|__________|______________________|__________________|_________
_____|__________|______________________|__________________|_________
_____|__________|______________________|__________________|_________
_____|__________|______________________|__________________|_________
_____|__________|______________________|__________________|_________

GAPS / BREAKS (time, reason): ________________________________________
OTHER PERSONS OBSERVED: ______________________________________________
MILEAGE: start ______ end ______ total ______
NEGATIVE OBSERVATIONS: ________________________________________________
COMPROMISE / INCIDENT (time, details, response): ______________________
______________________________________________________________________

CONTINUITY
Media card / file name(s): __________________________________________
Original stored at: ________________  Hash: __________________________
Transferred to: ____________________  Date/time: ____________________
Signature: ________________________`
  },
  {
    id: "investigative-report",
    title: "Investigative Report Template",
    description: "The standard structure for a factual, sourced report that can be used by counsel or a carrier.",
    body: `CONFIDENTIAL · INVESTIGATIVE REPORT

To: ____________________  Client: ____________________
Matter / claim no.: ____________________  Date: __________
Investigator: ____________________  License no.: ____________
Period of investigation: ____________________

1. ASSIGNMENT AND SCOPE
Question(s) to be answered: ____________________________________________
Services authorized: __________________________________________________
Limitations / exclusions: _____________________________________________

2. BACKGROUND
Summary of the matter, parties, and relevant documents: ________________
______________________________________________________________________

3. EXECUTIVE SUMMARY OF FINDINGS
A. ____________________________________________________________________
B. ____________________________________________________________________
C. ____________________________________________________________________

4. CHRONOLOGY
Date/time | Event | Source | Exhibit
__________|_______|________|________
__________|_______|________|________

5. FINDINGS (each sourced)
Finding 1: ____________________________________________________________
Evidence: _____________________________________________________________
Finding 2: ____________________________________________________________
Evidence: _____________________________________________________________

6. ANALYSIS / LIMITATIONS
What the evidence supports: _________________________________________
What it does not establish: __________________________________________
Unknowns / recommended further steps: _______________________________

7. EXHIBITS
E1 ______________________  E2 ______________________  E3 ______________

8. CERTIFICATION
I certify that the factual statements in this report are true to the best of
my knowledge, and that opinions are labeled as such.

Signature: ____________________________  Date: ____________`
  },
  {
    id: "chain-of-custody",
    title: "Chain of Custody Form",
    description: "Track physical and digital evidence from collection through storage and release.",
    body: `CHAIN OF CUSTODY

Case no.: ________________  Exhibit no.: ________________
Item description: ____________________________________________________
Source / location collected: _________________________________________
Date/time collected: ________________  Collected by: ________________
Condition at collection: ____________________________________________
Photograph taken?  Y / N  File: ______________________________________

For digital items:
Device / account: ____________________  Hash (SHA-256): ______________
Collection method / tool: ____________________________________________

CUSTODY TRANSFERS
Date/time | Released by | Received by | Purpose | Signature
__________|-------------|-------------|---------|----------
__________|-------------|-------------|---------|----------
__________|-------------|-------------|---------|----------
__________|-------------|-------------|---------|----------

STORAGE
Location: ____________________  Access restricted to: ____________
Final disposition: ____________________  Date: ____________
(Attach packaging labels, hashes, and any lab or vendor receipts.)`
  },
  {
    id: "witness-statement",
    title: "Witness Statement Form",
    description: "A voluntary statement form with role disclosure, recording consent, and attestation.",
    body: `WITNESS STATEMENT

Case: ____________________  Date: __________  Time: __________
Location: ____________________________________________________________
Witness: ____________________  DOB/age (if relevant): ____________
Contact: ____________________  Relationship to matter: ____________
Interviewer: ____________________  Party retaining interviewer: ______

NOTICE TO WITNESS
You are not required to speak with me. I am not a police officer or a
government agent. This interview is voluntary and you may end it at any time.
You may decline to answer any question. I represent [party/client].
Recording consent: recorded / not recorded (circle one). If recorded,
consent stated on the record? Y / N

ACCOUNT (in the witness's own words; use continuation pages)
______________________________________________________________________
______________________________________________________________________
______________________________________________________________________
______________________________________________________________________

Documents shown: ____________________________________________________
Others who may have information: _____________________________________
Permission to follow up?  Y / N  Contact method: ______________________

I have read/had read to me this statement, and it accurately reflects what
I said, with corrections noted.

Witness signature: __________________________  Date: __________
Interviewer signature: _______________________  Date: __________`
  },
  {
    id: "osint-capture-log",
    title: "OSINT Capture Log",
    description: "Preserve online findings with source, timestamp, method, and hash so they remain usable.",
    body: `OSINT CAPTURE LOG

Case: ____________________  Researcher: ____________________
Date/time captured: ____________________  Time zone: ____________

SOURCE
Platform / website: __________________________________________________
URL: __________________________________________________________________
Account / poster: ____________________  Profile URL: _________________
Post date/time shown: ________________________________________________
Was this the original post or a repost? _____________________________

CONTENT
Description: _________________________________________________________
Text (quote exactly): _________________________________________________
Media type: photo / video / document / other
Screenshot file(s): ___________________________________________________
Archive copy (Wayback/archive.today): _________________________________

VERIFICATION
Identity basis for account owner: ____________________________________
Independent corroboration: ___________________________________________
Contradictions / alternative explanations: __________________________
Confidence in attribution: high / medium / low

INTEGRITY
Hash of captured files (SHA-256): ____________________________________
Tool used: __________________________________________________________
Notes on method (live view, platform export, forensic tool): _________
______________________________________________________________________`
  },
  {
    id: "skip-trace-checklist",
    title: "Skip-Trace Checklist",
    description: "A systematic locate process from identifiers through field verification.",
    body: `SKIP TRACE CHECKLIST

Subject: ____________________  Alias(es): ____________________________
DOB / age: __________  Last known address: ____________________________
Phone / email: ____________________  Vehicle: __________________________
Case purpose: ________________________________________________________

[ ] Collect old documents: leases, applications, checks, letters, emails,
    photos, court filings
[ ] Build address/employment timeline
[ ] Court records (civil, criminal, bankruptcy, probate, family)
[ ] Property records (deeds, mortgages, liens, assessor)
[ ] Secretary of State / business affiliations
[ ] Professional licenses and regulatory boards
[ ] Voter registration (where public)
[ ] Postal / mailing clues
[ ] Social media and public web (with capture log)
[ ] Relatives and associates (truthful contact only)
[ ] Employers and references (no pretexting)
[ ] DMV only if permissible purpose + state procedure
[ ] Commercial database (document purpose and query)
[ ] Obituaries / cemetery / estate records
[ ] Field verification: knock, observe, confirm identity
[ ] Report: verified locate or negative findings with sources searched

Result: ______________________________________________________________
Sources used (date/source/result): ___________________________________
Reported to: ____________________  Date: __________`
  },
  {
    id: "case-closing-checklist",
    title: "Case Closing Checklist",
    description: "Close a matter cleanly: deliverables, billing, evidence, retention, and client acknowledgment.",
    body: `CASE CLOSING CHECKLIST

Case: ____________________  Client: ____________________
Closing date: __________  Investigator: ____________________

DELIVERABLES
[ ] Final report delivered  [ ] Exhibits complete  [ ] Client acknowledged
[ ] Outstanding questions documented

EVIDENCE & FILES
[ ] Originals secured with custody records
[ ] Digital hashes verified and recorded
[ ] Working copies deleted or archived per policy
[ ] File index complete
[ ] Retention period set: ______ years (reason: ____________)
[ ] Destruction scheduled for: ____________

BILLING
[ ] Final invoice sent  [ ] Expenses documented  [ ] Retainer reconciled
[ ] Collection status: paid / pending / escalated

ADMIN
[ ] Subcontractors paid and released
[ ] Database access revoked as appropriate
[ ] Client materials returned (if required)
[ ] Conflict list updated for future check
[ ] Lessons learned noted

Client acknowledgment: ____________________________________  Date: ______
Closed by: ____________________  Date: __________`
  },
  {
    id: "time-expense-sheet",
    title: "Time & Expense Sheet",
    description: "Specific, defensible entries that support invoices and budget conversations.",
    body: `TIME & EXPENSE SHEET

Case: ____________________  Date: __________  Investigator: ________

TIME
Start | End | Hours | Task description | Billable?
______|_____|_______|__________________|__________
______|_____|_______|__________________|__________
______|_____|_______|__________________|__________
Total hours: ______  Billable: ______  Non-billable: ______

Guidelines for entries: describe the task specifically ("Mobile surveillance,
subject departed 1180 Cypress Ave, 3.5 hrs, 42 miles"), not vaguely ("worked
on case"). Round per your contract and note any minimums.

EXPENSES
Item | Vendor | Amount | Receipt attached?
_____|________|________|__________________
_____|________|________|__________________
Total expenses: $__________

BUDGET STATUS
Retainer balance: $__________  Estimated remaining work: $__________
Client notified?  Y / N  Authorization for additional work: __________

Submitted to: ____________________  Date: __________`
  },
  {
    id: "missing-person-intake",
    title: "Missing Person Intake",
    description: "Rapid, structured information gathering for a missing child, adult, or vulnerable elder.",
    body: `MISSING PERSON INTAKE (URGENT)

Date/time reported: __________  Taken by: ____________________
Police agency / case no.: ____________________________________________

1. PERSON
Name: ____________________  Aliases: ______________________________
DOB / age: __________  Height/weight: __________  Sex: __________
Hair / eyes / marks / tattoos / medical devices: ______________________
Photo available?  Y / N  File: ______________________________________
Clothing when last seen: _____________________________________________
Medical / mental health / medication / dementia / disability: ________
Language(s) spoken: __________________________________________________

2. LAST SEEN
Date/time: __________  Location: ____________________________________
Seen by: ____________________  Doing what: ________________________
Direction / transportation: __________________________________________

3. VEHICLE / DEVICES
Vehicle (make/model/color/plate): ___________________________________
Phone number/carrier/device: _________________________________________
Social handles: ______________________________________________________
Bank cards: ____________________  Accounts active?  Y / N

4. CIRCUMSTANCES
Relationship conflicts / custody order / protective order: __________
Possible destinations (work, church, former home, friends): __________
Recent stressors / threats / note / unusual behavior: ________________
Danger indicators: __________________________________________________
Any person of concern: ______________________________________________

5. IMMEDIATE ACTIONS
[ ] Police called; case number obtained
[ ] Child/adult entered NCIC (police) / NCMEC contacted if child
[ ] Photo and description circulated appropriately
[ ] Hospitals, jails, shelters checked
[ ] Devices located via Find My/Google (lawful access)
[ ] Bank card activity requested through police/bank
[ ] Family point person: ____________________  Phone: ____________
[ ] Search coordination: ____________________
[ ] Flyer approved (avoid home address): ____________________

6. NOTES / TIMELINE
______________________________________________________________________
______________________________________________________________________`
  },
  {
    id: "litigation-hold",
    title: "Litigation Hold Notice",
    description: "A preservation notice for clients, custodians, and staff when litigation is anticipated.",
    body: `LITIGATION HOLD NOTICE

Date: __________
To: [Custodian / employee / department]
From: [Counsel / investigator / records officer]
Re: Preservation of records in [matter name / case no.]

This matter is or may become the subject of litigation or an investigation.
You must preserve all documents and data relevant to it. Do not delete,
alter, or move them, including messages, emails, drafts, backups, and
metadata.

1. SUBJECT MATTER
[Brief description of the dispute and the key people, dates, and events.]

2. PRESERVE (examples)
[ ] Emails, attachments, and calendars
[ ] Texts, chats, and messaging apps (including personal devices used for work)
[ ] Documents, spreadsheets, and presentations
[ ] Photos, videos, and audio
[ ] Database records, logs, and access history
[ ] Financial records and transaction data
[ ] Social media content and direct messages
[ ] Notes, drafts, and correspondence
[ ] Physical items: contracts, notebooks, receipts, devices

3. DO NOT
[ ] Delete, shred, or overwrite files
[ ] Wipe, reset, or discard devices
[ ] Use auto-deleting messages for work
[ ] "Clean up" folders
[ ] Discuss the matter with others unnecessarily

4. YOUR DUTIES
Acknowledge this notice by [date]. Identify all locations where relevant
data may exist, including home devices, cloud accounts, and backups. Suspend
auto-deletion. Direct questions to [counsel contact].

Violation can lead to court sanctions, adverse inferences, and personal
consequences.

Acknowledged: ____________________  Date: __________
Custodian: ______________________  Records identified: ____________`
  },
  {
    id: "expert-report-outline",
    title: "Expert Report Outline",
    description: "A court-focused structure for an expert opinion with methodology, findings, and limitations.",
    body: `EXPERT REPORT OUTLINE

Case: ____________________  Court: ____________________
Expert: ____________________  Retained by: ____________________
Date: __________  Signature: ____________________

1. ASSIGNMENT
Question(s): _________________________________________________________
Materials provided: __________________________________________________
Scope and limits: ____________________________________________________

2. QUALIFICATIONS
Education / licenses / certifications: ______________________________
Relevant experience: _________________________________________________
Prior testimony: _____________________________________________________
Compensation: ________________________________________________________

3. MATERIALS REVIEWED
A. ____________________  Date: __________  Source: ____________
B. ____________________  Date: __________  Source: ____________
C. ____________________  Date: __________  Source: ____________
(Missing materials and why they matter: ____________________________)

4. METHODOLOGY
Standards / protocols used: _________________________________________
Steps performed: _____________________________________________________
Tools and versions: __________________________________________________
How findings were tested or cross-checked: __________________________
Reproducibility notes: _______________________________________________

5. FINDINGS
F1: __________________________________________________________________
Evidence: ____________________________________________________________
F2: __________________________________________________________________
Evidence: ____________________________________________________________

6. OPINIONS
O1: __________________________________________________________________
Basis: _______________________________________________________________
Confidence / limits: __________________________________________________
O2: __________________________________________________________________
Basis: _______________________________________________________________
Confidence / limits: __________________________________________________

7. ALTERNATIVE EXPLANATIONS CONSIDERED
______________________________________________________________________
Why rejected / retained: _____________________________________________

8. LIMITATIONS AND ASSUMPTIONS
______________________________________________________________________
What could change the opinion: _______________________________________

9. EXHIBITS
E1 ______________________  E2 ______________________  E3 ______________`
  },
  {
    id: "cross-border-evidence-index",
    title: "Cross-Border Evidence Index",
    description: "Keep a multi-jurisdiction file organized and auditable.",
    body: `CROSS-BORDER EVIDENCE INDEX

Case: ____________________  Client: ____________________
Jurisdictions: _______________________________________________________
Data protection review:  Y / N  Counsel: ______________________

ID | Description | Country | Source / Registry | Date obtained | Language | Translation? | Confidence | Custody / Location
___|_____________|_________|___________________|_______________|__________|______________|____________|__________________
___|_____________|_________|___________________|_______________|__________|______________|____________|__________________
___|_____________|_________|___________________|_______________|__________|______________|____________|__________________
___|_____________|_________|___________________|_______________|__________|______________|____________|__________________

LOCAL PARTNERS
Firm / investigator: ____________________  Country: __________
License verified: Y / N  Contract: Y / N  Data terms: Y / N
Sanctions screened: Y / N  Payment method: ______________

TRANSLATION LOG
Doc ID | Translator | Certification | Date | Notes
_______|____________|_______________|______|______
_______|____________|_______________|______|______

NOTES / DATA TRANSFER
Where data is stored: ________________________________________________
Who has access: ______________________________________________________
Transfer mechanism / counsel advice: ________________________________
Retention date: ______________________________________________________`
  },
  {
    id: "breach-response-checklist",
    title: "Data Breach Response Checklist",
    description: "Practical first steps for an investigator supporting counsel and IT after a suspected breach.",
    body: `DATA BREACH RESPONSE CHECKLIST

Client: ____________________  Matter: ____________________
Date/time discovered: __________  Discovered by: ____________
Incident lead: ____________________  Counsel: ____________

1. CONTAIN WITHOUT DESTROYING EVIDENCE
[ ] Do not wipe or reset systems unless the incident lead directs
[ ] Preserve logs, emails, devices, and access records
[ ] Disable compromised accounts / rotate credentials per IT
[ ] Isolate affected systems per incident response plan
[ ] Do not contact the attacker, pay a ransom, or "hack back"

2. DOCUMENT
[ ] Timeline of events with times and sources
[ ] Systems, accounts, and data involved
[ ] Who took each action
[ ] Screenshots / hashes of preserved evidence

3. ASSESS
[ ] Data types: health, financial, credentials, personal identifiers, minors
[ ] Number of individuals affected (method / estimate)
[ ] Encryption or other mitigations
[ ] Whether data was exfiltrated, altered, or only exposed briefly
[ ] Insider vs external vs accidental

4. LEGAL / NOTIFICATION (COUNSEL DECIDES)
[ ] State / federal / sector breach notification duties
[ ] GDPR or other cross-border duties
[ ] Contractual notice to clients or partners
[ ] Law enforcement report (FBI/IC3, local police) if appropriate
[ ] Media / communications plan
[ ] Credit monitoring / remediation decisions

5. INTERVIEWS / INVESTIGATION
[ ] Employees with access, with counsel direction
[ ] Log review with IT
[ ] Vendor and third-party access
[ ] No accusations before evidence

6. CLOSEOUT
[ ] Root cause
[ ] Remediation and controls
[ ] Final report to counsel
[ ] Retention of incident file
[ ] Lessons learned`
  },
  {
    id: "team-briefing-sheet",
    title: "Surveillance Team Briefing Sheet",
    description: "One-page coordination for roles, communications, contingency, and legal limits.",
    body: `SURVEILLANCE TEAM BRIEFING

Case: ____________________  Date: __________  Shift: __________
Coordinator: ____________________  Client contact: ______________
Vehicle(s) / plates: __________________________________________________

SUBJECT
Name / photo: ________________________________________________________
Vehicle(s): __________________________________________________________
Addresses / likely destinations: _____________________________________
Schedule / pattern: __________________________________________________
Known counter-surveillance: __________________________________________

TEAM
Lead: ____________________  Secondary: ____________________________
Foot: ____________________  Photographer/log: ______________________

COMMUNICATIONS
Primary channel: ____________________  Backup: __________
Check-in every ______ minutes  Code words: __________________________
"Break off" authority: every member, for safety/compromise

LEGAL LIMITS
[ ] Public observation only   [ ] No trespass   [ ] No audio without consent
[ ] No contact with subject  [ ] Recording rules reviewed
Counsel guidance: ____________________________________________________

PLAN
Rally point: ____________________  Parking plan: ______________
Likely route(s): _____________________________________________________
Abort criteria: ______________________________________________________

EMERGENCY
Police / medical: 911  Nearest hospital: ________________________
Incident protocol: leave area, document, notify coordinator.

Briefed by: ____________________  Time: __________`
  }
];
