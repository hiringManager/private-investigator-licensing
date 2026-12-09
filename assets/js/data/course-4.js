/* PI Academy curriculum · Part 4
   Testimony & Court · Business Practice · Capstone */
window.PI_DATA = window.PI_DATA || [];
window.PI_DATA.push(
  {
    id: "testimony",
    title: "Testimony & Court",
    icon: "🏛️",
    blurb: "Depositions, trial testimony, and the expert-witness role.",
    lessons: [
      {
        id: "depositions-and-trial",
        title: "Depositions & Trial Testimony",
        minutes: 20,
        level: "Core",
        objectives: [
          "Prepare your file and yourself for a deposition.",
          "Answer questions accurately under direct and cross-examination.",
          "Avoid the common mistakes that damage credibility."
        ],
        sections: [
          { type: "p", text: "If your work matters, you may be deposed or called at trial. Preparation is not about memorizing a script; it is about knowing your file, your methods, and the limits of your knowledge." },
          { type: "h", text: "Before you testify" },
          { type: "checklist", items: [
            "Read your reports, notes, logs, and key exhibits; do not pretend to remember what you documented.",
            "Review the case chronology and the questions likely to be asked by both sides.",
            "Bring original notes and exhibits if the subpoena or rules require them; organize them.",
            "Coordinate with the retaining attorney about scope, privilege, and what to expect.",
            "Know your license details, training, and hours billed.",
            "Get a good night's sleep and arrive early."
          ] },
          { type: "h", text: "The deposition" },
          { type: "p", text: "A deposition is sworn out-of-court testimony recorded by a court reporter, often on video. Opposing counsel can ask broad questions, and objections are made by counsel while you usually still answer unless instructed otherwise. The purpose is to discover what you know and lock you into a version of events." },
          { type: "ul", items: [
            "Listen to the entire question before answering.",
            "Answer only what was asked; do not volunteer.",
            "Pause after the question, especially if counsel may object.",
            "Say 'I don't know' or 'I don't recall' when true; do not guess.",
            "If asked to estimate, label it as an estimate.",
            "Correct mistakes immediately; do not let an error stand.",
            "Do not argue with counsel or lose your temper.",
            "Ask for a document to be shown if the question references something you do not recall.",
            "Clarify questions that are confusing or compound.",
            "Remember that 'yes' or 'no' can be followed by a short clarification if the question deserves it."
          ] },
          { type: "h", text: "Trial testimony" },
          { type: "p", text: "At trial you may testify as a lay witness about what you did and observed, or as an expert if qualified and disclosed. Direct examination is usually friendly and narrative; cross-examination tests consistency, bias, and method. The jury watches how you handle pressure as much as what you say." },
          { type: "table", head: ["Mistake", "Better approach"], rows: [
            ["Guessing under pressure", "Say you don't know; explain what records you'd need"],
            ["Overclaiming certainty", "Use precise language: I observed, I estimated, the record shows"],
            ["Arguing with the examiner", "Stay calm, answer, let counsel object"],
            ["Long speeches", "Short, direct answers"],
            ["Hiding a mistake", "Correct it openly and early"],
            ["Mixing opinion with fact", "Label them: 'My opinion is… because…'"],
            ["Being defensive about hours or methods", "Have documented explanations"]
          ] },
          { type: "h", text: "Common cross-examination themes" },
          { type: "ul", items: [
            "Bias: who pays you, how much, and how often have you worked for this attorney or industry?",
            "Method: training, protocols, equipment, time spent, gaps in observation.",
            "Inconsistency: report vs. notes vs. deposition vs. video.",
            "Limits: what you could not see, could not verify, or assumed.",
            "Motive to embellish: billable hours, client pressure, desire to please."
          ] },
          { type: "callout", variant: "tip", title: "The three anchors", text: "Before answering a hard question, anchor to: (1) what I personally did, (2) what the record shows, (3) what I do not know. These keep you honest and consistent under pressure." },
          { type: "callout", variant: "legal", title: "You are not the attorney", text: "Expect questions designed to make you offer legal conclusions. You may describe facts and your expertise; whether someone is liable, guilty, or credible as a matter of law is for counsel and the court." }
        ],
        quiz: [
          {
            q: "What should you do when you genuinely do not remember a detail at a deposition?",
            options: [
              "Invent a plausible answer.",
              "Say 'I don't recall' and offer to check your records if appropriate.",
              "Blame your notes.",
              "Refuse to answer every question."
            ],
            answer: 1,
            explain: "Honesty about memory is credible. Guessing creates contradictions that can impeach you later."
          },
          {
            q: "Which is the best answer style under cross-examination?",
            options: [
              "Long explanations that anticipate the next question.",
              "Listen fully, pause, and answer briefly and precisely.",
              "Argue with opposing counsel to show confidence.",
              "Answer before the question is finished."
            ],
            answer: 1,
            explain: "Short, accurate answers reduce the chance of volunteering harmful material or making errors."
          },
          {
            q: "A likely cross-examination theme for an investigator is:",
            options: [
              "Your favorite color.",
              "Bias based on who pays you and your methods and documentation.",
              "Whether you have children.",
              "Your high school grades."
            ],
            answer: 1,
            explain: "Courts test credibility through financial interest, methodology, consistency, and limits of observation."
          }
        ]
      },
      {
        id: "expert-witness",
        title: "Expert Witness Fundamentals",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Understand when testimony crosses from lay to expert.",
          "Prepare a defensible expert report and disclosure.",
          "Withstand reliability challenges such as Daubert."
        ],
        sections: [
          { type: "p", text: "A lay witness testifies to observations. An expert may offer opinions based on specialized knowledge, skill, experience, training, or education, if the court qualifies them. Being retained as an expert is a different role with different duties and exposure." },
          { type: "h", text: "Qualification and disclosure" },
          { type: "ul", items: [
            "CV, education, licenses, certifications, training, publications, and prior testimony history.",
            "Facts and data considered, methodology, and reasoning.",
            "Opinions to be offered and the basis for each.",
            "Compensation and conflicts.",
            "Written report in the format the court or retaining attorney requires."
          ] },
          { type: "h", text: "Reliability: the Daubert framework"},
          { type: "p", text: "In U.S. federal courts and many states, the trial judge screens expert testimony for relevance and reliability. Factors often considered include whether the method can be and has been tested, error rates, peer review, standards, general acceptance, and whether it was applied reliably to the facts of the case. Your methodology and documentation matter more than your confident delivery." },
          { type: "h", text: "Writing the expert report" },
          { type: "ol", items: [
            "Assignment, materials reviewed, and limits.",
            "Methodology in enough detail for another professional to follow.",
            "Findings with citations to exhibits.",
            "Opinions clearly stated, each tied to findings.",
            "Alternative explanations considered and addressed.",
            "Limitations, assumptions, and what would change your opinion.",
            "Signature, date, and qualifications appendix."
          ] },
          { type: "h", text: "Testifying as an expert" },
          { type: "ul", items: [
            "Teach the jury in plain language; avoid jargon or explain it.",
            "Distinguish your opinion from the underlying facts.",
            "Concede what is fair; overclaiming collapses under cross.",
            "Explain what you did not do and why.",
            "Never testify outside your field.",
            "Keep the same standard for both sides; your reputation is longer than this case."
          ] },
          { type: "callout", variant: "tip", title: "The expert's credibility account", text: "Juries remember clarity, humility, and consistency. A modest expert who explains limits is often more persuasive than an aggressive one who claims certainty everywhere." },
          { type: "callout", variant: "warning", title: "Experts sometimes forget they are witnesses", text: "Do not be an advocate for the retaining side. The role is to assist the court with reliable opinion, not to win the case. Advocacy damages your value and your long-term standing." }
        ],
        quiz: [
          {
            q: "What separates expert testimony from lay testimony?",
            options: [
              "Experts are always private investigators.",
              "An expert may offer opinions based on specialized knowledge after being qualified by the court; a lay witness testifies to observations.",
              "Lay witnesses cannot testify in federal court.",
              "Only experts can use documents."
            ],
            answer: 1,
            explain: "Qualification and the ability to give specialized opinions are the distinction; the court decides whether the witness qualifies."
          },
          {
            q: "Why does methodology matter so much to expert admissibility?",
            options: [
              "Because juries only like complicated methods.",
              "Because courts assess whether the reasoning is reliable and applied properly to the facts, not just whether the conclusion sounds right.",
              "Because the expert must never make mistakes.",
              "Because all expert testimony is automatically admissible."
            ],
            answer: 1,
            explain: "Reliability screening focuses on the method, its error rate, testing, peer review, and proper application, rather than the attractiveness of the conclusion."
          },
          {
            q: "The best demeanor as an expert witness is:",
            options: [
              "Aggressive and certain at all times.",
              "Clear, candid about limits, consistent, and willing to concede fair points.",
              "Evasive to protect the client.",
              "Loyal to the side that pays you."
            ],
            answer: 1,
            explain: "Credibility comes from honesty, clarity, and even-handedness. Advocacy and evasion invite damaging cross-examination."
          }
        ]
      }
    ]
  },

  {
    id: "business",
    title: "The Business of Investigation",
    icon: "🏢",
    blurb: "Licensing, contracts, billing, marketing, staffing, and technology for a sustainable practice.",
    lessons: [
      {
        id: "practice-setup",
        title: "Setting Up an Investigative Practice",
        minutes: 18,
        level: "Core",
        objectives: [
          "Identify the legal, insurance, and financial foundations of a PI agency.",
          "Choose service lines and pricing that fit your market.",
          "Build a minimal professional technology stack."
        ],
        sections: [
          { type: "p", text: "Running a practice is a business with a license attached. Many excellent investigators fail because they underprice, overpromise, or neglect administration. Treat these as part of the job." },
          { type: "h", text: "Startup checklist" },
          { type: "checklist", items: [
            "Confirm license, agency license, bond, and any local registration.",
            "Choose a legal entity (sole proprietorship, LLC, corporation) with an accountant's advice.",
            "Obtain an EIN, business bank account, and bookkeeping system.",
            "Buy general liability and professional liability/errors & omissions insurance; understand sublimits for surveillance, process service, and cyber.",
            "Check workers' compensation requirements if you hire.",
            "Draft client contracts, authorization forms, and confidentiality terms with counsel.",
            "Set up secure file storage, email, and a case management system.",
            "Create a website with truthful credentials and service descriptions.",
            "Join a professional association and build referral relationships.",
            "Set pricing, minimum engagements, and a retainer policy."
          ] },
          { type: "h", text: "Service lines and pricing" },
          { type: "table", head: ["Service", "Common pricing model", "Watch for"], rows: [
            ["Surveillance", "Hourly with minimums or day rate", "Drive time, equipment, overtime, unproductive hours"],
            ["Background checks", "Flat fee per check", "Database costs, adverse-action compliance"],
            ["Skip trace / locate", "Flat fee or hourly", "Hard targets taking many hours"],
            ["Process service", "Per serve + mileage", "Multiple attempts, rush fees, return filings"],
            ["Records research", "Hourly", "Court copy costs, agency fees, travel"],
            ["Interviews / statements", "Hourly + transcription", "Travel, interpreters, transcription time"],
            ["Litigation support", "Hourly retainer", "Scope creep, discovery deadlines"],
            ["Expert testimony", "Higher hourly + prep + testimony", "Deposition and trial time, conflicts"]
          ] },
          { type: "h", text: "Technology stack (minimum viable)" },
          { type: "ul", items: [
            "Encrypted laptop and phone with strong authentication.",
            "Password manager and MFA.",
            "Secure cloud storage for case files with granular permissions.",
            "Case management or a structured folder system with retention policy.",
            "Accounting/invoicing software.",
            "PDF redaction and exhibit tools.",
            "Backup strategy: encrypted, tested, with one offline copy.",
            "Camera, audio recorder, and accessories appropriate to your work."
          ] },
          { type: "callout", variant: "tip", title: "Price for the whole job", text: "An hourly rate that ignores records fees, database costs, mileage, admin time, taxes, insurance, and the hours you cannot bill creates the illusion of profit. Know your break-even hourly cost first." }
        ],
        quiz: [
          {
            q: "Which insurance is especially relevant for an investigator's professional errors?",
            options: [
              "Auto liability only",
              "Errors & omissions / professional liability",
              "Life insurance",
              "Home warranty"
            ],
            answer: 1,
            explain: "E&O covers claims arising from professional services, including mistakes and omissions. General liability covers different risks."
          },
          {
            q: "What should drive your pricing?",
            options: [
              "What a competitor charges on their website, alone.",
              "Your true costs (time, overhead, database fees, insurance, taxes), the value delivered, and the market.",
              "The lowest possible number to win every bid.",
              "Random round numbers."
            ],
            answer: 1,
            explain: "Sustainable pricing covers costs and market value. Racing to the bottom endangers quality and survival."
          },
          {
            q: "A minimally professional case-file setup includes:",
            options: [
              "A shared public drive with no permissions.",
              "Encrypted storage, strong authentication, structured folders, backups, and a retention policy.",
              "Emailing files to your personal address.",
              "Printing everything and storing it in your car."
            ],
            answer: 1,
            explain: "Confidentiality and evidence integrity require secure, access-controlled, backed-up storage."
          }
        ]
      },
      {
        id: "contracts-billing",
        title: "Contracts, Billing & Client Management",
        minutes: 18,
        level: "Core",
        objectives: [
          "Draft engagement terms that prevent disputes.",
          "Manage retainers, expenses, invoices, and collections.",
          "Handle difficult clients and scope creep professionally."
        ],
        sections: [
          { type: "p", text: "Most problems with clients are predictable: unclear scope, surprise invoices, unmet expectations, or an unstated purpose. Contracts and communication prevent most of them." },
          { type: "h", text: "Essential engagement terms" },
          { type: "ul", items: [
            "Parties and client identity (not just the person who called).",
            "Scope: services, jurisdictions, time period, and specific exclusions.",
            "Fees, rates, minimums, retainer, and replenishment terms.",
            "Expenses: mileage, records, databases, court fees, subcontractors.",
            "Billing increments, invoicing schedule, late fees, and suspension for nonpayment.",
            "No guarantee of results.",
            "Confidentiality and data handling.",
            "Reporting format and recipient.",
            "Termination, cancellation, and kill fees.",
            "Independent contractor status and limitation of liability (within legal limits).",
            "Governing law and dispute resolution."
          ] },
          { type: "h", text: "Retainers and trust accounting" },
          { type: "p", text: "Many agencies require a retainer before work begins. Some jurisdictions treat client funds as trust funds with specific accounting rules, especially if you are also an attorney. Keep client funds separate from operating funds where required, and reconcile regularly." },
          { type: "h", text: "Invoicing discipline" },
          { type: "ul", items: [
            "Invoice promptly and consistently.",
            "Make line items specific: date, task, hours, rate, expense with receipt.",
            "Send a budget update before the retainer runs low, not after.",
            "Pause work when the retainer is exhausted unless the client authorizes more.",
            "Keep records of authorization for additional work.",
            "Follow a written collection process: reminder, escalation, stop work, collections or counsel."
          ] },
          { type: "h", text: "Scope creep and difficult clients" },
          { type: "p", text: "Extra questions, additional subjects, endless calls, and shifting goals can consume a case. Respond with a written change order: here is the new request, the added estimate, and the authorization needed. For clients who ask for something unlawful, decline in writing and offer alternatives. For abusive clients, document and terminate per the contract." },
          { type: "callout", variant: "warning", title: "Keep the case purpose documented", text: "A written engagement and case purpose protect you in billing disputes and in any later question about why you obtained records. An email saying 'investigate my ex, no limits' is not a professional scope." },
          { type: "h", text: "Client communication rhythms" },
          { type: "ul", items: [
            "Acknowledge new assignments within one business day.",
            "Set expectations for update frequency, especially in surveillance cases with long hours.",
            "Deliver bad news early and factually.",
            "Keep one written thread per matter; summarize calls by email.",
            "At closeout: final report, exhibit index, invoice, and retention notice."
          ] }
        ],
        quiz: [
          {
            q: "Which issue causes the most predictable client disputes?",
            options: [
              "Unclear scope and unexpected costs",
              "Using professional language",
              "Sending invoices on time",
              "Documenting case purpose"
            ],
            answer: 0,
            explain: "Scope creep and billing surprises top the list. Written scope, budget checkpoints, and change orders prevent them."
          },
          {
            q: "What is a professional response to a client's extra request mid-case?",
            options: [
              "Do it silently and surprise them with the bill.",
              "Send a written change order with the added work and estimate, and get authorization.",
              "Refuse all additional work.",
              "Bill it to another client."
            ],
            answer: 1,
            explain: "Change orders keep expectations and billing aligned while preserving the relationship."
          },
          {
            q: "When a retainer is nearly exhausted, you should:",
            options: [
              "Continue working indefinitely.",
              "Notify the client, give a budget update, and get authorization or a replenishment before continuing.",
              "Stop answering emails.",
              "Send a final invoice with no explanation."
            ],
            answer: 1,
            explain: "Timely communication avoids surprise invoices and unpaid work; the contract should also address suspension."
          }
        ]
      },
      {
        id: "marketing-and-team",
        title: "Marketing, Networking & Managing a Team",
        minutes: 18,
        level: "Core",
        objectives: [
          "Build referral relationships with attorneys, insurers, and agencies.",
          "Market services truthfully and professionally.",
          "Hire and manage staff or subcontractors without risking quality."
        ],
        sections: [
          { type: "h", text: "Who refers work" },
          { type: "ul", items: [
            "Litigation attorneys (family, personal injury, criminal defense, employment, commercial).",
            "Insurance adjusters and SIU managers.",
            "Corporate counsel, HR executives, and compliance officers.",
            "Other investigative agencies needing local coverage.",
            "Process-serving companies and law firm administrators.",
            "Financial advisors and accountants (asset/fraud matters) who understand your limits."
          ] },
          { type: "h", text: "Referral discipline" },
          { type: "p", text: "Referrals follow trust: respond quickly, communicate clearly, protect confidentiality, deliver on time, and never make the referring attorney look bad. Do not solicit business from a party you are investigating. Do not exaggerate your qualifications. A reputation for discretion and reliability compounds over years." },
          { type: "h", text: "Marketing basics" },
          { type: "ul", items: [
            "A clean website stating license, services, locations, and real contact information.",
            "Search-friendly content: explain how you handle specific case types.",
            "Speaking at bar associations, insurance events, and associations.",
            "Writing short, useful articles without revealing client secrets.",
            "Professional social profiles, not case gossip.",
            "Direct, personal outreach to potential referral partners.",
            "Track where work comes from and cultivate the best sources."
          ] },
          { type: "h", text: "Hiring and subcontracting" },
          { type: "ul", items: [
            "Decide employee vs. independent contractor with counsel; misclassification is costly.",
            "Screen for license status, criminal history appropriately, insurance, and references.",
            "Train in your standards: notes, reports, ethics, evidence handling, safety.",
            "Use written subcontractor agreements: scope, rates, confidentiality, indemnity, insurance, non-solicitation, compliance.",
            "Quality-review every deliverable; the client relationship is yours.",
            "Pay fairly and on time; retention depends on it."
          ] },
          { type: "h", text: "Quality control system" },
          { type: "checklist", items: [
            "Standard templates for reports, logs, and affidavits.",
            "Peer review before delivery on significant matters.",
            "File audits on a sample of cases.",
            "Incident and complaint process.",
            "Continuing education and legal updates.",
            "Clear escalation for ethical or safety concerns.",
            "Secure offboarding: revoke access, recover devices, confirm confidentiality."
          ] },
          { type: "callout", variant: "tip", title: "Grow deliberately", text: "Taking every job and hiring quickly can destroy the reputation you spent years building. Capacity should grow with systems and supervision, not just demand." }
        ],
        quiz: [
          {
            q: "The strongest driver of attorney referrals is usually:",
            options: [
              "The lowest price",
              "Reliability, discretion, clear communication, and quality work product",
              "Loud advertising",
              "Promises of guaranteed results"
            ],
            answer: 1,
            explain: "Attorneys refer to people who make them look good and reduce their risk. Trust is the currency."
          },
          {
            q: "Before subcontracting a surveillance shift, you should:",
            options: [
              "Just send them the address.",
              "Verify license/insurance, use a written agreement with confidentiality and standards, and review their deliverable.",
              "Let them bill the client directly.",
              "Skip quality review to save time."
            ],
            answer: 1,
            explain: "Subcontractors extend your liability and reputation. Vetting, written terms, and quality control are essential."
          },
          {
            q: "Which marketing claim is safest and most professional?",
            options: [
              "We guarantee you will win custody.",
              "Licensed private investigation agency serving [state], with experience in surveillance, records, and litigation support.",
              "We can get any information on anyone.",
              "We hack phones."
            ],
            answer: 1,
            explain: "Truthful, specific, and compliant. Guarantees and illegal capabilities attract the wrong clients and regulatory trouble."
          }
        ]
      }
    ]
  },

  {
    id: "capstone",
    title: "Capstone Exercises",
    icon: "🧭",
    blurb: "Applied scenarios that pull together planning, records, surveillance, interviews, and reporting.",
    lessons: [
      {
        id: "capstone-missing-heir",
        title: "Capstone: The Missing Heir",
        minutes: 30,
        level: "Applied",
        objectives: [
          "Build a research plan from a vague estate matter.",
          "Prioritize sources and document findings.",
          "Produce a report outline with limitations."
        ],
        sections: [
          { type: "p", text: "Scenario: An attorney represents the estate of Margaret Ellison, who died intestate. The estate has $420,000 in savings and a small house. Margaret was estranged from her only known child, Daniel Ellison, born 1988 in Ohio. The last known address for Daniel is from 2017 in Phoenix, Arizona. The attorney needs to know whether Daniel is alive, where he is, and whether he has children who might be heirs. Deadline: ten days." },
          { type: "h", text: "Your task" },
          { type: "ol", items: [
            "List the facts you know, the assumptions, and the open questions.",
            "Identify the first five records you would pull and why.",
            "Describe how you would lawfully verify the identity of any Daniel Ellison you find, given a common name.",
            "Plan the interview approach if you locate him: who contacts him, what you disclose, and what you ask.",
            "State what you would do if Daniel is deceased: heirs, probate, obituaries, children, and court records.",
            "Draft a report outline with a findings summary, chronology, source list, and limitations."
          ] },
          { type: "h", text: "A strong approach would include" },
          { type: "ul", items: [
            "Estate and probate files, including the petition and any heir search already filed.",
            "Vital records where available: birth, marriage, divorce, death, and Social Security Death Index alternatives through lawful sources.",
            "Court records in Ohio and Arizona: criminal, civil, family, bankruptcy, and probate.",
            "Property and Secretary of State records for Daniel and for Margaret, which may show transfers or family addresses.",
            "Social media and public web presence: employment, relationships, children, location clues.",
            "Professional databases with permissible purpose for address history and associates, verified against primary sources.",
            "USPS and field verification before delivering an address.",
            "If contact is appropriate: a neutral, truthful introduction, no pressure, and accommodations if he declines."
          ] },
          { type: "h", text: "Common mistakes to avoid" },
          { type: "ul", items: [
            "Reporting the first same-name record you find.",
            "Contacting Daniel's employer or children before confirming identity and briefing counsel.",
            "Implying he has inherited money to induce contact if that is not confirmed.",
            "Ignoring the possibility of name changes, adoption, or estrangement.",
            "Failing to document negative searches."
          ] },
          { type: "callout", variant: "tip", title: "Self-check", text: "Can you explain, for each finding, which source proves it and how you ruled out a same-name match? If not, the investigation is not ready for the attorney." }
        ],
        quiz: [
          {
            q: "Given a common name, what is the minimum standard before reporting a match?",
            options: [
              "The name matches.",
              "Corroboration with DOB or age, location history, family connections, and at least one primary record linking the identifiers.",
              "The person has a social media account.",
              "The first search result says so."
            ],
            answer: 1,
            explain: "Identity is established by multiple matching identifiers from independent sources, not by name alone."
          },
          {
            q: "Why should contact with a possible heir be coordinated with counsel?",
            options: [
              "Because the investigator is not allowed to speak to anyone.",
              "Because the approach, disclosures, and legal position affect the estate and could create liability or false expectations.",
              "Because heirs must be contacted by police.",
              "Because contact is always prohibited."
            ],
            answer: 1,
            explain: "Counsel decides how and when to approach, what to disclose, and how to handle declines or competing claims."
          },
          {
            q: "If Daniel is deceased, what should you pursue?",
            options: [
              "Stop; the estate closes.",
              "Obituary, death records, probate file, spouse and children, and their locations, all documented.",
              "Contact his children immediately and tell them they are rich.",
              "Guess the next heir."
            ],
            answer: 1,
            explain: "Heirs may be descendants or relatives under intestacy rules; the attorney needs a documented family tree and evidence."
          }
        ]
      },
      {
        id: "capstone-surveillance",
        title: "Capstone: Workers' Comp Surveillance",
        minutes: 30,
        level: "Applied",
        objectives: [
          "Design a surveillance plan from a claim summary.",
          "Write log entries to a professional standard.",
          "Structure a surveillance report with exhibits and limitations."
        ],
        sections: [
          { type: "p", text: "Scenario: A carrier assigns you a workers' compensation claim. The claimant, Luis Ortega, is 41, a warehouse worker, and alleges a lower-back injury from lifting on 2 March 2026. Treating notes restrict him to no lifting over 10 pounds, no bending, and no prolonged standing. He has been off work since the injury and says he cannot drive more than 20 minutes. Text messages from the claimant to the adjuster say he is 'mostly home, lying down.' The carrier authorizes 12 hours of surveillance over three days, plus records checks first." },
          { type: "h", text: "Tasks" },
          { type: "ol", items: [
            "List what records you would check before surveillance and what each could reveal.",
            "Design a three-day plan with varied times, lawful positions, and likely activity windows. Explain each choice.",
            "Write two sample log entries: one where activity is observed, one where nothing is observed. Make them specific and defensible.",
            "Identify what you would film and what you would not, with legal reasons.",
            "List five things that could make the footage misleading, and how you would guard against them.",
            "Draft the report structure and the exhibits list."
          ] },
          { type: "h", text: "Reference approach" },
          { type: "ul", items: [
            "Records: court filings (injuries, prior claims), social media, professional licenses, Secretary of State, property records, maybe DMV under permissible purpose. Medical records only through the carrier/counsel.",
            "Plan: early morning, mid-morning, afternoon and weekend windows; check the address; use public positions; do not enter property or interfere with medical appointments; have a handoff or exit plan.",
            "Logs: date, time, location, weather/visibility, distance, subject identification, vehicles, activity with duration, exhibit references, gaps.",
            "Film: subject in public, faces and plates when possible, activity context, continuous clips. Do not film into the home or record private conversations.",
            "Misleading possibilities: brief activity not representative of capacity, assistance by others, pain behavior afterward, camera compression/angle, wrong identification. Guard by longer observation, context, notes, and not overstating.",
            "Report: assignment, background, records reviewed, methods, chronology, summary of observations, exhibits, limitations, no medical conclusions."
          ] },
          { type: "h", text: "Sample log entry" },
          { type: "p", text: "`7 May 2026, 09:12–09:41. 1180 Cypress Ave, from public sidewalk across the street, approximately 35 m, clear, dry, 14°C. Subject identified by prior photo, height/build, and vehicle (silver Ford F-150, AZ plate ABC-1234 registered to the address per DMV record). Subject exited the front door at 09:14 carrying two large potted plants to a white trailer in the driveway, returned inside, and at 09:26 carried a box approximately 60 × 40 cm to the same trailer. He appeared to walk without visible assistance and bent at the waist twice. Video: V-002 (09:13–09:31), stills S-005–S-011. No other persons observed assisting. Observation ended 09:41 when subject re-entered.`" },
          { type: "callout", variant: "warning", title: "Remember the limits", text: "You are documenting activity, not diagnosing. Note the duration, conditions, and context. The medical and claims professionals decide what it means relative to the claimant's restrictions." }
        ],
        quiz: [
          {
            q: "Which surveillance schedule is most defensible?",
            options: [
              "Three days from 9 a.m. to 12 p.m. at the same spot.",
              "Varied days and times likely to include meaningful activity, with documented positions and conditions.",
              "One hour on one day.",
              "24-hour continuous following from the claimant's bumper."
            ],
            answer: 1,
            explain: "Representative sampling and lawful, documented observation give a fair picture and hold up better than a token effort."
          },
          {
            q: "What should a surveillance log always distinguish?",
            options: [
              "Your mood and the claimant's character.",
              "Observed facts (time, place, duration, conditions) from inference or opinion.",
              "Only the most dramatic moments.",
              "The claimant's medical diagnosis."
            ],
            answer: 1,
            explain: "Logs are evidence. Facts, conditions, gaps, and exhibit references belong; speculation does not."
          },
          {
            q: "Why should the report list five ways footage could be misleading?",
            options: [
              "To fill pages.",
              "To force honest analysis of context, duration, assistance, identification, and limits before conclusions are drawn.",
              "To help the claimant's attorney.",
              "Because courts require exactly five."
            ],
            answer: 1,
            explain: "Anticipating alternative explanations improves accuracy and credibility, and prevents overclaiming."
          }
        ]
      },
      {
        id: "capstone-interview",
        title: "Capstone: The Internal Theft Interview",
        minutes: 30,
        level: "Applied",
        objectives: [
          "Synthesize documentary evidence into an interview plan.",
          "Respect employee rights and company process.",
          "Write findings and next steps for counsel."
        ],
        sections: [
          { type: "p", text: "Scenario: A regional distributor suspects an accounts-payable clerk, Priya Shah, of paying fictitious vendors. The controller noticed three new vendors with invoices that lack purchase orders. Two vendor addresses are residential. Total paid: $48,700 over seven months. Priya approves vendors, and the same manager who hired her approves payments. The company's counsel retained you. No one has confronted Priya. She is not unionized. There is a written policy requiring two approvals, but the manager has been approving everything Priya submits." },
          { type: "h", text: "Tasks" },
          { type: "ol", items: [
            "List the records and systems you would preserve before interviews.",
            "Build a preliminary timeline and list the people to interview in order, with reasons.",
            "Draft the interview plan for Priya: warnings, tone, topics, documents to use in what order, and prohibited conduct.",
            "Identify alternative explanations and what evidence would support or refute them.",
            "Describe what you would NOT conclude at this stage and why.",
            "Outline the report: findings, unresolved questions, control failures, and recommendations to counsel."
          ] },
          { type: "h", text: "Reference approach" },
          { type: "ul", items: [
            "Preserve: AP system data, vendor master changes, invoices, purchase orders, receiving records, bank payment details, emails/chats, badge/access logs, HR files, approvals and user permissions. Litigation hold through counsel.",
            "Interview order: counsel/controller for context and documents; IT for access logs; the manager; other AP staff; then Priya (usually last, after documents are secure).",
            "Priya interview: counsel decides Upjohn warning; explain role and voluntary nature; give her the account first; show documents gradually; ask for explanations and who else had access; no threats, promises, confinement, or pretending to be police. If she asks to leave, she may leave.",
            "Alternative explanations: legitimate new vendor, missing POs due to system issues, manager-directed payments, identity theft of Priya's credentials, kickbacks by the manager instead of her, vendor data errors.",
            "Do not conclude guilt, do not recommend termination, do not contact the vendors under false pretenses, do not discuss with other employees. Report facts and open questions.",
            "Report: background, scope, records reviewed, timeline, findings tied to evidence, credibility observations with reasons, unresolved issues, control gaps (two approvals, vendor master access, segregation of duties), recommendations for further steps."
          ] },
          { type: "h", text: "Discussion question" },
          { type: "p", text: "The manager approved every invoice. What does that mean for the investigation? It means the evidence does not yet establish who benefited. Priya had access; the manager had approval authority. A fair investigation examines both, plus whether the vendors are real, who received the money, and whether controls were bypassed by policy or collusion. Interviewing only Priya would be premature and unfair." },
          { type: "callout", variant: "tip", title: "Self-check", text: "Would your report allow counsel to make a decision without overstating the evidence? Have you treated the accused as a person with rights while still pursuing the facts? Can you explain every conclusion with a document or admission?" }
        ],
        quiz: [
          {
            q: "What should happen before interviewing Priya?",
            options: [
              "Confront her and see if she cries.",
              "Preserve systems data, documents, access logs, and records, and plan interviews with counsel.",
              "Tell all her coworkers.",
              "Delete the vendor records."
            ],
            answer: 1,
            explain: "Evidence preservation and a counsel-approved plan protect the investigation and everyone involved."
          },
          {
            q: "Which interview conduct is prohibited?",
            options: [
              "Giving an Upjohn warning as counsel directs.",
              "Threatening prosecution unless she confesses.",
              "Asking for her explanation before showing documents.",
              "Documenting exact statements."
            ],
            answer: 1,
            explain: "Threats and promises can make statements involuntary and create liability; they are not part of a professional interview."
          },
          {
            q: "What is the most defensible conclusion after the documents are reviewed but before interviews?",
            options: [
              "Priya stole $48,700.",
              "The manager is innocent.",
              "Fictitious-vendor indicators exist and access points include Priya and the approving manager; further evidence is needed to determine who benefited.",
              "It is a system error."
            ],
            answer: 2,
            explain: "At that stage, the evidence supports indicators and access questions, not a conclusion about who committed the fraud."
          }
        ]
      }
    ]
  }
);
