/* PI Academy curriculum · Part 1
   Foundations of the Profession · The Legal Landscape · Case Management · Surveillance */
window.PI_DATA = window.PI_DATA || [];
window.PI_DATA.push(
  {
    id: "foundations",
    title: "Foundations of the Profession",
    icon: "🕵️",
    blurb: "What private investigators actually do, how the profession is regulated, and the ethics that keep your work usable and your license intact.",
    lessons: [
      {
        id: "role-of-a-pi",
        title: "The Role of a Private Investigator",
        minutes: 18,
        level: "Core",
        objectives: [
          "Explain what a private investigator does and who hires one.",
          "Distinguish civil, criminal, insurance, corporate, and personal investigation work.",
          "Name the core skills and habits that separate a professional from an amateur."
        ],
        sections: [
          { type: "p", text: "A private investigator is a professional fact-finder. Clients hire investigators because they need information that is accurate, lawfully obtained, and documented well enough to act on in a boardroom, a claims file, or a courtroom. The job is rarely glamorous; it is a discipline of observation, research, interviews, and writing." },
          { type: "h", text: "What investigators actually do" },
          { type: "ul", items: [
            "Locate people, verify identities, and confirm addresses or employment.",
            "Conduct static and mobile surveillance, documenting activity on video and in logs.",
            "Interview witnesses, claimants, employees, neighbors, and references.",
            "Research public, court, corporate, property, and regulatory records.",
            "Run background checks and due-diligence inquiries.",
            "Support litigation: witness statements, scene documentation, trial preparation.",
            "Investigate fraud, theft, harassment, missing persons, and domestic matters.",
            "Serve legal process and file affidavits of service."
          ] },
          { type: "h", text: "Who hires you" },
          { type: "table", head: ["Client", "Typical need"], rows: [
            ["Law firms", "Witness locates, statements, scene documentation, asset searches, trial support"],
            ["Insurers and SIU departments", "Claim verification, surveillance, fraud indicators, activity checks"],
            ["Corporations", "Due diligence, internal theft, harassment inquiries, pre-employment screening"],
            ["Individuals and families", "Domestic matters, missing persons, custody documentation, process service"],
            ["Financial institutions", "Fraud investigation, asset tracing, customer due diligence"],
            ["Government contractors", "Background and security support within legal limits"]
          ] },
          { type: "h", text: "Civil vs. criminal work" },
          { type: "p", text: "Most investigative work is civil: disputes between people or companies, insurance claims, employment matters, and family law. Criminal defense investigators usually work for the defense attorney, not directly for the accused, and report to counsel. Prosecutors and public defenders also use investigators in some jurisdictions. In every setting, a private investigator is a private citizen with no more authority than anyone else." },
          { type: "callout", variant: "legal", title: "No badge, no special powers", text: "A PI cannot detain people, search property, or demand identification. Calling yourself an investigator does not create police authority. Some jurisdictions have citizen's arrest statutes, but relying on them is legally risky. When in doubt, document and call law enforcement." },
          { type: "h", text: "The professional skill set" },
          { type: "ul", items: [
            "<strong>Observation:</strong> noticing detail while staying boring and invisible.",
            "<strong>Communication:</strong> putting people at ease, asking clean questions, listening.",
            "<strong>Research:</strong> knowing where records live and how to read them.",
            "<strong>Writing:</strong> producing clear, factual, defensible reports.",
            "<strong>Legal literacy:</strong> recognizing when an act crosses a line.",
            "<strong>Digital literacy:</strong> OSINT, evidence handling, operational security.",
            "<strong>Patience and persistence:</strong> long hours, dead ends, and paperwork.",
            "<strong>Ethics and discretion:</strong> protecting client confidences and subjects' dignity.",
            "<strong>Business sense:</strong> pricing, contracts, collections, and time management."
          ] },
          { type: "callout", variant: "tip", title: "The real product", text: "Clients do not buy drama; they buy reliable information. A brilliant lead you cannot document is worth less than an ordinary fact you can prove. Build the habit of asking: how would I prove this in court?" }
        ],
        quiz: [
          {
            q: "Which statement best describes a private investigator's legal authority?",
            options: [
              "PIs have limited police powers when licensed.",
              "PIs have the same authority as a sworn officer while working a case.",
              "PIs are private citizens with no special police powers.",
              "PIs can detain a subject for up to one hour to confirm identity."
            ],
            answer: 2,
            explain: "A PI license regulates professional practice; it does not confer police authority. Investigators operate as private citizens and must respect the same laws as anyone else."
          },
          {
            q: "Most private investigation work falls into which arena?",
            options: [
              "Criminal prosecution",
              "Civil and private-sector matters",
              "Only domestic surveillance",
              "Government intelligence"
            ],
            answer: 1,
            explain: "The bulk of the industry serves civil litigation, insurance, corporate, and personal clients, with criminal defense work forming a smaller but important segment."
          },
          {
            q: "A client asks you to tail someone into their locked garage. What is the correct professional response?",
            options: [
              "Do it quickly so no one notices.",
              "Decline the entry, keep observing from public vantage points, and explain the legal limit to the client.",
              "Ask the client for written permission, which makes it legal.",
              "Call the subject's landlord and request access."
            ],
            answer: 1,
            explain: "A client cannot authorize trespass or waive the subject's privacy rights. The investigator should stay within lawful public observation and set expectations with the client."
          }
        ]
      },
      {
        id: "licensing-and-career",
        title: "Licensing, Regulation & Career Paths",
        minutes: 20,
        level: "Core",
        objectives: [
          "Describe how PI regulation differs across jurisdictions.",
          "Identify common license requirements and professional bodies.",
          "Map realistic entry routes and specializations in the field."
        ],
        sections: [
          { type: "p", text: "There is no single national PI license in the United States, and rules vary widely between countries and states. Some states license both individual investigators and agencies; some require investigators to work under a licensed agency; some have minimal requirements. A few places require no state license at all but may have local rules. You are responsible for knowing the requirements where you actually work." },
          { type: "h", text: "Typical licensing requirements" },
          { type: "ul", items: [
            "Minimum age (often 18 or 21) and legal work status.",
            "A clean criminal record, usually checked by fingerprints.",
            "A high school diploma or degree, and in some states a set number of experience hours.",
            "Passing a licensing exam covering law, procedure, and ethics.",
            "A surety bond or liability insurance, sometimes both.",
            "Agency sponsorship or an agency license if you run your own firm.",
            "Continuing education and periodic renewal."
          ] },
          { type: "h", text: "Levels of authorization" },
          { type: "table", head: ["Level", "What it usually means"], rows: [
            ["Employee registration", "You work for a licensed agency; the agency is responsible for your regulated activity."],
            ["Individual license", "You may investigate independently in that jurisdiction, subject to agency sponsorship rules."],
            ["Agency license", "Your business may advertise, contract, and employ investigators."],
            ["Process server registration", "Separate authorization, required in some jurisdictions, for serving legal papers."],
            ["Firearms permit", "Separate and highly regulated; many investigators do not carry firearms."]
          ] },
          { type: "callout", variant: "legal", title: "Verify with the regulator, not a forum", text: "Requirements change. Check the official licensing authority for your state or country, and confirm whether you need an agency license to market your services. Working without required credentials can void your casework and expose you to criminal penalties." },
          { type: "h", text: "Reciprocity and working across borders", text: "Licenses generally do not travel freely. Out-of-state investigators often subcontract a locally licensed agency rather than advertise or operate directly. Never imply you are licensed somewhere you are not." },
          { type: "h", text: "Professional associations" },
          { type: "ul", items: [
            "<strong>NALI</strong> and state PI associations: licensing, training, and networking.",
            "<strong>NCISS</strong>: legislative advocacy for the investigative profession.",
            "<strong>ASIS International</strong>: corporate security management.",
            "<strong>ACFE</strong>: fraud examination and the CFE credential.",
            "<strong>IAI / HTCIA</strong>: forensic and high-tech investigation communities."
          ] },
          { type: "h", text: "Career paths" },
          { type: "ul", items: [
            "Apprentice or employee at an established agency, learning surveillance, locates, and service of process.",
            "Insurance SIU (special investigation unit) work, often with carrier training programs.",
            "Transition from law enforcement, military intelligence, legal support, or corporate security.",
            "Specialize after a few years: surveillance, skip tracing, cyber/OSINT, corporate investigations, family law, criminal defense, due diligence, or expert testimony.",
            "Build your own agency once licensed, bonded, insured, and experienced enough to manage clients and staff."
          ] },
          { type: "h", text: "Money and business models" },
          { type: "p", text: "Income varies enormously by market, license status, and specialization. Common models include hourly billing with a retainer, flat fees per task (a serve, a background check), day rates for surveillance, and subcontracting for larger agencies or insurers. Expenses matter: vehicles, fuel, cameras, databases, insurance, and software can consume a large share of revenue." },
          { type: "callout", variant: "tip", title: "A 90-day learning plan", text: "Read your state's licensing statutes and rules. Join a state association meeting. Shadow a working investigator for a day. Learn your local court records system. Build a template for notes and reports. Complete this course's capstone scenarios. That combination beats waiting until you feel ready." }
        ],
        quiz: [
          {
            q: "Why should you check licensing requirements directly with the regulator?",
            options: [
              "Because licenses are the same everywhere but fees change.",
              "Because rules vary by jurisdiction and change over time.",
              "Because only federal law matters for investigators.",
              "Because associations issue licenses on behalf of the state."
            ],
            answer: 1,
            explain: "PI regulation is jurisdiction-specific and changes. The official licensing authority is the reliable source; associations can inform but do not set requirements."
          },
          {
            q: "Which credential is most directly associated with fraud examination?",
            options: ["CPP", "CFE", "CFI", "PCI"],
            answer: 1,
            explain: "The Certified Fraud Examiner (CFE), issued by the ACFE, focuses on fraud investigation, prevention, and deterrence."
          },
          {
            q: "You are licensed in State A and a client wants work in State B. What is the safest professional approach?",
            options: [
              "Travel there and do it yourself; the client hired you.",
              "Advertise in State B and rely on your State A license.",
              "Check State B's rules and frequently partner with a locally licensed investigator or agency.",
              "Ask the client to say they directed the entire investigation."
            ],
            answer: 2,
            explain: "Licensure is jurisdictional. Subcontracting to a locally licensed professional is the standard way to handle out-of-state work without violating licensing rules."
          }
        ]
      },
      {
        id: "ethics-and-professionalism",
        title: "Ethics & Professional Conduct",
        minutes: 16,
        level: "Core",
        objectives: [
          "Apply core ethical principles to real investigative decisions.",
          "Recognize conduct that is illegal, prohibited, or simply unprofessional.",
          "Use a simple decision framework when a client pressures you."
        ],
        sections: [
          { type: "p", text: "Ethics is not decoration. Unethical work destroys cases, creates civil liability, ends licenses, and puts subjects and investigators at risk. The ethical standard is usually stricter than the legal minimum: something can be lawful and still be inappropriate, invasive, or bad for the client." },
          { type: "h", text: "Core principles" },
          { type: "ul", items: [
            "<strong>Lawfulness:</strong> comply with licensing, privacy, recording, and trespass law.",
            "<strong>Truthfulness:</strong> report what you observed, including things that hurt the client's theory.",
            "<strong>Confidentiality:</strong> share information only with those who need it.",
            "<strong>Competence:</strong> take work you can do properly; bring in experts when you cannot.",
            "<strong>Conflict avoidance:</strong> disclose any prior relationship with parties involved.",
            "<strong>Proportionality:</strong> collect what the case needs, not everything you can.",
            "<strong>Respect:</strong> subjects are people, not targets; avoid discrimination and humiliation."
          ] },
          { type: "h", text: "Confidentiality in practice" },
          { type: "p", text: "Use encrypted storage, lock screens, and need-to-know sharing. Do not discuss cases in public, post about them, or leave files in vehicles. Courts may require disclosure of your records, so write every note as if it could be read aloud in a deposition." },
          { type: "h", text: "Prohibited conduct" },
          { type: "table", head: ["Never do this", "Why it matters"], rows: [
            ["Impersonate police or government", "Criminal offense; destroys credibility and evidence"],
            ["Hack accounts or access devices without authorization", "Computer fraud statutes, civil liability, inadmissibility"],
            ["Obtain phone or financial records by deception", "Federal pretexting and privacy statutes carry steep penalties"],
            ["Bribe employees or officials", "Criminal bribery and records-access violations"],
            ["Trespass or peer into homes", "Civil and criminal exposure; evidence may be excluded"],
            ["Record conversations illegally", "Wiretap statutes; criminal and civil penalties"],
            ["Harass, intimidate, or stalk", "Restraining orders, criminal charges, license loss"],
            ["Target someone because of a protected characteristic", "Discrimination law plus basic human decency"]
          ] },
          { type: "h", text: "When a client pushes you across the line" },
          { type: "p", text: "Clients in emotionally charged cases may ask for illegal recordings, access to an ex's accounts, or endless surveillance designed to intimidate. Do not argue about values; explain the legal and practical risk, offer a lawful alternative, and document the request. If the client insists, decline the work and end the engagement according to your contract." },
          { type: "callout", variant: "note", title: "A four-question test", text: "Is it legal? Would I be comfortable explaining it under oath? Does it respect the subject's privacy and dignity to the extent the case requires? Is it actually in my client's long-term interest? If any answer is no, stop and rethink." }
        ],
        quiz: [
          {
            q: "A client offers a bonus if you record a phone call without the other party's consent. Your jurisdiction requires all-party consent. What do you do?",
            options: [
              "Record it; the client owns the risk.",
              "Decline the illegal recording and explain the legal exposure and possible alternatives.",
              "Record it but delete the audio if the client changes their mind.",
              "Ask the client to sign a waiver of liability."
            ],
            answer: 1,
            explain: "A client's waiver cannot authorize a crime. The investigator must decline and document the request, while offering lawful alternatives such as open interviews or consented recording."
          },
          {
            q: "Which is the best example of proportionality in an investigation?",
            options: [
              "Collecting every social media post a subject ever made.",
              "Gathering only information relevant to the case question and necessary deliverable.",
              "Running background checks on the subject's neighbors to be thorough.",
              "Keeping evidence indefinitely in case it is useful later."
            ],
            answer: 1,
            explain: "Proportionality means minimizing intrusion and data collection to what the case actually requires, with a clear justification for each step."
          },
          {
            q: "You notice that a fact you found contradicts your client's theory. What should your report do?",
            options: [
              "Omit it to avoid upsetting the client.",
              "Mention it vaguely so the client can ignore it.",
              "Report it clearly, with sources, and let the client and counsel decide its significance.",
              "Include it only if the other side already knows."
            ],
            answer: 2,
            explain: "Credibility depends on complete, accurate reporting. Selective reporting can mislead clients and courts, and it usually backfires when the other side discovers the omission."
          }
        ]
      }
    ]
  },

  {
    id: "legal",
    title: "The Legal Landscape",
    icon: "⚖️",
    blurb: "The court system, evidence rules, privacy and recording law, and the statutes that govern how investigators obtain information.",
    lessons: [
      {
        id: "legal-system-and-evidence",
        title: "The Legal System & Evidence Fundamentals",
        minutes: 24,
        level: "Core",
        objectives: [
          "Trace a case through the civil or criminal process and identify where an investigator helps.",
          "Explain relevance, hearsay, authentication, and chain of custody.",
          "Recognize why the same fact can be admissible in one proceeding and not another."
        ],
        sections: [
          { type: "p", text: "Investigators do not need to be attorneys, but they need to understand the system that will consume their work. Evidence that is not collected and documented properly may never be used, no matter how true it is." },
          { type: "h", text: "Civil vs. criminal proceedings" },
          { type: "table", head: ["Feature", "Civil", "Criminal"], rows: [
            ["Parties", "Plaintiff vs. defendant (or petitioner/respondent)", "Prosecution vs. defendant"],
            ["Standard of proof", "Preponderance of the evidence (more likely than not), sometimes clear and convincing", "Beyond a reasonable doubt"],
            ["Who investigates", "Private investigators, attorneys, parties", "Police, prosecutors, defense investigators"],
            ["Outcome", "Money damages, injunctions, custody, etc.", "Conviction, acquittal, sentence"],
            ["Investigator role", "Support one side's case, locate witnesses, document facts", "Support defense or prosecution within ethical limits"]
          ] },
          { type: "h", text: "The litigation timeline" },
          { type: "ol", items: [
            "<strong>Intake and pleadings:</strong> the dispute is defined; investigators may be retained early to preserve evidence.",
            "<strong>Discovery:</strong> both sides exchange documents, answer interrogatories, and take depositions. Investigators locate witnesses, serve subpoenas, and gather records.",
            "<strong>Motions:</strong> attorneys argue about what evidence can be used. Investigators may be deposed about their methods.",
            "<strong>Trial:</strong> witnesses testify, exhibits are introduced. Investigators may testify as fact witnesses or experts.",
            "<strong>Appeal:</strong> records are reviewed for legal error; new factual investigation is limited.",
            "Administrative proceedings (workers' compensation, licensing boards, unemployment) follow their own rules and often feel less formal but still matter."
          ] },
          { type: "h", text: "Evidence concepts that matter in the field" },
          { type: "ul", items: [
            "<strong>Relevance:</strong> does it tend to prove or disprove a fact at issue?",
            "<strong>Hearsay:</strong> an out-of-court statement offered for its truth. Many exceptions exist (business records, excited utterances, public records, prior statements), but an investigator's notes are not automatically admissible.",
            "<strong>Authentication:</strong> can you show that a photo, message, or record is what you claim it is? Metadata, chain of custody, and live testimony all help.",
            "<strong>Best evidence:</strong> originals are preferred over summaries or screenshots for documents.",
            "<strong>Privilege:</strong> attorney-client communications and other protected material must be handled carefully, especially in corporate investigations."
          ] },
          { type: "h", text: "Chain of custody" },
          { type: "p", text: "Chain of custody is the documented history of evidence from collection to courtroom: who had it, when, where, and what they did with it. A break in the chain does not automatically make evidence inadmissible, but it gives opposing counsel a powerful attack. Start the chain when you collect, use unique identifiers, and never leave evidence unattended." },
          { type: "callout", variant: "tip", title: "Document the negative too", text: "Saying 'I observed nothing inconsistent over 14 hours' is valuable, especially in insurance work. Record what you checked, how long, and under what conditions, so absence of evidence is meaningful rather than lazy." },
          { type: "callout", variant: "legal", title: "Exculpatory material", text: "In criminal matters, the prosecution has constitutional obligations to disclose exculpatory evidence (Brady) and impeachment material (Giglio). Defense investigators should report anything favorable or unfavorable honestly to counsel, who decides how to use it." }
        ],
        quiz: [
          {
            q: "Which standard of proof applies in most civil cases?",
            options: ["Beyond a reasonable doubt", "Preponderance of the evidence", "Clear and convincing evidence", "Probable cause"],
            answer: 1,
            explain: "Most civil cases use the preponderance standard: it is more likely than not. Some civil issues, such as certain fraud or custody matters, require clear and convincing evidence."
          },
          {
            q: "Why is authentication important for a photograph taken during surveillance?",
            options: [
              "Because photographs are always hearsay and cannot be used.",
              "Because the court must be able to find that the image fairly and accurately depicts what it claims to show.",
              "Because only police can take admissible photographs.",
              "Because digital photos are inadmissible without a notary."
            ],
            answer: 1,
            explain: "Authentication establishes that an exhibit is what its proponent says it is. Metadata, original files, logs, and testimony about how and when the photo was taken support that showing."
          },
          {
            q: "What is the main purpose of a chain-of-custody record?",
            options: [
              "To prove the investigator is licensed.",
              "To document every transfer and handling of evidence from collection to court.",
              "To bill the client for storage.",
              "To replace the need for witness testimony."
            ],
            answer: 1,
            explain: "The chain documents integrity: who collected, handled, stored, and transferred the evidence, and when. Gaps create grounds for challenges to admissibility or weight."
          }
        ]
      },
      {
        id: "privacy-and-recording-law",
        title: "Privacy, Trespass & Recording Law",
        minutes: 22,
        level: "Core",
        objectives: [
          "Explain why the Fourth Amendment usually does not apply to private investigators.",
          "Distinguish public observation from trespass and intrusion on privacy.",
          "Apply recording-consent principles to common field situations."
        ],
        sections: [
          { type: "p", text: "Privacy law is the terrain where investigators get into the most trouble. The core question is usually: where was the person, and what did they reasonably expect to keep private?" },
          { type: "h", text: "The Fourth Amendment and the state-action doctrine" },
          { type: "p", text: "The U.S. Constitution's protection against unreasonable searches and seizures is a limit on government action. A private investigator working for a private client is generally not a state actor, so the Fourth Amendment usually does not apply directly. That can change if you act as an instrument or agent of police, at their direction or with their significant encouragement. Even when constitutional rules do not apply, trespass, wiretap, stalking, and privacy torts do." },
          { type: "h", text: "Observation, trespass, and reasonable expectation of privacy" },
          { type: "ul", items: [
            "Public streets, sidewalks, parking lots, and open business floors are generally fair game for lawful observation.",
            "A person's home and curtilage (the area immediately around it) receive strong protection. Do not enter without legal authority or consent.",
            "Peering through windows, climbing fences, or entering garages is trespass and may also violate privacy statutes.",
            "Long-term GPS tracking raises serious legal issues; ownership of the vehicle and state law matter. Never attach a tracker without a clear legal basis and counsel's review.",
            "Drones add FAA rules and privacy restrictions; many investigators should not use them for surveillance of people without careful legal review."
          ] },
          { type: "h", text: "Recording conversations" },
          { type: "p", text: "Federal wiretap law generally permits recording an oral communication if you are a party to it (one-party consent), but roughly a dozen states require all-party consent for some or all communications. Video recording in public without audio is usually treated differently from audio interception. Laws also restrict recording where there is a reasonable expectation of privacy, such as bathrooms, changing rooms, and bedrooms, and recordings of confidential communications can be criminal even in one-party states." },
          { type: "table", head: ["Situation", "Typical principle", "Caution"], rows: [
            ["Recording your own in-person interview", "Federal one-party rule; state may require all-party consent", "Get consent on the record; verify state law"],
            ["Recording a phone call you're on", "Same consent framework", "Cross-state calls can implicate both states' laws"],
            ["Silent video in public", "Generally less restricted than audio", "No audio; no peeping; no harassment"],
            ["Video inside a private home", "Highly restricted", "Do not do it without legal authority"],
            ["Intercepting someone else's communication", "Prohibited absent a court order", "Criminal wiretap exposure"],
            ["Accessing stored messages or email", "Stored Communications Act and computer crime laws", "Authorization from the account holder matters"]
          ] },
          { type: "callout", variant: "legal", title: "Recording is jurisdiction-specific", text: "Consent rules differ by state and can change. When a case spans states, both sets of rules may matter. For any recorded statement, get explicit consent at the start, note the date, time, and parties, and confirm your approach with counsel when there is doubt." },
          { type: "h", text: "Workplace and residential settings" },
          { type: "p", text: "Employers have their own monitoring rights and policies; investigators hired by an employer still need to respect employee privacy and union rights. In residential settings, neighbors can often be interviewed from public areas, but persistent surveillance of a home can shade into stalking even if each individual act is public. Keep a lawful purpose, keep your distance, and stop when you are asked to leave private property." }
        ],
        quiz: [
          {
            q: "When can the Fourth Amendment most directly constrain a private investigator?",
            options: [
              "Never; PIs are always private actors.",
              "When the investigator acts as an agent or instrument of law enforcement.",
              "Whenever the investigator carries a camera.",
              "Only when the client is a corporation."
            ],
            answer: 1,
            explain: "The state-action doctrine normally excludes private actors, but a PI who acts at police direction or as their agent can be treated as a state actor."
          },
          {
            q: "You are about to record an in-person interview. What is the safest practice?",
            options: [
              "Record secretly so the subject acts naturally.",
              "Get consent on the record, note the jurisdiction's rule, and confirm all-party consent requirements if applicable.",
              "Assume federal one-party consent always applies.",
              "Record video only, since video is never regulated."
            ],
            answer: 1,
            explain: "Consent on the record is both ethical and evidentially useful. Because state rules vary, confirm whether all parties must consent before recording."
          },
          {
            q: "Which action is most clearly unlawful for a PI working a domestic case?",
            options: [
              "Photographing a subject from a public sidewalk.",
              "Entering a subject's fenced backyard to look through a window.",
              "Interviewing a neighbor from the street.",
              "Checking publicly posted social media."
            ],
            answer: 1,
            explain: "Entering fenced curtilage without consent is trespass and may violate privacy statutes. Public vantage-point observation is different from intrusion onto private property."
          }
        ]
      },
      {
        id: "information-law",
        title: "Information Law: FCRA, DPPA, GLBA, HIPAA",
        minutes: 24,
        level: "Core",
        objectives: [
          "Describe the permissible-purpose framework for consumer and driver data.",
          "Recognize pretexting for financial information as a serious federal violation.",
          "Explain how HIPAA shapes requests for medical records even when the investigator is not covered."
        ],
        sections: [
          { type: "p", text: "Much of an investigator's information comes from regulated sources. Four federal statutes come up constantly. They are not interchangeable: each governs different data and different actors." },
          { type: "h", text: "FCRA: Fair Credit Reporting Act" },
          { type: "p", text: "FCRA governs consumer reports used for employment, tenancy, credit, and insurance decisions. If you furnish background information that is used for an eligibility decision, you may be functioning as a consumer reporting agency (CRA) or working for one. Key requirements include a permissible purpose, a standalone written disclosure, and signed authorization before pulling a report; a copy of the report and summary of rights before adverse action; and a final adverse-action notice after a waiting period." },
          { type: "ul", items: [
            "Common permissible purposes for investigators: court order, client's legitimate business need in connection with a transaction or employment decision, and certain legal/litigation uses.",
            "Obtaining a consumer report under false pretenses can bring civil and criminal penalties.",
            "Accuracy matters: match name plus DOB plus address or other identifiers before attributing a criminal record to a subject.",
            "Some states restrict criminal-history use, credit checks, and reporting periods beyond federal rules."
          ] },
          { type: "h", text: "DPPA: Driver's Privacy Protection Act" },
          { type: "p", text: "DPPA protects personal information in motor vehicle records (name, address, photo, etc.). It lists permissible purposes such as use by a licensed investigator in connection with a lawful proceeding, insurance claims, or with the individual's consent. Penalties include civil damages and criminal fines for knowingly obtaining or disclosing protected information improperly. Your state DMV may have additional forms and certification requirements." },
          { type: "h", text: "GLBA: Gramm-Leach-Bliley Act" },
          { type: "p", text: "GLBA governs financial institutions' handling of nonpublic personal information. It criminalizes obtaining customer information from a financial institution by false pretenses (pretexting). Do not call a bank pretending to be a customer, relative, or employee. Financial records in litigation should come through subpoenas, discovery, authorizations, or other lawful process." },
          { type: "h", text: "HIPAA: Health Insurance Portability and Accountability Act" },
          { type: "p", text: "HIPAA regulates covered entities (providers, insurers, clearinghouses) and their business associates. A PI is normally not a covered entity, but that does not mean medical records are free to obtain. Getting a provider to release protected health information through deception can violate HIPAA for the provider and expose you to other liability. Use the subject's signed authorization, a subpoena or court order under the applicable rules, or records lawfully provided by the client or counsel." },
          { type: "table", head: ["Statute", "Covers", "Investigator takeaway"], rows: [
            ["FCRA", "Consumer reports for credit, employment, tenancy, insurance", "Permissible purpose + disclosure + authorization; adverse-action process"],
            ["DPPA", "DMV personal information", "Certify permissible purpose; follow state DMV procedure"],
            ["GLBA", "Nonpublic financial information", "Never pretext; use subpoenas, authorizations, or lawful discovery"],
            ["HIPAA", "Protected health information held by covered entities", "Use authorization or legal process; do not deceive providers"]
          ] },
          { type: "callout", variant: "warning", title: "Personal curiosity is not a permissible purpose", text: "Pulling records on a neighbor, an ex, or a celebrity for yourself is exactly the kind of misuse these statutes punish. Every query should be tied to a client, a case number, and a documented purpose." }
        ],
        quiz: [
          {
            q: "Before an employer can take adverse action based on a background report, FCRA generally requires:",
            options: [
              "Nothing; the employer can simply reject the candidate.",
              "A pre-adverse-action notice with a copy of the report and a summary of rights, followed by a waiting period.",
              "A police report.",
              "A notarized waiver from the candidate."
            ],
            answer: 1,
            explain: "The adverse-action process gives the consumer a chance to review and dispute the report before a final decision."
          },
          {
            q: "A client asks you to call a bank, pretend to be the account holder's spouse, and confirm balances. What is the issue?",
            options: [
              "It is fine if the client has a court case.",
              "It is prohibited pretexting for financial information under GLBA and related laws.",
              "It is legal if you record the call.",
              "It is allowed because banks are public institutions."
            ],
            answer: 1,
            explain: "Obtaining financial information under false pretenses is precisely what GLBA's pretexting provisions target. Use subpoenas, authorizations, or lawful discovery instead."
          },
          {
            q: "Which source of medical records is most clearly lawful for an investigator?",
            options: [
              "Calling a clinic as a family member.",
              "A signed authorization from the subject or legal process such as a subpoena.",
              "Accessing an online patient portal with a guessed password.",
              "Paying a receptionist for copies."
            ],
            answer: 1,
            explain: "Authorization or valid legal process is the legitimate route. Deception, unauthorized access, and bribery create serious legal exposure."
          }
        ]
      },
      {
        id: "pretext-and-limits",
        title: "Pretext, Access & Legal Limits",
        minutes: 20,
        level: "Core",
        objectives: [
          "Distinguish lawful pretext from prohibited deception.",
          "Identify high-risk requests that should always go to counsel first.",
          "Set boundaries with clients without losing the engagement."
        ],
        sections: [
          { type: "p", text: "Pretext is a false cover story or assumed role used to get information. Some pretext is ordinary investigative practice; some is a crime. The difference usually turns on the target of the deception and what is being obtained." },
          { type: "h", text: "Usually lawful pretext" },
          { type: "ul", items: [
            "Calling a business as a potential customer to learn about its operations.",
            "Knocking on a door and asking whether a person still lives there, without claiming to be police or a government official.",
            "Using a professional cover at a public event or trade show.",
            "Asking a reference to confirm employment in a normal tone, within FCRA/DPPA rules where applicable."
          ] },
          { type: "h", text: "Never lawful for an investigator" },
          { type: "ul", items: [
            "Claiming to be a police officer, prosecutor, government agent, or process server with authority you lack.",
            "Pretending to be a bank employee or customer to obtain financial records.",
            "Pretending to be a phone company employee to obtain call records.",
            "Using someone else's credentials or hacking into accounts or devices.",
            "Bribing employees for records or access.",
            "Intercepting mail or opening someone else's correspondence.",
            "Recording private conversations without required consent.",
            "Following or contacting someone in a way designed to frighten or harass them."
          ] },
          { type: "h", text: "Social media and online research" },
          { type: "p", text: "Viewing publicly available posts is generally fine. Creating a fake account may violate platform terms and can create legal and ethical problems, especially if used to contact or monitor someone. Do not use deception to access private content, do not impersonate a person, and be cautious about monitoring employees' protected concerted activity or other legally protected conduct. Preserve public content properly rather than relying on a screenshot alone." },
          { type: "h", text: "Stalking and harassment boundaries" },
          { type: "p", text: "Conduct that is lawful in isolation can become harassment when repeated and unwanted, especially if it causes fear or serves no legitimate investigative purpose. Document the case purpose, keep contacts professional and necessary, vary your methods, and stop when instructed by counsel or when the risk outweighs the value." },
          { type: "callout", variant: "legal", title: "When to call counsel first", text: "GPS trackers, drone use, recording in all-party states, accessing workplace devices, interviewing unionized employees, medical records, financial records, cross-state investigations, and anything involving minors. A five-minute legal question is cheaper than a suppression hearing or a lawsuit." },
          { type: "h", text: "Documenting the legal basis" },
          { type: "p", text: "Keep a short record for sensitive steps: the case purpose, the legal authority or consent relied on, the date and time, and any counsel guidance. This protects you if your methods are later challenged in a deposition." }
        ],
        quiz: [
          {
            q: "Which of these is clearly prohibited?",
            options: [
              "Asking a neighbor whether someone still lives at an address.",
              "Calling a phone carrier while pretending to be an employee to get call records.",
              "Attending a public auction to observe a subject.",
              "Checking public court records."
            ],
            answer: 1,
            explain: "Impersonating a carrier employee to obtain phone records violates federal privacy statutes and is a serious crime."
          },
          {
            q: "A client wants you to create a fake social media profile to contact their ex. What is the best response?",
            options: [
              "Do it; social media is public.",
              "Explain the platform, legal, and ethical risks and offer lawful alternatives such as reviewing public content or working through counsel.",
              "Create the account but never post.",
              "Ask the client to create the account instead."
            ],
            answer: 1,
            explain: "Fake accounts can violate terms and create harassment or deception exposure. Lawful public-source review or attorney-directed steps are safer."
          },
          {
            q: "Why is 'the client asked me to' not a legal defense?",
            options: [
              "Because clients are never responsible for anything.",
              "Because a client cannot authorize conduct that the investigator independently is prohibited from doing.",
              "Because only attorneys can be held liable.",
              "Because contracts are always void."
            ],
            answer: 1,
            explain: "The investigator is personally responsible for complying with the law. A client's request or consent does not waive a third party's rights or create legal authority that does not exist."
          }
        ]
      }
    ]
  },

  {
    id: "case-management",
    title: "Case Management",
    icon: "🗂️",
    blurb: "Intake, planning, documentation, evidence handling, and reports that survive scrutiny.",
    lessons: [
      {
        id: "intake-and-planning",
        title: "Client Intake & Investigation Planning",
        minutes: 22,
        level: "Core",
        objectives: [
          "Collect the facts and constraints you need before agreeing to a case.",
          "Screen for conflicts, illegal objectives, and safety issues.",
          "Build a written investigation plan with hypotheses, tasks, budget, and checkpoints."
        ],
        sections: [
          { type: "p", text: "The first hour of a case often determines whether it will succeed. Good intake prevents scope creep, bad surprises, and wasted budget." },
          { type: "h", text: "Intake: ask these questions" },
          { type: "checklist", items: [
            "Who is the client, and what is their exact goal or decision this information will inform?",
            "What is the case or claim number, jurisdiction, and key deadline?",
            "What facts are known, and which are assumptions? Who are the parties, witnesses, and opposing counsel?",
            "What documents, recordings, or reports already exist?",
            "What have others already done, and what were the results?",
            "What is the budget, retainer, and billing expectation?",
            "Are there safety concerns, restraining orders, weapons, or minors involved?",
            "Who will receive the report, and in what format?",
            "Is there any relationship between the client, the subject, or me that creates a conflict?",
            "Does the request have a lawful objective?"
          ] },
          { type: "callout", variant: "warning", title: "Red flags at intake", text: "Requests to hack an account, record without consent, follow someone continuously, frighten an ex, investigate a person's protected characteristics, or 'find everything on' someone with no case purpose. Decline or reframe these before taking money." },
          { type: "h", text: "The engagement letter" },
          { type: "p", text: "Put the scope in writing: what you will do, what you will not do, fees and expenses, retainer, billing increments, no guarantee of outcome, confidentiality, reporting format, termination terms, and who owns the work product. Clear contracts prevent most client disputes." },
          { type: "h", text: "Investigation planning" },
          { type: "p", text: "A plan is a working document, not a formality. Start with the central question, then list competing hypotheses and what evidence would support or undermine each one." },
          { type: "table", head: ["Hypothesis", "Evidence for", "Evidence against", "Where to look", "Task"], rows: [
            ["The claimant is working while claiming disability", "Videos, employer records, license filings", "Medical restrictions, no income records", "Surveillance, public records, social media", "3-day surveillance window"],
            ["The witness no longer lives at the last address", "Utility records, social posts, forwarded mail", "Neighbor says still there", "USPS, databases, courthouse, door knock", "Skip trace to current address"],
            ["The company is hiding assets before judgment", "Shell entities, recent transfers", "No public liens or filings", "Secretary of State, recorder, bankruptcy, UCC", "Entity and property search"]
          ] },
          { type: "h", text: "Plan components" },
          { type: "ul", items: [
            "<strong>Objective:</strong> the decision the report must support.",
            "<strong>Questions:</strong> specific, answerable facts to establish.",
            "<strong>Tasks and sequence:</strong> records first, then field work, then interviews, usually cheapest to most expensive.",
            "<strong>Resources:</strong> databases, court systems, subcontractors, experts.",
            "<strong>Timeline and checkpoints:</strong> when to update the client and reassess.",
            "<strong>Budget and stop conditions:</strong> what to do if the lead dies or costs exceed value.",
            "<strong>Legal and risk review:</strong> recording, privacy, safety, conflicts.",
            "<strong>Deliverable:</strong> format, audience, deadline."
          ] },
          { type: "callout", variant: "tip", title: "Cheapest evidence first", text: "Records, databases, and public sources are usually faster and cheaper than field surveillance. Build the factual foundation first so that any surveillance is targeted at a specific question, not a fishing expedition." }
        ],
        quiz: [
          {
            q: "What is the best first step when a client says, 'I want you to find everything on my ex'?",
            options: [
              "Start a full background check immediately.",
              "Clarify the lawful objective, scope, and budget, and decline anything that amounts to harassment.",
              "Ask for the ex's social security number.",
              "Begin 24-hour surveillance."
            ],
            answer: 1,
            explain: "Vague, emotionally driven requests need to be reframed into a lawful objective and specific questions. Intrusive or harassing work should be declined."
          },
          {
            q: "Which item belongs in an investigation plan rather than only in the engagement letter?",
            options: [
              "The hourly rate.",
              "The hypotheses, evidence matrix, task sequence, and stop conditions.",
              "The client's mailing address.",
              "The termination clause."
            ],
            answer: 1,
            explain: "The plan is the operational roadmap: hypotheses, evidence to seek, tasks, timing, budget checkpoints, and when to stop or pivot."
          },
          {
            q: "Why should you document known facts separately from assumptions at intake?",
            options: [
              "Assumptions are always wrong.",
              "It prevents the investigation from being driven by unverified client beliefs and makes gaps explicit.",
              "Courts require a notarized assumptions list.",
              "It reduces the retainer."
            ],
            answer: 1,
            explain: "Separating verified facts from assumptions keeps the investigation evidence-driven and helps the client see what still needs to be proven."
          }
        ]
      },
      {
        id: "documentation-and-evidence",
        title: "Documentation, Case Files & Chain of Custody",
        minutes: 20,
        level: "Core",
        objectives: [
          "Write contemporaneous notes that hold up under deposition.",
          "Structure a case file for security and retrieval.",
          "Handle digital and physical evidence without breaking the chain.",
        ],
        sections: [
          { type: "p", text: "Your memory will fade; your notes will be read by strangers. Assume every note, draft, and message could be discoverable in litigation." },
          { type: "h", text: "Note standards" },
          { type: "ul", items: [
            "Record date, time, location, weather/conditions if relevant, people present, and sources.",
            "Write contemporaneously or as soon as practical; never reconstruct days later and present it as original.",
            "Separate what you <strong>observed</strong> from what you were <strong>told</strong> and what you <strong>infer</strong>.",
            "Use quotes for statements, with attribution. Paraphrase only when marked as such.",
            "No blank spaces, no erasures. Strike through errors with a single line, initial, and date.",
            "Number and sign pages; keep the original notebook intact."
          ] },
          { type: "callout", variant: "warning", title: "Assume discovery", text: "Sarcastic comments, speculation about guilt, and unprofessional messages in your notes or texts can be used against your client and you. Write as if the opposing attorney will read every word, because they may." },
          { type: "h", text: "Case file structure" },
          { type: "ul", items: [
            "00_Admin: engagement letter, authorization, invoices, correspondence.",
            "01_Intake: client materials, known facts, conflict check, legal basis notes.",
            "02_Research: record pulls, database queries with purpose and date, source URLs.",
            "03_Field: surveillance logs, photos/video, mileage, receipts, interview notes.",
            "04_Evidence: originals with custody forms; working copies kept separate.",
            "05_Reports: drafts and final deliverables, with version numbers.",
            "06_Closeout: retention decision, client delivery acknowledgment, destruction certificate when appropriate."
          ] },
          { type: "h", text: "Evidence handling" },
          { type: "ol", items: [
            "Collect with gloves where appropriate; note who, when, where, and how.",
            "Assign a unique exhibit number (e.g., CASE-2026-014-E003).",
            "Package and seal with tamper-evident bags or envelopes labeled and signed.",
            "Record every transfer on a custody form: from, to, date, time, purpose, signature.",
            "Store securely (locked cabinet or encrypted drive); keep originals untouched and work from copies.",
            "For digital evidence, preserve the original file, record a cryptographic hash, and document device, account, and collection method."
          ] },
          { type: "table", head: ["Evidence type", "Preservation approach"], rows: [
            ["Paper document", "Original in a sleeve; scan a working copy; log receipt"],
            ["Photograph/video", "Keep original file and metadata; export working copies; log camera, date, location"],
            ["Screenshots of social posts", "Capture URL, date/time, full page, account identifiers; ideally preserve via archive or forensic tool"],
            ["Phone messages", "Photograph or export with metadata; do not edit; note device and account"],
            ["Physical item", "Bag, tag, seal, log; avoid altering; photograph as found"],
            ["Audio recording", "Original untouched; hash; transcript with timestamps; consent notes"]
          ] },
          { type: "callout", variant: "tip", title: "Retention and destruction", text: "Follow your contract, statutory requirements, and the possibility of appeal. At closeout, decide how long to keep files, where, and how they will be destroyed. A written retention policy is part of client confidentiality, not paperwork theater." }
        ],
        quiz: [
          {
            q: "Which note is written to professional standards?",
            options: [
              "Subject acted sketchy all day, definitely hiding something.",
              "14:05–14:20: Subject exited 12 Oak St, entered a white pickup (plate partially visible: ABC-12__), drove to a grocery store, returned 15:02. No packages observed.",
              "Followed him around for a few hours, saw nothing much.",
              "Subject was at home, probably drinking, per neighbor."
            ],
            answer: 1,
            explain: "Specific times, locations, observable facts, and clear limits (plate partially visible, no packages observed) make the note useful. Speculation belongs nowhere."
          },
          {
            q: "What is the purpose of hashing a digital evidence file?",
            options: [
              "To compress it for storage.",
              "To create a unique fingerprint that helps show the file has not changed.",
              "To hide the file contents from the court.",
              "To convert it into a court exhibit automatically."
            ],
            answer: 1,
            explain: "A cryptographic hash verifies integrity: if the file changes, the hash changes. Record it when collected and verify it later."
          },
          {
            q: "You made an error in an ink field notebook. What should you do?",
            options: [
              "Tear out the page.",
              "Write over it until it is unreadable.",
              "Strike it once, initial and date it, and write the correct entry.",
              "Start a fresh notebook and discard the old one."
            ],
            answer: 2,
            explain: "A single-line strike with initials and date preserves the record's integrity and shows the correction was contemporaneous and honest."
          }
        ]
      },
      {
        id: "report-writing",
        title: "Reporting & Deliverables",
        minutes: 18,
        level: "Core",
        objectives: [
          "Choose the right report type for the audience.",
          "Write findings that are precise, sourced, and defensible.",
          "Run a quality-control pass before delivery."
        ],
        sections: [
          { type: "p", text: "A report is how your work enters the world. Attorneys, adjusters, executives, and judges will judge the entire investigation by how clearly and honestly you write it." },
          { type: "h", text: "Common report types" },
          { type: "ul", items: [
            "<strong>Activity log:</strong> raw chronology of surveillance, times, actions, conditions.",
            "<strong>Surveillance report:</strong> summary plus logs plus exhibits (video stills, clips, mileage).",
            "<strong>Interview summary:</strong> who, when, where, consent, questions, key statements, observations, documents shown.",
            "<strong>Investigative report:</strong> all findings on a matter, with sources and analysis clearly separated.",
            "<strong>Due diligence report:</strong> entity/person profile, adverse findings, source list, risk observations.",
            "<strong>Records report:</strong> what was searched, what was found, what was unavailable, and why."
          ] },
          { type: "h", text: "Standard structure" },
          { type: "ol", items: [
            "Header: client, matter, report title, date, author, license number if appropriate, confidentiality notice.",
            "Engagement and background: who retained you, what question you were asked, scope and limits.",
            "Executive summary: the findings in plain language, placed first for busy readers.",
            "Chronology: dated events with sources.",
            "Findings: numbered, each with supporting evidence and source references.",
            "Evidence/exhibit index: file names, exhibit numbers, hashes if digital.",
            "Analysis and limitations: what the evidence supports, what it does not, and what remains unknown.",
            "Recommendations or next steps, if requested.",
            "Certification/signature and statement of truthfulness."
          ] },
          { type: "h", text: "Writing rules" },
          { type: "ul", items: [
            "Use plain, specific language: who, what, when, where, how, and how you know.",
            "Attribute every fact: 'RECORDS: Smith County Recorder, Deed 2024-118, pulled 12 May 2026' or 'NEIGHBOR J. Doe stated…'.",
            "Quantify time and conditions: '7 hours over 2 days, clear weather, clear line of sight from 40 meters'.",
            "Distinguish observed, reported, and inferred. Label inferences.",
            "Do not declare guilt, credibility, or legal conclusions. That is for the court or client.",
            "Include negative findings: what you checked and did not find.",
            "Avoid jargon, filler, and adjectives that add opinion without evidence."
          ] },
          { type: "callout", variant: "tip", title: "The six exhibit test", text: "For each key finding, ask: what exhibit, witness, or record proves this, and where is it in my file? If you cannot point to one, either find the support or label the finding as unverified." },
          { type: "h", text: "Quality control checklist" },
          { type: "checklist", items: [
            "Names, dates, addresses, and case numbers verified against source documents.",
            "Every opinion labeled and tied to facts.",
            "No confidential or privileged material in the wrong recipient's copy.",
            "Client-specific redactions applied and logged.",
            "Exhibits numbered, complete, and playable/openable.",
            "Report matches the engagement scope; anything extra is explained.",
            "Delivered through the agreed secure channel, with a delivery record."
          ] },
          { type: "callout", variant: "legal", title: "Reports can be discoverable", text: "Drafts, emails, and internal notes may be producible. If you are retained by counsel, confirm what privilege applies and how to label communications. Do not assume your file is protected just because the client is an attorney." }
        ],
        quiz: [
          {
            q: "Which sentence belongs in a professional surveillance report?",
            options: [
              "Subject was clearly up to no good.",
              "At 09:14, subject exited 44 Pine St and walked to a blue sedan; no packages were carried.",
              "Subject probably went to meet a dealer.",
              "Neighbor said subject is a creep."
            ],
            answer: 1,
            explain: "It states observable facts with time, location, and action, and it avoids conclusions the evidence does not support."
          },
          {
            q: "Where should the executive summary go?",
            options: [
              "At the end, after all exhibits.",
              "Near the front, so busy readers see the findings immediately.",
              "Only in the client email, not the report.",
              "In an appendix."
            ],
            answer: 1,
            explain: "The summary serves readers who may not read the full chronology. It should be accurate, brief, and consistent with the detailed findings."
          },
          {
            q: "You checked three databases and a court index and found nothing on a subject. What should the report say?",
            options: [
              "Nothing; absent findings are not worth mentioning.",
              "Document the sources searched, dates, identifiers used, and that no matching records were located.",
              "Conclude the subject has no history and is clean.",
              "Speculate that the records were hidden."
            ],
            answer: 1,
            explain: "Negative findings are valuable only when the search is documented. You can say no records were found in those sources; you cannot conclude that none exist."
          }
        ]
      }
    ]
  },

  {
    id: "surveillance",
    title: "Surveillance Operations",
    icon: "🎥",
    blurb: "Static and mobile surveillance, foot work, counter-surveillance, equipment, and evidence handling.",
    lessons: [
      {
        id: "surveillance-fundamentals",
        title: "Surveillance Fundamentals & Equipment",
        minutes: 22,
        level: "Field",
        objectives: [
          "Plan a surveillance operation around a specific question.",
          "Prepare vehicles, equipment, roles, and communications.",
          "Maintain logs and evidence capture standards.",
          "Recognize when legal or safety limits require stopping."
        ],
        sections: [
          { type: "p", text: "Surveillance is the systematic observation of a person, place, or activity to document facts. Good surveillance is boring, patient, and disciplined. Bad surveillance is conspicuous, illegal, and dangerous." },
          { type: "h", text: "Define the question first" },
          { type: "p", text: "Before deploying, write down what you are trying to establish: Does the claimant work? Who lives at the address? Where does the subject go after leaving home? Does the witness contact the opposing party? Then design the observation around that question. Endless watching without a question produces hours of footage and no usable evidence." },
          { type: "h", text: "Types of surveillance" },
          { type: "table", head: ["Type", "Best for", "Limits"], rows: [
            ["Static", "A fixed address, workplace, courthouse, claimant's home", "Boredom, exposure over long shifts"],
            ["Mobile", "Movement between locations, patterns, meetings", "Traffic, high risk of compromise, staffing"],
            ["Foot", "Malls, airports, transit, crowded venues", "Close exposure, difficult photography"],
            ["Overt", "Court-ordered or consented monitoring", "Not useful where discretion is needed"],
            ["Covert/undercover", "Workplace or social settings with legal review", "High legal and ethical complexity"],
            ["Electronic/GPS", "Route and timeline data", "Serious legal constraints; requires counsel"]
          ] },
          { type: "h", text: "Planning checklist" },
          { type: "checklist", items: [
            "Subject profile: full name, photo, vehicles and plates, addresses, known associates, routines, medical/behavioral concerns.",
            "Legal review: public observation only, recording rules, no trespass, no harassment, tracker/drone questions resolved.",
            "Site reconnaissance from public areas: vantage points, parking, exits, lighting, traffic patterns.",
            "Staffing: solo vs. two-person vs. multiple vehicles; roles (driver, photographer, runner, coordinator).",
            "Vehicle: unremarkable, clean, fueled, registration/insurance current, dash mount, phone charger, emergency kit.",
            "Equipment: camera with long lens, spare batteries and cards, binoculars, notebook, time source, secure phone, weather gear.",
            "Communications: check-in times, code words, emergency protocol, handoff plan.",
            "Contingencies: what if compromised, what if subject confronts you, what if an emergency occurs.",
            "Log format and exhibit naming agreed before you start."
          ] },
          { type: "h", text: "Equipment notes" },
          { type: "table", head: ["Equipment", "Use", "Caution"], rows: [
            ["Camera with optical zoom", "Still images of faces, plates, activity", "Learn exposure and focus before the case; keep originals"],
            ["Video camera/phone", "Continuous activity capture", "Respect audio consent rules; stabilize; note time source"],
            ["Binoculars/monocular", "Distant observation", "Do not use to peer into private spaces unlawfully"],
            ["GPS tracker", "Route documentation", "Legal basis required; ownership and state law matter; counsel first"],
            ["Audio recorder", "Interviews with consent", "All-party consent states; never intercept third-party calls"],
            ["Dash mount/tripod", "Stability in vehicles", "Avoid blocking airbags or driver view"],
            ["Encrypted phone and storage", "Case comms and evidence", "Strong passcode, remote wipe, backups"]
          ] },
          { type: "h", text: "Log discipline" },
          { type: "p", text: "Every log entry should include date, time, location, weather/visibility, subject, vehicle, action, distance, camera/exhibit reference, and any other people present. Note when observation began and ended, and gaps. If you did not see something, write that you did not see it. Never fill gaps from assumption." },
          { type: "callout", variant: "warning", title: "Safety and the break-off rule", text: "No case is worth a crash, a confrontation, or a stalking complaint. If the subject becomes suspicious, aggressive, or drives dangerously, break off, document, and debrief. If you are asked to leave private property, leave." },
          { type: "callout", variant: "legal", title: "Public does not mean unlimited", text: "Standing on a public street photographing a person's front door is different from following them for days, recording private conversations, or aiming a lens into a home. Stay tied to a legitimate purpose and stop when the purpose is served." }
        ],
        quiz: [
          {
            q: "What should come first in surveillance planning?",
            options: [
              "Renting the most expensive camera available.",
              "Defining the specific question the surveillance should answer.",
              "Following the subject immediately before they notice.",
              "Hiring three vehicles for every shift."
            ],
            answer: 1,
            explain: "A precise question determines location, timing, staffing, and equipment. Surveillance without a question wastes budget and invites ethical problems."
          },
          {
            q: "Which is a legitimate surveillance log entry?",
            options: [
              "Subject met a shady guy.",
              "10:42: Subject (identified by photo and gait) left 18 Elm St in a gray Toyota Camry, plate XYZ-1234, northbound on Elm. Clear weather, ~50 m. Exhibit V-004.",
              "Probably went to the bank.",
              "Subject was followed for a while and did normal stuff."
            ],
            answer: 1,
            explain: "It is specific, timed, identifies the subject and vehicle, notes conditions and distance, and ties to an exhibit."
          },
          {
            q: "When should surveillance end?",
            options: [
              "Only when the client runs out of money.",
              "When the question is answered, legal limits are reached, or safety risk outweighs the value.",
              "When the subject enters any building.",
              "After exactly 24 hours regardless of findings."
            ],
            answer: 1,
            explain: "Surveillance serves a purpose. Stop when it is achieved, when the legal basis is exhausted, or when safety or compromise risk makes continuing unwise."
          }
        ]
      },
      {
        id: "static-surveillance",
        title: "Static Surveillance",
        minutes: 18,
        level: "Field",
        objectives: [
          "Select a lawful, effective fixed observation position.",
          "Maintain a low profile across long shifts.",
          "Document activity accurately and handle challenges professionally."
        ],
        sections: [
          { type: "p", text: "Static surveillance watches a fixed location: a residence, workplace, courthouse, clinic, or venue. The craft lies in staying unremarkable while seeing enough to document the relevant activity." },
          { type: "h", text: "Site selection" },
          { type: "ul", items: [
            "Find multiple public vantage points in case you must move.",
            "Prefer parking areas with legitimate reasons for vehicles to wait: retail lots, street parking near offices, park-and-rides.",
            "Check sightlines to doors, driveways, and garages. Note obstructions and lighting by time of day.",
            "Know the exits and likely routes so a departure can be picked up or handed off.",
            "Avoid parking illegally, blocking driveways, or sitting directly in front of the subject's home in an obvious vehicle."
          ] },
          { type: "h", text: "Vehicle and cover" },
          { type: "p", text: "Choose an ordinary vehicle appropriate to the neighborhood. Keep it clean, with no investigative branding. Rotate positions and, where practical, vehicles. Dress for the environment. Props should be plausible and minimal; a laptop and coffee in a commercial area is different from a clipboard outside a home at night." },
          { type: "h", text: "Managing a long shift" },
          { type: "ul", items: [
            "Set a schedule based on when relevant activity is likely, not just convenient.",
            "Log every arrival, departure, visitor, package, and vehicle.",
            "Take breaks in rotation; never leave the post unobserved without noting the gap.",
            "Stay off your phone for distractions; use it for notes, maps, and check-ins.",
            "Watch for patterns: time of day, who visits, vehicles swapped, lights on/off.",
            "Adjust the plan when the pattern changes instead of staring at the same door for days."
          ] },
          { type: "h", text: "Photography from a static post" },
          { type: "p", text: "Capture wide shots establishing the scene, medium shots showing the person and context, and close shots of faces and plates when possible. Record the time source and keep original files. A still of a claimant carrying lumber at 14:12 is worth more than an hour of blurry footage." },
          { type: "h", text: "If you are challenged" },
          { type: "ol", items: [
            "Stay calm and polite. Do not argue or claim police authority.",
            "Identify yourself truthfully if required by your license rules; otherwise give your name and business purpose.",
            "If asked to leave private property, leave immediately.",
            "If someone threatens you, retreat to a public place and document.",
            "Call law enforcement if a crime occurs or you feel unsafe, then notify the client."
          ] },
          { type: "callout", variant: "tip", title: "The boredom discipline", text: "Most misses happen because the investigator relaxed during a quiet stretch. Structure your attention: scan the scene on a cycle, reset your focus, and write down what you see even when it seems trivial. Patterns hide in the mundane." }
        ],
        quiz: [
          {
            q: "Which parking choice is generally best for static surveillance?",
            options: [
              "Directly opposite the subject's front door with the engine running.",
              "A lawful spot with a plausible reason to be there and a clear view.",
              "The subject's driveway.",
              "A fire lane so you can leave quickly."
            ],
            answer: 1,
            explain: "Legal, plausible, and effective: that is the balance. Blocking driveways or sitting suspiciously in front of a home invites attention and complaints."
          },
          {
            q: "A resident angrily tells you to leave the private street where you are parked. What do you do?",
            options: [
              "Explain that you have a right to be anywhere.",
              "Politely leave, relocate to a lawful public position if possible, and document the interaction.",
              "Refuse until police arrive.",
              "Continue photographing the resident."
            ],
            answer: 1,
            explain: "Private property owners can ask you to leave. Comply, then adjust your plan lawfully. Argument escalates risk and can create a harassment complaint."
          },
          {
            q: "What is the best reason to vary your observation times?",
            options: [
              "To make the log look longer.",
              "To catch patterns that only appear at certain hours and reduce predictable exposure.",
              "Because surveillance is only legal before noon.",
              "To avoid paying for a parking spot."
            ],
            answer: 1,
            explain: "Relevant activity may be tied to a schedule, and predictable presence makes compromise more likely. Varying times serves both evidence and discretion."
          }
        ]
      },
      {
        id: "mobile-surveillance",
        title: "Mobile Surveillance",
        minutes: 22,
        level: "Field",
        objectives: [
          "Prepare a vehicle and plan for solo or team mobile work.",
          "Apply spacing, lane, and handoff techniques without driving dangerously.",
          "Recognize compromise indicators and execute a break-off."
        ],
        sections: [
          { type: "p", text: "Mobile surveillance follows a subject through traffic. It is the highest-risk format: exposure is easy, traffic is unpredictable, and the consequences of bad driving are real. Discipline beats aggression every time." },
          { type: "h", text: "Preparation" },
          { type: "checklist", items: [
            "Vehicle inspected, fueled, cleaned, legally parked, with current registration and insurance.",
            "Phone mount, charger, camera ready, spare battery, notebook within reach.",
            "Maps loaded and a plan for likely destinations (home, work, court, clinic, known associates).",
            "Check-in schedule and emergency contact set.",
            "Know your city's major roads and parallel routes; do not rely entirely on turn-by-turn.",
            "Dress for the setting; a suit in a warehouse district stands out."
          ] },
          { type: "h", text: "Solo vs. team" },
          { type: "p", text: "Solo surveillance is cheaper but fragile: you must drive, navigate, and photograph while staying unnoticed. Two-person teams can split roles (driver and photographer/logger) and use a handoff vehicle. Three-vehicle teams can leapfrog, but coordination failures create more exposure than they solve. Match the format to the budget and the importance of not losing the subject." },
          { type: "h", text: "Driving techniques" },
          { type: "ul", items: [
            "Hang back. Two to four car lengths in traffic is usually better than riding the bumper.",
            "Use parallel lanes and cross streets to avoid being directly behind the subject at lights.",
            "When the subject turns, hesitate briefly, then follow on a parallel route if possible.",
            "Anticipate: if they are heading toward a known workplace, take a different route and arrive from another direction.",
            "At a light, avoid pulling directly beside or behind them. Let other cars fill the gap.",
            "If they stop, look for likely destination and a lawful place to wait, not directly behind them.",
            "Never run red lights, speed recklessly, or pursue. Losing the subject is recoverable; a crash is not.",
            "Use a handoff vehicle when the subject is likely to become suspicious or when solo exposure is high."
          ] },
          { type: "h", text: "Compromise indicators" },
          { type: "ul", items: [
            "Subject repeatedly changes lanes, slows, or pulls over without a clear reason.",
            "Same vehicle appears behind you across turns.",
            "Subject circles the block, parks facing you, or exits to look in your direction.",
            "Unusual interest from neighbors, security, or a third vehicle.",
            "Subject confronts you or photographs your plate."
          ] },
          { type: "callout", variant: "warning", title: "Break-off procedure", text: "If compromised: do not confront, do not deny if confronted directly (identify as a private investigator if required locally), continue past, and leave the area. Document time, subject behavior, your actions, and why you terminated. Notify the client and adjust the plan. If the subject follows you, drive to a public place or police station and call for help." },
          { type: "h", text: "Documentation" },
          { type: "p", text: "Log mileage, route, times, traffic, weather, subject vehicle and driver descriptions, actions, and any stops. Keep video rolling when safe; note when it is not. Exhibit naming should match the case file. Reconcile your log with the footage at the end of each shift while memory is fresh." },
          { type: "callout", variant: "tip", title: "The client will ask why you lost them", text: "Answer with facts: 'Traffic light sequence and a three-car gap placed me behind a bus; subject accelerated onto the highway; I did not pursue at unsafe speed.' That is professional. 'They were too good' is not." }
        ],
        quiz: [
          {
            q: "What is generally the best following distance in moderate traffic?",
            options: [
              "Right behind the subject so you do not lose them.",
              "Two to four car lengths, using other traffic as cover.",
              "One block ahead of the subject.",
              "Within one car length at all times."
            ],
            answer: 1,
            explain: "Enough distance to avoid being obvious, while keeping the subject in view. Tailgating is conspicuous and dangerous."
          },
          {
            q: "The subject pulls into a police station and parks facing the exit. What is the prudent action?",
            options: [
              "Park next to them and continue filming.",
              "Continue past, relocate to a lawful distant position if useful, and reassess whether the surveillance is compromised.",
              "Wait directly behind them with your engine running.",
              "Confront them and explain your case."
            ],
            answer: 1,
            explain: "This could be a counter-surveillance move or an unrelated stop. Avoid exposure, keep your distance, and reassess. Never confront."
          },
          {
            q: "Why is a parallel route often better than staying directly behind a subject?",
            options: [
              "It is always faster.",
              "It reduces the chance the subject notices the same vehicle across multiple turns.",
              "It lets you park illegally.",
              "It eliminates the need for logs."
            ],
            answer: 1,
            explain: "Parallel tracking creates distance and makes it harder for the subject to spot repetition, while still allowing you to intercept near the destination."
          }
        ]
      },
      {
        id: "foot-and-counter-surveillance",
        title: "Foot Surveillance & Counter-Surveillance",
        minutes: 20,
        level: "Field",
        objectives: [
          "Operate on foot in public venues without drawing attention.",
          "Recognize surveillance detection behavior and respond appropriately.",
          "Practice personal operational security."
        ],
        sections: [
          { type: "p", text: "Foot surveillance is intimate and difficult. You are close enough to be seen, so appearance, behavior, and pacing matter more than any gadget." },
          { type: "h", text: "Blending in" },
          { type: "ul", items: [
            "Dress for the location: business district, mall, hospital, airport, construction site.",
            "Carry a plausible bag or item instead of looking empty-handed and idle.",
            "Match pace and purpose. People who loiter without a reason attract attention.",
            "Use reflective surfaces, store windows, and queues rather than staring directly.",
            "Change your outer layer or bag when moving between venues if practical.",
            "Avoid photographing people in private moments just because you can.",
            "Keep distance proportional to the crowd; in an empty street, closer is worse."
          ] },
          { type: "h", text: "Venues" },
          { type: "table", head: ["Venue", "Technique"], rows: [
            ["Mall / retail", "Use shops, food court, reflections; change level via escalators; do not follow into fitting rooms or restrooms"],
            ["Airport / transit", "Pre-plan terminals and gate areas; use departure boards; do not follow into secure areas without a ticket"],
            ["Restaurant", "Sit where you can see the exit; order something; do not stare; leave appropriately"],
            ["Office building", "Use public lobby; do not tailgate into secure floors"],
            ["Residential street", "Stay on public sidewalks; do not approach windows or doors"]
          ] },
          { type: "h", text: "Counter-surveillance: what the subject may be doing" },
          { type: "p", text: "People with something to hide, or who have been served or followed before, may run surveillance detection. Typical behaviors: stopping abruptly, window shopping while watching reflections, circling the block, getting on and off transit, pulling over after a turn, driving slowly, or using a third party to look for followers." },
          { type: "h", text: "Surveillance detection route (SDR)" },
          { type: "p", text: "An SDR is a route with deliberate stops, turns, and pauses designed to reveal a tail. If you suspect the subject is running one, give more distance rather than closing in. Watch from a different axis. If they clearly make you, terminate. Do not play cat and mouse; that is how confrontations happen." },
          { type: "callout", variant: "warning", title: "Burned is not a failure", text: "Terminating cleanly protects the case and your safety. Document what happened and debrief the client. Agencies expect professional judgment, not infinite persistence." },
          { type: "h", text: "Personal operational security" },
          { type: "ul", items: [
            "Use a strong device passcode, encryption, and multi-factor authentication.",
            "Keep client names and case details out of your calendar subject lines and unencrypted messages.",
            "Do not post your location or client work on social media.",
            "Use separate accounts for personal and professional life where practical.",
            "Meet clients in neutral, professional settings or use secure video calls.",
            "Lock your vehicle and never leave evidence or files visible.",
            "Be conscious that your vehicle, plate, and identity may be researched by the other side; behave lawfully at all times."
          ] }
        ],
        quiz: [
          {
            q: "Which behavior most suggests the subject is running counter-surveillance?",
            options: [
              "Walking straight to work at the same time every day.",
              "Stopping abruptly, circling the block, and watching reflections in windows.",
              "Eating lunch at a restaurant.",
              "Driving the speed limit."
            ],
            answer: 1,
            explain: "These are classic surveillance-detection behaviors: deliberate stops, loops, and observation of reflections to spot a follower."
          },
          {
            q: "What should you do if the subject clearly spots you?",
            options: [
              "Close in and continue photographing.",
              "Terminate the surveillance, leave the area, document the compromise, and notify the client.",
              "Pretend to be police.",
              "Follow them home to explain."
            ],
            answer: 1,
            explain: "Continuing after compromise increases confrontation and legal risk. A clean break-off and honest documentation is the professional move."
          },
          {
            q: "Which habit best protects client confidentiality?",
            options: [
              "Discussing cases loudly at a coffee shop so you remember details.",
              "Using encrypted storage, strong authentication, and need-to-know communication.",
              "Saving everything in your personal social media drafts.",
              "Emailing full reports to every staff member."
            ],
            answer: 1,
            explain: "Confidentiality is operational: encryption, access control, secure communication, and limiting distribution."
          }
        ]
      }
    ]
  }
);
