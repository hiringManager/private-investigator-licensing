/* PI Academy curriculum · Part 6
   Missing, Vulnerable & Death Investigations · International Work · Courtroom Mastery */
window.PI_DATA = window.PI_DATA || [];
window.PI_DATA.push(
  {
    id: "vulnerable-persons",
    title: "Missing, Vulnerable & Death Investigations",
    icon: "🕯️",
    blurb: "Death inquiries, unidentified persons, elder abuse, custodial interference, trafficking awareness, and trauma-informed practice.",
    lessons: [
      {
        id: "death-investigations",
        title: "Death Investigations: The Investigator's Role",
        minutes: 18,
        level: "Core",
        objectives: [
          "Distinguish the investigator's role from the medical examiner's.",
          "Identify records and questions relevant to a death inquiry.",
          "Recognize when to stop and involve law enforcement."
        ],
        sections: [
          { type: "p", text: "Private investigators encounter death in estate matters, insurance claims, missing-person resolutions, wrongful-death litigation, and family questions. You are not a medical examiner or coroner and must never disturb a scene or offer medical conclusions." },
          { type: "h", text: "The official system" },
          { type: "ul", items: [
            "A death certificate states cause and manner: natural, accident, homicide, suicide, undetermined, or pending.",
            "A medical examiner or coroner investigates reportable deaths, may perform an autopsy, and issues findings.",
            "Police investigate suspected crimes; their report may be available by public records request or subpoena.",
            "The probate court handles wills, heirs, and estates, often with a public file worth reading."
          ] },
          { type: "h", text: "Legitimate investigative questions" },
          { type: "ul", items: [
            "Was the death consistent with the available records, and are there unanswered family questions?",
            "For insurance: was the policy in force, was disclosure accurate, was the death excluded or suspicious?",
            "For estates: who are the heirs, was there undue influence, and are assets accounted for?",
            "For missing persons: does a death record or unidentified person match the missing person?",
            "For wrongful death: what happened, who witnessed it, and what records exist?"
          ] },
          { type: "h", text: "Records to seek lawfully" },
          { type: "ul", items: [
            "Death certificate (public in many jurisdictions, restricted in others)",
            "Autopsy and toxicology reports (access varies; family may have rights)",
            "Police and incident reports via public records or subpoena",
            "Probate filings: will, inventory, accountings, creditor claims",
            "Hospital and insurance records via authorization or legal process",
            "News archives, obituaries, and court records",
            "Accident reports for vehicles, workplaces, or premises"
          ] },
          { type: "h", text: "Suspicious circumstances" },
          { type: "p", text: "Unexplained injuries, conflicting accounts, a death shortly after a will change, missing medications, financial pressure on a caregiver, or family obstruction are reasons to slow down and involve police or counsel, not to investigate a body yourself." },
          { type: "callout", variant: "warning", title: "Scene rules", text: "If you encounter a body or an active scene: do not touch anything, do not enter, call emergency services immediately, note the time and location, and preserve your own communications. An investigator who contaminates a death scene becomes part of the problem." },
          { type: "callout", variant: "legal", title: "Sensitive records", text: "Autopsy photos and medical records are often restricted and can be deeply traumatic to families. Access through the proper authority and treat them with dignity." }
        ],
        quiz: [
          {
            q: "Which is outside a private investigator's role?",
            options: [
              "Reviewing probate filings and public records.",
              "Determining the medical cause of death.",
              "Interviewing witnesses with consent.",
              "Locating heirs."
            ],
            answer: 1,
            explain: "Cause and manner of death are determined by medical examiners, coroners, and courts. Investigators gather and organize facts."
          },
          {
            q: "What should you do if you encounter a body at a scene?",
            options: [
              "Search for evidence around it.",
              "Do not touch anything; call emergency services, note time/location, and leave the area.",
              "Photograph it for the client.",
              "Move it to check identification."
            ],
            answer: 1,
            explain: "Scene preservation and emergency response come first. Any handling could destroy evidence and cause legal and ethical harm."
          },
          {
            q: "Which record is often useful in an estate-related death inquiry?",
            options: [
              "The probate court file.",
              "The subject's private bank password.",
              "Deleted social media messages.",
              "The family's medical history without consent."
            ],
            answer: 0,
            explain: "Probate files contain wills, inventories, creditors, and heirs, and are often public or accessible to interested parties."
          }
        ]
      },
      {
        id: "unidentified-persons",
        title: "Unidentified Persons & NamUs",
        minutes: 18,
        level: "Core",
        objectives: [
          "Explain the databases used for missing and unidentified persons.",
          "Support a family or attorney without interfering with police.",
          "Apply ethical communication with grieving families."
        ],
        sections: [
          { type: "p", text: "Thousands of people remain unidentified or missing. The investigator's contribution is usually documentation, records, family support, and coordination, not forensic identification." },
          { type: "h", text: "The databases" },
          { type: "table", head: ["System", "Who uses it", "Purpose"], rows: [
            ["NamUs", "Public and professionals", "Missing, unidentified, and unclaimed persons records; comparisons and resources"],
            ["NCIC", "Law enforcement", "National crime database entries for missing persons and unidentified bodies"],
            ["NCMEC", "Public/ law enforcement", "Missing and exploited children, including family abduction"],
            ["Doe Network", "Public", "Unidentified and missing person case information"],
            ["DNA systems (CODIS, NDIS)", "Law enforcement/ME", "Genetic identification of remains and missing persons"],
            ["State clearinghouses", "Varies", "Local missing person coordination"]
          ] },
          { type: "h", text: "What an investigator can do" },
          { type: "ul", items: [
            "Help a family file a complete missing-person report and submit a NamUs entry.",
            "Gather dental, medical, tattoo, scar, clothing, and DNA-reference information for police (coordinate, do not submit to the wrong place).",
            "Compare public unidentified-person entries with the missing person's description and circulate plausible matches to law enforcement, not to social media mobs.",
            "Obtain probate, insurance, and court records that may indicate the person was declared dead or has an estate.",
            "Interview witnesses and family with consent and care.",
            "Track the police case number and advocate for updates through proper channels.",
            "Support a wrongful-death or insurance claim with factual documentation."
          ] },
          { type: "h", text: "Communicating with families" },
          { type: "ul", items: [
            "Be honest about uncertainty and the limits of your role.",
            "Do not promise identification or closure.",
            "Avoid sharing graphic details or speculative matches.",
            "Ask how they prefer contact and how much detail they want.",
            "Refer them to victim advocates and grief support.",
            "Protect privacy: family members may be in conflict or at risk."
          ] },
          { type: "callout", variant: "warning", title: "Do not play amateur forensics", text: "Do not compare graphic remains photos with families, do not request DNA samples outside an official process, and do not publicly accuse anyone. Coordinate with the medical examiner and police." },
          { type: "callout", variant: "tip", title: "Document the identifiers", text: "A simple table of height, age range, hair, tattoos, surgical hardware, jewelry, clothing, and last-seen data is often what makes a match visible to the agency handling it." }
        ],
        quiz: [
          {
            q: "Which database is publicly accessible for missing and unidentified persons?",
            options: ["NCIC", "NamUs", "CODIS", "A bank database"],
            answer: 1,
            explain: "NamUs is the public-facing system; NCIC and CODIS are law-enforcement systems."
          },
          {
            q: "A family believes an unidentified body is their relative. What should you do?",
            options: [
              "Send them graphic photos to compare.",
              "Gather documented identifiers and contact the handling agency/medical examiner through proper channels.",
              "Post the family's suspicions publicly.",
              "Request DNA from neighbors."
            ],
            answer: 1,
            explain: "Coordination with the official agency protects the investigation and the family's dignity."
          },
          {
            q: "Which promise should you never make to a grieving family?",
            options: [
              "I will document what I find.",
              "I will keep you updated on a schedule.",
              "I guarantee we will identify your loved one.",
              "I will treat your information confidentially."
            ],
            answer: 2,
            explain: "Outcomes depend on authorities, remains, technology, and time. False hope damages trust."
          }
        ]
      },
      {
        id: "elder-abuse",
        title: "Elder Abuse & Financial Exploitation",
        minutes: 20,
        level: "Core",
        objectives: [
          "Recognize the types and indicators of elder abuse.",
          "Document concerns and report to the right agencies.",
          "Support a capacity or guardianship inquiry without overstepping."
        ],
        sections: [
          { type: "p", text: "Elder abuse is often hidden, committed by those closest to the victim, and mixed with isolation and financial control. Investigators may be hired by family, an attorney, a guardian, a financial institution, or an insurer. Safety comes before proof." },
          { type: "h", text: "Types" },
          { type: "ul", items: [
            "Physical: injuries, restraint, medication misuse, neglect of care.",
            "Emotional/psychological: threats, humiliation, isolation, intimidation.",
            "Sexual: any nonconsensual contact.",
            "Neglect: lack of food, hygiene, medical care, or safe living conditions.",
            "Financial exploitation: unauthorized use of money, property, or accounts; scams; undue influence; coerced documents.",
            "Self-neglect: a vulnerable adult unable or unwilling to care for themselves (still warrants a welfare check)."
          ] },
          { type: "h", text: "Indicators" },
          { type: "ul", items: [
            "Unexplained injuries, fear around a caregiver, or conflicting explanations.",
            "Sudden isolation from family and friends; caregiver controlling calls and visitors.",
            "Abrupt changes to wills, powers of attorney, deeds, or beneficiaries.",
            "Unpaid bills despite income; unusual withdrawals; missing valuables.",
            "A new 'friend' or romantic partner with sudden financial influence.",
            "Confusion, memory changes, or medication irregularities.",
            "Caregiver stress or substance use combined with control of finances."
          ] },
          { type: "h", text: "First steps" },
          { type: "ol", items: [
            "If there is immediate danger, call emergency services.",
            "Document observations with dates, times, and exact statements; do not confront the alleged abuser.",
            "Report to Adult Protective Services and, for suspected crimes, police. Mandatory reporting duties vary by profession and state.",
            "Preserve documents and communications; advise the client not to sign anything new.",
            "Coordinate with counsel about capacity, guardianship, or conservatorship.",
            "Address financial exposure: contact the bank through proper authority, credit freezes with consent/authority, and identity theft resources."
          ] },
          { type: "h", text: "Capacity and undue influence" },
          { type: "p", text: "Capacity is a legal and medical determination, not an investigator's opinion. Your contribution is factual: who was present, what the person understood, how decisions were made, who benefited, and whether there were red flags of coercion. Document exact words and circumstances." },
          { type: "callout", variant: "warning", title: "Do not get manipulated by either side", text: "Family disputes about money sometimes produce accusations in both directions. Stay neutral, follow documents, and remember that an elder may have the right to make choices others dislike, including spending money on a partner, if they have capacity and are not being coerced." },
          { type: "callout", variant: "tip", title: "A timeline changes everything", text: "Plot medical events, caregiver changes, document signings, bank transfers, and family visits on one page. Undue influence becomes visible as a pattern, not a single suspicious withdrawal." }
        ],
        quiz: [
          {
            q: "Which is a red flag for financial exploitation of an elder?",
            options: [
              "A caregiver encourages visits from family.",
              "Sudden changes to a will and power of attorney combined with isolation and unusual withdrawals.",
              "The elder pays their rent.",
              "The elder attends a social group."
            ],
            answer: 1,
            explain: "Isolation plus abrupt legal and financial changes is a classic pattern, though each fact must be verified."
          },
          {
            q: "What should you do if you suspect abuse with immediate danger?",
            options: [
              "Confront the caregiver yourself.",
              "Call emergency services, then document and report to APS/police as appropriate.",
              "Wait for the investigation to finish.",
              "Move the elder yourself without authority."
            ],
            answer: 1,
            explain: "Immediate safety first. Investigators are not police and should not confront suspected abusers."
          },
          {
            q: "Who determines whether an elder has legal capacity?",
            options: [
              "The investigator.",
              "The court, informed by medical professionals and the evidence.",
              "The caregiver.",
              "The bank teller."
            ],
            answer: 1,
            explain: "Capacity is a legal determination supported by medical evidence. Investigators document facts about understanding and influence."
          }
        ]
      },
      {
        id: "custodial-interference",
        title: "Custody Interference & Child Safety",
        minutes: 18,
        level: "Core",
        objectives: [
          "Distinguish family abduction from stranger abduction.",
          "Document an abduction or interference pattern properly.",
          "Coordinate with police, counsel, and the left-behind parent."
        ],
        sections: [
          { type: "p", text: "When a child is withheld in violation of a custody order or taken without permission, speed and accurate documentation matter. Most cases are family abduction; some involve danger. Investigators support the parent and attorney, never replace police." },
          { type: "h", text: "First 24 hours" },
          { type: "checklist", items: [
            "Call police immediately; no waiting period applies. Provide the child's photo, description, custody order, and the taking parent's details.",
            "Request the police enter the child into NCIC and contact NCMEC if eligible.",
            "Preserve communications: texts, emails, voicemails, social media posts, and any threats.",
            "Gather school, medical, passport, vehicle, phone, and address information.",
            "Contact the child's school and caregiver with the court order and police case number.",
            "Notify your attorney and, if international travel is possible, explore passport safeguards and Hague Convention issues.",
            "Do not post the child's full name, school, or location publicly; use official alerts and NCMEC resources."
          ] },
          { type: "h", text: "Documentation" },
          { type: "ul", items: [
            "The custody order: exact terms, dates, and who has authority to travel or make decisions.",
            "A chronology of withholdings, denied visits, late returns, and communication.",
            "Statements of witnesses: teachers, neighbors, family, daycare.",
            "Records of where the child is believed to be: addresses, relatives, employers, vehicles.",
            "Any safety concerns: domestic violence, substance use, untreated mental health, neglect.",
            "Court filings and police reports."
          ] },
          { type: "h", text: "Locating the child and parent" },
          { type: "p", text: "Use lawful records and databases, the other parent's family network, school and employer contacts, utilities through lawful sources only, and coordination with police. Do not impersonate anyone, do not break into a residence, and do not stage a confrontation. If the child is in danger, police and the court are the mechanisms." },
          { type: "h", text: "International cases" },
          { type: "p", text: "The Hague Convention on the Civil Aspects of International Child Abduction provides a civil process for many cross-border cases. You will need the central authority, counsel, evidence of the child's habitual residence, and quick action. Not all countries are parties, and courts can take months. Investigators may locate the child, document the removal, and support counsel." },
          { type: "callout", variant: "warning", title: "Do not turn the child into the battlefield", text: "Parents under stress may ask investigators to pressure the child, monitor their messages, or confront the other parent. Keep the work focused on safety, lawful evidence, and the court's process. Children should not be interrogated or used as informants." },
          { type: "callout", variant: "legal", title: "The order is the frame", text: "Read the actual order. Some parents have joint legal custody, travel rights, or a clause that changes emergency procedures. Your report should quote the order, not paraphrase your client's belief about it." }
        ],
        quiz: [
          {
            q: "How quickly should a child abduction or unlawful withholding be reported to police?",
            options: [
              "After 24 hours.",
              "Immediately; there is no waiting period.",
              "After consulting social media.",
              "Only after a court hearing."
            ],
            answer: 1,
            explain: "Immediate reporting allows entry into NCIC and NCMEC coordination, which saves critical time."
          },
          {
            q: "Which document is central to a custodial interference case?",
            options: [
              "The child's report card.",
              "The actual custody order with its exact terms.",
              "The other parent's social media.",
              "The investigator's opinion of who is nicer."
            ],
            answer: 1,
            explain: "Interference is defined relative to the order: what it requires, who may travel, and what decision-making authority exists."
          },
          {
            q: "What should you avoid in a parental abduction case?",
            options: [
              "Documenting communications.",
              "Posting the child's school and location publicly or confronting the taking parent.",
              "Coordinating with police.",
              "Contacting the attorney."
            ],
            answer: 1,
            explain: "Public exposure can endanger the child, and confrontation can escalate. Use police, counsel, and official resources."
          }
        ]
      },
      {
        id: "trafficking-awareness",
        title: "Human Trafficking Awareness",
        minutes: 18,
        level: "Core",
        objectives: [
          "Distinguish trafficking from smuggling and recognize common myths.",
          "Identify indicators without playing rescuer.",
          "Respond in a victim-centered, lawful way."
        ],
        sections: [
          { type: "p", text: "Human trafficking is the exploitation of a person through force, fraud, or coercion for labor or commercial sex, or involving a minor in commercial sex. Investigators may encounter it in missing-person, workplace, domestic, or insurance cases. You are not a rescue team; you are a trained observer who reports." },
          { type: "h", text: "Key concepts" },
          { type: "ul", items: [
            "Trafficking does not require movement across borders; someone can be trafficked in their own hometown.",
            "Smuggling is illegal border crossing; trafficking is exploitation. They can overlap, but are different.",
            "A minor in commercial sex is a trafficking victim regardless of force, fraud, or coercion.",
            "Victims may appear free to leave, defend the trafficker, have money, or hold jobs in public.",
            "Traffickers can be family members, romantic partners, employers, or networks.",
            "Labor trafficking includes domestic work, agriculture, construction, hospitality, and other sectors."
          ] },
          { type: "h", text: "Potential indicators (context matters)" },
          { type: "ul", items: [
            "Living and working at the same place, with restrictions on movement or communication.",
            "Another person controls ID, money, phone, or schedule.",
            "Signs of physical abuse, exhaustion, untreated medical needs.",
            "Debt bondage or threats about family or immigration status.",
            "Minors in commercial sex, or adults with a controller present.",
            "Scripted answers, fear, or inability to speak alone.",
            "Recruitment promises of a job, housing, or a relationship that quickly became control."
          ] },
          { type: "h", text: "What to do" },
          { type: "ol", items: [
            "If there is an immediate emergency or a child in danger, call emergency services.",
            "Document observations: date, time, location, behavior, vehicle, and people present.",
            "Do not confront the suspected trafficker or attempt a rescue.",
            "Report to law enforcement and appropriate victim services; coordinate with counsel if retained.",
            "Offer privacy and dignity to the person; do not interrogate them as a suspect.",
            "Be cautious with interpreters, family members, or the employer as interpreter; use neutral professional services.",
            "In the U.S., the National Human Trafficking Hotline and law enforcement are common reporting paths; use official resources in your country."
          ] },
          { type: "callout", variant: "warning", title: "The rescuer trap", text: "Well-meaning intervention can endanger victims and destroy an investigation. Trafficking networks are dangerous. Observe, document, report, and let trained victim-services and law enforcement professionals act." },
          { type: "callout", variant: "legal", title: "Immigration status is not the point", text: "Victims may be undocumented, and reporting them as criminals can retraumatize them and lose evidence. Victim-centered response and proper legal channels matter." }
        ],
        quiz: [
          {
            q: "Which statement is true?",
            options: [
              "Trafficking requires crossing a border.",
              "A person can be trafficked in their own community.",
              "Smuggling and trafficking are the same crime.",
              "Victims always try to escape and never defend the trafficker."
            ],
            answer: 1,
            explain: "Trafficking is exploitation; movement is not required. Smuggling is a different offense, and victim behavior is often complex."
          },
          {
            q: "What should an investigator do on observing likely trafficking?",
            options: [
              "Confront the suspected trafficker.",
              "Document carefully and report to law enforcement/victim services; do not attempt a rescue.",
              "Post details online.",
              "Interview the victim as a suspect."
            ],
            answer: 1,
            explain: "Safety and proper channels come first; untrained intervention can harm victims and the case."
          },
          {
            q: "Why is a minor in commercial sex automatically a trafficking victim?",
            options: [
              "Because minors cannot travel.",
              "Because the law does not require proof of force, fraud, or coercion for minors in commercial sex.",
              "Because they always have traffickers.",
              "Because adults are never victims."
            ],
            answer: 1,
            explain: "The legal definition recognizes minors cannot consent to commercial sex; exploitation is presumed."
          }
        ]
      }
    ]
  },

  {
    id: "international",
    title: "International & Cross-Border Investigations",
    icon: "🌐",
    blurb: "Working across jurisdictions: foreign records, data-protection rules, sanctions screening, and local partners.",
    lessons: [
      {
        id: "cross-border-overview",
        title: "Cross-Border Investigations Overview",
        minutes: 16,
        level: "Advanced",
        objectives: [
          "Identify the legal and practical differences that arise across borders.",
          "Structure a cross-border inquiry with local partners.",
          "Avoid license, privacy, and data-transfer mistakes."
        ],
        sections: [
          { type: "p", text: "A case does not become international because a subject moved. It becomes international when you need records, people, or action in another legal system. Every assumption from your home jurisdiction must be rechecked." },
          { type: "h", text: "What changes" },
          { type: "ul", items: [
            "Licensing: most PI credentials are local; working abroad usually requires a local agency or local counsel.",
            "Privacy and data protection: GDPR and similar laws restrict collecting and transferring personal data.",
            "Records access: some countries have public registries; others require a court order or interested-party status.",
            "Language, translation, and legal terminology.",
            "Court procedures, service rules, and evidence standards.",
            "Sanctions and export controls can restrict who you may deal with or pay.",
            "Personal safety and political risk."
          ] },
          { type: "h", text: "Structuring the work" },
          { type: "ol", items: [
            "Define the question and the jurisdiction(s) involved.",
            "Engage local counsel early for legal process, privacy, and licensing questions.",
            "Contract with a vetted local investigator or firm where fieldwork is needed.",
            "Keep one case plan, one evidence index, and clear translation standards.",
            "Minimize personal data collected and transferred; document the purpose.",
            "Budget for local fees, translations, travel, and time-zone delays.",
            "Report findings with jurisdiction labels so the reader knows where each fact came from."
          ] },
          { type: "h", text: "Common pitfalls" },
          { type: "ul", items: [
            "Advertising services in a jurisdiction where you are not licensed.",
            "Emailing a client full personal data across borders without a lawful transfer basis.",
            "Assuming a foreign registry is public when it is restricted.",
            "Relying on machine translation for a legal document.",
            "Paying local sources cash without documentation or sanctions checks.",
            "Missing a foreign filing deadline because of time-zone assumptions."
          ] },
          { type: "callout", variant: "legal", title: "Local counsel is not optional", text: "For records requests, data transfers, sanctions, and court process, a local attorney is often the difference between a usable result and a violation. Budget for it at intake." },
          { type: "callout", variant: "tip", title: "One evidence index", text: "Use a single table: exhibit ID, description, country, source, date obtained, language, translation status, and confidence. Cross-border files explode without this discipline." }
        ],
        quiz: [
          {
            q: "What is generally required to conduct fieldwork in another country?",
            options: [
              "Your home PI license is enough everywhere.",
              "Local licensing compliance and usually a local agency, partner, or counsel.",
              "Nothing if you are on vacation.",
              "A drone permit."
            ],
            answer: 1,
            explain: "Investigative authority is local. Partnering with licensed local professionals is the standard approach."
          },
          {
            q: "Why does data protection matter in cross-border work?",
            options: [
              "It only applies to government agencies.",
              "Collecting and transferring personal data across borders can violate laws like GDPR without a lawful basis and safeguards.",
              "It prevents all investigations.",
              "It applies only to social media companies."
            ],
            answer: 1,
            explain: "Investigators handle personal data and must consider purpose limitation, minimization, transfer rules, and security."
          },
          {
            q: "Which practice improves a cross-border case file?",
            options: [
              "Mixed-language notes with no source labels.",
              "A single evidence index with country, source, date, language, translation status, and confidence.",
              "Relying on memory across time zones.",
              "Paying cash without receipts."
            ],
            answer: 1,
            explain: "Cross-jurisdiction work generates many sources; a disciplined index keeps the report accurate and defensible."
          }
        ]
      },
      {
        id: "international-records",
        title: "International Corporate & Property Records",
        minutes: 20,
        level: "Advanced",
        objectives: [
          "Identify the common types of foreign registries.",
          "Verify entity and ownership information across borders.",
          "Use local agents and translations responsibly."
        ],
        sections: [
          { type: "p", text: "Foreign records are not one database. They are a patchwork of registries, courts, and agencies with different languages, access rules, and reliability. Plan for more time and verification than a domestic skip trace." },
          { type: "h", text: "Registry landscape (examples)" },
          { type: "table", head: ["Jurisdiction", "Resource type", "Notes"], rows: [
            ["United Kingdom", "Companies House, Land Registry", "Much is online; some documents paid; property titles partly open"],
            ["European Union", "National commercial registers", "Varies widely; some interconnected via BRIS"],
            ["Canada", "Provincial/territorial registries", "No single national company registry"],
            ["Australia", "ASIC, state land titles", "Company search and some property access"],
            ["Hong Kong", "Companies Registry", "Online search and documents"],
            ["Delaware (US)", "Division of Corporations", "Entity search; ownership often private"],
            ["Cayman/BVI", "Registries with restricted access", "Beneficial ownership often not public; local agent needed"],
            ["Panama", "Public registry", "Online search; historical complexity"]
          ] },
          { type: "h", text: "What to pull" },
          { type: "ul", items: [
            "Entity registration: name, number, status, formation date, address, agents, directors, shareholders where disclosed.",
            "Annual filings and financial statements where public.",
            "Property title and mortgage records where accessible.",
            "Court records: litigation, insolvency, judgments.",
            "Sanctions and regulatory enforcement lists.",
            "News and adverse media in local languages, not just English.",
            "Patent, trademark, and professional license records."
          ] },
          { type: "h", text: "Verification discipline" },
          { type: "ul", items: [
            "Confirm you are searching the right jurisdiction of incorporation, not just where the business operates.",
            "Use the local name and any transliteration variants.",
            "Distinguish the registered agent, nominee director, and beneficial owner.",
            "Translate key documents professionally and keep the original.",
            "Date-stamp and archive every result; registries change.",
            "Corroborate ownership with transactions, litigation, or official filings before asserting it."
          ] },
          { type: "h", text: "Using local agents" },
          { type: "p", text: "A local investigator or law firm can visit registries, obtain certified copies, interview sources, and navigate language and relationships. Vet them: license, references, data protection practices, and a written scope. Avoid agents who offer to obtain records 'by any means'." },
          { type: "callout", variant: "warning", title: "Translations can mislead", text: "Names, legal forms (GmbH, S.A., Pty Ltd), and terms like 'director' or 'shareholder' do not map neatly to U.S. concepts. A translated chart without original citations is an invitation to error." },
          { type: "callout", variant: "tip", title: "The source pyramid", text: "Official registry record > court filing > reputable local news > social media. Build upward, and note the level of each fact in your report." }
        ],
        quiz: [
          {
            q: "Which is true about foreign company records?",
            options: [
              "All countries have one identical public registry.",
              "Access, language, and disclosure vary widely by jurisdiction.",
              "Ownership is always public.",
              "Only the U.S. has business registries."
            ],
            answer: 1,
            explain: "Cross-border records are a patchwork; each jurisdiction must be researched and often requires a local agent."
          },
          {
            q: "What is the safest way to describe a nominee director?",
            options: [
              "As the true owner.",
              "As a listed director whose actual beneficial ownership is unverified.",
              "As a criminal.",
              "As the bank account holder."
            ],
            answer: 1,
            explain: "Nominees are appointed representatives; ownership needs separate evidence."
          },
          {
            q: "Why keep original-language documents?",
            options: [
              "To increase file size.",
              "For verification, authenticity, and to show a translation's basis if challenged.",
              "Because translations are illegal.",
              "Because clients prefer them."
            ],
            answer: 1,
            explain: "Translations can introduce error; originals allow review by counsel or an expert."
          }
        ]
      },
      {
        id: "global-privacy",
        title: "GDPR, CCPA & Cross-Border Data",
        minutes: 20,
        level: "Advanced",
        objectives: [
          "Explain the core principles of GDPR and CCPA in plain terms.",
          "Apply data minimization and purpose limitation to investigations.",
          "Recognize when counsel must review a cross-border data transfer."
        ],
        sections: [
          { type: "p", text: "Privacy law does not ban investigations. It requires a lawful basis, a defined purpose, limited collection, security, and respect for individual rights. The details vary by jurisdiction and by who is processing the data." },
          { type: "h", text: "GDPR core ideas (EU/EEA and UK analogue)" },
          { type: "ul", items: [
            "Personal data is any information relating to an identified or identifiable person.",
            "Processing needs a lawful basis: consent, contract, legal obligation, vital interests, public task, or legitimate interests. Legitimate interests requires a balancing test; it is not a blank check.",
            "Purpose limitation: collect for specified, explicit, legitimate purposes and do not repurpose casually.",
            "Data minimization: adequate, relevant, and limited to what is necessary.",
            "Accuracy, storage limitation, integrity and confidentiality.",
            "Individual rights: access, correction, erasure (with exceptions), restriction, objection, portability.",
            "Cross-border transfers need a mechanism such as adequacy decisions, standard contractual clauses, or specific derogations.",
            "Security obligations and breach notification.",
            "Special categories (health, criminal data, biometrics, protected traits) need extra care."
          ] },
          { type: "h", text: "CCPA/CPRA core ideas (California)" },
          { type: "ul", items: [
            "Consumers have rights to know, delete, correct, and limit certain uses of personal information.",
            "Businesses must provide notices and honor opt-out/limit rights, with exceptions.",
            "Sensitive personal information has additional restrictions.",
            "The investigator may be a service provider or a business depending on the relationship; contracts matter.",
            "Other U.S. states have their own comprehensive privacy laws with different thresholds and exemptions."
          ] },
          { type: "h", text: "Practical implications" },
          { type: "table", head: ["Principle", "Investigative practice"], rows: [
            ["Purpose limitation", "Write the case purpose in the file; tie each query to it"],
            ["Minimization", "Do not collect the whole family's data for a worker's comp claim"],
            ["Accuracy", "Verify identifiers before reporting a record"],
            ["Retention", "Set a retention period and destroy securely"],
            ["Security", "Encryption, access control, vendor review"],
            ["Transfers", "Use approved storage; check where data is sent and to whom"],
            ["Rights", "Route access or deletion requests to counsel, recognizing investigative exemptions"]
          ] },
          { type: "h", text: "When to call counsel" },
          { type: "ul", items: [
            "Collecting data on EU/UK/California residents.",
            "Sending a report or evidence file to a client in another country.",
            "Using a cloud tool that stores data outside the client's jurisdiction.",
            "Handling health, criminal, biometric, or children's data.",
            "Receiving a data-subject access, correction, or deletion request.",
            "A breach or lost device."
          ] },
          { type: "callout", variant: "legal", title: "This is not a legal opinion", text: "Privacy law is fact-specific and changing. Work with counsel who knows the jurisdictions involved. Your job is to document purpose, minimize data, secure it, and follow the plan." },
          { type: "callout", variant: "tip", title: "Write down the lawful basis", text: "A short memo: who the data subjects are, what data, why, where it will be stored, who will receive it, how long, and what legal advice you received. It protects the client and you." }
        ],
        quiz: [
          {
            q: "Which GDPR principle most directly limits collecting every social media post of a subject?",
            options: ["Portability", "Data minimization and purpose limitation", "Storage limitation only", "Right to erasure"],
            answer: 1,
            explain: "Collect only what is adequate, relevant, and necessary for a specified purpose."
          },
          {
            q: "Transferring a client's evidence file to another country may require:",
            options: [
              "Nothing; data moves freely.",
              "A lawful transfer mechanism and counsel review under applicable privacy law.",
              "A PI license in the destination.",
              "Posting the data publicly first."
            ],
            answer: 1,
            explain: "Cross-border transfers are regulated frameworks, not just file transfers. Adequacy, clauses, or derogations may apply."
          },
          {
            q: "What should an investigator do with a data-subject deletion request in a case file?",
            options: [
              "Delete everything immediately without review.",
              "Route it to counsel, because investigative and legal exemptions may apply and evidence may need preservation.",
              "Ignore it forever.",
              "Send the file to the requester."
            ],
            answer: 1,
            explain: "Rights requests interact with legal obligations and exemptions; counsel decides the response while the file is preserved."
          }
        ]
      },
      {
        id: "sanctions-and-partners",
        title: "Sanctions, PEPs & Working with Foreign Partners",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Screen entities and principals against sanctions and PEP indicators.",
          "Distinguish a false positive from a match.",
          "Engage and supervise foreign investigators.",
        ],
        sections: [
          { type: "p", text: "Cross-border work involves parties you may not be allowed to transact with and local professionals you must be able to trust. Both require documentation." },
          { type: "h", text: "Sanctions and PEP screening" },
          { type: "ul", items: [
            "Sanctions lists: OFAC (US), EU consolidated list, UN Security Council, UK OFSI, and others. They change frequently.",
            "PEP: politically exposed person, someone with a prominent public role or close associate/family member. PEP status is a risk factor, not a crime.",
            "Adverse media: coverage of corruption, fraud, or violence, evaluated for source quality and relevance.",
            "Screen at intake, before payments, and at key transaction points.",
            "Match on name plus DOB, country, address, and identifiers. Common names produce many false positives.",
            "Document the screening tool, date, list version, and your resolution of any hit.",
            "If a true match is possible, stop and consult counsel before contacting or paying."
          ] },
          { type: "h", text: "Choosing a foreign investigator" },
          { type: "checklist", items: [
            "License and registration verified with the local authority where possible.",
            "Professional references and association membership.",
            "Written scope, deliverables, fees, confidentiality, data protection, and lawful-conduct terms.",
            "Insurance and subcontractor practices.",
            "Language capability and translation process.",
            "Conflict check.",
            "Sanctions screening before payment.",
            "Payment method with receipts and tax documentation."
          ] },
          { type: "h", text: "Managing the relationship" },
          { type: "ul", items: [
            "Share only what the local partner needs; minimize personal data.",
            "Set evidence standards: originals, source citations, chain of custody, and translation notes.",
            "Require immediate disclosure of any legal issue, conflict, or safety concern.",
            "Review their reports for jurisdiction-specific claims and overreach.",
            "Assume your client's confidentiality obligations flow down in writing.",
            "Do not ask them to do anything you could not lawfully do at home."
          ] },
          { type: "callout", variant: "warning", title: "The 'fixer' problem", text: "Local facilitators may offer access that is not lawful: bribing officials, obtaining sealed records, or arranging unauthorized entry. Decline clearly, in writing. You are responsible for what you commission." },
          { type: "callout", variant: "legal", title: "Payments are part of the investigation", text: "Paying a sanctioned person or entity can violate sanctions even indirectly. Screen before payment and keep records." }
        ],
        quiz: [
          {
            q: "A sanctions screen returns a hit for a common name. What do you do?",
            options: [
              "Immediately accuse the subject.",
              "Compare DOB, country, address, and other identifiers; document the resolution or escalate to counsel if it remains possible.",
              "Ignore all hits.",
              "Pay the person to see what happens."
            ],
            answer: 1,
            explain: "False positives are common; identity resolution and documentation are required before any conclusion or transaction."
          },
          {
            q: "PEP status means:",
            options: [
              "The person has been convicted of a crime.",
              "The person holds or held a prominent public role or is closely associated with someone who did, which raises due-diligence risk.",
              "The person is banned from banking.",
              "The person is definitely corrupt."
            ],
            answer: 1,
            explain: "PEP is a risk category requiring enhanced due diligence, not a finding of wrongdoing."
          },
          {
            q: "Which instruction to a foreign partner is acceptable?",
            options: [
              "Bribe the registry clerk for sealed records.",
              "Obtain certified public copies through lawful registry procedures and document sources.",
              "Break into the subject's office.",
              "Tap the subject's phone."
            ],
            answer: 1,
            explain: "You can only commission lawful work; the method must comply with local and applicable home-country law."
          }
        ]
      }
    ]
  },

  {
    id: "courtroom-mastery",
    title: "Courtroom Mastery & Expert Practice",
    icon: "🎓",
    blurb: "Expert reports, demonstrative exhibits, deposition defense, affidavits, discovery, and spoliation.",
    lessons: [
      {
        id: "expert-reports",
        title: "Writing Expert Reports",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Structure a report that meets court disclosure rules.",
          "State methodology and opinions with precision.",
          "Anticipate reliability and cross-examination challenges."
        ],
        sections: [
          { type: "p", text: "An expert report is a testable document, not a persuasive essay. Opposing counsel will read every word and look for overstatement, missing data, and methodology gaps." },
          { type: "h", text: "Structure" },
          { type: "ol", items: [
            "Assignment and retention: who retained you, the question, and your understanding of the case.",
            "Qualifications: education, licenses, training, experience, publications, prior testimony (often required).",
            "Materials reviewed: a complete index with dates and sources.",
            "Methodology: the steps you took, standards used, tools, and how you tested conclusions.",
            "Findings: factual results with exhibit citations.",
            "Opinions: each clearly stated, tied to findings, and within your expertise.",
            "Alternative explanations: considered and addressed.",
            "Limitations and assumptions: what you did not have, what could change your opinion.",
            "Signature, date, and exhibits."
          ] },
          { type: "h", text: "Writing standards" },
          { type: "ul", items: [
            "Use plain language and define technical terms.",
            "Separate facts, analysis, and opinion labels.",
            "Quantify whenever possible: dates, distances, durations, amounts.",
            "Cite every exhibit with a stable identifier.",
            "Do not overstate certainty; use confidence levels or explain the basis.",
            "Avoid advocacy words ('clearly', 'obviously', 'must have been') unless supported.",
            "Keep a methodology record so the report can be reproduced."
          ] },
          { type: "h", text: "Common attacks" },
 { type: "ul", items: [
            "Contaminated data or incomplete materials.",
            "Method not tested, not peer-reviewed, or not applied consistently.",
            "Opinion outside your expertise.",
            "Inconsistency between report, notes, and deposition.",
            "Bias from repeat retention by one side.",
            "Reliance on hearsay or unverified sources.",
            "AI-generated content presented as your own analysis."
          ] },
          { type: "callout", variant: "tip", title: "Write the cross-examination", text: "After drafting, list the ten hardest questions opposing counsel could ask. If the report does not answer them honestly, revise before disclosure." },
          { type: "callout", variant: "legal", title: "Follow the court's rules", text: "Deadlines, length limits, disclosure of materials, and report requirements vary by court and case. A technically excellent report filed late or formatted wrong is a problem." }
        ],
        quiz: [
          {
            q: "Which belongs in an expert report's methodology section?",
            options: [
              "Your childhood memories.",
              "The steps, standards, tools, and testing you used, detailed enough to be evaluated.",
              "A dramatic narrative of the case.",
              "Only your final opinion."
            ],
            answer: 1,
            explain: "Methodology transparency is central to reliability and is what opposing counsel and the court scrutinize."
          },
          {
            q: "How should limitations be handled?",
            options: [
              "Omit them to appear stronger.",
              "State them honestly and explain how they could affect the opinion.",
              "Bury them in an appendix.",
              "Blame the client."
            ],
            answer: 1,
            explain: "Candor about missing data and assumptions strengthens credibility and is required by good practice."
          },
          {
            q: "What is a good final quality check before disclosure?",
            options: [
              "Ask a colleague to attack the report and list the hardest cross-examination questions.",
              "Add more adjectives.",
              "Delete all citations for space.",
              "Copy an AI-generated summary without review."
            ],
            answer: 0,
            explain: "Adversarial review catches overclaiming, inconsistency, and gaps while you can still fix them."
          }
        ]
      },
      {
        id: "demonstratives",
        title: "Demonstrative Exhibits & Trial Presentation",
        minutes: 16,
        level: "Advanced",
        objectives: [
          "Choose demonstratives that clarify rather than decorate.",
          "Prepare exhibits that can be authenticated and displayed.",
          "Support counsel's presentation without overstepping.",
        ],
        sections: [
          { type: "p", text: "Demonstratives help a judge or jury understand evidence: a timeline, a map, a callout of a document, a side-by-side comparison. They are not new evidence and must fairly reflect the record." },
          { type: "h", text: "Common types" },
          { type: "ul", items: [
            "Timelines of events with source references.",
            "Maps with pins, routes, and scale.",
            "Entity or money-flow charts.",
            "Enlarged excerpts of documents with the relevant line highlighted.",
            "Side-by-side comparisons (claims vs. records; before/after).",
            "Video clips with time stamps and transcript excerpts.",
            "Org charts or relationship diagrams."
          ] },
          { type: "h", text: "Design principles" },
          { type: "ul", items: [
            "One idea per exhibit; large readable text.",
            "Cite the underlying exhibit number on the demonstrative.",
            "Accurate scale, dates, and labels; no distortion.",
            "Color used consistently and accessibly (consider color blindness).",
            "Show, don't decorate: no stock photos or dramatic fonts in serious matters.",
            "Test on the actual courtroom screen and software if possible."
          ] },
          { type: "h", text: "Authentication and use" },
          { type: "p", text: "Demonstratives must be grounded in admitted or anticipated evidence and shown to have been prepared fairly. Counsel decides whether to offer them. Keep the source data and creation method, and be prepared to explain any summary or selection. If you alter or annotate a document, say so clearly." },
          { type: "h", text: "Trial logistics" },
 { type: "checklist", items: [
            "File naming convention and exhibit index shared with the trial team.",
            "Backup copies in multiple formats and media.",
            "Resolution and aspect ratio compatible with court equipment.",
            "Video clips prepared with clean in/out points and captions if required.",
            "Printed backup in case technology fails.",
            "Redacted versions for public or jury copies if needed.",
            "A person responsible for display and retrieval during testimony."
          ] },
          { type: "callout", variant: "warning", title: "No surprises in the courtroom", text: "Test everything before trial. A demonstrative that will not open is worse than no demonstrative, and an inaccurate chart can damage your credibility for the whole case." }
        ],
        quiz: [
          {
            q: "What is the purpose of a demonstrative exhibit?",
            options: [
              "To introduce new facts not in evidence.",
              "To help the fact-finder understand evidence that is already in the record.",
              "To replace witness testimony.",
              "To make the trial longer."
            ],
            answer: 1,
            explain: "A demonstrative is an explanatory aid grounded in the evidence, not independent proof."
          },
          {
            q: "Which design choice is best for a timeline?",
            options: [
              "Small text with every document attached.",
              "Clear dates, key events, source exhibit numbers, and one readable flow.",
              "Dramatic colors and stock images.",
              "Inconsistent date formats."
            ],
            answer: 1,
            explain: "Clarity and sourcing make a timeline useful; decoration and clutter undermine it."
          },
          {
            q: "Before trial, what should you do with digital exhibits?",
            options: [
              "Assume the courtroom computer will work.",
              "Test on the actual equipment, keep backups in multiple formats, and prepare printed copies.",
              "Only keep the original raw files.",
              "Delete earlier versions."
            ],
            answer: 1,
            explain: "Technical failure is common; redundancy and testing are basic trial preparation."
          }
        ]
      },
      {
        id: "deposition-defense",
        title: "Deposition Defense",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Prepare for the style and scope of a deposition.",
          "Protect privilege while answering honestly.",
          "Handle hostile questioning and correct the record.",
        ],
        sections: [
          { type: "p", text: "A deposition is sworn testimony, usually with no judge present. Opposing counsel has broad latitude, and your answers become part of the record for trial and potential impeachment." },
          { type: "h", text: "Preparation" },
          { type: "checklist", items: [
            "Review the file, report, notes, and exhibits, and reconcile any inconsistencies in advance.",
            "Meet with retaining counsel about the case theory, scope, and privilege.",
            "Confirm what documents are being produced and in what format.",
            "Prepare for questions about qualifications, fees, methods, and prior testimony.",
            "Sleep, eat, and arrive early; leave personal opinions about the parties at home."
          ] },
          { type: "h", text: "During" },
          { type: "ul", items: [
            "Listen completely, pause, then answer the question asked.",
            "Answer in words, not nods (the reporter cannot record a gesture).",
            "Do not speculate. Say you do not know or do not recall when true.",
            "If a document is referenced, ask to see it.",
            "Clarify confusing or compound questions.",
            "Do not fill silence; let counsel ask the next question.",
            "If you realize you gave an incorrect answer, correct it immediately.",
            "Ask for a break if you are tired or upset, and stop talking.",
            "Keep the same standard for both sides; do not advocate."
          ] },
          { type: "h", text: "Privilege" },
          { type: "p", text: "Attorney-client communications and attorney work product can be protected, but privilege rules are complex and can be waived by careless answers. If asked about communications with the client's attorney, answer carefully, state that you believe the information is privileged if appropriate, and let counsel object and decide. Do not guess or disclose privileged content just to be helpful." },
          { type: "h", text: "After" },
          { type: "ul", items: [
            "Note any questions you could not answer and follow up with counsel.",
            "Review the errata process and correct substantive errors promptly.",
            "Do not discuss your testimony with the other side or on social media.",
            "Update your file with the deposition transcript when it arrives."
          ] },
          { type: "callout", variant: "tip", title: "Slow is smooth", text: "A deposition is not the trial. There is no jury to impress, only a record to keep accurate. Pause, listen, and answer precisely." },
          { type: "callout", variant: "warning", title: "Do not guess to be helpful", text: "A confident wrong answer is worse than an honest 'I would need to check my file.' Estimate only when you say it is an estimate." }
        ],
        quiz: [
          {
            q: "What is the best approach when opposing counsel asks a compound question?",
            options: [
              "Answer both parts quickly.",
              "Ask them to clarify or split the question, then answer each part accurately.",
              "Refuse to answer all questions.",
              "Guess what they mean.",
            ],
            answer: 1,
            explain: "Clarifying prevents confusion and inaccurate answers on the record."
          },
          {
            q: "If you do not recall a detail, you should:",
            options: [
              "Invent a plausible version.",
              "Say you do not recall and offer to check records if appropriate.",
              "Blame your notes.",
              "Change the subject."
            ],
            answer: 1,
            explain: "Honest memory limits are credible; guessing creates impeachment material."
          },
          {
            q: "How do you handle a question about a privileged communication?",
            options: [
              "Answer fully to be transparent.",
              "Answer carefully, state your belief that it is privileged if appropriate, and allow counsel to object and address it.",
              "Lie.",
              "Walk out."
            ],
            answer: 1,
            explain: "Privilege can be waived by careless disclosure; the attorney needs the chance to assert it on the record."
          }
        ]
      },
      {
        id: "affidavits-and-discovery",
        title: "Affidavits, Discovery & Spoliation",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Draft an affidavit based on personal knowledge.",
          "Meet preservation and production obligations.",
          "Avoid the conduct that leads to spoliation sanctions."
        ],
        sections: [
          { type: "h", text: "Affidavits and declarations" },
          { type: "p", text: "An affidavit is sworn; a declaration is typically unsworn but made under penalty of perjury. Both must be based on personal knowledge, state facts rather than opinion (unless qualified as an expert), be clear and complete, reference exhibits, and be signed by the person who actually knows the facts." },
          { type: "checklist", items: [
            "Caption and case number matching the court.",
            "Affiant's identity and role.",
            "Statement of personal knowledge.",
            "Numbered factual paragraphs with dates, places, and sources.",
            "Exhibits attached and labeled.",
            "No legal conclusions unless properly qualified.",
            "Notary block or penalty-of-perjury clause as required.",
            "Signature and date."
          ] },
          { type: "h", text: "Discovery obligations" },
          { type: "ul", items: [
            "Preserve documents and data once litigation is reasonably anticipated.",
            "Suspend auto-deletion where necessary and issue a litigation hold.",
            "Collect from all relevant custodians and systems: email, chats, cloud drives, phones, case management.",
            "Maintain metadata where required; avoid 'printing to PDF' everything carelessly.",
            "Deduplicate and filter transparently; keep a log of what was removed and why.",
            "Produce in the agreed format and with privilege designations.",
            "Redact properly: not with black boxes that leave text underneath.",
            "Keep a privilege log for withheld documents.",
            "Track deadlines and supplements."
          ] },
          { type: "h", text: "Spoliation" },
          { type: "p", text: "Spoliation is the destruction or material alteration of evidence relevant to litigation. Consequences can include adverse inference jury instructions, exclusion of evidence, monetary sanctions, and even case-ending sanctions or criminal exposure in extreme cases. Deleting texts, wiping devices, 'cleaning up' files, or letting a retention policy auto-delete after notice are classic mistakes." },
          { type: "callout", variant: "warning", title: "The investigator's file is discoverable", text: "Drafts, notes, emails, and deleted files may all be discoverable. Write professionally, preserve your work, and follow counsel's preservation instructions. Do not 'tidy up' in a way that destroys evidence." },
          { type: "callout", variant: "legal", title: "Clawback and privilege", text: "Inadvertent production happens. Follow the court's clawback procedure or agreement, notify counsel immediately, and do not take advantage of privileged material you were not meant to see." }
        ],
        quiz: [
          {
            q: "What must an affidavit be based on?",
            options: [
              "Rumors from the internet.",
              "Personal knowledge of facts, stated clearly with sources and exhibits.",
              "The affiant's opinion of the parties.",
              "Counsel's summary without review."
            ],
            answer: 1,
            explain: "Sworn statements must be the affiant's own knowledge; otherwise they are vulnerable and potentially sanctionable."
          },
          {
            q: "When does the duty to preserve evidence begin?",
            options: [
              "Only after trial starts.",
              "When litigation is reasonably anticipated, not merely after the complaint is filed.",
              "After the judge orders it.",
              "When the client remembers."
            ],
            answer: 1,
            explain: "Reasonable anticipation triggers preservation duties; deleting evidence after that point risks spoliation sanctions."
          },
          {
            q: "Which practice risks spoliation?",
            options: [
              "Issuing a litigation hold and suspending auto-deletion.",
              "Wiping a phone or deleting texts relevant to a case after notice.",
              "Keeping a privilege log.",
              "Producing documents in the agreed format."
            ],
            answer: 1,
            explain: "Destroying potentially relevant evidence after litigation is anticipated can lead to severe sanctions."
          }
        ]
      }
    ]
  }
);
