/* PI Academy curriculum · Part 14
   Security & Risk Assessment */
window.PI_DATA = window.PI_DATA || [];
window.PI_DATA.push(
  {
    id: "security-risk",
    title: "Security & Risk Assessment",
    icon: "🔒",
    blurb: "Site surveys, workplace violence prevention, executive travel, and event security planning.",
    lessons: [
      {
        id: "site-security-assessment",
        title: "Site Security Assessments",
        minutes: 20,
        level: "Advanced",
        objectives: [
          "Conduct a lawful walk-through and document findings.",
          "Apply CPTED and access-control principles.",
          "Deliver a prioritized risk report."
        ],
        sections: [
          { type: "p", text: "A security assessment examines how a site prevents, detects, delays, and responds to threats. Clients include businesses, property managers, schools, faith organizations, and families. You need written authorization, a defined scope, and a respectful approach." },
          { type: "h", text: "Before the visit" },
          { type: "ul", items: [
            "Confirm who authorized the assessment and what areas you may inspect.",
            "Ask for incident history, floor plans, policies, insurance requirements, and prior reports.",
            "Define the threat model: theft, burglary, workplace violence, harassment, trespass, domestic spillover, terrorism, cyber-physical risk.",
            "Agree on confidentiality and how the report will be used.",
            "Do not conduct penetration testing, lock-picking, or intrusion attempts unless separately authorized in writing and legally appropriate."
          ] },
          { type: "h", text: "What to assess" },
          { type: "table", head: ["Area", "Look for"], rows: [
            ["Perimeter", "Fencing, gates, lighting, signage, loading docks, landscaping that provides concealment"],
            ["Access control", "Doors, badges, keys, visitor logs, tailgating, delivery access, roof and garage entries"],
            ["Surveillance", "Camera coverage, blind spots, retention, signs, privacy law compliance"],
            ["Alarm and response", "Detection, monitoring, response times, contacts, testing"],
            ["Parking", "Lighting, access, stairwells, emergency phones, patrols"],
            ["Interior", "Reception control, restricted areas, cash handling, server rooms, safe rooms"],
            ["Emergency", "Exits, evacuation plans, assembly points, AEDs, first aid, drills"],
            ["People", "Training, reporting culture, lone-worker policies, termination procedures"],
            ["Crime context", "Police calls, neighboring uses, prior incidents, community concerns"]
          ] },
          { type: "h", text: "CPTED in plain terms" },
          { type: "p", text: "Crime Prevention Through Environmental Design uses natural surveillance (sightlines), natural access control (clear entries and limits), territorial reinforcement (ownership cues), and maintenance (a cared-for space). It is not about fortressing; it is about making normal activity easy to see and abnormal activity harder to hide." },
          { type: "h", text: "The report" },
          { type: "ul", items: [
            "Scope, authorization, and limitations",
            "Method: documents reviewed, site visit dates, people interviewed",
            "Site description and photographs",
            "Risk matrix: likelihood × impact for each scenario",
            "Findings with evidence, not just impressions",
            "Recommendations: quick wins, medium-term, capital projects, with rough priorities",
            "What should be reviewed by counsel, engineers, or specialists"
          ] },
          { type: "callout", variant: "tip", title: "Distinguish observation from opinion", text: "Write 'the rear door was propped open at 2:15 p.m., with no badge reader and no camera view' rather than 'security is terrible'. The first can be fixed; the second invites argument." },
          { type: "callout", variant: "legal", title: "Consent and privacy", text: "You are not entitled to enter private areas, read employee records, or test devices without authorization. Employee spaces and residential areas carry privacy expectations." }
        ],
        quiz: [
          {
            q: "What should be secured before a site assessment?",
            options: [
              "A weapon",
              "Written authorization, scope, and confidentiality terms",
              "A media crew",
              "The client's server passwords"
            ],
            answer: 1,
            explain: "Authorization defines what you may inspect and protects both the client and you."
          },
          {
            q: "Which is a CPTED principle?",
            options: [
              "Removing all lighting to save money",
              "Natural surveillance through clear sightlines and maintained spaces",
              "Locking employees inside",
              "Ignoring maintenance"
            ],
            answer: 1,
            explain: "CPTED uses sightlines, access control, territorial cues, and maintenance to reduce opportunity."
          },
          {
            q: "How should a finding be written?",
            options: [
              "'The place is unsafe.'",
              "'The rear door was propped open at 2:15 p.m.; no badge reader or camera covers it.'",
              "'Someone might rob them.'",
              "'Employees seem careless.'"
            ],
            answer: 1,
            explain: "Specific, observable facts with time and location can be verified and remedied."
          }
        ]
      },
      {
        id: "workplace-violence",
        title: "Workplace Violence Prevention",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Describe a workplace violence prevention program.",
          "Recognize warning behaviors and reporting pathways.",
          "Support a threat assessment team without diagnosing anyone."
        ],
        sections: [
          { type: "p", text: "Workplace violence includes threats, harassment, domestic violence spilling into work, and active attacks. Prevention is a program, not a guard at the door: policy, reporting, assessment, intervention, and response." },
          { type: "h", text: "Program elements" },
          { type: "ul", items: [
            "A clear zero-tolerance policy that defines prohibited conduct.",
            "Multiple reporting channels, including anonymous ones.",
            "A threat assessment team with HR, legal, security, and mental health consultation.",
            "Case management: investigation, support, protective measures, monitoring.",
            "Training for managers on warning signs and reporting.",
            "Physical and procedural security measures.",
            "Emergency response plans and drills.",
            "Coordinated termination procedures."
          ] },
          { type: "h", text: "Warning behaviors" },
          { type: "ul", items: [
            "Direct, specific, or repeated threats",
            "Obsessive fixation on a person or grievance",
            "Researching or attempting access to weapons or the target",
            "Communicating plans to others (leakage)",
            "Recent significant loss, humiliation, or crisis",
            "Escalating hostile behavior or violations of protective orders",
            "Statements of hopelessness combined with access to means"
          ] },
          { type: "h", text: "Response" },
 { type: "ol", items: [
            "If there is an imminent threat, contact emergency services and activate the emergency plan.",
            "Document the statements, dates, and sources; preserve messages.",
            "Convene or consult the threat assessment team; involve counsel.",
            "Consider interim measures: schedule changes, access restrictions, escort, remote work, protective order.",
            "Offer support to the affected employee; avoid blaming them.",
            "Coordinate with law enforcement if criminal conduct is suspected.",
            "Monitor and revisit the case; threat assessment is ongoing, not a one-time label."
          ] },
          { type: "h", text: "Terminations and high-risk moments" },
          { type: "p", text: "Termination, layoff, and discipline can be trigger events. Plan time, location, who is present, security availability, access revocation, and communication. Do not humiliate the employee, and do not let a manager improvise alone when there are threat indicators." },
          { type: "callout", variant: "warning", title: "No profiling", text: "Threat assessment is behavior-based and contextual. It is not a diagnosis, a personality test, or a list of demographic red flags. Mental illness alone does not predict violence." },
          { type: "callout", variant: "legal", title: "Imminent danger goes to police", text: "The client's internal process is not a substitute for emergency services when there is a credible, imminent threat." }
        ],
        quiz: [
          {
            q: "Which is a core element of a workplace violence prevention program?",
            options: [
              "A single anonymous tip line with no follow-up",
              "Policy, multiple reporting channels, a threat assessment team, training, and response planning",
              "Armed guards only",
              "Ignoring domestic violence that happens off-site"
            ],
            answer: 1,
            explain: "Effective programs combine policy, reporting, assessment, intervention, and emergency response."
          },
          {
            q: "What is 'leakage'?",
            options: [
              "A water leak in the office",
              "Communicating violent plans or intent to others",
              "Filing a police report",
              "Leaving a job",
            ],
            answer: 1,
            explain: "Leakage is a warning behavior where a person shares intent or plans, sometimes online or with friends."
          },
          {
            q: "When is a threat a matter for police rather than internal process alone?",
            options: [
              "Never",
              "When it is credible and imminent, or a criminal act has occurred",
              "Only after a court order",
              "When HR is busy"
            ],
            answer: 1,
            explain: "Immediate safety and law enforcement take priority; the internal team can work in parallel."
          }
        ]
      },
      {
        id: "executive-travel",
        title: "Executive & Travel Risk",
        minutes: 17,
        level: "Advanced",
        objectives: [
          "Assess travel risk by person, place, and activity.",
          "Build an itinerary with security, medical, and communication plans.",
          "Know the limits of protective work without training."
        ],
        sections: [
          { type: "p", text: "Executives, attorneys, and high-profile families travel with predictable vulnerability: known hotels, airports, cars, meetings, and times. Risk management is mostly planning and low-profile behavior, not bodyguards." },
          { type: "h", text: "Risk assessment" },
          { type: "ul", items: [
            "Who is traveling and are they publicly identifiable?",
            "Where: crime rate, political stability, civil unrest, health risks, road safety, LGBTQ+ or gender-related risk, sanctions.",
            "What: public events, litigation, negotiating, family visits.",
            "When: holidays, anniversaries, election periods.",
            "Threats: known stalkers, disgruntled former employees, litigation adversaries, domestic violence, protests.",
            "Medical: vaccinations, prescriptions, hospitals, insurance, evacuation options."
          ] },
          { type: "h", text: "Itinerary controls" },
          { type: "ul", items: [
            "Use a trusted travel coordinator; vary routes and schedules where appropriate.",
            "Book hotels with controlled access and a room not on the ground floor; avoid announcing the room.",
            "Use vetted drivers and meet at controlled points, not curbside.",
            "Keep a low profile: no branded lanyards, no public itinerary, limit social media.",
            "Share a check-in schedule with a responsible person.",
            "Carry a printed emergency contact, medical information, and copies of documents.",
            "Have a rally point and an emergency plan for medical, political, or criminal events.",
            "Use secure communications for sensitive meetings."
          ] },
          { type: "h", text: "Kidnapping and extortion: do not improvise" },
          { type: "p", text: "If there is a kidnapping or extortion threat, contact law enforcement and counsel immediately. Families should not negotiate alone, pay quickly, or use amateur 'recovery' services. Preventive training and insurance may be appropriate for high-risk travelers." },
          { type: "callout", variant: "warning", title: "Know your limits", text: "Protective details require training, licensing, and coordination. An investigator can do advance work, planning, and coordination without claiming bodyguard competence." },
          { type: "callout", variant: "tip", title: "The advance visit", text: "Walk the route, hotel, venue, and hospital; photograph access points; meet local contacts; and write a one-page plan with phone numbers." }
        ],
        quiz: [
          {
            q: "What is the most effective executive travel measure?",
            options: [
              "Hiring a bodyguard for every trip",
              "Planning, low-profile behavior, vetted transport, medical and communication contingency",
              "Announcing the itinerary to staff",
              "Posting location updates on social media"
            ],
            answer: 1,
            explain: "Most protection comes from planning and predictability reduction; protective personnel are one layer for higher risk."
          },
          {
            q: "What should a family do first in a kidnapping or extortion event?",
            options: [
              "Pay immediately and keep it quiet from authorities",
              "Contact law enforcement and counsel, document the communication, and avoid independent negotiation",
              "Use a private 'recovery' company found online",
              "Confront the suspect"
            ],
            answer: 1,
            explain: "Professional response and legal coordination are critical; amateur action can endanger the victim."
          },
          {
            q: "Which is an appropriate task for an investigator without protective-detail training?",
            options: [
              "Physically subduing an attacker",
              "Advance work, itinerary risk planning, and coordination with vetted providers",
              "Claiming to be an armed bodyguard",
              "Negotiating with kidnappers"
            ],
            answer: 1,
            explain: "Know your competence: advance work and planning are within a PI's range; protective operations require specific training and credentials."
          }
        ]
      },
      {
        id: "event-security",
        title: "Event Security Planning",
        minutes: 17,
        level: "Advanced",
        objectives: [
          "Build an event security plan proportionate to the risk.",
          "Coordinate with venue staff, police, and medical providers.",
          "Plan communications and emergency response."
        ],
        sections: [
          { type: "p", text: "Events create temporary concentrations of people, attention, and vulnerability. Whether it is a corporate meeting, a wedding, a protest-adjacent conference, or a family gathering, the planning framework is similar." },
          { type: "h", text: "Planning steps" },
          { type: "ol", items: [
            "Define the event: purpose, attendees, public figures, expected crowd, alcohol, location, dates.",
            "Assess risks: threat individuals, protesters, theft, crowd crush, fire, weather, medical, traffic, terrorism context.",
            "Inspect the venue: entrances, exits, capacity, lighting, parking, crowd flow, medical access, fire systems.",
            "Decide access control: invitations, registration, screening level, bag policy, credentialed areas.",
            "Coordinate with police, fire, medical, and venue management; understand who has authority.",
            "Plan communications: radios, role call signs, emergency code words, command post.",
            "Plan response: evacuation, shelter-in-place, medical, missing child, violent person.",
            "Staff and train: roles, briefing, check-in, incident reporting.",
            "Prepare a post-event review."
          ] },
          { type: "h", text: "Screening and privacy" },
          { type: "p", text: "Bag checks and metal detection are intrusive; they need a lawful basis, clear policy, trained staff, signage, and consistent application. Private events can set conditions of entry, but discrimination and privacy laws still apply. Do not search people without a policy and consent framework reviewed by counsel." },
          { type: "h", text: "Crowd safety" },
 { type: "ul", items: [
            "Capacity limits and counting people at entry.",
            "Clear exits and unobstructed aisles.",
            "Flow management at bottlenecks such as entrances, bars, and stages.",
            "Watch for density, panic, heat, alcohol, and a triggering incident.",
            "Have a public-address script and a decision authority for stopping the event.",
            "Coordinate with fire marshals and medical staff."
          ] },
          { type: "callout", variant: "warning", title: "You are not the police", text: "Know the local authority's role and your own. Detaining, searching, or using force creates serious liability; plan to observe, report, evacuate, and let trained responders act." },
          { type: "callout", variant: "tip", title: "The one-page emergency plan", text: "Who calls 911, who meets responders, who makes the evacuation decision, where the assembly point is, and how staff communicate if phones fail. If it does not fit on one page, staff will not remember it." }
        ],
        quiz: [
          {
            q: "What is the first step in event security planning?",
            options: [
              "Hire as many guards as possible",
              "Define the event, attendees, location, and risks so staffing is proportional",
              "Buy metal detectors",
              "Announce the event publicly"
            ],
            answer: 1,
            explain: "Risk definition drives every other decision: access control, staffing, medical, and communications."
          },
          {
            q: "Which is a crowd safety measure?",
            options: [
              "Closing fire exits to control entry",
              "Counting attendees, keeping exits clear, managing bottlenecks, and planning a stop script",
              "Overserving alcohol",
              "Removing medical staff"
            ],
            answer: 1,
            explain: "Capacity, flow, clear exits, and a decision process prevent crush and panic."
          },
          {
            q: "What is the investigator's role if a violent incident occurs at an event?",
            options: [
              "Pursue and detain the person alone",
              "Observe, report, support evacuation, and let trained responders handle the threat",
              "Film closely for evidence",
              "Ignore it to avoid liability"
            ],
            answer: 1,
            explain: "Professional boundaries and emergency response save lives; untrained heroics add victims and liability."
          }
        ]
      }
    ]
  }
);
