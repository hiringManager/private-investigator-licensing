/* PI Academy curriculum · Part 5
   Advanced Surveillance · Financial Investigations · Cyber & Technology */
window.PI_DATA = window.PI_DATA || [];
window.PI_DATA.push(
  {
    id: "advanced-surveillance",
    title: "Advanced Surveillance & Technical Operations",
    icon: "📡",
    blurb: "Team operations, night work, drones, GPS tracking law, and covert technical monitoring.",
    lessons: [
      {
        id: "team-surveillance",
        title: "Team Surveillance Operations",
        minutes: 20,
        level: "Advanced",
        objectives: [
          "Assign roles for a multi-investigator surveillance.",
          "Set up communications, handoffs, and abort criteria.",
          "Debrief and reconcile team documentation."
        ],
        sections: [
          { type: "p", text: "Some assignments exceed a solo investigator: a subject with multiple exits, a target who runs counter-surveillance, or a venue that needs continuous coverage. A team multiplies capability only when it is coordinated. Untrained teams are louder than one careful person." },
          { type: "h", text: "Roles" },
          { type: "table", head: ["Role", "Responsibility"], rows: [
            ["Coordinator", "Tracks the big picture, assigns positions, communicates with the client, authorizes break-off"],
            ["Lead", "Closest to the subject, calls turns and stops, avoids over-exposure"],
            ["Secondary", "Leapfrogs ahead, covers lights and turns, takes lead when the primary is burned"],
            ["Foot element", "Follows into venues, transit, and pedestrian areas"],
            ["Photographer / logger", "Captures exhibits and records the chronology; may double as secondary"]
          ] },
          { type: "h", text: "Communications discipline" },
          { type: "ul", items: [
            "Agree on an encrypted channel and a backup method.",
            "Use plain language and short position reports: 'Subject northbound on Elm from 12th, gray Camry.'",
            "No unnecessary chatter; the lead needs the channel clear.",
            "Agree on code words for compromise, for a police stop, and for emergency.",
            "Every member has authority to break off for safety. No one is criticized for it.",
            "Keep client names out of lock-screen notifications and group titles."
          ] },
          { type: "h", text: "Handoffs and positioning" },
          { type: "p", text: "Good teams get ahead of the subject instead of racing to stay behind. If the subject turns, the secondary positioned on a parallel road can pick them up. Handoffs should happen at natural cover points: lights, busy intersections, parking garages. Never run lights, weave through traffic, or attempt to catch up at unsafe speed. Losing a subject is recoverable; a crash or confrontation is not." },
          { type: "h", text: "Briefing" },
          { type: "checklist", items: [
            "Subject and vehicle profile with photos and plates.",
            "Known addresses, schedule, associates, and likely destinations.",
            "Legal limits: public observation only, recording rules, no trespass.",
            "Roles, vehicles, comms, check-in times, and abort criteria.",
            "What a successful shift looks like, and what to do with a negative result.",
            "Emergency plan: police contact, medical, rally point."
          ] },
          { type: "h", text: "Documentation" },
          { type: "p", text: "Each member keeps contemporaneous notes. The coordinator maintains a master chronology. Exhibit naming is agreed up front (case-exhibit-device-sequence). At the end of the shift, the team reconciles times, route, and observations while memory is fresh. Gaps are recorded honestly." },
          { type: "callout", variant: "warning", title: "A team is not a chase crew", text: "Hollywood pursuit driving is a liability, not a skill. The goal is documented observation, not dramatic following. If the subject is driving recklessly, break off and document." },
          { type: "callout", variant: "tip", title: "Train before you need it", text: "Practice handoffs, radio phrases, and venue work on an ordinary drive with a colleague. Competence in calm conditions is what makes coordination survive a real case." }
        ],
        quiz: [
          {
            q: "What is the main advantage of a properly run surveillance team?",
            options: [
              "It can drive faster and run lights.",
              "It maintains coverage across turns and exits while reducing each member's exposure.",
              "It eliminates the need for logs.",
              "It allows members to enter private property."
            ],
            answer: 1,
            explain: "Distributed positions let the team cover more routes and hand off, so no single vehicle has to stay dangerously close."
          },
          {
            q: "Who should be able to call a break-off?",
            options: [
              "Only the client.",
              "Only the coordinator.",
              "Any team member, for safety or compromise.",
              "The subject."
            ],
            answer: 2,
            explain: "Safety decisions cannot wait for permission. Every member should be empowered to break off and explain afterward."
          },
          {
            q: "Which is the best handoff technique?",
            options: [
              "Speed up to stay directly behind the subject.",
              "Have the secondary move ahead on a parallel route and pick up the subject at a natural point.",
              "Flash lights to signal the lead.",
              "Pull alongside the subject at a light."
            ],
            answer: 1,
            explain: "Getting ahead reduces exposure and makes turns easier to cover without dangerous driving."
          }
        ]
      },
      {
        id: "night-operations",
        title: "Night Surveillance & Low-Light Work",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Prepare equipment and a plan for low-light observation.",
          "Balance visibility, safety, and legal constraints.",
          "Document conditions that affect what can and cannot be seen."
        ],
        sections: [
          { type: "p", text: "Night work changes the technical and human risk picture: less visibility, more fatigue, and more suspicion. The legal rules do not change. Night vision does not create a right to see into a home." },
          { type: "h", text: "Equipment" },
          { type: "ul", items: [
            "Camera with good low-light performance and a fast lens; learn manual exposure before the case.",
            "Tripod or window mount; image stabilization for video.",
            "Binoculars or monocular for observation, not for peering into private spaces.",
            "Red-filtered flashlight for map and notes, preserving night vision.",
            "Spare batteries, memory cards, and a charged phone.",
            "Reflective safety vest if you must be near traffic. It is safety equipment, not a disguise.",
            "Weather gear suitable for standing outside; cold and wet leads to poor judgment."
          ] },
          { type: "h", text: "Technique" },
          { type: "ul", items: [
            "Scout the location in daylight first: entrances, lighting, parking, sightlines, and exits.",
            "Use ambient street lighting; position for angle rather than proximity.",
            "Photograph the scene wide first, so a later close-up has context.",
            "Record lighting conditions, distance, obstructions, and camera settings in the log.",
            "Be prepared to move when a subject approaches; a dark figure standing near a home is a safety and legal problem.",
            "Do not use headlights-off driving. If you must move at night, drive normally and legally."
          ] },
          { type: "h", text: "Safety" },
          { type: "checklist", items: [
            "Tell someone your location and check-in time.",
            "Park legally with an exit route; avoid isolated industrial areas alone if possible.",
            "Watch for dogs, intoxicated people, and hostile groups; leave early rather than late.",
            "Stay hydrated and take breaks; fatigue causes errors and crashes.",
            "Keep your phone accessible and emergency numbers set.",
            "Avoid confrontations; you are an observer, not security."
          ] },
          { type: "h", text: "Legal" },
          { type: "p", text: "Public streets remain public at night, but persistent following, parking outside a home for hours, or using night vision to look through windows can cross into harassment or intrusion. Keep a legitimate purpose, maintain distance, and stop when the purpose is served or the client asks for something invasive." },
          { type: "callout", variant: "warning", title: "Fatigue is a surveillance hazard", text: "Long night shifts degrade attention and driving. Plan rotation, sleep, and a hard stop. A missed detail from exhaustion is worse than admitting you need a second shift." }
        ],
        quiz: [
          {
            q: "Which practice is appropriate at night?",
            options: [
              "Driving without headlights to avoid detection.",
              "Scouting the location in daylight and using lawful vantage points with documented conditions.",
              "Using night vision to look through a subject's window.",
              "Standing in a subject's driveway for a better angle."
            ],
            answer: 1,
            explain: "Preparation and lawful positioning matter more at night, not less. Headlights-off driving is dangerous and illegal in many circumstances, and peering into homes is intrusion."
          },
          {
            q: "Why should lighting and visibility conditions be logged?",
            options: [
              "To fill space in the report.",
              "Because they affect what could be observed and how reliable the identification is.",
              "Because courts require weather reports.",
              "To bill for equipment."
            ],
            answer: 1,
            explain: "A documented observation is only as good as the conditions: distance, light, obstructions, and duration all affect reliability."
          },
          {
            q: "What is the main legal difference between day and night surveillance?",
            options: [
              "There is none; privacy law still applies the same way.",
              "Everything is legal at night because people cannot expect privacy.",
              "Surveillance is prohibited after dark.",
              "Only police can work at night."
            ],
            answer: 0,
            explain: "Darkness does not reduce a person's privacy rights or authorize trespass, harassment, or recording violations."
          }
        ]
      },
      {
        id: "drone-operations",
        title: "Drone & Aerial Investigation",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Identify when a drone is genuinely useful and lawful.",
          "Understand basic aviation, registration, and privacy constraints.",
          "Document aerial evidence properly."
        ],
        sections: [
          { type: "p", text: "Drones can document a large scene, inspect a roof, or support a search coordination effort. They are also regulated aircraft and a privacy flashpoint. A PI certificate does not grant drone authority." },
          { type: "h", text: "Rules to verify (U.S. example)" },
          { type: "ul", items: [
            "Register the drone and follow commercial operation rules (FAA Part 107 for most paid work).",
            "Pilots need the appropriate certificate or must operate under a valid exception.",
            "Respect airspace restrictions and obtain authorizations where required.",
            "Keep the aircraft in visual line of sight and below the applicable altitude limits unless authorized otherwise.",
            "Do not fly over people or moving vehicles without meeting the rules or waivers.",
            "Never interfere with police, fire, or medical aircraft; never fly in restricted airspace near emergencies.",
            "State and local privacy, trespass, and harassment laws still apply."
          ] },
          { type: "h", text: "Lawful, useful missions" },
          { type: "ul", items: [
            "Documenting a large accident or industrial scene with the client's permission.",
            "Roof or property condition inspection for an insured, with owner consent.",
            "Mapping a property boundary or construction site from legal altitude.",
            "Search support in coordination with law enforcement or a licensed search organization.",
            "Event security assessment over public space where rules allow.",
            "Marketing imagery with consent."
          ] },
          { type: "h", text: "What not to do" },
          { type: "ul", items: [
            "Hover outside someone's window or over their fenced yard to observe them.",
            "Follow a person or vehicle from the air.",
            "Fly over crowds, emergency scenes, or restricted facilities.",
            "Use a drone as a substitute for lawful trespass authority.",
            "Promise a client aerial surveillance of a private individual."
          ] },
          { type: "h", text: "Evidence handling" },
          { type: "p", text: "Preserve original media files and flight telemetry/logs. Note the date, time, location, pilot, aircraft ID, altitude, weather, and camera settings. Maintain a chain of custody for the storage card. Be ready to explain airspace compliance and what the imagery does and does not show." },
          { type: "callout", variant: "legal", title: "Drones are not covert", text: "They are visible and audible, and their flight paths are increasingly logged. The legal risk of voyeuristic use is high and the reputational damage higher. Use them for scene documentation, not spying." },
          { type: "callout", variant: "tip", title: "Hire a licensed pilot when needed", text: "If aerial work is not a core skill, contract a Part 107 pilot with insurance and evidence experience. You stay responsible for the legal purpose and the client relationship." }
        ],
        quiz: [
          {
            q: "Which drone use is most likely to be appropriate for an investigator?",
            options: [
              "Hovering outside a subject's bedroom window.",
              "Documenting a large industrial accident scene from a lawful altitude with the client's permission.",
              "Following a subject's car from the air.",
              "Flying over a crowd to identify individuals."
            ],
            answer: 1,
            explain: "Scene documentation is a normal aerial use; voyeuristic observation and pursuit raise serious privacy and safety issues."
          },
          {
            q: "What should accompany aerial imagery as evidence?",
            options: [
              "Only the edited highlight reel.",
              "Original media, telemetry/logs, date/time/location, pilot certificate, and custody records.",
              "A social media post.",
              "The client's verbal assurance."
            ],
            answer: 1,
            explain: "Aerial evidence must be authenticated: who flew, when, where, with what equipment and permissions, and that the files are unaltered."
          },
          {
            q: "Does a private investigator license authorize drone flights?",
            options: [
              "Yes, a PI license replaces aviation rules.",
              "No; aviation rules apply separately and must be followed.",
              "Only at night.",
              "Only over private property."
            ],
            answer: 1,
            explain: "Drone operation is governed by aviation law in addition to privacy and PI rules; a PI license is not an aviation authorization."
          }
        ]
      },
      {
        id: "gps-tracking",
        title: "GPS & Covert Tracking Technology",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Explain why covert GPS tracking is legally hazardous.",
          "Identify lawful alternatives.",
          "Respond professionally when a client requests tracking.",
        ],
        sections: [
          { type: "p", text: "Covert GPS trackers are one of the most common illegal requests investigators receive. The technology is cheap and the temptation is obvious. The legal exposure is not: criminal tracking statutes, civil privacy claims, and evidence exclusion can wreck a case." },
          { type: "h", text: "How trackers work" },
          { type: "p", text: "Devices use GPS, cellular, or Wi-Fi positioning and report location to an app or server. They may be magnetic, wired into a vehicle, or hidden in an object. \"It was on the client's spouse's car\" is not a legal basis." },
          { type: "h", text: "The legal landscape" },
          { type: "ul", items: [
            "Fourth Amendment case law limits government tracking, especially long-term monitoring and physical trespass on vehicles (see United States v. Jones and Carpenter v. United States). Private actors are differently situated, but that does not make it legal.",
            "Many states have statutes specifically criminalizing covert electronic tracking without consent or a court order, with exceptions for law enforcement under warrants and for owners of the vehicle.",
            "Vehicle ownership matters: if the client is the sole owner, tracking their own vehicle may be lawful, but if another person drives it, their privacy interests matter.",
            "Consent of the driver/owner is the cleanest basis. Court orders are another. A client's anger is not.",
            "Civil liability can include invasion of privacy and stalking statutes."
          ] },
          { type: "h", text: "Lawful alternatives" },
          { type: "ul", items: [
            "Manual surveillance focused on specific questions.",
            "Tracking on a vehicle the client owns and controls, with documented consent and counsel review.",
            "Court-authorized electronic monitoring in litigation.",
            "Vehicle data obtained by subpoena or through connected-car accounts the owner controls.",
            "Public records, toll records via legal process, and parking/registration data where lawful.",
            "An agreed parenting or asset-sharing app if both parties consent."
          ] },
          { type: "h", text: "What to say to a client" },
          { type: "p", text: "Explain the specific risk in plain language: 'In this state, placing a tracker on a vehicle you do not own can be a crime, and the evidence could be excluded. I can do lawful surveillance, or we can ask your attorney about a court order.' Document the request and your advice." },
          { type: "callout", variant: "legal", title: "Never DIY the law", text: "Do not attach a tracker and 'check with the lawyer later'. The act happens now. If ownership, consent, or jurisdiction is unclear, stop and get counsel's written guidance." },
          { type: "callout", variant: "warning", title: "Discovering someone else's tracker", text: "If you find a tracker on a client's vehicle, photograph it, preserve it, notify police and counsel, and do not destroy or tamper with it without advice. It may be evidence of stalking, or it may belong to a legitimate party such as a lender." }
        ],
        quiz: [
          {
            q: "A client asks you to put a GPS tracker on their ex's car. What is the correct response?",
            options: [
              "Do it; the client has a good reason.",
              "Do it but delete the data if challenged.",
              "Decline unless there is consent or clear legal authority, explain the risk, and document the request.",
              "Ask the ex's neighbor to put it on."
            ],
            answer: 2,
            explain: "The client's motive does not create authority over another person's vehicle. Tracking can be criminal and civilly actionable."
          },
          {
            q: "Which is generally the cleanest lawful basis for GPS monitoring?",
            options: [
              "Suspicion of infidelity.",
              "Consent from the vehicle owner/driver or a court order, after legal review.",
              "The investigator's curiosity.",
              "A rumor from a neighbor."
            ],
            answer: 1,
            explain: "Consent or judicial authorization addresses the privacy interests involved. Client suspicion alone does not."
          },
          {
            q: "You find a tracker under a client's car. What should you do?",
            options: [
              "Throw it away immediately.",
              "Photograph it, preserve it, and notify police and counsel before deciding anything.",
              "Use it to track the other party.",
              "Hide it in the client's house."
            ],
            answer: 1,
            explain: "It may be evidence of stalking or a legitimate device. Preservation and lawful reporting are the professional steps."
          }
        ]
      },
      {
        id: "technical-monitoring",
        title: "Covert Cameras & Technical Monitoring",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Distinguish lawful client-property monitoring from unlawful covert surveillance.",
          "Recognize audio recording and privacy issues.",
          "Handle captured data securely and ethically."
        ],
        sections: [
          { type: "p", text: "Cameras and audio devices are everywhere, and clients often ask investigators to install or exploit them. The question is not whether the technology works, but who owns the space, who consented, and what is being captured." },
          { type: "h", text: "Scenarios and considerations" },
          { type: "table", head: ["Scenario", "Usually lawful?", "Key considerations"], rows: [
            ["Nanny cam in a client's own living room", "Often, with limits", "No bathrooms/bedrooms of others; state notice/consent rules; employee expectations"],
            ["Camera in a shared rental property", "Risky", "Roommates have privacy interests; consent of all may be needed"],
            ["Audio recording of employees' phone calls", "Risky", "Wiretap consent, policy notice, business use; state law"],
            ["Camera in an employee break room", "Usually not", "Reasonable expectation of privacy; labor law; human dignity"],
            ["Camera in a subject's bedroom", "Never", "Criminal voyeurism/privacy violation"],
            ["Monitoring a client's own teen", "Varies by guardianship and state", "Age, consent, dignity; avoid other people's private spaces"],
            ["Vehicle camera in client's own car", "Often", "Owner consent; passengers' audio privacy; notice"],
            ["Hidden camera in an Airbnb/hotel", "Never", "Crime and serious privacy violation"]
          ] },
          { type: "h", text: "Audio is different from video" },
          { type: "p", text: "Recording conversations implicates wiretap and all-party consent laws even when a camera is lawfully present in the same room. Many cameras record audio by default; disable audio unless you have a lawful basis and consent." },
          { type: "h", text: "Data handling" },
          { type: "ul", items: [
            "Minimize what is captured; do not leave a camera running indefinitely because storage is cheap.",
            "Restrict access to the client and necessary staff.",
            "Set a retention and deletion policy.",
            "Never circulate embarrassing or irrelevant footage.",
            "Log files, hashes, and transfers if the footage may be evidence."
          ] },
          { type: "h", text: "When to decline" },
          { type: "p", text: "Decline when the target is a third party's private space, when audio consent is absent, when the purpose is humiliation or control, or when the client wants surveillance of employees for protected activity. Offer lawful alternatives: documented interviews, access logs, consented monitoring policies, or court process." },
          { type: "callout", variant: "legal", title: "Written policies beat hidden cameras", text: "For workplaces, a transparent monitoring policy reviewed by counsel often achieves more than covert devices and carries far less legal risk. For families, consented devices and open communication are more defensible." }
        ],
        quiz: [
          {
            q: "Which covert monitoring request should an investigator refuse?",
            options: [
              "A client-owned home's common-area camera with appropriate notices.",
              "A hidden camera in a subject's bedroom.",
              "A documented vehicle camera with owner consent.",
              "A workplace policy reviewed by counsel."
            ],
            answer: 1,
            explain: "Bedrooms and other private spaces are off limits; covert voyeuristic monitoring is criminal in many jurisdictions."
          },
          {
            q: "Why is audio recording a separate legal issue from video?",
            options: [
              "Audio is always illegal.",
              "Wiretap and consent statutes specifically regulate interception of conversations.",
              "Video has no rules at all.",
              "Audio cannot be stored."
            ],
            answer: 1,
            explain: "Video and audio are treated differently. A lawful camera does not automatically make audio recording lawful."
          },
          {
            q: "What is a professional alternative to covert workplace monitoring?",
            options: [
              "A written, counsel-reviewed monitoring policy with transparent notice.",
              "Recording the break room.",
              "Following employees home.",
              "Accessing personal phones."
            ],
            answer: 0,
            explain: "Transparent policies address security and misconduct while respecting privacy and labor law; covert devices often create more liability than value."
          }
        ]
      }
    ]
  },

  {
    id: "financial-investigations",
    title: "Financial Investigations & Asset Tracing",
    icon: "💰",
    blurb: "Reading financial records, money-laundering indicators, shell companies, asset tracing, and cryptocurrency basics.",
    lessons: [
      {
        id: "reading-financials",
        title: "Reading Financial Statements",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Explain the three core financial statements and how they connect.",
          "Spot anomalies that justify deeper investigation.",
          "Know when to bring in a forensic accountant."
        ],
        sections: [
          { type: "p", text: "You do not need to become an accountant, but you need enough literacy to know where the money could hide and what questions to ask an expert." },
          { type: "h", text: "The three statements" },
          { type: "table", head: ["Statement", "Shows", "Investigator's interest"], rows: [
            ["Income statement", "Revenue, expenses, profit over a period", "Earnings quality, unusual expenses, related-party payments"],
            ["Balance sheet", "Assets, liabilities, equity at a point in time", "Hidden assets, inflated receivables, loans to insiders, negative equity"],
            ["Cash flow statement", "Operating, investing, financing cash movements", "Profit without cash, unusual transfers, reliance on debt"]
          ] },
          { type: "h", text: "Anomalies worth a second look" },
          { type: "ul", items: [
            "Revenue rising while cash collections fall, suggesting aggressive recognition or fictitious sales.",
            "Receivables or inventory growing much faster than revenue.",
            "Large 'other assets' or 'other income' with no explanation.",
            "Loans to officers, shareholders, or related entities.",
            "Related-party transactions at odd prices or with entities sharing an address.",
            "Frequent changes of auditors, banks, or lawyers.",
            "Round-number transfers, weekend entries, or backdated approvals.",
            "Lifestyle that outpaces disclosed income.",
            "Sudden changes in ownership or accounting methods before a sale or divorce."
          ] },
          { type: "h", text: "Personal financial statements" },
          { type: "p", text: "In divorce, support, or fraud matters, compare the sworn financial statement to tax returns, lifestyle evidence, property records, and bank statements obtained through discovery. Look for omissions, undervalued assets, hidden businesses, and expenses paid through entities. Discrepancies are questions for counsel, not proof of fraud on their own." },
          { type: "h", text: "Public filings" },
          { type: "ul", items: [
            "SEC EDGAR: 10-K, 10-Q, 8-K, proxy statements, registration statements.",
            "Nonprofit Form 990: revenue, officers, related entities.",
            "Annual reports and audited statements filed with regulators.",
            "Bankruptcy schedules and disclosure statements.",
            "Court filings with exhibits and expert reports."
          ] },
          { type: "callout", variant: "tip", title: "The five questions", text: "Ask: Where did the money come from? Where did it go? Who benefited? What changed around the key date? What does the document not disclose? These questions organize every financial file." },
          { type: "callout", variant: "legal", title: "Stay in your lane", text: "Do not opine that someone committed fraud based on a spreadsheet. Describe the facts and discrepancies; a forensic accountant or expert can analyze and quantify them." }
        ],
        quiz: [
          {
            q: "Which pattern most warrants further investigation?",
            options: [
              "Revenue and cash collections move together.",
              "Revenue rises sharply while cash collections fall and receivables spike.",
              "Expenses are stable.",
              "The company files its annual report on time."
            ],
            answer: 1,
            explain: "That divergence can signal aggressive revenue recognition, fictitious sales, or collections problems, and it deserves documentation and expert review."
          },
          {
            q: "In a support or divorce matter, why compare sworn financial statements with tax returns and bank records?",
            options: [
              "To embarrass the other party.",
              "To identify omissions, inconsistencies, and hidden assets or income for counsel to pursue.",
              "Because tax returns are always accurate.",
              "To avoid using discovery."
            ],
            answer: 1,
            explain: "Cross-document comparison surfaces discrepancies; legal process and experts determine their significance."
          },
          {
            q: "What should an investigator do when a financial anomaly is complex?",
            options: [
              "Declare fraud and write the conclusion.",
              "Document the facts, preserve records, and recommend a forensic accountant or expert.",
              "Ignore it because it is hard.",
              "Call the subject and ask for a confession."
            ],
            answer: 1,
            explain: "The investigator's job is fact-gathering and hypothesis generation; quantification and expert opinion belong to qualified specialists."
          }
        ]
      },
      {
        id: "money-laundering",
        title: "Money Laundering & Structuring",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Describe the three stages of laundering.",
          "Recognize red flags without accusing anyone.",
          "Explain suspicious activity reporting confidentiality.",
        ],
        sections: [
          { type: "p", text: "Money laundering is the process of making criminal proceeds appear legitimate. Investigators may see it in fraud, divorce, bankruptcy, or corporate cases. Your role is to identify and document indicators, not to convict." },
          { type: "h", text: "The three stages" },
          { type: "ol", items: [
            "<strong>Placement:</strong> introducing illicit cash into the financial system (deposits, cash businesses, purchases).",
            "<strong>Layering:</strong> moving funds through accounts, entities, jurisdictions, and assets to obscure origin.",
            "<strong>Integration:</strong> reinvesting into legitimate assets or businesses so the money appears clean."
          ] },
          { type: "h", text: "Indicators" },
          { type: "ul", items: [
            "Deposits or transfers just under reporting thresholds (structuring), especially repeated patterns.",
            "Rapid movement between accounts or entities with no business rationale.",
            "Cash-intensive businesses with unexplained revenue.",
            "Real estate bought through LLCs, especially with cash, no mortgage, or a quick resale.",
            "Trade-based anomalies: over- or under-invoiced goods, phantom shipments.",
            "Loans among related entities or between family members with no documentation.",
            "Lifestyle inconsistent with claimed income, or large cash purchases.",
            "Reluctance to provide source-of-funds documentation."
          ] },
          { type: "h", text: "Suspicious Activity Reports" },
          { type: "p", text: "Financial institutions file SARs with the government when they detect suspicious transactions. SAR confidentiality rules generally prohibit banks from telling customers that a report was filed. Investigators should not ask a bank whether a SAR exists, and should not tip off a subject. If you have information relevant to a potential SAR, share it through counsel with the institution or law enforcement." },
          { type: "h", text: "What an investigator can lawfully do" },
          { type: "ul", items: [
            "Trace public records: property, entities, liens, judgments, bankruptcy schedules.",
            "Review documents produced in litigation or by authorizations.",
            "Compare statements with public disclosures and other evidence.",
            "Map relationships and timelines.",
            "Preserve and organize findings for counsel and a forensic accountant.",
            "Refer credible evidence of crime to counsel/law enforcement; do not confront."
          ] },
          { type: "callout", variant: "warning", title: "Do not create a tipping-off problem", text: "Contacting the subject, their bank, or their associates about suspicions can compromise an investigation and, in some jurisdictions, create legal exposure. Report through counsel." }
        ],
        quiz: [
          {
            q: "Which stage involves moving funds through multiple accounts and entities to obscure origin?",
            options: ["Placement", "Layering", "Integration", "Reporting"],
            answer: 1,
            explain: "Layering separates the money from its source; placement is entry and integration is the appearance of legitimacy."
          },
          {
            q: "A bank employee is asked whether a SAR was filed on a subject. What should the investigator know?",
            options: [
              "The bank must disclose it on request.",
              "SAR confidentiality generally prevents disclosure, and asking can create legal problems.",
              "SARs are public records.",
              "The investigator can file one themselves on demand."
            ],
            answer: 1,
            explain: "SAR confidentiality is strict. Investigators should route relevant information through counsel and never attempt to obtain or reveal SAR information improperly."
          },
          {
            q: "Which action is within an investigator's lawful role?",
            options: [
              "Accessing the subject's bank account online.",
              "Tracing property and entity records and documenting indicators for counsel.",
              "Confronting the subject with accusations.",
              "Asking the bank to freeze funds."
            ],
            answer: 1,
            explain: "Public-records tracing and documentation are appropriate; financial account access and legal actions belong to counsel and the courts."
          }
        ]
      },
      {
        id: "asset-tracing",
        title: "Asset Tracing",
        minutes: 20,
        level: "Advanced",
        objectives: [
          "Plan a systematic asset trace.",
          "Use ownership and transfer records to build a timeline.",
          "Report verified findings separately from leads."
        ],
        sections: [
          { type: "p", text: "Asset tracing follows ownership and money across people, entities, property, and time. It is central to judgment collection, divorce, fraud recovery, and bankruptcy." },
          { type: "h", text: "A trace plan" },
          { type: "ol", items: [
            "Define the subject(s): person, spouse, relatives, entities, trusts.",
            "Collect identifiers: full names, aliases, DOB, addresses, business names, tax IDs if lawfully available.",
            "Build a timeline of life events: marriage, divorce, lawsuits, bankruptcy, business formation, property purchases.",
            "Search property, entity, lien, judgment, bankruptcy, and court records for each subject.",
            "Map entities and who controls them (officers, registered agent, addresses).",
            "Check vehicles, boats, aircraft, licenses, and professional practices through lawful sources.",
            "Review litigation and probate files for disclosures and transfers.",
            "Cross-reference social media and news cautiously as corroboration only.",
            "Identify transfers to relatives or related entities, especially near the key date.",
            "Report each finding with source, date, and confidence."
          ] },
          { type: "h", text: "The transfer timeline" },
          { type: "p", text: "Courts and creditors care about when assets moved relative to notice. A house transferred to a spouse's cousin two weeks after a lawsuit was filed is different from a transfer five years earlier. Plot events on one timeline: complaint served, divorce filed, judgment entered, bankruptcy petition, entity formed, deed recorded, UCC filed." },
          { type: "h", text: "What public records can and cannot show" },
          { type: "table", head: ["Can show", "Cannot show (without process)"], rows: [
            ["Real property ownership and recorded transfers", "Bank and brokerage balances"],
            ["Business interests and officers/members in filings", "Actual beneficial ownership behind nominees"],
            ["Judgments, liens, and bankruptcy schedules", "Recent transfers through private accounts"],
            ["Vehicles/vessels via lawful registries", "Safe deposit box contents"],
            ["Professional licenses and public contracts", "Cash or cryptocurrency held anonymously"]
          ] },
          { type: "h", text: "Reporting" },
          { type: "p", text: "Use three buckets: verified findings (documented by a primary source), probable connections (multiple indicators but no direct proof), and open leads (worth pursuing through discovery). Never present a registered agent as an owner or a same-name record as a match without identifiers." },
          { type: "callout", variant: "legal", title: "The limits are the point", text: "When the client needs actual account balances, the answer is not 'find a way in'. It is discovery, subpoena, court order, or a forensic accountant working with counsel. State that clearly in your report." },
          { type: "callout", variant: "tip", title: "Think in networks, not lists", text: "A useful asset report is a map: people, entities, properties, dates, and relationships. The attorney should be able to see where to subpoena next." }
        ],
        quiz: [
          {
            q: "What is the best first step in an asset trace?",
            options: [
              "Call the bank and ask for balances.",
              "Define subjects and collect identifiers, then build a timeline.",
              "Surveil the subject's house.",
              "Assume the spouse owns everything."
            ],
            answer: 1,
            explain: "A clear subject set and timeline keep the record search organized and make transfer patterns visible."
          },
          {
            q: "A property was transferred to a relative shortly after a lawsuit was served. Why is that significant?",
            options: [
              "It proves fraud by itself.",
              "The timing may indicate an attempt to shield assets from a potential judgment, which counsel can investigate through discovery.",
              "It is irrelevant.",
              "It means the relative is guilty."
            ],
            answer: 1,
            explain: "Timing is an indicator, not proof. Documents, intent, and legal process determine whether a transfer can be challenged."
          },
          {
            q: "Which asset cannot be verified through public records alone?",
            options: [
              "Real property ownership.",
              "Bank account balances.",
              "Business officers in a state filing.",
              "Recorded liens."
            ],
            answer: 1,
            explain: "Account balances require the institution's records, available only through lawful process or authorization."
          }
        ]
      },
      {
        id: "shell-companies",
        title: "Shell Companies & Beneficial Ownership",
        minutes: 20,
        level: "Advanced",
        objectives: [
          "Explain legitimate and illegitimate uses of shell entities.",
          "Map ownership layers from public filings.",
          "Distinguish a registered agent from a beneficial owner."
        ],
        sections: [
          { type: "p", text: "A shell company has no significant operations of its own. It can be entirely legitimate: holding real estate, managing investments, protecting privacy, or structuring a family business. It can also conceal who really controls money. Investigators describe structures; they do not assume intent." },
          { type: "h", text: "What filings show" },
          { type: "ul", items: [
            "Entity name, ID, formation date, status, and jurisdiction.",
            "Registered agent and registered office (often a law firm or formation service).",
            "Officers, directors, managers, and members, where required.",
            "Annual reports with addresses and sometimes ownership percentages.",
            "Foreign registration in states where the entity does business.",
            "Assumed names and trade names.",
            "Mergers, conversions, and dissolution records."
          ] },
          { type: "h", text: "Mapping a structure" },
          { type: "p", text: "Draw each entity as a box, each person as a circle, and each address as a location. Add dates of formation and changes. Look for shared addresses, overlapping officers, entities formed in sequence, and names that repeat across states. A chain of LLCs all registered at the same agent is a structure to understand, not automatically a fraud." },
          { type: "h", text: "Jurisdiction notes" },
          { type: "ul", items: [
            "Delaware, Nevada, Wyoming, and New Mexico are common U.S. formation jurisdictions for various reasons, including privacy and business convenience.",
            "Offshore centers such as the BVI, Cayman Islands, Seychelles, Belize, and Panama have historically been used for privacy and, sometimes, concealment.",
            "Beneficial ownership registries are evolving. The U.S. Corporate Transparency Act created a federal framework, but access rules and enforcement have been contested and changed; check current law. Many countries have public or restricted registries.",
            "Registered agents, nominee directors, and trust structures can all separate legal control from actual benefit."
          ] },
          { type: "h", text: "Red flags (taken together, not alone)" },
          { type: "ul", items: [
            "Dozens of entities at one address with no business explanation.",
            "Formation days before a property purchase, lawsuit, or loan.",
            "Nominee officers who appear across unrelated entities.",
            "No website, employees, or revenue, yet large transactions.",
            "Rapid changes of officers or addresses after legal notice.",
            "Inconsistent business purpose across filings.",
            "Payments to entities with no apparent operations or relationship."
          ] },
          { type: "h", text: "The agent trap" },
          { type: "p", text: "The registered agent is legally the entity's contact for service, not the owner. Nominee officers may likewise have no economic interest. Writing 'John Smith owns the company because he is listed as manager' can be wrong and defamatory. Use precise language: 'The 2025 annual report lists John Smith as manager; beneficial ownership has not been established.'" },
          { type: "callout", variant: "tip", title: "Follow the addresses", text: "A residential address on a corporate filing can connect a person to an entity, but people share addresses. Combine it with names, dates, and transaction evidence before drawing conclusions." },
          { type: "callout", variant: "legal", title: "Privacy is not guilt", text: "Many people use entities to keep their home address off public records. Report the structure and the evidence of who benefits, and let counsel characterize it." }
        ],
        quiz: [
          {
            q: "Which statement is accurate?",
            options: [
              "A registered agent owns the company.",
              "A registered agent is the entity's legal contact for service, not necessarily an owner.",
              "All shell companies are illegal.",
              "LLC members are always public.",
            ],
            answer: 1,
            explain: "Registered agents receive legal process. Ownership must come from other records, transactions, or discovery."
          },
          {
            q: "Which pattern is a red flag worth documenting?",
            options: [
              "An entity with a real office and employees.",
              "Multiple entities at one address formed days before large property purchases with nominee officers.",
              "A family LLC holding a single rental property.",
              "An entity that files annual reports.",
            ],
            answer: 1,
            explain: "Clusters of entities, suspicious timing, and layers of nominees suggest concealment worth investigating, though they are not proof alone."
          },
          {
            q: "Why should an investigator avoid asserting beneficial ownership from filings alone?",
            options: [
              "Filings never contain names.",
              "Nominees and agents may be listed instead of the people who actually control or benefit from the entity.",
              "Ownership is irrelevant.",
              "Only courts can read filings."
            ],
            answer: 1,
            explain: "Filings capture legal form, not always economic reality. Overstating ownership can be inaccurate and defamatory."
          }
        ]
      },
      {
        id: "crypto-tracing",
        title: "Cryptocurrency Tracing Basics",
        minutes: 20,
        level: "Advanced",
        objectives: [
          "Explain public-ledger tracing and its limits.",
          "Identify lawful tools and legal process points.",
          "Avoid promises of recovery or any unauthorized access."
        ],
        sections: [
          { type: "p", text: "Cryptocurrency can be both helpful and hostile to an investigation. The ledger is public, but wallet ownership is often anonymous until an exchange's customer records are obtained. Investigators trace; they do not hack." },
          { type: "h", text: "Core concepts" },
          { type: "ul", items: [
            "A wallet holds keys; addresses receive and send assets on a public ledger.",
            "Transactions are permanent and visible: date, amount, sender, receiver.",
            "Exchanges that convert to fiat typically perform identity verification (KYC).",
            "Tools such as blockchain explorers and commercial analytics providers cluster addresses and label services, with varying confidence.",
            "Mixers, privacy coins, and peer-to-peer trading complicate attribution.",
            "Not all tokens are the same; different chains and assets have different traceability."
          ] },
          { type: "h", text: "What an investigator can do lawfully" },
          { type: "ul", items: [
            "Collect public addresses voluntarily disclosed by the subject (website, social media, court filings, NFT profiles).",
            "Trace flows using a blockchain explorer and document each transaction with a screenshot, hash, and timestamp.",
            "Use commercial analytics with a license and training; understand their confidence scores.",
            "Compare addresses with known exchange clusters and publicly reported scams.",
            "Preserve findings for counsel, law enforcement, or a bankruptcy trustee.",
            "Support civil discovery requests for exchange records and wallet disclosures."
          ] },
          { type: "h", text: "What requires legal process" },
          { type: "p", text: "Linking a wallet to a person usually requires exchange KYC records, bank on-ramp/off-ramp records, device data, or admissions under oath. Those come from subpoenas, court orders, or cooperation with law enforcement. An investigator cannot demand them from an exchange, impersonate an account holder, or access someone's account." },
          { type: "h", text: "Never do this" },
          { type: "ul", items: [
            "Hack a wallet, guess seed phrases, or use a found password.",
            "Threaten or blackmail someone to transfer assets.",
            "Promise a client that stolen crypto will be recovered.",
            "Contact an exchange pretending to be the customer.",
            "Send funds to a 'recovery service' that asks for more crypto."
          ] },
          { type: "callout", variant: "warning", title: "Recovery scams", text: "Victims of crypto fraud are often targeted again by fake recovery companies. Warn clients: no legitimate service can reverse a blockchain transaction; recovery depends on seizure or civil action against identified parties." },
          { type: "callout", variant: "tip", title: "Report confidence, not certainty", text: "Say 'Address X sent 2.1 BTC to a wallet cluster that analytics label as exchange Y' rather than 'The subject received 2.1 BTC.' The first is traceable; the second needs records proving who controls the wallet." }
        ],
        quiz: [
          {
            q: "What is publicly visible on most blockchains?",
            options: [
              "The real name of every wallet holder.",
              "Transaction amounts, addresses, and timing.",
              "Exchange passwords.",
              "The owner's home address."
            ],
            answer: 1,
            explain: "The ledger records transactions between addresses; linking an address to a real person usually requires off-chain records."
          },
          {
            q: "How can a wallet be linked to a person lawfully?",
            options: [
              "By guessing their seed phrase.",
              "Through exchange KYC records obtained by subpoena, court order, or law enforcement, plus other corroborating evidence.",
              "By threatening them.",
              "By hacking their laptop."
            ],
            answer: 1,
            explain: "Identity comes from off-chain records obtained through proper process, not from breaking into wallets."
          },
          {
            q: "What should you tell a client who wants stolen crypto recovered?",
            options: [
              "You guarantee full recovery.",
              "Recovery is uncertain and often depends on lawful process, identification of the parties, and possible seizure or civil action; beware recovery scams.",
              "You can reverse the blockchain.",
              "You will ask the exchange nicely."
            ],
            answer: 1,
            explain: "Blockchain transactions are generally irreversible. Honest expectations are part of professional service."
          }
        ]
      }
    ]
  },

  {
    id: "cyber-investigations",
    title: "Cyber & Technology Investigations",
    icon: "🛰️",
    blurb: "Email and domain analysis, breach response, online attribution, dark web research, AI tools, and device-level limits.",
    lessons: [
      {
        id: "email-domain-analysis",
        title: "Email Headers & Domain Analysis",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Read the received chain and authentication results.",
          "Research a domain safely without interacting with the sender.",
          "Present technical findings with appropriate confidence."
        ],
        sections: [
          { type: "p", text: "A suspicious email is often the start of a harassment, phishing, impersonation, or leaked-document case. The headers are the email's travel record. They can support a finding; they rarely prove identity alone." },
          { type: "h", text: "Useful header fields" },
          { type: "table", head: ["Field", "What it means", "Caution"], rows: [
            ["From", "Displayed sender", "Easily spoofed"],
            ["Return-Path", "Where bounces go", "Can differ from From"],
            ["Reply-To", "Where replies go", "A common phishing clue"],
            ["Received", "Server hops; read bottom-up", "Can include attacker-controlled values"],
            ["Message-ID", "Unique message identifier", "Domain portion can be forged"],
            ["Date", "Sender's clock/time zone", "May be inaccurate or manipulated"],
            ["Authentication-Results", "SPF, DKIM, DMARC outcomes", "Passing does not prove trustworthy content"],
            ["X-Originating-IP", "Sometimes the sender's IP", "Often stripped or forged"]
          ] },
          { type: "h", text: "Domain research" },
          { type: "ul", items: [
            "Registration data via WHOIS or RDAP: creation date, registrar, sometimes redacted contacts.",
            "DNS records: A, MX, TXT (including SPF), and DMARC policy.",
            "Certificate transparency logs can show lookalike domains and certificates.",
            "Domain age and hosting can suggest a throwaway campaign, but not who is behind it."
          ] },
          { type: "h", text: "Safe handling" },
          { type: "p", text: "Preserve the original message as an .eml or .msg file with headers. Do not click links, open attachments, or reply. Analyze URLs by expanding them without visiting, use a sandbox if content must be examined, and photograph or hash the original. If malware is suspected, involve a specialist." },
          { type: "h", text: "Attribution" },
          { type: "p", text: "Headers can show infrastructure, not motive or identity. Combine them with content, account history, other messages, public records, and lawful platform process. State confidence levels and what would confirm or refute your hypothesis." },
          { type: "callout", variant: "tip", title: "Write for a judge", text: "Explain in plain language: 'The message was routed through servers associated with X; the From domain was registered nine days before the email; DMARC failed.' Then explain the limits." }
        ],
        quiz: [
          {
            q: "In what order should the Received headers be read?",
            options: ["Top to bottom", "Bottom to top, following the mail path", "Alphabetically", "Only the first line matters"],
            answer: 1,
            explain: "The oldest hop is typically at the bottom; the message moves upward through receiving servers."
          },
          {
            q: "Which is the safest way to examine a suspicious email?",
            options: [
              "Click the links in a sandbox browser.",
              "Preserve the original file with headers, do not reply, and analyze without opening links or attachments.",
              "Forward it to all coworkers for opinions.",
              "Reply asking the sender to identify themselves."
            ],
            answer: 1,
            explain: "Preservation plus non-interaction avoids tipping off the sender and prevents malware execution. Use an isolated sandbox only if content analysis is necessary."
          },
          {
            q: "A DMARC pass proves:",
            options: [
              "The sender is a good person.",
              "The message aligns with the sending domain's authentication policy, not that the content is truthful or the sender is who they claim in the display name.",
              "The email was written by the domain owner.",
              "The attachment is safe."
            ],
            answer: 1,
            explain: "Authentication validates domain alignment; it does not establish intent, content accuracy, or individual identity."
          }
        ]
      },
      {
        id: "breach-investigations",
        title: "Data Breaches & Leaked Information",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Take first steps after a suspected breach without destroying evidence.",
          "Identify lawful sources for assessing exposure.",
          "Know when to involve counsel, IT, and law enforcement."
        ],
        sections: [
          { type: "p", text: "A breach can be technical (compromised server), human (exfiltration by an employee), or physical (lost device). Investigators often support counsel and IT rather than lead the response." },
          { type: "h", text: "First response" },
          { type: "checklist", items: [
            "Do not shut down, wipe, or 'clean' affected systems before preservation unless an expert directs it for containment.",
            "Notify counsel and the IT/security lead immediately.",
            "Preserve logs, emails, access records, and device images with custody documentation.",
            "Identify the data involved: types, individuals, volume, sensitivity.",
            "Do not contact the attacker, pay a ransom, or hack back.",
            "Follow the incident-response plan and legal notification obligations through counsel.",
            "Document every action and decision with times."
          ] },
          { type: "h", text: "Assessing exposure" },
          { type: "ul", items: [
            "Breach notification services and public breach disclosures.",
            "Have I Been Pwned and similar legitimate indexes for email exposure.",
            "The client's own logs: who accessed what, from where, how often.",
            "Data loss prevention alerts, device management records, and badge logs.",
            "Public paste sites and forums can be checked carefully; do not download or redistribute stolen personal data.",
            "Court records and bankruptcy filings may disclose past incidents."
          ] },
          { type: "h", text: "Employee exfiltration" },
          { type: "p", text: "Common indicators: mass downloads before resignation, USB device use, emailing files to personal accounts, printing spikes, unusual cloud-sharing links, and access outside normal hours. Preserve evidence, interview with counsel's direction, and follow HR policy. Do not accuse without a documented basis." },
          { type: "h", text: "Report" },
          { type: "ul", items: [
            "What happened, as established by evidence.",
            "What data and how many people were affected (or estimates with methods).",
            "How the information was preserved and analyzed.",
            "What you could not determine.",
            "Recommended next steps for counsel, IT, and notification."
          ] },
          { type: "callout", variant: "legal", title: "Notification law is counsel's call", text: "Breach notification obligations come from state laws, sector rules, GDPR, and contracts. Deadlines can be short. The investigator supplies facts; counsel decides who must be notified and when." }
        ],
        quiz: [
          {
            q: "What should you do first when a breach is suspected?",
            options: [
              "Wipe the server and reinstall.",
              "Notify counsel and IT, preserve evidence, and avoid altering systems without expert direction.",
              "Post about it online.",
              "Contact the attacker."
            ],
            answer: 1,
            explain: "Containment matters, but destroying evidence can be worse. Legal and technical leadership should guide the first moves."
          },
          {
            q: "Which is a lawful way to check whether a client email appeared in a public breach?",
            options: [
              "Download and redistribute the stolen database.",
              "Use a legitimate breach notification index and preserve the result.",
              "Hack the forum.",
              "Buy credentials from a marketplace."
            ],
            answer: 1,
            explain: "Checking exposure through legitimate indexes is appropriate; possessing or distributing stolen data is not."
          },
          {
            q: "Who decides whether the client must notify affected individuals?",
            options: [
              "The investigator alone.",
              "Counsel, based on applicable law and the facts documented by the response team.",
              "The IT vendor.",
              "The attacker."
            ],
            answer: 1,
            explain: "Notification duties are legal determinations with deadlines; the investigator's job is accurate fact-finding."
          }
        ]
      },
      {
        id: "online-attribution",
        title: "Attributing Anonymous Online Actors",
        minutes: 20,
        level: "Advanced",
        objectives: [
          "Use lawful attribution methods and avoid entrapment or doxxing.",
          "Express confidence levels honestly.",
          "Report findings that protect the client and the subject's rights."
        ],
        sections: [
          { type: "p", text: "Anonymous accounts are used for harassment, leaks, fraud, and legitimate privacy. Attribution means connecting an account to a person or group. The work is technical, legal, and ethically delicate: a wrong accusation can ruin an innocent person's life and destroy the client's case." },
          { type: "h", text: "Lawful methods" },
          { type: "ul", items: [
            "Content analysis: recurring phrases, topics, knowledge, typos, and posting patterns. Treat as leads, not proof.",
            "Username and profile reuse across platforms; profile photo and bio matching.",
            "Reverse image search of posted images; metadata if available.",
            "Time-zone inference from posting times; be cautious with shifts and automation.",
            "Public records: a person's known grievances, litigation, or employment might suggest motive, but motive is not identity.",
            "Archive services for deleted posts.",
            "Platform legal process through counsel: subscriber records, IP logs, login history. This is often the only reliable path.",
            "Corroboration with a second independent source before naming anyone."
          ] },
          { type: "h", text: "Methods to avoid" },
          { type: "ul", items: [
            "Hacking, credential guessing, or account takeover.",
            "Creating fake accounts to befriend, entrap, or elicit information.",
            "Doxxing addresses, phone numbers, or families publicly.",
            "Repeatedly contacting or intimidating a suspect.",
            "Publicly accusing someone before verification.",
            "Using an unverified AI 'voice match' or writing-style tool as proof."
          ] },
          { type: "h", text: "Confidence levels" },
          { type: "table", head: ["Level", "Basis"], rows: [
            ["Possible", "Some overlapping indicators, no independent confirmation"],
            ["Probable", "Multiple independent indicators, plausible access and motive"],
            ["Confirmed", "Platform records, admissions, or other authoritative evidence"]
          ] },
          { type: "h", text: "Report" },
          { type: "p", text: "Separate the account facts, the technical indicators, and the attribution. Cite where each piece came from. Include alternative explanations and what evidence would change your assessment. If the client wants to confront the person, warn against it and refer to counsel." },
          { type: "callout", variant: "warning", title: "Misattribution is a real harm", text: "Shared devices, shared Wi-Fi, VPNs, account takeovers, and family members can all make an account appear tied to the wrong person. The standard of proof for naming someone must be high, especially in a police-adjacent or emotionally charged case." }
        ],
        quiz: [
          {
            q: "Which attribution method is both lawful and often decisive?",
            options: [
              "Hacking the account.",
              "Platform subscriber records obtained through legal process.",
              "Guessing from a writing style.",
              "Following the person's family."
            ],
            answer: 1,
            explain: "Records from the platform, obtained by subpoena through counsel, can link an account to an email, phone, or IP. Other methods are supporting only."
          },
          {
            q: "What does 'probable' attribution mean in a report?",
            options: [
              "Certain conviction.",
              "Multiple independent indicators support the link, but no authoritative confirmation exists yet.",
              "A wild guess.",
              "The account was hacked."
            ],
            answer: 1,
            explain: "Confidence levels should reflect the quality and independence of the evidence, with alternatives acknowledged."
          },
          {
            q: "Why is public accusation before verification dangerous?",
            options: [
              "Only because it is impolite.",
              "It can defame an innocent person and contaminate the investigation, and it may create safety risks.",
              "It is always illegal.",
              "It makes the account disappear."
            ],
            answer: 1,
            explain: "Reputational harm and safety risks are severe; verification and counsel-guided action come first."
          }
        ]
      },
      {
        id: "dark-web-research",
        title: "Dark Web Research Basics",
        minutes: 16,
        level: "Advanced",
        objectives: [
          "Describe what the dark web is and what an investigator may lawfully do there.",
          "Practice safe, isolated research.",
          "Recognize material that must be immediately reported and not handled.",
        ],
        sections: [
          { type: "p", text: "The 'dark web' refers to services reachable through anonymizing networks such as Tor. Most professional investigative use is monitoring and lawful source research, not purchasing anything. The legal and ethical risks are significant." },
          { type: "h", text: "Legitimate uses" },
          { type: "ul", items: [
            "Checking whether a client's stolen data or credentials are being advertised.",
            "Monitoring brand impersonation or threats with a trained vendor.",
            "Supporting law enforcement with information about criminal activity.",
            "Researching fraud schemes and threat actors for a report.",
            "Locating public copies of ransomware leak-site claims (without downloading illegal data)."
          ] },
          { type: "h", text: "Safety setup" },
          { type: "ul", items: [
              "Use a dedicated device or virtual machine with no personal accounts or files.",
              "Do not log into personal email or social media.",
              "Do not download files or run executable content.",
              "Use counsel-approved procedures and a written research plan.",
              "Keep a log of URLs, dates, and what you observed, without capturing illegal content."
            ]
          },
          { type: "h", text: "Legal lines" },
          { type: "p", text: "Simply viewing publicly accessible pages is not automatically a crime in many jurisdictions, but purchasing illegal goods, accessing child sexual abuse material, hiring hacking services, or participating in fraud is. Never make a purchase, never communicate an offer to commit a crime, and never engage with someone offering illegal material. When in doubt, stop and consult counsel or law enforcement." },
          { type: "h", text: "If you encounter illegal content" },
          { type: "ol", items: [
            "Stop. Do not download, save, or share it.",
            "Close the page and document only the URL and time in a secure note if appropriate, without reproducing the content.",
            "Notify counsel and, where legally required, law enforcement immediately.",
            "Preserve your own logs so your conduct is transparent.",
            "Do not confront the site operator."
          ] },
          { type: "callout", variant: "warning", title: "CSAM is an absolute stop", text: "If you encounter suspected child sexual abuse material, do not continue browsing, do not save it, and do not attempt your own investigation. Report to the appropriate authorities through counsel or directly, and document only what is necessary to explain your action." },
          { type: "callout", variant: "tip", title: "Vendor over solo", text: "For most agencies, a reputable dark web monitoring vendor with legal compliance and trained analysts is safer than do-it-yourself research." }
        ],
        quiz: [
          {
            q: "Which activity is appropriate dark web research for an investigator?",
            options: [
              "Buying stolen credit cards to test a client's fraud controls.",
              "Checking whether a client's stolen credentials are advertised, using an isolated setup and no personal accounts.",
              "Hiring a hacker to steal a competitor's data.",
              "Downloading leaked customer databases."
            ],
            answer: 1,
            explain: "Monitoring exposure is legitimate; purchasing or possessing stolen data is not."
          },
          {
            q: "What should you do if you encounter suspected CSAM?",
            options: [
              "Save it as evidence.",
              "Stop, do not download it, notify counsel and law enforcement, and document only what is necessary.",
              "Share it with a colleague to check.",
              "Confront the poster."
            ],
            answer: 1,
            explain: "Possession and distribution are serious crimes, regardless of intent. Stop and report."
          },
          {
            q: "Why use a dedicated VM or device with no personal accounts?",
            options: [
              "To look more professional.",
              "To reduce malware exposure and prevent leakage of your identity or client data.",
              "Because Tor requires it by law.",
              "To make downloads faster."
            ],
            answer: 1,
            explain: "Isolation is a basic operational-security measure for hostile environments."
          }
        ]
      },
      {
        id: "ai-in-investigations",
        title: "AI Tools, Deepfakes & Investigative Ethics",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Use AI where it helps without compromising confidentiality or accuracy.",
          "Assess AI-generated media with appropriate skepticism.",
          "Set a personal and firm policy for disclosure and verification."
        ],
        sections: [
          { type: "p", text: "AI is a capable assistant and an unreliable witness. It can speed up reading, translation, and drafting, and it can invent a court case that does not exist. The professional standard is the same as with any tool: verify, protect client data, and keep human judgment accountable." },
          { type: "h", text: "Reasonable uses" },
          { type: "ul", items: [
            "Summarizing long public documents or transcripts for orientation (verify against the source).",
            "OCR and translation support, with a qualified human review for anything filed.",
            "Generating search terms and research angles.",
            "Drafting routine checklists or code for data cleanup.",
            "Explaining a technical concept so you can ask an expert better questions."
          ] },
          { type: "h", text: "Serious risks" },
          { type: "table", head: ["Risk", "Mitigation"], rows: [
            ["Hallucinated facts and citations", "Verify every factual claim against a primary source"],
            ["Confidentiality loss", "Use only approved enterprise tools; never paste client data into consumer chatbots"],
            ["Bias and unfair inference", "Treat output as a lead, not a conclusion; document human reasoning"],
            ["Deepfakes and synthetic media", "Provenance first, then corroboration and expert review"],
            ["Automation complacency", "Keep a human reviewer accountable for every deliverable"],
            ["Discovery and disclosure", "Check whether AI use must be disclosed; preserve prompts/outputs per policy"]
          ] },
          { type: "h", text: "Deepfake assessment" },
          { type: "ul", items: [
            "Where did the media originate, and is the original file available?",
            "Do metadata, upload history, and corroborating recordings align?",
            "Are there visual inconsistencies (hair edges, teeth, reflections, shadows, text, hands)? They are clues, not proof.",
            "Does the audio match known recordings in rhythm and breathing? A human expert should evaluate.",
            "Is there an independent witness or document confirming the event?"
          ] },
          { type: "h", text: "A practical policy" },
          { type: "checklist", items: [
            "Approved tools only; no client data in personal accounts.",
            "Disclose AI assistance to the client or court when required by contract, rule, or professionalism.",
            "Never present AI output as a primary source.",
            "Keep source citations and human review notes in the file.",
            "Label synthetic or reconstructed exhibits clearly.",
            "Train staff on both capability and limits."
          ] },
          { type: "callout", variant: "tip", title: "Use AI to ask better questions", text: "The best use for an investigator is often ideation: what records might exist? What alternative explanations should I test? What technical concept do I need to understand? Then go do the human work of verification." }
        ],
        quiz: [
          {
            q: "Which is the biggest immediate risk of pasting a client's confidential file into a consumer AI chatbot?",
            options: [
              "The file will be automatically notarized.",
              "Confidentiality and privilege may be compromised because the data can be retained or used by the service.",
              "The chatbot will call the client.",
              "It is always illegal."
            ],
            answer: 1,
            explain: "Data handling terms matter. Sensitive client material belongs only in approved, contractually protected tools."
          },
          {
            q: "An AI tool gives you a case citation. What do you do?",
            options: [
              "File it immediately.",
              "Verify the case exists and supports the proposition in a primary legal source.",
              "Assume it is real if it sounds plausible.",
              "Post it on social media."
            ],
            answer: 1,
            explain: "Language models can fabricate citations. Verification is non-negotiable."
          },
          {
            q: "What is the best first step in assessing a suspected deepfake?",
            options: [
              "Decide from a gut feeling.",
              "Establish provenance and preserve the original file, then corroborate with independent evidence and expert review if it matters.",
              "Run it through one free website and declare the result.",
              "Confront the person in the video."
            ],
            answer: 1,
            explain: "Provenance and corroboration are more reliable than a single detector, and expert review is warranted for high-stakes media."
          }
        ]
      },
      {
        id: "mobile-device-investigations",
        title: "Mobile Devices: What a PI Can and Cannot Do",
        minutes: 16,
        level: "Advanced",
        objectives: [
          "Preserve a device without altering it.",
          "Explain consent and authority for device access.",
          "Know when an examiner is required."
        ],
        sections: [
          { type: "p", text: "Phones hold the richest evidence in many cases: messages, calls, photos, locations, apps, and cloud data. They are also the easiest evidence to destroy through casual browsing. Investigators should be able to preserve, document, and triage, not to perform forensic extraction without training." },
          { type: "h", text: "Preserve first" },
          { type: "checklist", items: [
            "Photograph the device and record make, model, serial/IMEI, condition, and who possessed it.",
            "Do not browse, unlock, or install anything.",
            "Keep it charged or preserve power per examiner advice; network connections can wipe or overwrite data.",
            "Use faraday protection if directed by an examiner.",
            "Log every transfer with signatures.",
            "For cloud accounts, use official export tools only with authorization."
          ] },
          { type: "h", text: "Authority" },
          { type: "ul", items: [
            "Owner consent in writing is the simplest basis, but shared devices and other users' messages complicate it.",
            "Employer-owned devices: company policy and consent; employee personal use may still have privacy interests.",
            "Minors' devices: guardian authority varies and other people in the messages have rights too.",
            "Court order or subpoena may be needed in litigation or criminal defense.",
            "Never access an account with a guessed password, even if it is easy."
          ] },
          { type: "h", text: "Extraction levels (what examiners do)" },
          { type: "table", head: ["Type", "What it yields", "Notes"], rows: [
            ["Logical/manual review", "Visible content, screenshots, exports", "Least invasive, weakest preservation"],
            ["File-system extraction", "Broader app and file data", "Requires expertise and proper tools"],
            ["Full physical image", "Deleted data and deeper artifacts", "Advanced; should be done by a qualified examiner"],
            ["Cloud extraction", "Backups, synced messages, location history", "Legal process and account access required"]
          ] },
          { type: "h", text: "When to call an examiner" },
          { type: "ul", items: [
            "The case may be litigated and authenticity will be challenged.",
            "You suspect deleted messages or tampering.",
            "The device is locked and access is uncertain.",
            "Malware, spyware, or a compromised account is suspected.",
            "You need a defensible report and expert testimony."
          ] },
          { type: "callout", variant: "legal", title: "Access is authority, not ability", text: "A borrowed phone, a shared family plan, and a relationship do not automatically create the right to read someone's messages. Document the legal basis before touching the device." }
        ],
        quiz: [
          {
            q: "You receive a phone as evidence. What should you do first?",
            options: [
              "Read the messages.",
              "Preserve it: photograph, record details, do not browse, and follow examiner/counsel advice.",
              "Factory reset it for privacy.",
              "Install an app to export everything."
            ],
            answer: 1,
            explain: "Casual access can alter or destroy data. Preservation and expert direction come first."
          },
          {
            q: "Which is generally the cleanest legal basis for device access?",
            options: [
              "You know the password.",
              "The owner's documented consent, or valid legal process.",
              "You are related to the owner.",
              "The device was in a shared house."
            ],
            answer: 1,
            explain: "Consent or legal process. Ability to unlock is not authority."
          },
          {
            q: "When should you bring in a forensic examiner?",
            options: [
              "Only for murder cases.",
              "When preservation, deleted data, locking, malware, or court challenges require a defensible extraction and report.",
              "Whenever a phone is present.",
              "Never; PIs can do everything."
            ],
            answer: 1,
            explain: "Examiners have the tools, training, and reporting standards for complex device evidence; investigators should know their limits."
          }
        ]
      }
    ]
  }
);
