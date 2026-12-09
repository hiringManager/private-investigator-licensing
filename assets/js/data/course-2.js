/* PI Academy curriculum · Part 2
   Interviews & Statements · Research & Records · Background & Due Diligence · Fraud & Corporate */
window.PI_DATA = window.PI_DATA || [];
window.PI_DATA.push(
  {
    id: "interviews",
    title: "Interviews & Statements",
    icon: "🗣️",
    blurb: "Questioning technique, witness work, deception research, and the special rules for workplace interviews.",
    lessons: [
      {
        id: "interview-preparation",
        title: "Interview Preparation",
        minutes: 18,
        level: "Core",
        objectives: [
          "Decide who to interview, in what order, and why.",
          "Identify the legal status of an interview and any consent requirements.",
          "Prepare a question outline and supporting materials."
        ],
        sections: [
          { type: "p", text: "A good interview is mostly preparation. You need to know the facts, the person's likely role, and what you want to leave with. Improvisation is for follow-up questions, not for the plan." },
          { type: "h", text: "Know the file first" },
          { type: "ul", items: [
            "Read the complaint, claim, contract, or court filings and note the elements that must be proven.",
            "Build a timeline with names, dates, documents, and gaps.",
            "List what each person may know and how they relate to the others.",
            "Identify documents you may show the witness and keep a copy for the record.",
            "Check prior statements or testimony for consistency."
          ] },
          { type: "h", text: "Sequence matters" },
          { type: "p", text: "Interview the most neutral, least involved people first when you are still learning the facts. Interview key witnesses after you can ask informed questions. In corporate matters, the sequence may be dictated by counsel and by the need to preserve evidence before anyone is alerted. In criminal defense, avoid contacting represented witnesses through the represented party." },
          { type: "h", text: "Legal status of the interview" },
          { type: "table", head: ["Setting", "Key considerations"], rows: [
            ["Voluntary civil witness", "Identify yourself, state the purpose, and they may decline or end the interview"],
            ["Employee in a workplace investigation", "Voluntary nature, potential discipline, union representation, counsel's instructions"],
            ["Custodial criminal suspect", "Only law enforcement does custodial interrogation; PIs never pretend to have this role"],
            ["Represented party or witness", "Contact through counsel; do not encourage anyone to violate instructions"],
            ["Minor", "Parent/guardian consent and presence, depending on law and context"],
            ["Vulnerable adult", "Accommodations, support person, capacity considerations"]
          ] },
          { type: "h", text: "Recording and consent" },
          { type: "p", text: "Check the jurisdiction's consent rule, the client's policy, and whether the person agrees. If recording, announce it and capture consent on the recording. If not recording, take detailed notes and offer to read back key statements for confirmation." },
          { type: "h", text: "Logistics and safety" },
          { type: "checklist", items: [
            "Neutral, safe location with an exit; or the witness's choice where appropriate.",
            "Time estimate and a hard stop if needed.",
            "Interpreter or accommodation arranged.",
            "Phone charged, recorder tested, notepad and documents ready.",
            "Someone knows where you are and when to expect a check-in.",
            "Plan for a hostile or intoxicated person; leave if threatened."
          ] },
          { type: "h", text: "Question outline" },
          { type: "p", text: "Write topics, not a script. For each topic: an opener, the facts you must establish, documents to reference, and a closing question. Leave room for the unexpected. A simple structure: background → their account in their own words → specifics and timeline → documents → others who may know something → verification contacts → permission to follow up." },
          { type: "callout", variant: "tip", title: "The one-sentence objective", text: "Before you walk in, complete this sentence: 'When this interview ends, I want to be able to say…' If you cannot, you are not ready." }
        ],
        quiz: [
          {
            q: "Which is usually the best sequence for interviews in a fact-finding investigation?",
            options: [
              "Start with the person most likely to be guilty.",
              "Start with neutral, peripheral sources to learn the facts, then interview key witnesses with better information.",
              "Interview everyone at once in a group.",
              "Skip peripheral people to save time."
            ],
            answer: 1,
            explain: "Learning the landscape first lets you ask informed, non-leading questions later. In workplace matters, counsel may set a different order."
          },
          {
            q: "Before recording any interview, you should:",
            options: [
              "Assume recording is always allowed.",
              "Verify the jurisdiction's consent rule and obtain the person's agreement.",
              "Record secretly to capture the truth.",
              "Ask the client to sign a waiver for the witness."
            ],
            answer: 1,
            explain: "Consent law varies and the witness's consent matters. A client cannot waive the witness's rights."
          },
          {
            q: "What is the best reason to bring documents to an interview?",
            options: [
              "To prove you did more work than the attorney.",
              "To refresh the witness's memory and test their account against the record, while keeping a log of what was shown.",
              "To intimidate the witness into agreeing.",
              "To avoid writing a report afterward."
            ],
            answer: 1,
            explain: "Documents should be used purposefully and documented: what was shown, when, and the witness's response. They are not props for intimidation."
          }
        ]
      },
      {
        id: "questioning-techniques",
        title: "Questioning Techniques",
        minutes: 20,
        level: "Core",
        objectives: [
          "Use open, closed, and follow-up questions deliberately.",
          "Apply the funnel and the cognitive interview.",
          "Avoid question patterns that contaminate memory."
        ],
        sections: [
          { type: "p", text: "Interviewing is a skill of restraint. The witness has information; your job is to help them retrieve it without putting words in their mouth." },
          { type: "h", text: "Question types" },
          { type: "table", head: ["Type", "Example", "Best use"], rows: [
            ["Open", "Tell me everything you remember about that afternoon.", "Starting a free narrative; discovering unknown facts"],
            ["Probing", "You mentioned a phone call. Who called?", "Expanding a detail without leading"],
            ["Closed", "Was the door open or closed?", "Confirming a specific detail"],
            ["Forced choice", "Was the car blue, black, or another color?", "Narrowing when the witness is vague"],
            ["Clarifying", "When you say 'he got angry', what exactly did he do?", "Turning interpretation into observable behavior"],
            ["Summarizing", "Let me repeat what I understood: … Did I get that right?", "Accuracy check and witness correction"],
            ["Silence", "(wait)", "Encouraging elaboration without prompting"]
          ] },
          { type: "h", text: "The funnel" },
          { type: "p", text: "Start broad and open, let the witness tell the story, then narrow to each topic, then close with verification details. Do not jump to specifics before the free narrative; early narrow questions anchor the witness and suppress other memories." },
          { type: "h", text: "Avoid contamination" },
          { type: "ul", items: [
            "No leading questions: 'You saw him take the money, right?' becomes 'What did you see?'",
            "Do not reveal what other witnesses said.",
            "Do not express disbelief or approval at an answer.",
            "Do not ask multiple questions at once.",
            "Avoid 'why' questions early; they invite defensiveness and speculation.",
            "Do not offer timelines or names the witness has not mentioned."
          ] },
          { type: "h", text: "The cognitive interview" },
          { type: "p", text: "Developed for memory retrieval, it uses four core techniques: reinstate the context (where they were, what they saw, heard, felt); report everything, even partial details; recall in a different order (start from the end or middle); and change perspective (describe what another person at the scene would have seen). It takes longer but can produce more accurate detail than rapid questioning. Avoid changing perspective on emotionally fragile witnesses without care." },
          { type: "h", text: "Handling difficult moments" },
          { type: "ul", items: [
            "Long pauses: let silence do the work.",
            "Emotional witnesses: acknowledge, offer a break, slow down.",
            "Evasive answers: note it, circle back later with a concrete document or detail.",
            "Hostility: stay neutral, restate purpose, set boundaries, end if unsafe.",
            "Story drift: compare to their own earlier words, not to other people's."
          ] },
          { type: "callout", variant: "tip", title: "Close like a professional", text: "Ask: 'Is there anything I should have asked that I didn't?' Then confirm contact details, explain what happens next, thank them, and ask permission for follow-up. Write your notes and summary immediately while the interview is fresh." }
        ],
        quiz: [
          {
            q: "Which question is properly open?",
            options: [
              "You saw the accident happen, right?",
              "Tell me what you remember about the accident.",
              "Was the red truck speeding?",
              "Did the driver seem drunk?"
            ],
            answer: 1,
            explain: "It invites a free narrative without supplying facts or expectations. The others anchor the witness to a suggested answer."
          },
          {
            q: "Why should you avoid revealing another witness's statement during an interview?",
            options: [
              "It makes the interview longer.",
              "It can contaminate the witness's memory and reduce the independence of their account.",
              "It is always illegal.",
              "It prevents the witness from lying."
            ],
            answer: 1,
            explain: "Memory is reconstructive and easily influenced. Independent accounts are more valuable, and contamination is hard to undo."
          },
          {
            q: "The cognitive interview technique 'change the order' means:",
            options: [
              "Reorder the questions randomly.",
              "Ask the witness to recall the event starting from a different point or in reverse.",
              "Interview witnesses in reverse seniority.",
              "Put the documents in a different order."
            ],
            answer: 1,
            explain: "Recalling in a different sequence can surface details tied to a different retrieval path, without suggesting content."
          }
        ]
      },
      {
        id: "witnesses-and-deception",
        title: "Witness Interviews & Deception Research",
        minutes: 22,
        level: "Core",
        objectives: [
          "Use trauma-informed practices with victims and fragile witnesses.",
          "Explain why nonverbal 'lie detection' is unreliable.",
          "Use statement analysis and strategic questioning as investigative leads, not proof."
        ],
        sections: [
          { type: "h", text: "Witness and victim considerations" },
          { type: "p", text: "Witnesses are not evidence machines. Stress, trauma, intoxication, language, culture, disability, and time all affect memory. Your job is to reduce pressure and interference, not to force a perfect story." },
          { type: "ul", items: [
            "Conduct interviews separately so witnesses do not influence each other.",
            "Start with rapport and a clear explanation of your role and their choice to participate.",
            "Let them give a free account before asking anything specific.",
            "Use open, non-judgmental language; avoid blaming questions about clothing, behavior, or why they did not report sooner.",
            "Offer breaks and a support person where appropriate.",
            "For children or vulnerable adults, use trained interviewers and proper protocols; do not improvise.",
            "Use a qualified interpreter and note the language used and any translation limits.",
            "Record or document the interview method and any documents shown."
          ] },
          { type: "h", text: "Deception: what the science says" },
          { type: "p", text: "There is no reliable behavioral tell for lying. Meta-analyses find people, including trained observers, perform only slightly better than chance at detecting deception from demeanor. Eye contact, fidgeting, sweating, and speech pauses are influenced by anxiety, culture, neurodiversity, and stress, not necessarily deception. Confident use of 'body language' can create serious injustice." },
          { type: "table", head: ["Myth", "Reality"], rows: [
            ["Liars avoid eye contact", "No reliable relationship; many liars hold eye contact and many honest people look away"],
            ["Fidgeting means lying", "Anxiety, habit, and discomfort explain it just as well"],
            ["A liar's story is always vague", "Some are richly detailed; some honest witnesses are vague"],
            ["You can spot a lie in 5 seconds", "Accuracy is poor, especially without baseline information"]
          ] },
          { type: "h", text: "What can help: content and consistency analysis" },
          { type: "p", text: "Instead of guessing from demeanor, examine the account itself and compare it with other evidence. These are investigative leads, not proof." },
          { type: "ul", items: [
            "Unexpected details that fit the context and would be hard to invent.",
            "Chronology and internal consistency: does the timeline hold together?",
            "Changes in tense or person: slipping from 'I did' into 'you would have' or passive phrasing.",
            "Distancing language: 'that individual' instead of a person they know well.",
            "Missing details where a person would normally have many (the core event may be under-described while peripheral detail is padded).",
            "Contradictions with documents, physical evidence, or their own prior statements.",
            "Responses that change only after being shown evidence (strategic use of evidence)."
          ] },
          { type: "callout", variant: "warning", title: "Do not turn suspicion into a confession", text: "Aggressive accusation, false evidence claims, promises of leniency, and long isolation can produce false confessions and unreliable statements. Private investigators should conduct non-confrontational, fact-focused interviews, and in criminal matters follow counsel's direction and the law." },
          { type: "h", text: "Strategic use of evidence" },
          { type: "p", text: "Ask for the account first, then gradually introduce documents or facts and ask the person to reconcile. The goal is an accurate record of their explanation, not a dramatic 'gotcha'. Let inconsistencies be shown by comparison, not by argument." },
          { type: "callout", variant: "tip", title: "Baseline, clusters, and humility", text: "Note how the person behaves when relaxed and discussing neutral topics, then look for clusters of change in context. Even then, treat it as a signal to ask better questions, never as a conclusion about truthfulness." }
        ],
        quiz: [
          {
            q: "Which practice is most appropriate for a traumatized witness?",
            options: [
              "Rapid-fire closed questions to get facts before they forget.",
              "Rapport, a free account, open questions, breaks, and a non-judgmental tone.",
              "Telling them what other witnesses said to jog memory.",
              "Challenging inconsistencies aggressively."
            ],
            answer: 1,
            explain: "Reducing pressure and contamination improves both the witness's experience and the reliability of the account."
          },
          {
            q: "What does the research say about detecting lies from body language?",
            options: [
              "Trained investigators are nearly 100% accurate.",
              "There is no reliable single tell; accuracy from demeanor is only slightly above chance.",
              "Liars always touch their face.",
              "Eye contact is a scientifically validated lie test."
            ],
            answer: 1,
            explain: "Behavioral cues overlap heavily between truthful and deceptive people. Evidence and account analysis are more defensible than demeanor judgments."
          },
          {
            q: "How should statement analysis be used?",
            options: [
              "As proof of guilt in a report.",
              "As a set of investigative leads to guide follow-up questions and evidence checks.",
              "To replace the need for documents.",
              "To determine the sentence."
            ],
            answer: 1,
            explain: "Content analysis is not a lie detector. It helps identify areas to clarify, then you verify with evidence."
          }
        ]
      },
      {
        id: "corporate-interviews",
        title: "Corporate & Employment Interviews",
        minutes: 20,
        level: "Core",
        objectives: [
          "Explain Upjohn warnings and Weingarten rights in plain terms.",
          "Conduct a voluntary, documented workplace interview.",
          "Avoid promises, threats, and role confusion."
        ],
        sections: [
          { type: "p", text: "Workplace investigations involve a three-way tension: the employer's duty to investigate, the employee's rights and livelihood, and the legal risk of mishandling the process. Investigators usually work at the direction of counsel or HR, and must understand whose authority they are exercising." },
          { type: "h", text: "Who is the client?" },
          { type: "p", text: "If retained by a company or its counsel, the client is the company, not the employee. Say so. Employees often assume the investigator is neutral or on their side; clarity up front is fair and protects the process." },
          { type: "h", text: "Upjohn warnings" },
          { type: "p", text: "When counsel directs an investigation, interviews of employees may be covered by the company's attorney-client privilege. An Upjohn warning tells the employee: the interview is for the company; the company's counsel represents the company, not you; the conversation may be privileged and the company may decide whether to share it; you may be asked to keep it confidential. Investigators should deliver the warning only as counsel instructs, and document that it was given." },
          { type: "h", text: "Weingarten rights" },
          { type: "p", text: "In unionized workplaces in the U.S., an employee may have the right to union representation in an investigatory interview that the employee reasonably believes could lead to discipline. The employee must request it. The interviewer may grant the request, end the interview, or conduct it without the employee's answers. Never retaliate for the request. Rules differ for non-union employees and outside the U.S." },
          { type: "h", text: "Conducting the interview" },
          { type: "checklist", items: [
            "Confirm the mandate, scope, and what you can disclose with counsel/HR.",
            "Plan the sequence and preserve documents before interviews.",
            "Explain your role, purpose, voluntariness, and whether discipline is possible.",
            "Give the Upjohn warning where directed.",
            "Ask for the employee's account first; then use documents to reconcile.",
            "No promises of leniency, no threats, no pretending to be an attorney or police.",
            "Allow breaks; end if the employee is ill, intoxicated, or too distressed.",
            "Document start/end time, attendees, warnings, breaks, documents shown, and key statements verbatim where possible.",
            "Provide the report to the client/counsel only; do not share it with the employee unless instructed."
          ] },
          { type: "callout", variant: "legal", title: "The company decides discipline", text: "An investigator gathers facts. Employment decisions belong to the employer and its counsel. Avoid statements like 'this will get you fired' or 'if you explain, I'll make it go away'. Both are legally dangerous and ethically wrong." },
          { type: "h", text: "Sensitive matters" },
          { type: "p", text: "Harassment, discrimination, whistleblowing, and retaliation cases require neutrality, confidentiality to the extent possible, and awareness that the person reporting may be at risk of retaliation. Never discourage a complaint or imply the reporter will face consequences. Document the employer's response, not just the allegations." }
        ],
        quiz: [
          {
            q: "What is the purpose of an Upjohn warning?",
            options: [
              "To warn the employee that the building is unsafe.",
              "To clarify that the interview is for the company, that company counsel does not represent the employee, and that privilege belongs to the company.",
              "To force the employee to answer questions.",
              "To inform the employee they are under arrest."
            ],
            answer: 1,
            explain: "It addresses the conflict of interest between the company and the employee and the privileged nature of counsel-directed investigations."
          },
          {
            q: "In a unionized U.S. workplace, Weingarten rights generally concern:",
            options: [
              "The right to refuse all interviews.",
              "The right to request union representation at an investigatory interview the employee reasonably believes could lead to discipline.",
              "The right to have an attorney present in every meeting.",
              "The right to record the interview secretly."
            ],
            answer: 1,
            explain: "The employee must request representation. The employer may grant it, end the interview, or proceed without the employee's answers."
          },
          {
            q: "Which statement by an interviewer is improper?",
            options: [
              "This interview is voluntary and you may take a break.",
              "I work for the company's counsel and represent the company, not you.",
              "If you explain what happened, I will make sure you are not disciplined.",
              "I am going to show you some documents and ask for your response."
            ],
            answer: 2,
            explain: "Promising leniency exceeds the investigator's authority and can invalidate the process. The investigator gathers facts; the employer decides discipline."
          }
        ]
      }
    ]
  },

  {
    id: "research",
    title: "Research & Records",
    icon: "📚",
    blurb: "Public records, court files, corporate and property data, skip tracing, and professional databases.",
    lessons: [
      {
        id: "public-and-court-records",
        title: "Public & Court Records",
        minutes: 22,
        level: "Core",
        objectives: [
          "Use freedom-of-information and public records procedures correctly.",
          "Read a court docket and identify the filings that matter.",
          "Know which court records exist and which are sealed or restricted."
        ],
        sections: [
          { type: "p", text: "Records research is often the cheapest, most credible part of a case. A deed, a judgment, or an annual report can be stronger than hours of surveillance, and it can direct your field work." },
          { type: "h", text: "What counts as public"},
          { type: "p", text: "Federal agencies are subject to FOIA; states have their own public records acts; local agencies have procedures and fee schedules. Not everything is public: exemptions commonly cover personal privacy, ongoing investigations, medical information, personnel files, sealed court records, and protected tax data. The custodian, not you, decides what is released, and you can appeal a denial." },
          { type: "h", text: "Making a request that works"},
          { type: "ol", items: [
            "Identify the exact agency, office, and custodian.",
            "Be specific about the records (names, dates, case numbers, record series).",
            "Ask in writing, with a fee limit and preferred format.",
            "Track the statutory response deadline and follow up politely.",
            "Narrow or negotiate if the agency says the request is too broad.",
            "Appeal or seek counsel if improperly denied."
          ] },
          { type: "h", text: "Court records" },
          { type: "ul", items: [
            "<strong>Federal:</strong> PACER for dockets and filings, with fees; bankruptcy courts have their own systems.",
            "<strong>State:</strong> many courts have online portals, though they differ by county and state; some require in-person visits or forms.",
            "<strong>Criminal:</strong> cases, charges, dispositions, sentences. Expunged or sealed records may not appear, which is legally significant.",
            "<strong>Civil:</strong> complaints, motions, depositions, judgments, settlements (sometimes sealed).",
            "<strong>Family:</strong> often restricted; access depends on statute and judicial discretion.",
            "<strong>Probate:</strong> estates, heirs, wills, administrators, and asset inventories.",
            "<strong>Bankruptcy:</strong> schedules list assets, liabilities, income, and sometimes hidden-asset clues.",
            "<strong>Appeals:</strong> briefs and opinions with detailed factual records."
          ] },
          { type: "h", text: "Reading a docket"},
          { type: "p", text: "The docket is the case's table of contents. Note the parties, attorneys, claims, key motions, orders, judgments, and any discovery disputes. The complaint gives you the allegations; the answer gives you the defenses; motions and briefs often contain rich factual detail and exhibits. Check the register of actions for related cases (same parties, different spellings, prior bankruptcies)." },
          { type: "callout", variant: "tip", title: "Search names several ways", text: "Use full name, surname alone, common misspellings, maiden and married names, and business names. Records are only as good as the clerk's data entry. Compare DOB, address, and party names before attributing a record to your subject." },
          { type: "callout", variant: "warning", title: "Sealed does not mean nonexistent", text: "If a record appears unavailable, the docket may show a sealing order. Do not attempt to circumvent it. Note the finding and consult counsel about lawful access." }
        ],
        quiz: [
          {
            q: "Which is most likely to make a public records request succeed?",
            options: [
              "Asking for 'everything you have' about a person.",
              "Identifying the agency, exact records, names, dates, and a fee limit.",
              "Sending it to the police chief instead of the records custodian.",
              "Demanding immediate release by phone."
            ],
            answer: 1,
            explain: "Custodians process specific requests best. Overbroad requests get denied, delayed, or billed heavily."
          },
          {
            q: "What can a bankruptcy filing reveal to an investigator?",
            options: [
              "Nothing; bankruptcy records are always sealed.",
              "Schedules of assets, liabilities, income, and transactions that may indicate hidden assets.",
              "Only the debtor's attorney's phone number.",
              "The debtor's medical records."
            ],
            answer: 1,
            explain: "Bankruptcy schedules are detailed financial disclosures filed under penalty of perjury and are often a goldmine for asset and fraud work."
          },
          {
            q: "A defendant appears with a criminal record under a nearly identical name. What must you do before using it?",
            options: [
              "Use it; close enough.",
              "Verify identifiers such as DOB, address, and case details to rule out a different person.",
              "Delete it from the report.",
              "Call the subject to ask if it is theirs."
            ],
            answer: 1,
            explain: "Misattribution is a serious accuracy and fairness problem, and can violate FCRA. Match multiple identifiers before reporting a record."
          }
        ]
      },
      {
        id: "business-property-financial",
        title: "Business, Property & Financial Records",
        minutes: 20,
        level: "Core",
        objectives: [
          "Trace a person or company through Secretary of State and property records.",
          "Identify liens, judgments, and bankruptcy indicators.",
          "Build a lawful asset picture without crossing into prohibited access."
        ],
        sections: [
          { type: "p", text: "Corporate and property records reveal relationships, money, and motive. They are public, cheap, and hard to dispute. Learn to read them as a network, not isolated documents." },
          { type: "h", text: "Business entity records" },
          { type: "ul", items: [
            "Secretary of State registration: entity name, ID, status, formation date, registered agent, officers, members, managers.",
            "Annual reports: addresses, principals, and sometimes financial details for certain entity types.",
            "Foreign or assumed name registrations: 'doing business as' connections.",
            "Professional and occupational licenses: doctors, contractors, real estate, security, private investigation.",
            "Liquor, cannabis, gaming, and other regulated licenses.",
            "Nonprofit filings: IRS Form 990 reveals revenue, officers, and related entities.",
            "Regulatory filings (SEC, banking, utilities) for public or regulated companies."
          ] },
          { type: "h", text: "Property records" },
          { type: "table", head: ["Record", "Where", "What it tells you"], rows: [
            ["Deed / title", "County recorder or register", "Ownership, purchase date, price (sometimes), grantor/grantee"],
            ["Mortgage / deed of trust", "Recorder", "Lender, date, amount borrowed, possible refinance"],
            ["Lien", "Recorder / Secretary of State", "Judgments, tax liens, mechanics liens, HOA liens"],
            ["Property tax", "Assessor / treasurer", "Owner of record, assessed value, tax status, mailing address"],
            ["UCC financing statement", "Secretary of State", "Secured interests in business assets, vehicles, equipment"],
            ["Eviction / foreclosure", "Court / recorder", "Distress, notices, parties"],
            ["Probate / estate", "Court", "Heirs, assets, real property transfers"],
            ["Permits", "Local building department", "Work done, contractors, addresses"]
          ] },
          { type: "h", text: "Judgments, liens, and bankruptcy"},
          { type: "p", text: "A civil judgment creates a public record that can become a lien on property. Bankruptcy lists debts, assets, and transfers. Tax liens come from federal, state, and local authorities. Together they show financial pressure, potential motive, and assets available for collection. Note satisfactions and releases; stale entries need current verification." },
          { type: "h", text: "Building an asset picture"},
          { type: "ol", items: [
            "Start with the name and known addresses; standardize variations.",
            "Search property by owner name and by address (the property may be held in an entity).",
            "Identify entities connected to the person and search those entities' property, UCC, and licenses.",
            "Check relatives and associates' addresses cautiously; shared property may be relevant but privacy still matters.",
            "Look at vehicles via lawful DMV purposes, boats, aircraft registries, and professional licenses.",
            "Note what is missing as well as what is present: transfers to relatives, recent refinancing, sudden entity formation.",
            "Document every search with source, date, and result."
          ] },
          { type: "callout", variant: "legal", title: "Stay out of the bank account", text: "Public records and lawful discovery are fair. Accessing bank accounts, credit reports without permissible purpose, or financial data through pretexting is not. When you need actual financial records, work through counsel, subpoenas, authorizations, or the court." },
          { type: "callout", variant: "tip", title: "The timeline tells the story", text: "Entity formed weeks before the judgment. House transferred to a relative the day after the lawsuit was served. UCC filing by a lender just before bankruptcy. Dates turn a pile of documents into a narrative." }
        ],
        quiz: [
          {
            q: "Where would you look first to find the officers of a limited liability company?",
            options: [
              "The county property recorder.",
              "The Secretary of State business entity database.",
              "The local police department.",
              "The subject's bank."
            ],
            answer: 1,
            explain: "The Secretary of State maintains entity registration, principals, registered agents, and annual report information."
          },
          {
            q: "A judgment lien appears against a subject's property. What should you verify before reporting it as current?",
            options: [
              "Nothing; liens never expire.",
              "Whether it has been satisfied, released, expired, or appealed, using current records.",
              "Whether the subject has a social media account.",
              "Whether the subject drives a nice car."
            ],
            answer: 1,
            explain: "Old records persist after satisfaction or release. Current status matters for accuracy."
          },
          {
            q: "Which approach to obtaining bank records is lawful?",
            options: [
              "Calling the bank and impersonating the account holder.",
              "Through the account holder's authorization, a subpoena, or court process.",
              "Paying a bank employee for a printout.",
              "Guessing the online banking password."
            ],
            answer: 1,
            explain: "Financial records require legal process or consent. Pretexting, bribery, and unauthorized access are crimes."
          }
        ]
      },
      {
        id: "skip-tracing",
        title: "Skip Tracing & Locates",
        minutes: 20,
        level: "Core",
        objectives: [
          "Build a locate plan from minimal identifiers.",
          "Use records and human sources in a lawful progression.",
          "Document sources and avoid prohibited pretexts."
        ],
        sections: [
          { type: "p", text: "Skip tracing is locating a person or asset. It rewards systematic thinking, record fluency, and patience more than any single database." },
          { type: "h", text: "Start with what you have" },
          { type: "ul", items: [
            "Full legal name and known aliases, maiden/married names, misspellings.",
            "Date of birth, last known address, phone, email, employer, vehicle.",
            "Relatives, associates, ex-spouses, children's schools (careful with minors).",
            "Court case numbers, liens, judgments, bankruptcy, criminal records.",
            "Old documents: leases, applications, checks, letters, email headers, photos with geolocation."
          ] },
          { type: "h", text: "A lawful progression" },
          { type: "ol", items: [
            "Organize and standardize all identifiers; create a timeline of known addresses and jobs.",
            "Search court and property records for the last address and related entities.",
            "Search Secretary of State, licenses, and professional registries.",
            "Use permitted databases for address history, phone, associates, and employment (with proper purpose and authorization).",
            "Check social media and public web presence; preserve relevant findings.",
            "Contact references, employers, or neighbors truthfully when appropriate; never impersonate or misrepresent the purpose.",
            "Try USPS forwarding/mail clues, voter registration where public, obituaries, and school alumni sources.",
            "Use DMV records only for a permissible purpose under DPPA, following state procedure.",
            "Conduct a final field verification: knock, observe, confirm identity, and document.",
            "If the person is intentionally hiding (domestic violence, witness protection, celebrity), reassess: safety and legal limits may override the client's goal."
          ] },
          { type: "h", text: "Common name problems" },
          { type: "p", text: "When the name is common, combine identifiers: DOB year, middle initial, prior addresses, relatives, employer, and vehicle. Never report a locate based on a name alone. For very hidden subjects, look for the people and institutions they cannot easily abandon: family ties, medical needs, children, licenses, and old debts." },
          { type: "h", text: "Ethics and limits" },
          { type: "callout", variant: "warning", title: "Locating can be dangerous", text: "If the subject may be violent, if the case involves domestic abuse, a protective order, or a vulnerable person, the safest deliverable may be to report to counsel or law enforcement rather than a client who may confront the subject. Consider the risk you may create by locating someone." },
          { type: "ul", items: [
            "No impersonating police, government, or the subject.",
            "No pretexting utilities, banks, or phone companies for records.",
            "No unauthorized credit pulls.",
            "No contacting friends/family under false pretenses or with pressure.",
            "No stalking or repeated unwanted contact.",
            "Respect do-not-contact requests and protective orders."
          ] }
        ],
        quiz: [
          {
            q: "What is the most important safeguard when a subject has a common name?",
            options: [
              "Pick the first search result.",
              "Corroborate with multiple identifiers such as DOB, prior addresses, relatives, and employer.",
              "Ask the client which one they think it is.",
              "Assume all same-name records belong to the subject."
            ],
            answer: 1,
            explain: "Name-only matching causes misidentification. Independent identifiers and source triangulation are essential."
          },
          {
            q: "Which locate source is generally prohibited without a proper legal process?",
            options: [
              "Public court records.",
              "Bank records obtained by pretending to be the customer.",
              "Social media posts.",
              "Secretary of State filings."
            ],
            answer: 1,
            explain: "Pretexting financial institutions is prohibited. Court records, public filings, and public posts are different."
          },
          {
            q: "When might an investigator decline to deliver a locate to the client?",
            options: [
              "When the client has not paid yet.",
              "When there is a serious risk of violence or abuse and the client's purpose is unsafe or unlawful.",
              "When the subject is over 50.",
              "When the locate took too long."
            ],
            answer: 1,
            explain: "Safety and legal risk matter more than completing the task. In domestic violence or protective-order situations, deliverable and reporting decisions must be made carefully, often with counsel."
          }
        ]
      },
      {
        id: "professional-databases",
        title: "Professional Databases & Data Sources",
        minutes: 16,
        level: "Core",
        objectives: [
          "Explain what commercial investigative databases aggregate.",
          "Apply permissible-purpose and audit-trail discipline.",
          "Triangulate data rather than trusting a single source."
        ],
        sections: [
          { type: "p", text: "Professional databases such as LexisNexis (including Accurint), TLO/TransUnion, IRB, and similar providers aggregate public records, utility data, phone data, and proprietary sources. They are powerful accelerators, not truth machines." },
          { type: "h", text: "What they are good at" },
          { type: "ul", items: [
            "Address history, name variations, and possible associates.",
            "Phone numbers and email associations (coverage varies).",
            "Business affiliations and property snapshots.",
            "Court and lien summaries, with links to original sources.",
            "Finding leads for a locate or asset search."
          ] },
          { type: "h", text: "What they get wrong" },
          { type: "ul", items: [
            "Stale addresses and disconnected numbers.",
            "Mixed records for common names.",
            "Source errors repeated across aggregators.",
            "Missing recent court activity or unfiled records.",
            "Inconsistent DOB matching."
          ] },
          { type: "h", text: "Professional discipline" },
          { type: "checklist", items: [
            "Confirm you have a permissible purpose and, where required, the client's authorization.",
            "Record the query, date, purpose, case number, and results.",
            "Never query for personal curiosity, a friend, or an unassigned case.",
            "Verify any critical hit against the original source record.",
            "Combine at least two independent sources before reporting a locate or association.",
            "Check the provider's terms and your license obligations on data use and retention.",
            "Keep database credentials personal and secure; shared credentials are an audit and legal risk."
          ] },
          { type: "callout", variant: "legal", title: "Audit trails are real", text: "Data providers log every query and can be compelled to produce those logs. Misuse under false pretenses can bring FCRA, DPPA, or other statutory penalties plus termination from the platform. Treat every query as if it will be read in court, because it can be." },
          { type: "h", text: "Free and low-cost sources" },
          { type: "p", text: "Court portals, Secretary of State sites, county recorders, assessors, licensing boards, SEC EDGAR, IRS nonprofit filings, PACER, news archives, and properly used social media often provide the strongest sourcing at little cost. Paid databases are best used to generate leads that you then verify for free." }
        ],
        quiz: [
          {
            q: "Which is the best use of a commercial people-search database?",
            options: [
              "As final proof of a person's address.",
              "As a lead generator whose results are verified against original sources.",
              "To check on neighbors for fun.",
              "To replace court records entirely."
            ],
            answer: 1,
            explain: "Aggregators are convenient but error-prone and stale. Critical facts need verification from primary sources."
          },
          {
            q: "Why do data providers maintain query logs?",
            options: [
              "To charge by the letter.",
              "For auditing, compliance, and accountability when data is misused.",
              "To improve their website design.",
              "Because logs are public records."
            ],
            answer: 1,
            explain: "Audit trails let providers and regulators detect impermissible use, which is a major reason investigators must document purpose."
          },
          {
            q: "A database shows a subject at an address that a county deed search contradicts. What do you do?",
            options: [
              "Trust the database; it aggregates more sources.",
              "Trust the deed; databases are always wrong.",
              "Note both, verify with a current source such as the assessor or a field check, and report the discrepancy.",
              "Report both without investigation."
            ],
            answer: 2,
            explain: "Discrepancies are common. Resolve with primary, current sources and document the process and result."
          }
        ]
      }
    ]
  },

  {
    id: "background",
    title: "Background & Due Diligence",
    icon: "🧾",
    blurb: "Employment and tenant screening, corporate due diligence, and asset searches done to legal and ethical standards.",
    lessons: [
      {
        id: "employment-screening",
        title: "Pre-Employment Background Checks",
        minutes: 20,
        level: "Core",
        objectives: [
          "Walk through the FCRA disclosure, authorization, and adverse-action workflow.",
          "Verify identity and match records accurately.",
          "Recognize state and federal restrictions on criminal-history and credit checks."
        ],
        sections: [
          { type: "p", text: "Employment screening is one of the most regulated areas of investigative work. Mistakes here carry statutory damages, class actions, and real harm to applicants. Follow the process exactly, and work only under a compliant consumer reporting agency structure." },
          { type: "h", text: "The FCRA workflow" },
          { type: "ol", items: [
            "<strong>Standalone disclosure:</strong> a clear, written disclosure that a consumer report may be obtained for employment purposes, in a document consisting solely of the disclosure (with limited exceptions).",
            "<strong>Authorization:</strong> the applicant's signed permission.",
            "<strong>Report preparation:</strong> accurate, current, and compliant with applicable state limits and reporting restrictions.",
            "<strong>Pre-adverse action:</strong> if information may lead to rejection, provide a copy of the report and the FCRA summary of rights, plus a reasonable waiting period (commonly five business days).",
            "<strong>Dispute window:</strong> the applicant may dispute inaccuracies.",
            "<strong>Final adverse action:</strong> notice with contact information for the CRA and a statement of rights.",
            "<strong>Recordkeeping:</strong> retain documentation per FCRA and state requirements."
          ] },
          { type: "h", text: "Typical components" },
          { type: "table", head: ["Check", "Source", "Notes"], rows: [
            ["Identity", "Government-issued ID / SSN trace", "Verify match; do not rely on SSN alone"],
            ["Criminal history", "Court records, county/statewide/federal", "Match DOB and other identifiers; 7-year and state limits vary"],
            ["Sex offender registry", "State/national public registry", "Public and name-based; verify"],
            ["Employment verification", "Employer/HR", "Dates, title; references may be limited"],
            ["Education verification", "Registrar or clearinghouse", "Degree, dates; beware diploma mills"],
            ["Professional licenses", "State/federal boards", "Often dispositive for regulated roles"],
            ["Driving record", "DMV under DPPA", "Permissible purpose and state form required"],
            ["Credit report", "CRA", "Only if job-related; many states restrict"],
            ["Sanctions / watch lists", "OFAC, other government lists", "Exact-name false positives common"],
            ["Drug screen", "Certified lab", "Separate legal and procedural framework"]
          ] },
          { type: "h", text: "Accuracy and fairness" },
          { type: "ul", items: [
            "Match name plus DOB plus address or case identifier before attributing a criminal record.",
            "Dismissals, pending cases, expunged records, and cases not resulting in conviction are treated differently; follow the rules of your jurisdiction and CRA policy.",
            "EEOC guidance warns that blanket criminal-record exclusions may have a disparate impact; employers should assess job-relatedness and individualized circumstances.",
            "Ban-the-box laws delay criminal inquiries; salary-history and credit-check bans vary by state and city.",
            "Tenant and employment reports have different rules; keep them separate."
          ] },
          { type: "callout", variant: "legal", title: "The investigator is not the employer", text: "Clarify roles in writing. The employer makes the decision and must handle disclosures/adverse action unless your CRA contract says otherwise. Never tell an employer to reject someone based on a record you have not verified." }
        ],
        quiz: [
          {
            q: "Under FCRA, what generally must happen before an employer takes adverse action based on a background report?",
            options: [
              "Nothing, if the record is criminal.",
              "A pre-adverse-action notice with a copy of the report and summary of rights, followed by a reasonable waiting period.",
              "The applicant must pay for the report.",
              "The employer must call the police."
            ],
            answer: 1,
            explain: "The pre-adverse notice and waiting period give the applicant a chance to dispute inaccurate information before the final decision."
          },
          {
            q: "Which practice best prevents misattributing a criminal record?",
            options: [
              "Matching on first and last name.",
              "Matching on name plus DOB plus address or case identifiers, and verifying the record.",
              "Using the first search result.",
              "Asking the applicant if they ever committed a crime."
            ],
            answer: 1,
            explain: "Common names produce false matches. Multiple identifiers plus source verification are essential."
          },
          {
            q: "Why might credit checks be restricted in employment screening?",
            options: [
              "Credit reports are never accurate.",
              "Many jurisdictions limit or ban them, and they must be job-related under policy and law.",
              "They are only available to police.",
              "Employers cannot obtain them under any circumstance."
            ],
            answer: 1,
            explain: "Credit checks are regulated by FCRA and increasingly restricted by state and local law, and should be tied to a legitimate job requirement."
          }
        ]
      },
      {
        id: "tenant-and-vendor",
        title: "Tenant & Vendor Screening",
        minutes: 15,
        level: "Core",
        objectives: [
          "Apply FCRA and fair housing principles to rental screening.",
          "Design a consistent, documented tenant review process.",
          "Assess vendors and business partners proportionally."
        ],
        sections: [
          { type: "p", text: "Screening is a decision-support role. You gather verified information; the landlord or business makes the decision under a consistent, documented policy." },
          { type: "h", text: "Tenant screening" },
          { type: "p", text: "In the U.S., tenant reports are consumer reports under FCRA. Landlords need written authorization and must follow adverse-action procedures. Fair housing law prohibits discrimination based on protected characteristics, and many jurisdictions restrict criminal-history screening or require individualized assessments. Use the same written criteria for every applicant and document each decision." },
          { type: "ul", items: [
            "Identity and income verification (pay stubs, employment, benefits, bank statements as permitted).",
            "Prior rental history and landlord references (verify independently).",
            "Credit and eviction records through a compliant CRA.",
            "Criminal records, if permitted, with individualized assessment and state-law limits.",
            "Pet and occupancy policies applied consistently.",
            "Avoid requesting unnecessary medical or family information."
          ] },
          { type: "h", text: "Vendor and business-partner screening" },
          { type: "p", text: "Proportionality rules: a new cleaning contract needs basic verification; a strategic supplier or joint-venture partner needs deeper due diligence. Check entity status, ownership, litigation, liens, sanctions, adverse media, insurance, and references. Document sources and dates; small businesses may legitimately lack a long online trail." },
          { type: "callout", variant: "tip", title: "Consistency is the defense", text: "Written criteria, applied equally, with records of what you reviewed and why, protects the client and the applicant. Ad hoc decisions are where discrimination claims live." }
        ],
        quiz: [
          {
            q: "Why should a landlord use the same written criteria for every tenant applicant?",
            options: [
              "To make the process slower.",
              "To ensure fair treatment and reduce discrimination claims, while documenting decisions.",
              "Because fair housing law only applies to credit checks.",
              "To avoid returning applications."
            ],
            answer: 1,
            explain: "Consistent criteria and documentation show that decisions were based on legitimate factors rather than protected characteristics."
          },
          {
            q: "Tenant reports under FCRA require:",
            options: [
              "No authorization if the landlord asks verbally.",
              "Written authorization and adherence to adverse-action procedures.",
              "A police warrant.",
              "Publication in a newspaper."
            ],
            answer: 1,
            explain: "Tenant reports are consumer reports, so authorization, disclosure, and adverse-action rules apply."
          }
        ]
      },
      {
        id: "due-diligence-and-assets",
        title: "Corporate Due Diligence & Asset Searches",
        minutes: 20,
        level: "Core",
        objectives: [
          "Structure a due-diligence inquiry around risk.",
          "Use public and premium sources to profile a company or principal.",
          "Conduct an asset search within lawful limits and report it clearly."
        ],
        sections: [
          { type: "h", text: "Due diligence: questions that matter" },
          { type: "ul", items: [
            "Is the entity real, active, and who actually controls it?",
            "Any litigation, judgments, liens, bankruptcy, or regulatory action?",
            "Are principals connected to failed companies, sanctions, or adverse media?",
            "Does the business have the licenses, insurance, and facilities it claims?",
            "Are there red flags in ownership structure: nominee officers, offshore layers, rapid address changes?",
            "Reputation: references, news, complaints, industry standing."
          ] },
          { type: "h", text: "A due-diligence work plan" },
          { type: "table", head: ["Area", "Sources", "Deliverable"], rows: [
            ["Corporate identity", "Secretary of State, SEC, company registry", "Entity chart, status, officers, history"],
            ["Ownership & control", "Filings, UCC, property, related entities", "Principal map, possible nominees"],
            ["Litigation", "Federal/state dockets, PACER", "Case summary, outcomes, pending risk"],
            ["Financial distress", "Liens, judgments, bankruptcy, tax records", "Risk indicators"],
            ["Reputation", "News, sanctions lists, adverse media, complaints", "Sourced findings with mitigation"],
            ["Operations", "Licenses, permits, websites, site visit", "Claim vs. observable reality"],
            ["References", "Customers, suppliers, former employees", "Corroboration and themes"]
          ] },
          { type: "h", text: "Asset searches"},
          { type: "p", text: "Clients seek assets for judgment collection, divorce, fraud recovery, or pre-litigation strategy. The best time to identify assets is often before they disappear. Public records can reveal real estate, vehicles, businesses, licenses, judgments, and intellectual property. Discovery and subpoenas can reach financial records the investigator cannot lawfully obtain on their own." },
          { type: "ul", items: [
            "Real property, mortgages, liens, tax records, and recent transfers.",
            "Business interests, UCC filings, professional licenses, and corporate roles.",
            "Vehicles, vessels, and aircraft through lawful registries.",
            "Bankruptcy schedules and litigation filings that disclose income and holdings.",
            "Publicly posted lifestyle evidence used cautiously; it is corroboration, not bank records.",
            "Social and family connections that suggest hidden ownership, always verified and reported neutrally."
          ] },
          { type: "callout", variant: "legal", title: "Asset search vs. financial surveillance", text: "You may lawfully search public records. You may not pull bank records, run unauthorized credit checks, or pretext to obtain account information. When the client needs actual balances, the route is counsel, discovery, subpoena, or a court order." },
          { type: "h", text: "Reporting"},
          { type: "p", text: "Separate verified findings from leads. Give each finding a source and date. Show negative searches too. State limits: 'No state court judgment was located in the counties searched; federal records were not available without PACER fees at this time.' A careful report is more useful than a dramatic one." }
        ],
        quiz: [
          {
            q: "Which is a legitimate public-records source for an asset search?",
            options: [
              "A bank account balance obtained by pretext",
              "County property and UCC filings",
              "A hacked email inbox",
              "A credit report pulled for personal curiosity"
            ],
            answer: 1,
            explain: "Property, lien, and UCC records are public. The others are unlawful or impermissible without proper authority."
          },
          {
            q: "In corporate due diligence, which red flag deserves attention?",
            options: [
              "The company has a website and a bank account.",
              "The company's principals include nominee officers connected to dissolved entities and recent address changes.",
              "The company has employees.",
              "The company files annual reports."
            ],
            answer: 1,
            explain: "Nominee structures, failed related entities, and instability are classic indicators of risk that warrant deeper inquiry."
          },
          {
            q: "What is the best way to present a negative record search?",
            options: [
              "Omit it; it is not a finding.",
              "State the sources searched, identifiers used, dates, and that no matching record was located.",
              "Say the subject has a clean record.",
              "Speculate why records might be missing."
            ],
            answer: 1,
            explain: "Documented negative findings are valuable and honest. You cannot conclude that no records exist anywhere, only that none were found in the sources searched."
          }
        ]
      }
    ]
  },

  {
    id: "fraud",
    title: "Fraud & Corporate Investigations",
    icon: "💼",
    blurb: "Insurance claims, workers' compensation, internal misconduct, and financial fraud investigations.",
    lessons: [
      {
        id: "insurance-fraud",
        title: "Insurance Fraud Investigations",
        minutes: 20,
        level: "Core",
        objectives: [
          "Identify common fraud indicators by claim type.",
          "Work the claim from assignment through report.",
          "Stay within legal and ethical limits when the claimant is also a person with rights."
        ],
        sections: [
          { type: "p", text: "Insurers lose billions to exaggerated and fabricated claims. Special investigation units (SIUs) use investigators to verify facts, document activity, and assess indicators. Your product is a factual file, not a verdict: the carrier and its counsel decide what to do." },
          { type: "h", text: "Common claim types" },
          { type: "table", head: ["Claim type", "Investigator focus", "Red flags"], rows: [
            ["Workers' comp", "AOE/COE, activity level, recovery claims", "Inconsistent activity, changing story, long disability with observed capability"],
            ["Auto injury", "Accident consistency, injury claims, prior claims", "Staged accident patterns, exaggerated injury, treatment mills"],
            ["Slip and fall", "Liability, notice, prior condition, surveillance", "Vague mechanism, prior claims, suspicious timing"],
            ["Property fire", "Origin, ownership, financial motive, prior claims", "Financial distress, recent policy increases, missing contents, multiple claims"],
            ["Disability", "Activity, income, treating restrictions", "Working while claiming total disability, undeclared income"],
            ["Medical/health", "Provider patterns, billing anomalies", "Upcoding, phantom services, patient recruiting"]
          ] },
          { type: "h", text: "The SIU workflow" },
          { type: "ol", items: [
            "Review the assignment, policy, claim file, and prior activity.",
            "Clarify the specific question with the adjuster: what decision does this investigation inform?",
            "Plan records work first: licenses, employment, social media, court records, prior claims.",
            "Conduct lawful surveillance targeted at the claim and the person's restrictions.",
            "Take statements where appropriate, with the claimant's consent and jurisdiction's rules.",
            "Document everything: logs, video, exhibits, source records, negative findings.",
            "Report facts and indicators; avoid declaring fraud unless the evidence and the client's instructions support that language.",
            "Preserve originals; be prepared to testify."
          ] },
          { type: "h", text: "Legal and ethical guardrails" },
          { type: "ul", items: [
            "Do not trespass on the claimant's property or peer into windows.",
            "Do not harass, confront, or follow in ways that frighten the claimant or family.",
            "Respect recording consent rules and public-space limits.",
            "Medical records only through authorization or legal process.",
            "Do not communicate with a represented claimant through their attorney? Direct contact may be restricted in litigation; follow counsel's directions.",
            "Do not misrepresent yourself as police or as an insurer employee with authority you lack.",
            "Discrimination against claimants based on protected characteristics is both unlawful and bad investigation."
          ] },
          { type: "callout", variant: "tip", title: "Context can explain 'suspicious' activity", text: "A claimant filmed lifting a child may still have a back injury with bending restrictions. Document what you saw, how long, under what conditions, and let the medical and claims professionals assess consistency. Conclusions are not your job." }
        ],
        quiz: [
          {
            q: "What is the investigator's primary deliverable in an insurance case?",
            options: [
              "A verdict of fraud.",
              "A well-documented factual file supporting the carrier's decision.",
              "A settlement amount.",
              "A criminal charge."
            ],
            answer: 1,
            explain: "The carrier and counsel decide the outcome. The investigator provides accurate facts, exhibits, and context."
          },
          {
            q: "Which surveillance practice is acceptable?",
            options: [
              "Entering a fenced yard for a better angle.",
              "Filming from a public street or other lawful vantage point.",
              "Recording a private phone call without consent.",
              "Following the claimant's children to school to pressure them."
            ],
            answer: 1,
            explain: "Lawful public observation respects privacy and keeps evidence usable. The others risk crimes, exclusion, and reputational harm."
          },
          {
            q: "Why should an investigator avoid declaring a claimant fraudulent based on one video clip?",
            options: [
              "Because video is never admissible.",
              "Because context, duration, medical restrictions, and alternative explanations need professional assessment.",
              "Because only police can watch video.",
              "Because fraud does not exist."
            ],
            answer: 1,
            explain: "A clip can be misleading without context. The investigator documents; the medical and claims experts evaluate consistency with the claim."
          }
        ]
      },
      {
        id: "workers-comp",
        title: "Workers' Compensation Casework",
        minutes: 20,
        level: "Field",
        objectives: [
          "Explain AOE/COE and how investigators contribute.",
          "Plan targeted sub rosa surveillance around a claim.",
          "Handle medical records and disability claims within the legal framework."
        ],
        sections: [
          { type: "p", text: "Workers' compensation investigates whether an injury arose out of employment (AOE), occurred in the course of employment (COE), and what the claimant can actually do during recovery. Employers, carriers, and defense counsel hire investigators for activity checks, surveillance, and statements. Claimants' counsel may hire investigators too. Stay factual and stay lawful." },
          { type: "h", text: "AOE/COE basics" },
          { type: "ul", items: [
            "Arising out of employment: the injury is connected to the work conditions or duties.",
            "Course of employment: the injury occurred while the person was working, within time and place limits.",
            "The medical restrictions and disability rating drive benefits; surveillance addresses inconsistency with claimed limitations, not the existence of every ache.",
            "Investigators do not give medical opinions. Document activity and let qualified professionals compare it to restrictions."
          ] },
          { type: "h", text: "Planning surveillance around the claim" },
          { type: "checklist", items: [
            "Read the claim: injury date, body part, claimed restrictions, occupation, treatment schedule, litigation status.",
            "Know the claimant's normal schedule and addresses from lawful sources.",
            "Target likely high-activity times: weekends, moving days, yard work, recreation, children's events, second jobs.",
            "Check appointments and court dates where public, but do not interfere with medical care.",
            "Plan multiple days with varying times; one day can be unrepresentative.",
            "Set the camera to capture date/time and wide/medium/close context.",
            "Log hours, weather, distances, visibility, and gaps.",
            "Stop when you have sufficient evidence or when legal/safety limits arise."
          ] },
          { type: "h", text: "Sub rosa video" },
          { type: "p", text: "Sub rosa means covert surveillance, typically video, used to document claimant activity. Admissibility rules vary by jurisdiction and forum. Authenticity, chain of custody, time/date stamps, and continuity matter. Some jurisdictions restrict surveillance of the claimant's home or of medical appointments, or require disclosure at certain stages. Check the rules of the workers' compensation board and follow counsel's instructions." },
          { type: "h", text: "Activity checks and statements" },
          { type: "p", text: "An activity check is a shorter, targeted observation (e.g., verifying a claimant is not at a claimed light-duty worksite). Statements may be taken by the adjuster or investigator with the claimant's consent and, in litigation, through counsel. Never misrepresent your role, and never pressure a claimant who declines." },
          { type: "h", text: "Medical records" },
          { type: "ul", items: [
            "Obtain through the claimant's authorization or legal process such as a subpoena under the board's rules.",
            "In some jurisdictions, ex parte communications with treating physicians are restricted or prohibited; coordinate with counsel.",
            "Never deceive a provider or pay staff for records."
          ] },
          { type: "callout", variant: "legal", title: "Jurisdiction controls", text: "Workers' compensation is state-specific (and federal for certain employees). Surveillance limits, ex parte rules, sub rosa disclosure, and benefit structures vary. This lesson is a framework, not a substitute for your state's statute and the board's rules." },
          { type: "h", text: "Report standards" },
          { type: "p", text: "Deliver a chronology, context stills and clips, raw footage with proper naming, mileage, and conditions. Note negative observations. Do not editorialize about the claimant's character. A useful report answers: what did I observe, when, where, for how long, and how does it relate to the assigned question?" }
        ],
        quiz: [
          {
            q: "AOE/COE stands for:",
            options: [
              "Assessment of Employment/Cost of Evaluation",
              "Arising Out of Employment / Course of Employment",
              "Authority of Enforcement / Claim Ownership",
              "Adjuster's Office / Claims Examiner"
            ],
            answer: 1,
            explain: "These are the central coverage questions in workers' compensation: did the injury arise from the job and happen during it?"
          },
          {
            q: "What is the best surveillance plan for a workers' comp claim?",
            options: [
              "One hour on one day, filmed from a car directly in front of the house.",
              "Multiple days and times targeted to likely activity, from lawful vantage points, with detailed logs and context footage.",
              "Follow the claimant into their home and yard.",
              "Focus only on the claimant's family members."
            ],
            answer: 1,
            explain: "Representative sampling, lawful observation, and documentation produce evidence that can survive scrutiny."
          },
          {
            q: "How should an investigator obtain treating medical records?",
            options: [
              "By pretending to be a nurse on the phone.",
              "Through authorization or legally issued process, following the board's and counsel's rules.",
              "By reading them in a dumpster.",
              "By asking the claimant's neighbor."
            ],
            answer: 1,
            explain: "Authorization or subpoena is the lawful route. Deception or unauthorized access creates serious liability and can taint the case."
          }
        ]
      },
      {
        id: "internal-investigations",
        title: "Internal Corporate Investigations",
        minutes: 20,
        level: "Core",
        objectives: [
          "Run an internal inquiry under counsel's direction.",
          "Preserve documents and data before interviews.",
          "Produce a factual report that supports sound employment decisions."
        ],
        sections: [
          { type: "p", text: "Companies hire investigators when an allegation threatens money, safety, legal exposure, or culture: theft, harassment, conflicts of interest, expense fraud, data misuse, retaliation. The investigator's job is facts, fair process, and a report counsel can rely on." },
          { type: "h", text: "The mandate" },
          { type: "ul", items: [
            "Who retained you: the company, counsel, or HR? Who is the client for privilege purposes?",
            "What exactly is alleged, and what policy or law may be implicated?",
            "What is in scope (time period, people, locations) and out of scope?",
            "What decision will the report feed (discipline, termination, law enforcement referral, remediation)?",
            "Are there conflicts: prior relationships with the accused, the complainant, or the business unit?"
          ] },
          { type: "h", text: "Preservation first" },
          { type: "p", text: "Before interviews, preserve emails, chats, documents, access logs, financial records, and devices per counsel's instructions. Send a litigation hold where appropriate. Do not let the company delete 'irrelevant' material until counsel has reviewed it. Document who has custody of what." },
          { type: "h", text: "Investigation work plan" },
          { type: "ol", items: [
            "Read the complaint, policies, contracts, and relevant records.",
            "Map the people, systems, and money involved.",
            "Collect documents and data with hashes or custody records.",
            "Interview the complainant and neutral witnesses, then documents, then the subject (usually last).",
            "Give Upjohn warnings as directed; no promises or threats.",
            "Test credibility against corroboration: emails, badges, financial records, witness independence.",
            "Draft factual findings for counsel; keep opinions clearly labeled.",
            "Recommend only within your role (e.g., further steps, controls), not discipline."
          ] },
          { type: "h", text: "Fairness principles" },
          { type: "ul", items: [
            "Presume neither guilt nor innocence; investigate both inculpatory and exculpatory evidence.",
            "Treat the accused with dignity and confidentiality to the extent possible.",
            "Allow a meaningful opportunity to respond to the substance of allegations.",
            "Do not retaliate against complainants or witnesses; flag retaliation risk to the client.",
            "Avoid conflicts and the appearance of bias.",
            "Consider cultural, language, disability, and power dynamics.",
            "Do not become an advocate for termination or exoneration."
          ] },
          { type: "callout", variant: "tip", title: "The report a GC wants", text: "A clear scope, reliable sources, a chronology, findings tied to evidence, an assessment of credibility with reasons, unresolved questions, and preservation/custody notes. Keep it factual, attributable, and free of speculation about motives you cannot prove." }
        ],
        quiz: [
          {
            q: "Why preserve documents before conducting interviews?",
            options: [
              "To make the investigation longer.",
              "Because interviews can alert subjects and evidence may disappear, and legal preservation duties apply.",
              "Because documents are always more important than witnesses.",
              "To avoid reading anything."
            ],
            answer: 1,
            explain: "Spoliation can be catastrophic. Preservation protects the record and the client's legal position before anyone is tipped off."
          },
          {
            q: "In a counsel-directed internal investigation, the investigator should:",
            options: [
              "Promise the employee no discipline if they cooperate.",
              "Follow counsel's instructions on warnings, privilege, and scope, and document them.",
              "Decide whether the employee is fired.",
              "Share the report with the accused employee immediately."
            ],
            answer: 1,
            explain: "Counsel controls privilege and legal strategy. The investigator gathers facts within the mandate."
          },
          {
            q: "Which finding is most defensible in an internal report?",
            options: [
              "The manager is a bad person.",
              "Three independent badge records and two witnesses place the manager in the warehouse after hours on the dates in question.",
              "Everyone thinks the manager did it.",
              "The manager seemed nervous in the interview."
            ],
            answer: 1,
            explain: "Corroborated, specific, sourced facts are defensible. Character judgments and demeanor impressions are not."
          }
        ]
      },
      {
        id: "financial-fraud",
        title: "Financial Fraud & Misconduct",
        minutes: 20,
        level: "Core",
        objectives: [
          "Recognize common embezzlement and fraud red flags.",
          "Preserve and analyze financial records with a forensic mindset.",
          "Coordinate with forensic accountants, counsel, and law enforcement."
        ],
        sections: [
          { type: "p", text: "Financial fraud investigations blend document analysis, interviews, and asset tracing. Investigators often support a forensic accountant rather than perform the accounting themselves." },
          { type: "h", text: "Common schemes" },
          { type: "table", head: ["Scheme", "What it looks like", "Red flags"], rows: [
            ["Ghost employees", "Payroll paid to nonexistent people", "Duplicate bank accounts, no HR file, addresses matching an employee"],
            ["Vendor fraud", "Fictitious vendors or kickbacks", "New vendor near an employee's home, no competitive bids, vague invoices"],
            ["Expense fraud", "Inflated or fabricated reimbursements", "Duplicate receipts, round numbers, lifestyle mismatch, late submissions"],
            ["Check tampering", "Altered or forged checks", "Missing checks, unusual endorsements, sole control of check stock"],
            ["Skimming", "Cash stolen before deposit", "Deposit shortages, customer complaints, weak cash controls"],
            ["Payroll manipulation", "Fake hours or raises", "Unusual overtime, supervisor-only approvals, altered time records"],
            ["Financial statement fraud", "Inflated revenue or hidden liabilities", "Aggressive estimates, related-party deals, auditor turnover"]
          ] },
          { type: "h", text: "The fraud triangle and beyond" },
          { type: "p", text: "Pressure, opportunity, and rationalization remain useful interview and risk concepts, but they are not proof. Focus on evidence: who had access, what records show, what controls failed, and what the money trail reveals. Lifestyle evidence is corroborative at best and must be used carefully." },
          { type: "h", text: "Preservation and analysis" },
          { type: "checklist", items: [
            "Preserve original records, electronic data, emails, and system logs with hashes and custody records.",
            "Obtain user access lists, approval chains, and segregation-of-duties matrices.",
            "Reconstruct transactions in a spreadsheet from source documents, not summaries.",
            "Trace money to bank records through lawful process or the client's own records.",
            "Compare invoices, purchase orders, receiving records, and payments for three-way mismatches.",
            "Identify timing anomalies: payments before invoices, weekend entries, backdated approvals.",
            "Interview early neutral sources before the subject; coordinate timing with counsel.",
            "Engage a forensic accountant for complex quantification or expert testimony."
          ] },
          { type: "h", text: "Interviews in fraud matters" },
          { type: "p", text: "Usually done after documentary evidence is secure and with counsel's strategy. Non-confrontational, fact-based, allowing the person to explain. No threats of prosecution, promises of leniency, or physical detention. If the person asks to leave, let them leave. Document statements verbatim where possible." },
          { type: "h", text: "Outcomes" },
          { type: "ul", items: [
            "Employment action by the company (with HR and counsel).",
            "Civil recovery, restitution agreements, or insurance claims.",
            "Criminal referral to law enforcement or the prosecutor, with a well-organized evidence package.",
            "Control remediation: segregation of duties, approvals, audits, training.",
            "Whistleblower and retaliation protections must not be ignored."
          ] },
          { type: "callout", variant: "warning", title: "Recovering money vs. punishing someone", text: "Clients often want both. A rushed accusation can destroy recovery options and expose the company to defamation or wrongful-termination claims. Sequence matters: preserve, investigate, consult counsel, then decide." }
        ],
        quiz: [
          {
            q: "Which is a classic red flag for vendor fraud?",
            options: [
              "A long-established vendor with competitive bids.",
              "A new vendor with an address near an employee's home and vague invoices approved by the same employee.",
              "A vendor with a tax ID.",
              "An invoice that matches a purchase order."
            ],
            answer: 1,
            explain: "Collusion indicators include related addresses, lack of competition, and approvals concentrated in one person with unclear deliverables."
          },
          {
            q: "What is the investigator's best first move after an embezzlement allegation?",
            options: [
              "Confront the suspect immediately.",
              "Preserve records and data, notify counsel, and plan the investigation before interviews.",
              "Call the police before looking at documents.",
              "Post about it on social media."
            ],
            answer: 1,
            explain: "Evidence disappears fast. Preservation and a counsel-informed plan protect both the case and the client's legal position."
          },
          {
            q: "Which interview conduct is improper?",
            options: [
              "Using a non-confrontational tone.",
              "Threatening prosecution unless the person confesses.",
              "Allowing the person to explain documents.",
              "Documenting exact statements."
            ],
            answer: 1,
            explain: "Threats and promises can make a statement involuntary and unreliable, and create civil liability. Let the facts and lawful process do the work."
          }
        ]
      }
    ]
  }
);
