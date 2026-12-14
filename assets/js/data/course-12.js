/* PI Academy curriculum · Part 12
   Technical Security & Device Safety · Professional Sustainability */
window.PI_DATA = window.PI_DATA || [];
window.PI_DATA.push(
  {
    id: "technical-security",
    title: "Technical Security & Device Safety",
    icon: "🔐",
    blurb: "TSCM awareness, stalkerware response, and secure communications for investigators and clients.",
    lessons: [
      {
        id: "tscm-awareness",
        title: "TSCM & Eavesdropping Awareness",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Explain what TSCM is and why it requires specialists.",
          "Recognize common technical surveillance risks.",
          "Advise a client without destroying evidence or overpromising.",
        ],
        sections: [
          { type: "p", text: "TSCM (technical surveillance countermeasures) is the detection and mitigation of eavesdropping devices and technical security weaknesses: hidden cameras, audio bugs, GPS trackers, compromised networks, and insecure devices. A PI certificate does not make you a TSCM technician, and a cheap bug-sweeping gadget is not a sweep." },
          { type: "h", text: "Who needs TSCM" },
          { type: "ul", items: [
            "Executives, law firms, and companies handling sensitive negotiations.",
            "High-conflict divorce or custody clients who fear monitoring.",
            "Victims of stalking or domestic abuse.",
            "Anyone who has found an unfamiliar device or suspects a leak.",
            "Investigators themselves, whose own offices and devices are targets."
          ] },
          { type: "h", text: "Common risks" },
          { type: "ul", items: [
            "Consumer cameras, doorbells, and baby monitors with weak passwords.",
            "Stalkerware on phones and location-sharing in vehicles.",
            "Air tags and GPS trackers in bags or cars.",
            "Compromised email or cloud accounts.",
            "Malicious USB devices or phishing links.",
            "Hotel rooms, rental cars, and shared offices.",
            "Over-sharing on social media and public Wi-Fi."
          ] },
          { type: "h", text: "What an investigator can do" },
 { type: "ul", items: [
            "Take the client's concerns seriously and preserve, do not destroy, suspicious devices.",
            "Advise on account security: unique passwords, MFA, session review, recovery settings.",
            "Check for obvious unauthorized access with the account owner's authority.",
            "Recommend a certified TSCM professional for high-risk matters.",
            "Call police if a crime is suspected (stalking, unauthorized recording, trespass).",
            "Document findings and do not attribute a device to a person without evidence."
          ] },
          { type: "h", text: "What not to do" },
          { type: "ul", items: [
            "Do not smash or remove a suspected bug before photographing and preserving it.",
            "Do not hack the device or the suspected installer.",
            "Do not promise that a room is 'clean' without a proper sweep.",
            "Do not install spyware yourself, even for a client.",
            "Do not ignore the possibility of a legitimate device, such as a lender's GPS or a home security camera owned by a family member."
          ] },
          { type: "callout", variant: "tip", title: "The safe sweep priority", text: "Accounts and passwords first, then device hygiene, then physical space with a specialist if needed. Most leaks are digital and mundane, not tiny bugs in a lamp." },
          { type: "callout", variant: "legal", title: "Found devices are evidence", text: "A tracker may be evidence of stalking. Preserve photos, location, serial number, and chain of custody, and let police or counsel handle attribution." }
        ],
        quiz: [
          {
            q: "What is the appropriate role for a PI in a suspected bugging case?",
            options: [
              "Guarantee the room is clean after a visual check",
              "Preserve suspicious devices, harden digital accounts, document, and bring in a certified TSCM specialist for high-risk matters",
              "Hack the suspected device",
              "Confront the suspected installer"
            ],
            answer: 1,
            explain: "TSCM requires specialist equipment and training; investigators support preservation, digital hygiene, and referral."
          },
          {
            q: "You find a tracker on a client's car. What first?",
            options: [
              "Throw it in the river",
              "Photograph and preserve it, log location/serial, and notify police and counsel",
              "Use it to track the other party",
              "Confront the client's ex"
            ],
            answer: 1,
            explain: "It may be evidence of stalking, or a legitimate device; preservation and lawful reporting come first."
          },
          {
            q: "Which is usually the most common source of a data leak?",
            options: [
              "A tiny bug in a lamp",
              "Weak account security, reused passwords, phishing, and compromised devices",
              "The building's windows",
              "A neighbor's telescope"
            ],
            answer: 1,
            explain: "Digital and human factors dominate; physical eavesdropping is real but less common than account compromise."
          }
        ]
      },
      {
        id: "stalkerware-response",
        title: "Stalkerware & Device Compromise",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Recognize signs of stalkerware and unauthorized monitoring.",
          "Respond without endangering the client or destroying evidence.",
          "Advise on account and device safety planning.",
        ],
        sections: [
          { type: "p", text: "Stalkerware is software or hardware used to monitor another person without consent: location, messages, calls, camera, microphone, or browser activity. It is common in domestic abuse and high-conflict family matters. The client's safety plan comes before the investigation." },
          { type: "h", text: "Possible signs" },
          { type: "ul", items: [
            "Battery draining unusually fast or device overheating.",
            "Unfamiliar apps, device administrators, or accessibility permissions.",
            "The abuser knows things they should not: private conversations, locations, purchases.",
            "Unexpected account logins, password changes, or recovery settings controlled by someone else.",
            "Unfamiliar devices on the home Wi-Fi or in the car.",
            "A phone or laptop that was a gift from the other party."
          ] },
          { type: "h", text: "Safe response" },
          { type: "ol", items: [
            "Assess immediate danger and involve a domestic violence advocate or safety planner if needed.",
            "Do not confront the suspected abuser or suddenly remove a device if that could increase danger.",
            "Photograph suspicious settings, devices, and alerts before changes, if safe.",
            "Use a safe device (e.g., a new phone on a different account) to seek help.",
            "Change passwords from a safe device, enable MFA, and review recovery email/phone numbers.",
            "Consider a professional stalkerware check or TSCM specialist.",
            "Report to police if the client wants to pursue a criminal complaint, with evidence preserved.",
            "Document incidents for a protective order or custody case."
          ] },
          { type: "h", text: "Legal boundaries" },
          { type: "p", text: "Installing stalkerware on someone else's device may be a crime, even if the couple is married. Investigating the source does not authorize hacking the abuser's accounts. If the client has legal access to a shared account, document the basis. Counsel handles remedies." },
          { type: "h", text: "Account hardening checklist" },
 { type: "checklist", items: [
            "New unique passwords for email, banking, phone account, and social media.",
            "MFA, preferably an authenticator app or hardware key, not SMS if avoidable.",
            "Review active sessions and revoke unknown devices.",
            "Check forwarding rules and recovery contacts.",
            "Check voicemail PIN and carrier account permissions.",
            "Review cloud-sharing, family plans, and location sharing.",
            "Consider a new phone number and email if compromise is severe.",
            "Update the device and factory reset only after evidence/safety planning."
          ] },
          { type: "callout", variant: "warning", title: "Removing the spyware can escalate abuse", text: "Monitoring is often part of coercive control. A sudden change can trigger retaliation. Coordinate with a victim advocate before altering devices."
          },
          { type: "callout", variant: "tip", title: "Preserve, then secure", text: "Take dated photos of the device, apps, and settings first, if safe. Then harden. A protective order case benefits from clear evidence."
          }
        ],
        quiz: [
          {
            q: "What is the first priority in a suspected stalkerware case?",
            options: [
              "Removing the app immediately",
              "The client's physical safety and a coordinated safety plan",
              "Confronting the suspect",
              "Publishing the evidence"
            ],
            answer: 1,
            explain: "Removing monitoring can escalate danger; safety planning and evidence preservation come first."
          },
          {
            q: "Which account step is most important?",
            options: [
              "Changing only your social media bio",
              "Securing email and phone accounts with unique passwords, MFA, and session review",
              "Deleting all apps",
              "Turning off the device forever"
            ],
            answer: 1,
            explain: "Email and phone accounts are recovery keys for everything else; securing them is foundational."
          },
          {
            q: "What should you avoid doing with a suspected tracker or spyware?",
            options: [
              "Photographing it",
              "Hacking the suspected abuser's accounts to find out who installed it",
              "Reporting to police",
              "Documenting for court"
            ],
            answer: 1,
            explain: "Retaliation in kind is unlawful; work through preservation, counsel, and law enforcement."
          }
        ]
      },
      {
        id: "secure-communications",
        title: "Secure Communications & Client Data",
        minutes: 17,
        level: "Core",
        objectives: [
          "Choose tools based on a realistic threat model.",
          "Set up baseline protections for devices and accounts.",
          "Handle client data with purpose limitation and secure retention."
        ],
        sections: [
          { type: "p", text: "You do not need to be a spy; you need to be a hard target with good habits. Security is proportional to the risk: a routine background check does not need the same setup as a domestic violence case or an executive matter." },
          { type: "h", text: "Threat modeling in three questions" },
          { type: "ol", items: [
            "What am I protecting? (client identity, evidence, sources, my location)",
            "Who might want it? (opposing party, counsel, insurer, criminal network, curious employees, data thieves)",
            "What would the impact be if it were exposed or altered? (embarrassment, case loss, violence, breach notification)"
          ] },
          { type: "h", text: "Baseline protections" },
 { type: "ul", items: [
            "Password manager with unique passwords and MFA on everything.",
            "Full-disk encryption on laptop and phone; secure lock screens.",
            "Updated operating systems and apps; remove unused software.",
            "Separate business and personal accounts/devices where practical.",
            "Encrypted messaging for sensitive case talk; confirm the recipient's setup.",
            "VPN on untrusted networks, with realistic expectations about its limits.",
            "Encrypted backups, tested; one offline copy.",
            "Secure deletion and a retention schedule at case close.",
            "Least privilege: staff see only what they need."
          ] },
          { type: "h", text: "Handling client data" },
          { type: "ul", items: [
            "Collect only what the case needs; document the purpose.",
            "Store in access-controlled folders with named users.",
            "Share by secure link rather than plain attachments where possible.",
            "Redact before sending to people who do not need everything.",
            "Log transfers of evidence and reports.",
            "Have a breach plan: who to call, how to revoke access, how to notify counsel.",
            "Follow contractual and legal retention requirements."
          ] },
          { type: "h", text: "Common mistakes" },
          { type: "ul", items: [
            "Discussing case details on speakerphone in public.",
            "Emailing the client's full file to their personal account without agreement.",
            "Reusing the same password for databases and email.",
            "Leaving devices unlocked in vehicles.",
            "Sending sensitive info in calendar invites or file names.",
            "Assuming a VPN makes you anonymous rather than protected."
          ] },
          { type: "callout", variant: "tip", title: "Protect the metadata too", text: "File names, headers, and cloud-sharing permissions can leak as much as the document. Use neutral names and check sharing settings." }
        ],
        quiz: [
          {
            q: "What determines how much security is appropriate?",
            options: [
              "The price of your software",
              "A realistic threat model: what you protect, from whom, and the impact of exposure",
              "What other agencies do",
              "The size of your office"
            ],
            answer: 1,
            explain: "Proportional, purpose-driven protection is more sustainable than either neglect or theatrical overkill."
          },
          {
            q: "Which is a baseline must-have?",
            options: [
              "A dedicated burner phone for every case",
              "Unique passwords with MFA, device encryption, and updates",
              "A hidden safe",
              "An anonymous social media account"
            ],
            answer: 1,
            explain: "These fundamentals block the most common compromises at low cost."
          },
          {
            q: "How should client files be shared with a client who wants them by personal email?",
            options: [
              "Send everything immediately",
              "Discuss the risk, confirm the client's preference in writing, and use secure transfer or redaction where possible",
              "Post it on your website",
              "Refuse all communication"
            ],
            answer: 1,
            explain: "Informed client choice plus secure options balances service and confidentiality."
          }
        ]
      }
    ]
  },

  {
    id: "professional-sustainability",
    title: "Professional Sustainability",
    icon: "🌱",
    blurb: "Vicarious trauma, burnout, ethical pressure, and building your professional library.",
    lessons: [
      {
        id: "vicarious-trauma",
        title: "Vicarious Trauma & Compassion Fatigue",
        minutes: 15,
        level: "Core",
        objectives: [
          "Recognize the signs of vicarious trauma.",
          "Use debriefing, boundaries, and support.",
          "Know when to seek professional help."
        ],
        sections: [
          { type: "p", text: "Investigators hear detailed accounts of abuse, fraud, death, and betrayal. Empathy is a professional asset, but it carries a cost. Vicarious trauma is a normal response to repeated exposure to other people's pain, not a sign of weakness." },
          { type: "h", text: "Signs" },
          { type: "ul", items: [
            "Intrusive images or thoughts about a case.",
            "Cynicism, irritability, numbness, or dread before interviews.",
            "Sleep problems, nightmares, or hypervigilance.",
            "Withdrawing from friends or family.",
            "Difficulty feeling compassion or pleasure.",
            "Substance use, reckless driving, or overwork as escape.",
            "Changes in worldview: 'everyone is lying', 'nothing matters'."
          ] },
          { type: "h", text: "Protective practices" },
 { type: "checklist", items: [
            "Debrief difficult work with a supervisor or peer who understands confidentiality.",
            "Take breaks between heavy cases when possible.",
            "Keep boundaries: you are an investigator, not the savior or the therapist.",
            "Exercise, sleep, hobbies, and human connection are operational necessities, not luxuries.",
            "Use a peer support or employee assistance program; many associations offer resources.",
            "Limit graphic material review to what the case needs.",
            "Notice when you are bringing cases home and use a closing ritual.",
            "Seek a trauma-informed therapist if symptoms persist or impair functioning."
          ] },
          { type: "h", text: "For supervisors and owners" },
          { type: "p", text: "Model limits, provide debriefing, rotate disturbing assignments, and make help-seeking safe. A culture that prizes toughness at the expense of health produces mistakes, turnover, and harm." },
          { type: "callout", variant: "warning", title: "Confidentiality in support", text: "A therapist or peer supporter can help without case details. Share only what is necessary, and use the client-confidentiality framework your firm has established." },
          { type: "callout", variant: "tip", title: "The warning sign that matters", text: "If you would not want a colleague to work with a client while feeling as you feel now, that is a signal to get support and reduce the load." }
        ],
        quiz: [
          {
            q: "Vicarious trauma is best understood as:",
            options: [
              "A weakness that should be hidden",
              "A normal occupational response to repeated exposure to others' trauma",
              "A reason to quit immediately",
              "A contagious disease"
            ],
            answer: 1,
            explain: "Normalizing it reduces shame and encourages early support; it is occupational, not a character flaw."
          },
          {
            q: "Which practice helps most day to day?",
            options: [
              "Watching every graphic video in full",
              "Boundaries, breaks, peer debriefing, and healthy routines",
              "Drinking to unwind",
              "Ignoring symptoms"
            ],
            answer: 1,
            explain: "Sustainable habits and support address the cumulative load; avoidance and excess make it worse."
          },
          {
            q: "When should an investigator seek professional help?",
            options: [
              "Never; it is part of the job",
              "When symptoms persist, impair functioning, or involve intrusive images, sleep problems, or substance use",
              "Only after a client complaint",
              "Only if a supervisor orders it"
            ],
            answer: 1,
            explain: "Persistent or impairing symptoms deserve trauma-informed professional care, just as a physical injury would."
          }
        ]
      },
      {
        id: "burnout",
        title: "Burnout, Isolation & Physical Health",
        minutes: 15,
        level: "Core",
        objectives: [
          "Distinguish burnout from ordinary fatigue.",
          "Address the practical health risks of investigative work.",
          "Build routines that survive an irregular schedule."
        ],
        sections: [
          { type: "p", text: "Investigative work can mean long drives, overnight surveillance, emotional clients, financial uncertainty, and solitude. Burnout is chronic exhaustion plus detachment and reduced effectiveness, often tied to workload and lack of control or support." },
          { type: "h", text: "Signs" },
          { type: "ul", items: [
            "Cynicism about clients, cases, or the profession.",
            "Feeling ineffective despite effort.",
            "Dread of ordinary tasks; procrastination.",
            "Sleep disruption, headaches, digestive issues, high blood pressure.",
            "Withdrawing from colleagues and family.",
            "Using food, alcohol, or spending to cope.",
            "Driving fatigue and near-misses."
          ] },
          { type: "h", text: "Practical fixes" },
          { type: "ul", items: [
            "Raise rates or reduce volume rather than working 80 hours a week.",
            "Set office hours and a hard stop; surveillance has exceptions, but every week should not.",
            "Batch admin work and use checklists to reduce decision fatigue.",
            "Take days off without feeling guilty; schedule them.",
            "Build a peer network, not just clients.",
            "Move daily, eat regularly, hydrate, and get screened by a doctor.",
            "Sleep before driving; if sleepy, stop. A missed hour is better than a crash.",
            "Delegate or subcontract what drains you.",
            "Review your business quarterly: money, stress, values, and direction."
          ] },
          { type: "h", text: "The isolation problem" },
          { type: "p", text: "Many investigators work alone, from cars and home offices. Schedule human contact: association meetings, training, peer calls, and family time that is not interrupted by case notifications. Isolation worsens both mental health and decision quality." },
          { type: "callout", variant: "tip", title: "The 10-year question", text: "Would you still want to do this in ten years with your current schedule and income? If not, what would need to change? Write the answer and schedule a change rather than waiting for a crisis." },
          { type: "callout", variant: "warning", title: "Do not drive drowsy", text: "Fatigue impairs driving like alcohol. Pull over, rest, or end the shift. Document the reason. Clients would rather have an honest log than a wrecked vehicle."
          }
        ],
        quiz: [
          {
            q: "Burnout is best described as:",
            options: [
              "A shortage of clients",
              "Chronic exhaustion, detachment, and reduced effectiveness from prolonged work stress",
              "A lack of technical skill",
              "A personality disorder"
            ],
            answer: 1,
            explain: "It is an occupational syndrome, addressed through workload, control, support, and recovery."
          },
          {
            q: "Which is a professional safety rule?",
            options: [
              "Finish the shift no matter how tired you are",
              "Stop and rest when drowsy; document the interruption honestly",
              "Drink energy drinks and continue",
              "Ask the subject to drive slower"
            ],
            answer: 1,
            explain: "Drowsy driving is dangerous and unprofessional; honest documentation preserves the case."
          },
          {
            q: "How can an owner reduce burnout?",
            options: [
              "Take every job at any price",
              "Adjust pricing, workload, delegation, and schedule while building peer support",
              "Work alone more",
              "Ignore sleep"
            ],
            answer: 1,
            explain: "Structural changes in workload, money, and support are more effective than willpower alone."
          }
        ]
      },
      {
        id: "ethics-under-pressure",
        title: "Ethics Under Pressure",
        minutes: 16,
        level: "Core",
        objectives: [
          "Recognize the situations that erode ethical judgment.",
          "Apply a consistent decision process.",
          "Document decisions and seek consultation early."
        ],
        sections: [
          { type: "p", text: "Most ethical failures are not dramatic. They are small compromises made under pressure: rounding up an hour, leaving out an inconvenient fact, using a database for a friend, skipping a consent step because the case is urgent, or testifying with more certainty than you have." },
          { type: "h", text: "Pressure sources" },
          { type: "ul", items: [
            "A client who is paying a lot and wants a result.",
            "A deadline that seems to justify shortcuts.",
            "Financial stress in your own business.",
            "A belief that the subject deserves it.",
            "Loyalty to a colleague or firm.",
            "A theory you have invested months in.",
            "Fear of looking incompetent."
          ] },
          { type: "h", text: "A decision routine" },
 { type: "ol", items: [
            "Stop and name the actual choice.",
            "Is it legal? Check the specific rule, not the general vibe.",
            "Would I be comfortable explaining it under oath to a stranger?",
            "Would I be comfortable if the opposing side did it to my client?",
            "Who could be harmed, and can the goal be achieved more proportionately?",
            "What would my professional association's code say?",
            "Document the decision and consult counsel or a mentor if uncertain."
          ] },
          { type: "h", text: "Common pressure scenarios" },
          { type: "table", head: ["Scenario", "The trap", "Professional response"], rows: [
            ["Client asks you to record secretly in an all-party state", "Convenience and urgency", "Decline, explain, offer consented recording or notes"],
            ["You find a fact that damages your client's case", "Loyalty", "Report it; counsel decides how to handle it"],
            ["A database query for a friend", "It seems harmless", "Decline; audit trails exist and misuse can end your access and license"],
            ["Surveillance found nothing but the budget is spent", "Pressure to justify the fee", "Report the negative finding and the diligence"],
            ["You made a small error in an affidavit", "Embarrassment", "Correct it immediately through counsel"],
            ["You are offered a gift by a client", "Gratitude", "Follow policy; disclose; avoid anything that looks like influence"],
            ["You witnessed a colleague cut corners", "Loyalty vs. duty", "Raise it directly if safe, report through the proper channel, and document"]
          ] },
          { type: "callout", variant: "tip", title: "Consult early", text: "A five-minute call with counsel or a senior colleague before acting is cheaper than an explanation after. Keep a note of the advice." },
          { type: "callout", variant: "warning", title: "The slippery-slope test", text: "If the next compromise is easier than the first, you are already on the slope. Re-set the standard now."
          }
        ],
        quiz: [
          {
            q: "Which situation is an ethical pressure point?",
            options: [
              "A clear written scope and budget",
              "A large-paying client who pushes for a favorable conclusion",
              "A peer review",
              "A documented negative finding"
            ],
            answer: 1,
            explain: "Financial dependence on a result can bend judgment; documented scope and independent review are safeguards."
          },
          {
            q: "What should you do after making an error in a sworn document?",
            options: [
              "Hope nobody notices",
              "Notify counsel and correct it promptly through the proper process",
              "Blame the client",
              "Delete the file"
            ],
            answer: 1,
            explain: "Prompt correction is both ethical and far less damaging than concealment, which can become perjury or fraud."
          },
          {
            q: "A useful ethical test is:",
            options: [
              "Will this make the client happy?",
              "Would I be comfortable explaining this under oath, and if the other side did it to my client?",
              "Is it cheaper?",
              "Does everyone else do it?"
            ],
            answer: 1,
            explain: "Reciprocity plus transparency under oath cuts through rationalization."
          }
        ]
      },
      {
        id: "professional-library",
        title: "Building Your Professional Library",
        minutes: 15,
        level: "Core",
        objectives: [
          "Choose books and courses by skill gap rather than hype.",
          "Use practitioner-recommended sources critically.",
          "Build a continuing-education habit tied to real cases."
        ],
        sections: [
          { type: "p", text: "The best learning blend is: a broad course like this one, a few deep practitioner references, your state's actual statutes, and supervised field experience. Books reward you in proportion to the questions you bring to them." },
          { type: "h", text: "Widely recommended core references" },
          { type: "table", head: ["Category", "Titles often recommended by working investigators"], rows: [
            ["General practice", "Practical Handbook for Professional Investigators (Rory J. McMahon); Introduction to Conducting Private Investigations (Philip Becnel); The Complete Idiot's Guide to Private Investigating (Steven Kerry Brown)"],
            ["Documentation", "Principles of Investigative Documentation (Philip Becnel)"],
            ["OSINT & privacy", "Open Source Intelligence Techniques (Michael Bazzell); Extreme Privacy (Michael Bazzell); How to Find Out Anything (Don MacLeod)"],
            ["Interviewing", "Spy the Lie (Houston, Floyd & Carnicero) for narrative themes; read alongside the scientific literature on deception, since no behavioral cue is a reliable lie detector"],
            ["Fraud", "Fraud Examination (W. Steve Albrecht et al.); Corporate Fraud Handbook (Joseph T. Wells)"],
            ["Forensics", "Practical Crime Scene Processing and Investigation (Ross M. Gardner)"],
            ["Legal investigation", "Materials published by NALI, state associations, and your licensing board's exam outline"]
          ] },
          { type: "h", text: "Courses and credentials worth considering" },
          { type: "ul", items: [
            "Your state's approved pre-licensing course, if required.",
            "NALI's Certified Legal Investigator (CLI) program for experienced litigation investigators.",
            "ACFE's Certified Fraud Examiner (CFE) for fraud-focused work.",
            "OSINT training from established providers (e.g., SANS SEC587, IACIS) for technical depth.",
            "Local association training and mentorship programs.",
            "Community college or university certificates in criminal justice, cybersecurity, or accounting."
          ] },
          { type: "h", text: "How to study a book" },
          { type: "ol", items: [
            "Pick a real question from your practice.",
            "Read one chapter with a notebook; write three things you will try.",
            "Practice them in a drill or on an active file with supervision.",
            "Write a one-page summary of what worked and what did not.",
            "Teach it to a colleague or in your report template.",
            "Revisit in six months; memory fades and editions change."
          ] },
          { type: "h", text: "Reading critically" },
          { type: "ul", items: [
            "Check edition and publication date; law and technology age quickly.",
            "Separate practical experience from empirical claims; look for sources.",
            "Be skeptical of any 'no-fail' technique or guaranteed detection method.",
            "Prefer books that discuss limits, ethics, and errors, not just war stories.",
            "Cross-check legal statements against your own state's statute or counsel."
          ] },
          { type: "callout", variant: "tip", title: "The two-book rule", text: "At any time, keep one book for your current skill gap and one for general curiosity. Finish or abandon deliberately; a shelf of unread books is not knowledge." },
          { type: "callout", variant: "legal", title: "This is a map, not the territory", text: "Book lists and course outlines are starting points. Only official sources can tell you what your jurisdiction requires, and only supervised practice builds competence."
          }
        ],
        quiz: [
          {
            q: "How should you choose your next professional book?",
            options: [
              "By what is most popular online",
              "By the skill gap you actually need to close and how you will practice it",
              "By the cover",
              "By what your competitor reads"
            ],
            answer: 1,
            explain: "Purposeful reading tied to practice converts information into skill."
          },
          {
            q: "Which source should override a book when they conflict on licensing?",
            options: [
              "The book, because it was edited",
              "Your state's official statute and regulator",
              "A forum post",
              "The most expensive course"
            ],
            answer: 1,
            explain: "Books go out of date; the official regulator is authoritative."
          },
          {
            q: "How should claims about deception detection be treated?",
            options: [
              "As certain methods",
              "With caution, comparing them to scientific evidence and using them only as question-generating leads",
              "As legal proof",
              "As irrelevant"
            ],
            answer: 1,
            explain: "Behavioral lie detection has weak empirical support; content analysis and evidence remain central."
          }
        ]
      }
    ]
  }
);
