/* PI Academy curriculum · Part 7
   Investigative Psychology & Decision Science · Case Labs II */
window.PI_DATA = window.PI_DATA || [];
window.PI_DATA.push(
  {
    id: "behavioral-science",
    title: "Investigative Psychology & Decision Science",
    icon: "🧠",
    blurb: "Memory research, eyewitness identification, threat assessment, and the biases that quietly ruin cases.",
    lessons: [
      {
        id: "memory-science",
        title: "Memory Science for Investigators",
        minutes: 18,
        level: "Core",
        objectives: [
          "Explain how memory is encoded, stored, and retrieved.",
          "Identify factors that contaminate witness memory.",
          "Adjust interview practice to protect accuracy."
        ],
        sections: [
          { type: "p", text: "Memory is not a recording. It is reconstructed each time it is recalled, which means an interview can change what a witness remembers. Understanding this is a professional responsibility." },
          { type: "h", text: "Three stages" },
          { type: "ul", items: [
            "<strong>Encoding:</strong> what was perceived at the time, affected by attention, stress, lighting, duration, intoxication, and expectations.",
            "<strong>Storage:</strong> memory fades and merges with later information, including news, conversations, and social media.",
            "<strong>Retrieval:</strong> recall is influenced by the questions asked, the context, and the witness's confidence in the moment."
          ] },
          { type: "h", text: "Known effects" },
          { type: "table", head: ["Effect", "What happens", "Investigative response"], rows: [
            ["Weapon focus", "Attention narrows to a weapon, reducing memory for faces", "Ask open questions; don't assume poor recall means dishonesty"],
            ["Misinformation", "Post-event details change memory", "Avoid revealing other accounts; ask free recall first"],
            ["Cross-race effect", "People are generally better at recognizing faces of their own group", "Be cautious with identification; use proper procedures"],
            ["Own-race/age bias", "Same principle for age and other groups", "Train and document; prefer corroboration"],
            ["Stress and trauma", "Can fragment or sharpen memory depending on circumstances", "Trauma-informed pacing; no pressure"],
            ["Repeated testing", "Each recall can alter the memory and inflate confidence", "Limit repeated interviews; record the first account"],
            ["Confidence inflation", "Confidence after feedback rises without accuracy rising", "Record initial confidence; avoid confirming feedback"]
          ] },
          { type: "h", text: "Interview practices that protect accuracy" },
          { type: "checklist", items: [
            "Get the free narrative before any specific question.",
            "Use open questions; avoid leading or option-laden questions.",
            "Do not share what others said or what you suspect.",
            "Do not give feedback ('that matches perfectly').",
            "Record the interview when lawful and consented.",
            "Document the witness's confidence at first identification, before any feedback.",
            "Use the cognitive interview for cooperative witnesses.",
            "Take a break when the witness is distressed; memory does not improve under pressure."
          ] },
          { type: "callout", variant: "tip", title: "Skepticism is not disbelief", text: "A witness can be completely honest and completely mistaken. Your job is to capture their account without contaminating it, then corroborate." },
          { type: "callout", variant: "warning", title: "Beware your own memory", text: "Your notes are evidence of your observations; write them contemporaneously and do not 'improve' them later. Investigators misremember too." }
        ],
        quiz: [
          {
            q: "Which is the best way to begin a witness interview?",
            options: [
              "Show a lineup.",
              "Ask for a free narrative with open questions.",
              "Tell them what other witnesses said.",
              "Ask leading questions to save time."
            ],
            answer: 1,
            explain: "Free recall before specific questioning limits contamination and captures the witness's own account."
          },
          {
            q: "Why should you avoid confirming feedback ('you got it right')?",
            options: [
              "It makes witnesses tired.",
              "It can inflate confidence without improving accuracy, tainting later identification.",
              "It is always illegal.",
              "It changes the law."
            ],
            answer: 1,
            explain: "Feedback shapes confidence and memory; initial confidence must be recorded before any response."
          },
          {
            q: "A witness is honest but mistaken. What is the professional stance?",
            options: [
              "Call them a liar.",
              "Capture their account carefully and seek corroboration; honesty and accuracy are separate questions.",
              "Discard the statement.",
              "Pressure them to change it."
            ],
            answer: 1,
            explain: "Memory error is normal; investigation tests accounts against evidence without hostility."
          }
        ]
      },
      {
        id: "eyewitness-identification",
        title: "Eyewitness Identification",
        minutes: 16,
        level: "Core",
        objectives: [
          "Explain best practices for lineups and photo arrays.",
          "Recognize the risks of suggestive procedures.",
          "Document identification evidence fairly."
        ],
        sections: [
          { type: "p", text: "Mistaken eyewitness identification has contributed to many wrongful convictions. The procedure matters as much as the witness's sincerity. Investigators should know what a fair procedure looks like, especially when reviewing a case for counsel." },
          { type: "h", text: "Best practices" },
          { type: "ul", items: [
            "Double-blind administration: the person running the procedure does not know who the suspect is and cannot give cues.",
            "The suspect should not stand out; fillers should match the witness's description.",
            "Instruct the witness that the perpetrator may or may not be present, and that the investigation will continue either way.",
            "Record the witness's own words and confidence immediately after any selection.",
            "Use a sequential format where supported by policy, or a well-constructed simultaneous array.",
            "Preserve the array, the instructions, the responses, and any recording.",
            "Do not show the same witness multiple arrays with the same suspect."
          ] },
          { type: "h", text: "Suggestive pitfalls" },
          { type: "ul", items: [
            "Showing a single photo of a suspect.",
            "Repeating a lineup after a non-identification.",
            "Telling the witness someone was arrested.",
            "Letting the witness see the suspect in handcuffs or media before identification.",
            "Administering the array yourself when you know the suspect.",
            "Coaching or feeding details."
          ] },
          { type: "h", text: "The investigator's role in review" },
          { type: "p", text: "In defense or post-conviction work, document the procedure used: instructions, administrator, fillers, recording, feedback, and confidence. Compare the witness's first description with the identification. Courts and experts decide the weight; your report should be factual and complete." },
          { type: "callout", variant: "legal", title: "Due process", text: "Suggestive procedures can violate due process in criminal cases, evaluated by the totality of circumstances. Defense counsel decides how to raise it; investigators provide the facts." },
          { type: "callout", variant: "tip", title: "Document the first description", text: "The earliest account, before any media or other witnesses, is often the most valuable. Preserve it exactly." }
        ],
        quiz: [
          {
            q: "What is a double-blind lineup?",
            options: [
              "The witness closes their eyes.",
              "The administrator does not know which person is the suspect, and neither does the witness.",
              "Two suspects are shown.",
              "The lineup is shown twice."
            ],
            answer: 1,
            explain: "Blind administration prevents inadvertent cues that push the witness toward a suspect."
          },
          {
            q: "Which instruction should a witness receive?",
            options: [
              "One of these people definitely did it.",
              "The perpetrator may or may not be present; continue investigating either way.",
              "Choose the person who looks most familiar.",
              "Don't worry, we already arrested him."
            ],
            answer: 1,
            explain: "This reduces pressure to choose and improves the reliability of any identification."
          },
          {
            q: "When should witness confidence be recorded?",
            options: [
              "After the witness sees a news report.",
              "Immediately after the identification, in the witness's own words, before any feedback.",
              "At trial, years later.",
              "Only if they pick the suspect."
            ],
            answer: 1,
            explain: "Confidence can inflate with feedback and time; the initial statement is the meaningful one."
          }
        ]
      },
      {
        id: "threat-assessment",
        title: "Threat Assessment & Violence Risk",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Distinguish threat assessment from profiling.",
          "Recognize warning behaviors and protective factors.",
          "Respond safely and refer to appropriate professionals."
        ],
        sections: [
          { type: "p", text: "Threat assessment is structured, evidence-based evaluation of a person's risk of violence in context. It is not fortune-telling or 'criminal profiling'. Investigators may support clients facing workplace threats, stalking, domestic risk, or protective order matters." },
          { type: "h", text: "Warning behaviors to document" },
          { type: "ul", items: [
            "Pathway: researching or planning access to a target or weapon.",
            "Fixation: obsessive interest in a person or cause.",
            "Identification: adopting the persona of an attacker or extremist group.",
            "Leakage: communicating intent or plans to others, including online.",
            "Last-resort: statements suggesting nothing left to lose.",
            "Entrapment or entanglement: feeling trapped with no exit.",
            "Direct threats, especially specific, repeated, or escalating.",
            "Recent loss, humiliation, or crisis combined with access to weapons."
          ] },
          { type: "h", text: "Protective factors" },
          { type: "ul", items: [
            "Social support and stable relationships.",
            "Employment, housing, and financial stability.",
            "Effective mental health care and treatment engagement.",
            "No access to weapons or reduced access.",
            "Accountability, responsibilities, and future orientation.",
            "Lack of fixation or planning behavior."
          ] },
          { type: "h", text: "A structured approach" },
          { type: "ol", items: [
            "Preserve the communications and evidence; do not delete.",
            "Assess immediacy: is there a weapon, a location, a plan, a countdown? If yes, call emergency services.",
            "Gather contextual information from the client and lawful sources.",
            "Separate the threat from the person's situation: motive, capacity, access, targets, buffers.",
            "Consult a qualified threat-assessment professional for higher-stakes cases.",
            "Recommend protective measures: security, restraining order via counsel, temporary housing, notification of workplace security.",
            "Document facts, sources, and your reasoning; do not diagnose."
          ] },
          { type: "h", text: "Duty to warn/protect" },
          { type: "p", text: "Duties to warn or protect vary by jurisdiction and by professional role. Investigators are not typically the holders of a therapist's duty, but counsel and the client may have obligations. If a credible, imminent threat exists, call police and notify counsel; do not handle it alone." },
          { type: "callout", variant: "warning", title: "Do not confront a threatening person", text: "Confrontation can accelerate violence. Your role is documentation, safety coordination, and referral, not heroics." },
          { type: "callout", variant: "legal", title: "No diagnosis", text: "You can describe behavior and statements. You cannot diagnose mental illness or declare someone a psychopath. Use 'risk indicators' language and defer to qualified professionals." }
        ],
        quiz: [
          {
            q: "Which is an example of 'leakage' in threat assessment?",
            options: [
              "A person attends therapy.",
              "Communicating attack plans or intent to others, including online.",
              "Having a supportive family.",
              "Being employed."
            ],
            answer: 1,
            explain: "Leakage is sharing intent or planning, and it is one of the most important warning behaviors to document."
          },
          {
            q: "What should you do if there is an imminent, credible threat?",
            options: [
              "Confront the person yourself.",
              "Call emergency services, notify the client and counsel, and document.",
              "Wait for a scheduled meeting.",
              "Post it on social media."
            ],
            answer: 1,
            explain: "Immediate safety and law enforcement response come first; confrontation and public posting increase risk."
          },
          {
            q: "What is the investigator's limit in threat assessment?",
            options: [
              "They must apply a clinical diagnosis.",
              "They document behavior and risk indicators and should refer complex cases to qualified professionals.",
              "They can predict violence with certainty.",
              "They should ignore protective factors."
            ],
            answer: 1,
            explain: "Threat assessment is structured professional judgment; investigators gather facts and coordinate, not diagnose or guarantee predictions."
          }
        ]
      },
      {
        id: "cognitive-bias",
        title: "Cognitive Bias in Investigations",
        minutes: 16,
        level: "Core",
        objectives: [
          "Name the biases most likely to affect investigative judgment.",
          "Apply practical debiasing techniques.",
          "Build a review habit into casework."
        ],
        sections: [
          { type: "p", text: "Bias is not a character flaw; it is how all humans process information. The danger is invisible, confident error: a theory formed early, evidence filtered to fit, and hours spent confirming rather than testing." },
          { type: "h", text: "Common biases" },
          { type: "table", head: ["Bias", "In investigation", "Countermeasure"], rows: [
            ["Confirmation bias", "Seeking and weighting evidence that supports the client's theory", "Actively list disconfirming evidence and alternative hypotheses"],
            ["Anchoring", "Fixating on the first statement, suspect, or number", "Re-derive from sources; test independent accounts"],
            ["Tunnel vision", "Ignoring other suspects or explanations", "Red-team review; evidence matrix with multiple hypotheses"],
            ["Hindsight bias", "After an outcome, seeing it as having been obvious", "Evaluate decisions on what was known at the time"],
            ["Availability", "Overweighting recent or dramatic information", "Use structured checklists and base rates"],
            ["Groupthink", "Team converging on the client's preferred answer", "Independent written assessments before discussion"],
            ["Fundamental attribution error", "Explaining behavior by character, ignoring situation", "Ask what circumstances could produce the same behavior"],
            ["Sunk-cost", "Continuing a bad theory because of time spent", "Set stop conditions and review points"]
          ] },
          { type: "h", text: "Practical debiasing" },
          { type: "checklist", items: [
            "Write competing hypotheses before collecting evidence.",
            "For each key fact, ask: what would prove this wrong?",
            "Keep a disconfirming-evidence section in every file.",
            "Separate collection from interpretation; review the raw record later.",
            "Have a colleague review significant reports with no stake in the outcome.",
            "Use timelines and source matrices rather than memory.",
            "Label confidence and state what would change your assessment.",
            "Delay conclusions until the cheapest evidence is exhausted.",
            "Ask: if the client's theory were false, what would I expect to see? Did I look?"
          ] },
          { type: "h", text: "Bias in interviews" },
          { type: "ul", items: [
            "Assuming a nervous witness is lying or a calm one is truthful.",
            "Leading questions that confirm the interviewer's theory.",
            "Interpreting ambiguous answers as admissions.",
            "Treating a prior record as proof of current conduct."
          ] },
          { type: "callout", variant: "tip", title: "The premortem", text: "Before a case concludes, imagine the report is wrong or attacked in court. Write the reasons. Then check whether the file addresses them." },
          { type: "callout", variant: "warning", title: "Client pressure is a bias source", text: "Clients want a result. A professional separates their empathy for the client from the evidence. Deliver bad news early." }
        ],
        quiz: [
          {
            q: "Which practice best counters confirmation bias?",
            options: [
              "Collecting more evidence for your theory.",
              "Writing competing hypotheses and actively seeking disconfirming evidence.",
              "Interviewing only witnesses who agree.",
              "Skipping review to save money."
            ],
            answer: 1,
            explain: "Hypothesis competition and disconfirmation force you to test rather than justify."
          },
          {
            q: "Hindsight bias means:",
            options: [
              "Believing an outcome was obvious after you know it.",
              "Seeing the future accurately.",
              "Preferring recent information.",
              "Trusting the first number."
            ],
            answer: 0,
            explain: "It distorts assessments of past decisions and can make investigators unfair to subjects and to themselves."
          },
          {
            q: "A colleague with no stake reviews your report. This primarily helps with:",
            options: [
              "Billing.",
              "Catching tunnel vision, overstatement, and missed alternatives.",
              "Making the report longer.",
              "Avoiding testimony."
            ],
            answer: 1,
            explain: "Independent review is one of the cheapest and strongest debiasing tools available to a small agency."
          }
        ]
      }
    ]
  },

  {
    id: "case-labs-2",
    title: "Case Labs II",
    icon: "🧪",
    blurb: "Three multi-disciplinary scenarios: cross-border assets, cyber harassment, and a missing elder.",
    lessons: [
      {
        id: "lab-cross-border-assets",
        title: "Capstone: Cross-Border Asset Hunt",
        minutes: 30,
        level: "Applied",
        objectives: [
          "Plan a multi-jurisdiction asset search.",
          "Identify lawful records and processes in each jurisdiction.",
          "Report with jurisdiction-specific confidence."
        ],
        sections: [
          { type: "p", text: "Scenario: A U.S. judgment creditor has a $1.8 million judgment against Rajiv Menon, who left the U.S. two years ago. He is believed to be in the United Kingdom, with a daughter in Canada and a Cyprus company that owns a flat in London. The debtor claims he is unemployed and has no U.S. assets. The creditor's attorney has authorized 40 hours and $6,000 in foreign fees. You are licensed in the U.S. and must not advertise or act as a PI in the UK without local authorization." },
          { type: "h", text: "Tasks" },
          { type: "ol", items: [
            "List the jurisdictions and what records are available in each.",
            "Identify what requires local counsel or a local investigator.",
            "Map the likely asset chain: debtor → Cyprus company → London property.",
            "Identify U.S. records that might corroborate offshore assets.",
            "Plan data handling and privacy review.",
            "Draft the deliverables and confidence statements."
          ] },
          { type: "h", text: "A strong approach would include" },
          { type: "ul", items: [
            "U.S.: judgment and lien records, UCC, property, bankruptcy, Secretary of State entities, tax liens, vehicles, professional licenses, and litigation where assets were disclosed.",
            "UK: Companies House for any UK entities, Land Registry for the London flat (with fee access), and UK counsel for enforcement questions. A local investigator if needed.",
            "Cyprus: company registry search through local counsel or agent; ownership may be nominee-based.",
            "Canada: provincial records for the daughter, carefully and only as relevant; do not harass family.",
            "Open sources: professional profiles, business websites, news, sanctions and adverse media.",
            "Enforcement: coordinate with counsel on post-judgment discovery, charging orders, and foreign enforcement. A PI does not freeze assets.",
            "Privacy: GDPR applies to UK/EU data collection and transfer; document purpose and minimization."
          ] },
          { type: "h", text: "Common mistakes" },
 { type: "ul", items: [
            "Advertising PI services in the UK without authority.",
            "Assuming the Cyprus company owns the flat because a website says so.",
            "Contacting the daughter to pressure her for information.",
            "Pulling UK records without paying attention to access rules.",
            "Promising the creditor recovery."
          ] },
          { type: "callout", variant: "tip", title: "Self-check", text: "Can you name, for each asset, the record that verifies it, the jurisdiction, the date, and whether it is ownership or just an indicator? Does your report tell counsel where to subpoena next?" }
        ],
        quiz: [
          {
            q: "What is the U.S. investigator's proper role in the UK portion of the case?",
            options: [
              "Advertise and conduct surveillance as a UK PI.",
              "Coordinate with UK counsel or a locally authorized investigator and follow local law.",
              "Ignore the UK entirely.",
              "Access UK bank records directly."
            ],
            answer: 1,
            explain: "Licensing is jurisdictional; cross-border work requires local partners and counsel."
          },
          {
            q: "The Cyprus company is listed as the owner of the London flat. What can you conclude?",
            options: [
              "Rajiv personally owns the flat, definitively.",
              "The company owns the flat; beneficial ownership by Rajiv requires further evidence.",
              "The flat is worthless.",
              "The daughter owns it."
            ],
            answer: 1,
            explain: "Corporate ownership is not personal ownership. Layers and nominees must be traced with documents."
          },
          {
            q: "Which is an appropriate way to handle the daughter in Canada?",
            options: [
              "Confront her at home until she talks.",
              "Treat her as a potential witness or asset holder only with lawful purpose, minimal intrusion, and counsel's direction.",
              "Hack her accounts.",
              "Assume she holds assets."
            ],
            answer: 1,
            explain: "Relatives are not automatically fair game; privacy, harassment, and proportionality matter."
          }
        ]
      },
      {
        id: "lab-cyber-harassment",
        title: "Capstone: Cyber Harassment Attribution",
        minutes: 30,
        level: "Applied",
        objectives: [
          "Preserve online abuse evidence correctly.",
          "Distinguish indicators from attribution.",
          "Produce a lawful, victim-centered plan."
        ],
        sections: [
          { type: "p", text: "Scenario: A client, Mara, is receiving anonymous emails and Instagram messages calling her a criminal and referencing her home neighborhood. The sender has created a website with her public professional photo and false claims. Police took a report but have not subpoenaed records. Mara is frightened and wants to know who it is. She suspects a former business partner, Ben, but has no proof." },
          { type: "h", text: "Tasks" },
          { type: "ol", items: [
            "Outline the first 24 hours of evidence preservation and safety steps.",
            "List the lawful investigative steps available to you now.",
            "Explain what requires a subpoena or platform legal process.",
            "Draft a confidence framework: what would make Ben 'possible', 'probable', or 'confirmed'?",
            "List what you must not do, and why.",
            "Describe what Mara's final report should contain."
          ] },
          { type: "h", text: "A strong approach would include" },
          { type: "ul", items: [
            "Preserve full emails with headers, Instagram messages with URLs/usernames, website captures with timestamps and hashes. Advise Mara not to delete.",
            "Safety: stop engaging, lock down accounts with MFA, check recovery settings, consider protective order/counsel, and address physical safety if there are threats.",
            "Public-source work: domain registration for the website, hosting, archive copies, username reuse, posting times, content knowledge, reverse image search of the photo, and Ben's public profiles.",
            "Legal process through counsel: subpoenas to the email provider, Instagram/Meta, and website host for subscriber and IP records. This is often the only reliable attribution.",
            "Do not create a fake account to message Ben, do not confront him, do not post accusations, and do not hack anything.",
            "Confidence: possible = content overlap or motive; probable = multiple independent indicators plus access; confirmed = platform records or admission.",
            "Report: documented sources, technical limits, safety recommendations, and options for counsel."
          ] },
          { type: "h", text: "Discussion" },
          { type: "p", text: "Ben's motive and knowledge might explain the content, but many people could know the same facts. The website domain may be registered through a privacy service. The email may come from a spoofed address. A responsible report keeps the evidence and the inference separate." },
          { type: "callout", variant: "warning", title: "Do not worsen the harm", text: "Public accusations or direct confrontation can escalate harassment and create defamation risk. The client's safety and a clean evidentiary record come first." }
        ],
        quiz: [
          {
            q: "What is the first priority in the harassment case?",
            options: [
              "Naming a suspect publicly.",
              "Preserving evidence, securing accounts, and addressing the client's safety.",
              "Hacking the anonymous account.",
              "Emailing the sender."
            ],
            answer: 1,
            explain: "Safety and preservation precede attribution; deleted evidence cannot be recovered easily."
          },
          {
            q: "Which evidence is most likely to confirm the sender's identity?",
            options: [
              "Motive and a feeling.",
              "Subscriber or IP records obtained from the platforms through legal process.",
              "A handwriting analysis of an email.",
              "The client's suspicion."
            ],
            answer: 1,
            explain: "Platform records can connect accounts to identifiers; public indicators are supportive but rarely conclusive."
          },
          {
            q: "What should you do with a suspected but unproven attribution?",
            options: [
              "State it as fact in the report.",
              "Present it as a lead with the supporting indicators, alternatives, and the process needed to confirm it.",
              "Confront the suspect.",
              "Ignore it."
            ],
            answer: 1,
            explain: "Honest confidence levels and next steps are more useful and safer than overclaiming."
          }
        ]
      },
      {
        id: "lab-missing-elder",
        title: "Capstone: Missing Elder with Dementia",
        minutes: 30,
        level: "Applied",
        objectives: [
          "Coordinate a rapid missing-person response for a vulnerable adult.",
          "Identify the highest-value records and locations.",
          "Communicate with family under stress."
        ],
        sections: [
          { type: "p", text: "Scenario: Elena, age 78, has dementia and left her assisted-living facility at 4:20 p.m. in slippers and a light jacket. It is now 7:45 p.m., 42°F, and raining. The facility called her son, who called you. The police were notified at 6:00 p.m. and have a case number. Elena has a daughter she sometimes mentions, a bank card, and a habit of talking about 'going home' to a town she left decades ago." },
          { type: "h", text: "Tasks" },
          { type: "ol", items: [
            "List the immediate calls and information to give police and the facility.",
            "Identify the most likely locations and why.",
            "List records and technologies to check lawfully.",
            "Plan how to divide tasks among family/volunteers.",
            "Draft a 24-hour communication plan for the family.",
            "Identify when to expand to a broader search and who should coordinate."
          ] },
          { type: "h", text: "A strong approach would include" },
          { type: "ul", items: [
            "Confirm the police case number, the last sighting, what she was wearing, a recent photo, and whether a Silver Alert/endangered missing advisory is being considered.",
            "Check the facility: exits, camera footage, sign-out records, and anyone who spoke with her.",
            "Check her room for notes, missing items, purse, keys, and medication.",
            "Technology: Find My/Google location on any device, bank card activity through police/bank fraud line (not by impersonation), transit cameras, and neighborhood doorbell cameras with owners' help.",
            "Likely locations: the family home town route, church, grocery store, prior residence, bus station, park, hospital. People with dementia often head toward a familiar place and may not respond to their own name.",
            "Ground search: neighborhoods, hospitals, shelters, transit hubs, and waterways with trained teams. Do not send untrained searchers into unsafe areas alone.",
            "Flyers with police guidance: recent photo, clothing, description, police number. Avoid full address of the family.",
            "Family communication: a single point person, scheduled updates, privacy caution, and grief-aware tone.",
            "NamUs for missing adults, and clearinghouse resources."
          ] },
          { type: "h", text: "Common mistakes" },
 { type: "ul", items: [
            "Waiting for a 24-hour period (a myth, especially for dementia).",
            "Flooding social media with unverified sightings.",
            "Leaving the search to the facility or police without an active family advocate.",
            "Ignoring bank card activity, which can place a person in time and location.",
            "Treating a confused elder's statements as reliable directions."
          ] },
          { type: "callout", variant: "tip", title: "Self-check", text: "Do you have one timeline, one source for updates, and one person accountable for each task? Are you honest with the family about uncertainty?" }
        ],
        quiz: [
          {
            q: "How quickly should a missing elder with dementia be reported?",
            options: [
              "After 24 hours.",
              "Immediately; the 24-hour myth is dangerous, especially with dementia and weather exposure.",
              "After the facility finishes a search.",
              "Only after a court order."
            ],
            answer: 1,
            explain: "Vulnerable adults are endangered by the first hours; police should be notified immediately."
          },
          {
            q: "Which location is often most plausible for a person with dementia who says they want to go home?",
            options: [
              "A random new city.",
              "A former home or familiar town, church, or store from their past.",
              "The police station always.",
              "The airport bar."
            ],
            answer: 1,
            explain: "Long-term memory may dominate; the person may seek a familiar place from decades ago."
          },
          {
            q: "How should the family handle unverified sightings?",
            options: [
              "Post every claim immediately.",
              "Route them through a single coordinator who verifies with police before changing search priorities.",
              "Ignore all sightings.",
              "Send searchers alone to every address."
            ],
            answer: 1,
            explain: "Unverified reports waste scarce hours and can be dangerous; centralized verification keeps the search focused."
          }
        ]
      }
    ]
  }
);
