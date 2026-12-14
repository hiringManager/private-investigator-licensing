/* PI Academy curriculum · Part 9
   Accident & Injury Investigation · Forensic Science Literacy · Field Practicum */
window.PI_DATA = window.PI_DATA || [];
window.PI_DATA.push(
  {
    id: "accident-injury",
    title: "Accident & Injury Investigation",
    icon: "🚧",
    blurb: "Scene documentation, witness canvassing, medical-records literacy, and working with reconstruction experts.",
    lessons: [
      {
        id: "accident-scene",
        title: "Scene Documentation for Accidents",
        minutes: 20,
        level: "Advanced",
        objectives: [
          "Document a collision or injury scene systematically after the fact.",
          "Separate observation from reconstruction opinion.",
          "Preserve transient evidence before it disappears."
        ],
        sections: [
          { type: "p", text: "Investigators are often retained days or weeks after a collision, fall, or industrial injury. The scene has changed, but much can still be documented: geometry, sight lines, signage, lighting, cameras, and witnesses. If you arrive while an emergency is active, your role is to stay clear, call for help if needed, and not interfere with responders." },
          { type: "h", text: "Before you arrive" },
          { type: "checklist", items: [
            "Read the police report, claim file, and any photographs already available.",
            "Identify the exact date, time, weather, and vehicles or parties involved.",
            "Check whether there is litigation and whether the scene is private property requiring permission.",
            "Bring a camera, measuring tape or laser, notebook, hi-vis vest, flashlight, and a printed checklist.",
            "Plan for traffic and personal safety; park legally and stay off the roadway where possible."
          ] },
          { type: "h", text: "At the scene" },
          { type: "ul", items: [
            "Establish the location with a GPS point, address, intersection names, and direction of travel.",
            "Photograph wide views from multiple approaches, then medium and close detail.",
            "Record road geometry, lanes, curvature, grade, surface, and markings.",
            "Document signage, signals, speed limits, obstructions, and vegetation.",
            "Note sight lines from each driver's or pedestrian's likely position; photograph what they could see.",
            "Capture lighting and weather conditions at the relevant time of day, and note that conditions may differ from the incident date.",
            "Identify nearby businesses and homes with cameras; ask politely and preserve footage quickly, as systems overwrite.",
            "Photograph vehicle damage if vehicles are available and accessible.",
            "Interview on-scene witnesses for contact information even if you will interview later.",
            "Record everything in a log with times, conditions, and source."
          ] },
          { type: "h", text: "Transient evidence" },
          { type: "p", text: "Tire marks, debris, skid marks, video, and witness memory degrade fast. Prioritize them. Do not move or alter physical evidence; photograph and note it, and coordinate with police or counsel if preservation is needed." },
          { type: "h", text: "What not to do" },
          { type: "ul", items: [
            "Do not opine on fault, speed, or causation unless you are a qualified reconstruction expert.",
            "Do not enter an active scene or move vehicles.",
            "Do not measure in a way you cannot explain later; record your method and instruments.",
            "Do not photograph people in medical distress for the file.",
            "Do not contact a represented party directly."
          ] },
          { type: "callout", variant: "legal", title: "Preservation letters", text: "When video or vehicle data may exist, counsel can send preservation letters to businesses, owners, and insurers. As an investigator, identify custodians quickly and report them." },
          { type: "callout", variant: "tip", title: "The scene report a lawyer can use", text: "Give a location diagram, a photo index with directions and times, a list of custodians, and a clear statement of what you observed versus what you could not determine." }
        ],
        quiz: [
          {
            q: "What is an investigator's first priority at an active emergency scene?",
            options: [
              "Photograph the injured parties.",
              "Stay clear, avoid interfering with responders, and document later from lawful positions.",
              "Move vehicles to clear traffic.",
              "Interview the driver immediately."
            ],
            answer: 1,
            explain: "Safety and non-interference come first. Evidence work happens after the scene is stable or through coordination with authorities."
          },
          {
            q: "Which is a transient piece of evidence?",
            options: [
              "A road sign",
              "A nearby business's surveillance footage",
              "A building's address",
              "The speed limit statute"
            ],
            answer: 1,
            explain: "Video is often overwritten within days or hours; tire marks and debris also fade. Permanent features can be documented later."
          },
          {
            q: "How should sight lines be documented?",
            options: [
              "By guessing from the report.",
              "From likely positions of each party, photographing what could be seen and noting obstructions.",
              "Only at night.",
              "By asking the defendant."
            ],
            answer: 1,
            explain: "Sight-line evidence must be tied to specific positions, eye height, obstructions, and conditions, and clearly labeled as an observational reconstruction aid."
          }
        ]
      },
      {
        id: "witness-canvassing",
        title: "Witness Canvassing & Statements",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Plan and document a canvass.",
          "Approach witnesses truthfully and without pressure.",
          "Capture independent accounts before they are contaminated."
        ],
        sections: [
          { type: "p", text: "Witnesses disappear, move, forget, and talk to each other. A prompt, organized canvass is one of the highest-value tasks in an accident case." },
          { type: "h", text: "Canvass planning" },
          { type: "ul", items: [
            "Map the radius: homes, businesses, bus stops, schools, and commuter routes with a view of the scene.",
            "Time the canvass to the incident hour and to when people are likely home.",
            "Prepare a short truthful introduction: who you are, who retained you, why you are asking, and that participation is voluntary.",
            "Bring the police report number, a photo of the location, and your contact card.",
            "Log every attempt, including no-answer and refusal, with date and time."
          ] },
          { type: "h", text: "The approach" },
          { type: "p", text: "Be brief, polite, and neutral. Do not reveal what other witnesses said, do not suggest what they should have seen, and do not argue. If someone declines, thank them and leave. If a child answers, ask for a parent or guardian. If an attorney has instructed a witness not to speak, respect it and report back to counsel." },
          { type: "h", text: "Statement quality" },
          { type: "ul", items: [
            "Get the free account first: where they were, what they saw, in their own words.",
            "Then clarify with open questions: direction, speed, lighting, sounds, sequence, distances.",
            "Record verbatim phrasing for key observations, in quotes.",
            "Ask about prior knowledge of the parties, prior injuries, or insurance discussions that could affect bias.",
            "Note the witness's vantage point, eyesight, distractions, and time since the event.",
            "Ask who else was present or may have seen it.",
            "Consent to record, or note that it was not recorded.",
            "Get contact details and permission for follow-up."
          ] },
          { type: "h", text: "Special situations" },
          { type: "ul", items: [
            "Commercial drivers and employees may be represented by their employer's counsel; handle through counsel if instructed.",
            "First responders can often be interviewed later through their agency or the attorney, not by ambush.",
            "Language barriers: use a qualified interpreter, not a family member, and document the process.",
            "Trauma: keep the interview short, offer breaks, and avoid gratuitous detail."
          ] },
          { type: "callout", variant: "tip", title: "Independence is the value", text: "Interview witnesses separately and capture each account before sharing summaries. Contamination by group conversation can ruin an otherwise strong statement." },
          { type: "callout", variant: "warning", title: "No inducements", text: "Never offer money, favors, or the promise of a better outcome for testimony. That undermines credibility and can cross legal lines." }
        ],
        quiz: [
          {
            q: "What should you avoid when canvassing?",
            options: [
              "Introducing yourself truthfully.",
              "Telling witnesses what others said or what they should have seen.",
              "Logging unsuccessful attempts.",
              "Leaving a contact card."
            ],
            answer: 1,
            explain: "Contamination and pressure destroy the independence that makes witness accounts valuable."
          },
          {
            q: "How should a witness's free account be captured?",
            options: [
              "With rapid closed questions.",
              "By letting them describe what happened first, then clarifying with open questions.",
              "By reading them a draft statement.",
              "By interviewing them together with other witnesses."
            ],
            answer: 1,
            explain: "Free recall followed by careful clarification preserves memory and avoids suggestion."
          },
          {
            q: "A witness says their attorney told them not to speak. What do you do?",
            options: [
              "Pressure them anyway.",
              "Respect the instruction, document it, and report back to your retaining counsel.",
              "Pretend to be a friend.",
              "Offer them money."
            ],
            answer: 1,
            explain: "Represented witnesses should be handled through counsel. Pressure or deception is unethical and legally risky."
          }
        ]
      },
      {
        id: "injury-medical-records",
        title: "Injury & Medical Records Literacy",
        minutes: 20,
        level: "Advanced",
        objectives: [
          "Organize medical records into a usable chronology.",
          "Identify inconsistencies and prior conditions without diagnosing.",
          "Obtain records only through lawful authority."
        ],
        sections: [
          { type: "p", text: "In personal injury, workers' compensation, and disability matters, medical records are the damages evidence. You do not need to practice medicine; you need to read carefully, organize, and flag issues for the medical expert." },
          { type: "h", text: "Common record sources" },
          { type: "ul", items: [
            "Emergency department records and incident history",
            "Treating physician and specialist notes",
            "Imaging reports (X-ray, MRI, CT) and interpretations",
            "Physical therapy and chiropractic records",
            "Surgical and hospital records",
            "Billing and insurance claims",
            "Employment or disability evaluations",
            "Pharmacy records and prescription histories",
            "Prior injury records, if legally obtainable"
          ] },
          { type: "h", text: "Building a medical chronology" },
          { type: "p", text: "Create a table: date, provider, complaint, mechanism described, findings, diagnosis, treatment, restrictions, source page. Add a parallel timeline of observed activity or claimed limitations. Gaps, changes in story, and new complaints that appear only after litigation are questions, not conclusions." },
          { type: "h", text: "What to flag for the expert" },
          { type: "ul", items: [
            "Delay between the incident and first treatment",
            "Inconsistent mechanism or conflicting histories given to providers",
            "Pre-existing conditions, prior claims, or degenerative findings",
            "Treatment gaps or long absences from care",
            "Objective findings versus subjective complaints",
            "Activity documented by surveillance that conflicts with recorded restrictions",
            "Medication patterns, doctor shopping, or overlapping providers",
            "Billing irregularities or services not reflected in clinical notes"
          ] },
          { type: "h", text: "Legal access" },
          { type: "p", text: "Get records through the subject's signed authorization, a subpoena, discovery, or another lawful process. Never deceive a provider, access a portal without authority, or pay staff under the table. Follow the specific rules for protected health information and any litigation stay." },
          { type: "callout", variant: "legal", title: "Do not diagnose", text: "Saying a claimant 'is faking' or 'has malingering' is a medical and legal conclusion. Describe observations and inconsistencies; a qualified physician or neuropsychologist evaluates them." },
          { type: "callout", variant: "tip", title: "The records matrix", text: "A one-page matrix of dates, providers, diagnoses, restrictions, and conflicts is often more valuable to counsel than a 400-page stack of records." }
        ],
        quiz: [
          {
            q: "What is the investigator's proper role with medical records?",
            options: [
              "Diagnose the injury.",
              "Obtain, organize, and flag inconsistencies for medical experts.",
              "Decide whether the claim is fraudulent.",
              "Alter records to match the timeline."
            ],
            answer: 1,
            explain: "Investigators handle evidence and chronology; diagnoses and causation opinions belong to qualified medical experts."
          },
          {
            q: "Which is a legitimate red flag to document?",
            options: [
              "The claimant attended every appointment.",
              "A long gap between the incident and first treatment plus a history that changes between providers.",
              "The claimant has a primary care doctor.",
              "The claimant brought records voluntarily."
            ],
            answer: 1,
            explain: "Delayed care and inconsistent histories deserve expert review; they can have innocent explanations."
          },
          {
            q: "How may medical records be obtained?",
            options: [
              "By pretending to be a nurse on the phone.",
              "Through signed authorization, subpoena, discovery, or other lawful process.",
              "By paying a receptionist.",
              "By guessing a patient portal password."
            ],
            answer: 1,
            explain: "Authorization or legal process is the lawful route; deception or unauthorized access creates serious liability."
          }
        ]
      },
      {
        id: "reconstruction-expert",
        title: "Reconstruction Awareness & Expert Coordination",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Explain what accident reconstruction experts do and what they need.",
          "Preserve vehicle and electronic data early.",
          "Manage an expert engagement professionally."
        ],
        sections: [
          { type: "p", text: "Reconstruction uses physics, vehicle data, scene measurements, and medical evidence to estimate speeds, sight distances, and causation. The investigator supports the expert; they do not replace them." },
          { type: "h", text: "What experts analyze" },
          { type: "ul", items: [
            "Vehicle damage and crush patterns",
            "Tire marks, momentum, and speed estimates",
            "Event data recorder (ECM/black box) information",
            "Sight distance, perception-reaction time, and lighting",
            "Pedestrian or bicycle kinematics",
            "Occupant motion and injury mechanisms (with medical experts)",
            "Road design, maintenance, and signage issues",
            "Commercial vehicle logs, weights, and hours of service"
          ] },
          { type: "h", text: "What to preserve immediately" },
  { type: "checklist", items: [
            "The vehicle itself, in a secure lot, before repair or sale",
            "Event data recorder and infotainment data",
            "Driver logs, dispatch records, and GPS for commercial vehicles",
            "Camera footage from vehicles, businesses, and traffic systems",
            "The police report, scene photos, and 911 audio",
            "Medical records and imaging",
            "Maintenance records for the roadway or vehicle",
            "Witness contact details"
          ] },
          { type: "h", text: "Selecting and managing an expert" },
          { type: "ul", items: [
            "Confirm qualifications, relevant experience, licensure, insurance, and fee structure.",
            "Check for conflicts and prior testimony, including for the opposing side.",
            "Send a written scope: questions, materials, deadline, and deliverable.",
            "Provide organized source material with an index, not a disorganized dump.",
            "Track chain of custody for anything sent.",
            "Set a budget and checkpoints; ask what could change the opinion.",
            "Prepare for deposition and trial together with counsel.",
            "Never pressure an expert to reach a particular conclusion."
          ] },
          { type: "h", text: "Your report" },
          { type: "p", text: "Document what you observed, what you preserved, who you contacted, and what remains unknown. Do not include your own speed or fault estimate. If an expert has not yet reviewed the case, say so." },
          { type: "callout", variant: "warning", title: "Spoliation risk", text: "Vehicles get repaired, video gets overwritten, and records disappear. Preservation letters and prompt notice to counsel are urgent tasks, not paperwork." }
        ],
        quiz: [
          {
            q: "Which should be preserved immediately after a serious collision?",
            options: [
              "Only the police report",
              "The vehicle, event data recorder data, video, driver logs, and witness contacts",
              "Just the insurance card",
              "The damaged parts, but not the data"
            ],
            answer: 1,
            explain: "Physical and electronic evidence disappears quickly; preservation must happen before repair, sale, or overwrite."
          },
          {
            q: "Who should offer an opinion on speed and causation?",
            options: [
              "The investigator from general impressions",
              "A qualified reconstruction expert using documented data and methodology",
              "The client",
              "The insurance adjuster alone"
            ],
            answer: 1,
            explain: "Those opinions require expertise, tested methods, and disclosure; investigators gather and preserve the inputs."
          },
          {
            q: "How should an investigator manage an expert?",
            options: [
              "Give them everything with no index and no deadline.",
              "Provide a written scope, organized materials, budget, deadlines, and custody documentation.",
              "Ask them to reach the client's preferred conclusion.",
              "Keep their report secret from counsel."
            ],
            answer: 1,
            explain: "Clear scope, organized inputs, and independence produce a reliable opinion. Pressuring the expert or withholding their report from counsel is unethical."
          }
        ]
      }
    ]
  },

  {
    id: "forensic-literacy",
    title: "Forensic Science Literacy",
    icon: "🧬",
    blurb: "Crime-scene preservation, DNA and trace evidence, firearms and documents, and digital forensics for investigators.",
    lessons: [
      {
        id: "crime-scene-basics",
        title: "Crime Scene Basics & Evidence Preservation",
        minutes: 18,
        level: "Core",
        objectives: [
          "Preserve a scene without contaminating it.",
          "Distinguish investigative documentation from forensic examination.",
          "Coordinate with police and medical examiners."
        ],
        sections: [
          { type: "p", text: "Private investigators occasionally reach a scene before or alongside police, or visit one later with counsel. The core rule is simple: do not add, remove, or alter anything. Your job is to secure, observe, document from outside, and report." },
          { type: "h", text: "If you encounter an active scene" },
          { type: "ol", items: [
            "Ensure safety and call emergency services if anyone may need help.",
            "Do not enter, touch, open, or move anything.",
            "Note the address, time, people present, and conditions.",
            "Identify yourself to police truthfully if asked; explain your client and purpose.",
            "Leave the area and contact counsel and the client.",
            "Preserve your own notes and communications."
          ] },
          { type: "h", text: "Documenting from a lawful position" },
          { type: "ul", items: [
            "Photograph the exterior and context from public areas, not through windows.",
            "Record dates, times, weather, and who was present.",
            "Collect official records afterward: police reports, 911 audio, property records.",
            "If retained by defense counsel, coordinate with the attorney and any forensic expert.",
            "Never interview witnesses at a scene in a way that interferes with police."
          ] },
          { type: "h", text: "Evidence in the defense context" },
          { type: "p", text: "A defense investigator may visit a scene with an expert to test the prosecution's account: sight lines, distances, lighting, physical possibilities. They document the scene as found, note changes since the incident, and avoid touching potential evidence. If new evidence is discovered, counsel and police must be notified; the investigator does not pocket it." },
          { type: "h", text: "Later visits" },
          { type: "p", text: "Scenes change. Photograph current conditions, note construction, vegetation, signage, and occupant changes, and compare them with incident-date images. That analysis belongs in the report with clear labels." },
          { type: "callout", variant: "warning", title: "Contamination can end a case", text: "Entering a scene, moving objects, or handling evidence can destroy forensic value and undermine the defense. If in doubt, stay out and call the expert." },
          { type: "callout", variant: "legal", title: "Access rights", text: "You have no special right to enter a crime scene or private property. Consent, a court order, or counsel's arrangement is required." }
        ],
        quiz: [
          {
            q: "What is the first rule at an active scene?",
            options: [
              "Collect anything that looks like evidence.",
              "Do not enter or touch anything; ensure safety, call for help, and report.",
              "Interview everyone before police arrive.",
              "Take photos inside for the client."
            ],
            answer: 1,
            explain: "Preservation and safety come first; investigators are not crime-scene technicians and can easily contaminate evidence."
          },
          {
            q: "A defense investigator legally visits a scene later. What is a proper task?",
            options: [
              "Alter the scene to match the theory.",
              "Document current conditions and test sight lines and distances, clearly labeling what changed since the incident.",
              "Remove potential evidence to give to counsel.",
              "Confront the victim's family."
            ],
            answer: 1,
            explain: "The role is objective documentation and testing, coordinated with counsel and experts, without altering or removing evidence."
          },
          {
            q: "Who may enter a crime scene for investigative purposes?",
            options: [
              "Anyone with a PI license.",
              "Those with legal authority arranged through police, counsel, or a court order.",
              "The client, always.",
              "Any employee of the defendant."
            ],
            answer: 1,
            explain: "A license does not create access rights to a secured crime scene or private property."
          }
        ]
      },
      {
        id: "dna-fingerprints-trace",
        title: "DNA, Fingerprints & Trace Evidence",
        minutes: 20,
        level: "Core",
        objectives: [
          "Explain what common forensic disciplines can and cannot establish.",
          "Recognize contamination and preservation issues.",
          "Coordinate with labs and experts rather than collecting unsafely."
        ],
        sections: [
          { type: "p", text: "Forensic evidence is powerful and frequently misunderstood. A DNA match does not automatically mean guilt, and a fingerprint may be from an innocent contact. Investigators should understand the basics well enough to spot issues and ask the right experts." },
          { type: "h", text: "DNA" },
          { type: "ul", items: [
            "Sources: blood, saliva, semen, skin cells, hair roots, and touch DNA.",
            "Profiles are compared to known references; matches are reported with statistics.",
            "Transfer, secondary transfer, and presence on an object do not establish when or how it got there.",
            "Contamination is a real risk: wear gloves, avoid touching items, and do not open packages.",
            "Touch DNA can be low-level and mixed; interpretation is complex.",
            "Post-conviction testing motions, preservation statutes, and lab selection are legal issues for counsel.",
            "Familial and investigative genetic genealogy raise privacy and policy questions; they are conducted by specialists and courts, not by field PIs on their own."
          ] },
          { type: "h", text: "Fingerprints" },
          { type: "ul", items: [
            "Latent prints require development (powder, fuming, chemicals) by trained personnel.",
            "Automated databases produce candidate lists; a trained examiner makes the identification.",
            "A print shows contact, not timing or intent.",
            "Contamination and surface conditions affect quality."
          ] },
          { type: "h", text: "Trace evidence" },
          { type: "p", text: "Hair, fibers, paint, glass, soil, and gunshot residue can connect people and places. Each has limits: transfer is common, analysis methods vary in discriminating power, and experts disagree about interpretation. Document what was collected and by whom; do not compare samples yourself." },
          { type: "h", text: "What an investigator should do" },
          { type: "ul", items: [
            "Preserve items as found; do not open, test, or clean them.",
            "Use gloves and minimal handling if you must transfer an item, and document it.",
            "Coordinate with counsel for testing requests and lab selection.",
            "Ask the expert: what would this finding mean, and what would it not mean?",
            "Keep a clear boundary between your factual work and the expert's opinions."
          ] },
          { type: "callout", variant: "tip", title: "The transfer question", text: "For any forensic finding, ask: how did it get there, when, and is the person the only plausible source? That is where investigations add value beyond the lab result." }
        ],
        quiz: [
          {
            q: "A client's DNA is found on an object. What does that establish?",
            options: [
              "The client committed the crime.",
              "The client's DNA is present, which could result from direct or indirect transfer at an unknown time.",
              "The object was stolen.",
              "Nothing at all."
            ],
            answer: 1,
            explain: "DNA presence is one fact among many; timing, transfer, and context require investigation."
          },
          {
            q: "What should you do with a potential evidence item?",
            options: [
              "Open it and test it at home.",
              "Preserve it as found, minimize handling, document the custody, and let counsel arrange examination.",
              "Clean it before photos.",
              "Give it to the client."
            ],
            answer: 1,
            explain: "Improper handling can contaminate or destroy evidence and break chain of custody."
          },
          {
            q: "Which question is most useful to ask a forensic expert?",
            options: [
              "Can you guarantee a win?",
              "What would this finding mean, what would it not mean, and what else could explain it?",
              "How fast can you finish?",
              "Can you change the result?"
            ],
            answer: 1,
            explain: "Understanding probative value and alternative explanations is the core of using forensic science responsibly."
          }
        ]
      },
      {
        id: "firearms-documents",
        title: "Firearms, Ballistics & Questioned Documents",
        minutes: 18,
        level: "Core",
        objectives: [
          "Describe what firearms and document examiners actually compare.",
          "Preserve weapons and documents properly.",
          "Recognize the limits of forensic conclusions in court."
        ],
        sections: [
          { type: "h", text: "Firearms and ballistics" },
          { type: "p", text: "Firearms examiners compare cartridge cases and bullets from a scene with test fires from a suspect weapon, looking at tool marks and firing-pin impressions. Databases such as NIBIN can link incidents. The examiner's conclusion may range from identification to inconclusive to elimination, and the strength of the science has been debated in court." },
          { type: "ul", items: [
            "A match means the evidence is consistent with that firearm; it does not by itself prove who fired it.",
            "Gunshot residue can transfer and persist for reasons unrelated to firing; interpret cautiously and ask an expert.",
            "Weapons should be handled by trained personnel; if you must secure one, follow local rules and do not alter it.",
            "Serial number restoration can identify a weapon that was stolen or defaced.",
            "Police hold evidence in criminal cases; defense access requires counsel and the court."
          ] },
          { type: "h", text: "Questioned documents" },
          { type: "p", text: "Document examiners analyze handwriting, signatures, inks, paper, printing processes, alterations, and dates. Electronically created documents also carry metadata and font-level clues that a digital examiner can assess." },
          { type: "ul", items: [
            "Preserve originals: photocopies lose pen pressure, ink characteristics, and indentation.",
            "Collect known comparators: genuine signatures or writing samples from the same period, on similar documents.",
            "Handle with gloves, do not fold or mark the document, and keep it in an archival sleeve.",
            "Note where and when each document was found and who had access.",
            "For wills, contracts, and deeds, look at the whole picture: execution ceremony, witnesses, notary, capacity, and beneficiary changes.",
            "Electronic documents: preserve originals and metadata; do not 'clean' or re-save them."
          ] },
          { type: "h", text: "Limits" },
          { type: "p", text: "Forensic conclusions are probabilistic and can be contested. The investigator's value is preservation, context, comparator collection, and honest reporting of what remains unknown." },
          { type: "callout", variant: "legal", title: "Do not become the expert", text: "You can describe a signature as visually different, but only a qualified examiner should opine that it is forged. Keep your language factual." },
          { type: "callout", variant: "tip", title: "Preserve the original envelope", text: "Postmarks, handwriting, stamps, and even the glue can matter in document and anonymous-mail cases." }
        ],
        quiz: [
          {
            q: "A bullet from a scene matches a firearm in the lab. What does that prove?",
            options: [
              "The owner fired it at the scene.",
              "The bullet is consistent with having been fired from that firearm, which is one link in a larger case.",
              "The owner is guilty.",
              "Nothing; ballistics is worthless."
            ],
            answer: 1,
            explain: "The match connects the weapon to the bullet; who possessed and fired it, and when, requires separate evidence."
          },
          {
            q: "Why must questioned documents be preserved as originals?",
            options: [
              "Originals are heavier.",
              "Copies lose ink, pressure, indentation, and other features examiners rely on.",
              "Courts never accept copies of anything.",
              "The client prefers originals."
            ],
            answer: 1,
            explain: "Document examination depends on physical characteristics that scans and photocopies do not fully reproduce."
          },
          {
            q: "Which is a proper comparator sample for handwriting analysis?",
            options: [
              "A single signature from a different decade, on a sticky note.",
              "Multiple genuine signatures or writing samples from the same period and similar document type.",
              "Your own handwriting.",
              "A social media post screenshot."
            ],
            answer: 1,
            explain: "Examiners need adequate, genuine, contemporaneous comparison material of similar type."
          }
        ]
      },
      {
        id: "digital-forensics-coordination",
        title: "Digital Forensics & Expert Coordination",
        minutes: 18,
        level: "Core",
        objectives: [
          "Know when to retain a digital forensic examiner.",
          "Prepare devices and legal authority correctly.",
          "Review an expert report critically."
        ],
        sections: [
          { type: "p", text: "Digital evidence is often the decisive evidence in harassment, fraud, custody, and criminal defense cases. The investigator's job is to identify, preserve, and coordinate, not to improvise an extraction." },
          { type: "h", text: "When to retain an examiner" },
          { type: "ul", items: [
            "The device may contain deleted or hidden data.",
            "Authenticity or tampering will be contested.",
            "The matter is criminal or high-stakes civil litigation.",
            "The device is locked and you lack a lawful access method.",
            "You suspect malware, stalkerware, or account compromise.",
            "You need a defensible report and possible expert testimony."
          ] },
          { type: "h", text: "What the examiner needs from you" },
  { type: "ul", items: [
            "The device or account, legally preserved",
            "Written authority for access (consent, court order, subpoena)",
            "A clear investigative question, not 'find everything'",
            "Chain-of-custody records",
            "Known passwords only if lawfully available",
            "A deadline and budget",
            "The client's and counsel's contact details"
          ] },
          { type: "h", text: "Reading an expert report" },
          { type: "ul", items: [
            "What was examined, with what tool and version?",
            "Was the original preserved and hashed?",
            "What was found, and how was it interpreted?",
            "What was not found, and could that be due to encryption, deletion, or limited acquisition?",
            "Are conclusions tied to specific artifacts?",
            "What are the limitations, and what could change the opinion?"
          ] },
          { type: "h", text: "Coordination" },
          { type: "p", text: "Keep a shared exhibit index, send materials with a written scope, and log every transfer. Ask the examiner to flag anything unexpected, including evidence favorable to the other side, which counsel must handle." },
          { type: "callout", variant: "warning", title: "The cost of delay", text: "Messages sync and disappear, phones update automatically, and cloud providers purge data. Preserve first, analyze later." }
        ],
        quiz: [
          {
            q: "When should you bring in a digital forensic examiner?",
            options: [
              "Only when the client asks.",
              "When deletion, tampering, locked devices, malware, or court challenges require defensible extraction and reporting.",
              "Every time you see a phone.",
              "Never; the investigator should do everything."
            ],
            answer: 1,
            explain: "Examiners provide tools, method, and testimony for cases beyond simple lawful manual review."
          },
          {
            q: "What should accompany a device sent for examination?",
            options: [
              "Just the device",
              "Legal authority, custody records, a clear question, deadlines, and contacts",
              "A social media rumor",
              "A request to 'find everything'"
            ],
            answer: 1,
            explain: "A defensible examination requires lawful authority, preservation documentation, and a focused scope."
          },
          {
            q: "A report says no messages were found. What should you consider?",
            options: [
              "That proves none ever existed.",
              "Deletion, encryption, acquisition limits, or the wrong account could explain it.",
              "The examiner is lying.",
              "The case is over."
            ],
            answer: 1,
            explain: "Absence of evidence in one extraction is not proof of absence; ask the examiner about limits and alternative sources."
          }
        ]
      }
    ]
  },

  {
    id: "field-practicum",
    title: "Field Practicum & Drills",
    icon: "🎯",
    blurb: "Deliberate practice: surveillance, interviewing, records research, and testimony drills with self-assessment rubrics.",
    lessons: [
      {
        id: "drills-surveillance",
        title: "Practicum: Surveillance Drills",
        minutes: 25,
        level: "Applied",
        objectives: [
          "Run lawful, consent-based practice exercises.",
          "Score your own performance against a rubric.",
          "Turn footage and logs into specific improvements."
        ],
        sections: [
          { type: "p", text: "Reading about surveillance is not the same as doing it. These drills use consenting partners and public places only. Never practice on strangers, and never follow someone who has not agreed." },
          { type: "h", text: "Drill 1: static observation (2 hours)" },
          { type: "ul", items: [
            "Ask a partner to sit in a public cafe or park and perform neutral actions: read, take a call, leave briefly, return.",
            "From a lawful public position, keep a log of times, actions, and descriptions.",
            "Photograph only what is lawful (public activity); do not photograph other people's children or private moments.",
            "Review the log afterward: what did you miss, and why?"
          ] },
          { type: "h", text: "Drill 2: mobile handoff (consenting driver)" },
          { type: "ul", items: [
            "A partner drives a normal route while you follow at a safe distance; another partner acts as secondary if available.",
            "Practice parallel positioning, handoffs, and regaining without speeding or running lights.",
            "At the end, compare route notes and timestamps with the driver's record.",
            "Debrief on how often you were directly behind versus offset, and whether it was necessary."
          ] },
          { type: "h", text: "Drill 3: foot work in a mall or transit hub" },
          { type: "ul", items: [
            "Partner walks a defined route with stops and changes of direction.",
            "Practice maintaining visual contact without mirroring every move.",
            "Note your dress, props, and behavior: would you be remembered?"
          ] },
          { type: "h", text: "Scoring rubric (1–5 each)" },
          { type: "table", head: ["Criterion", "5 looks like"], rows: [
            ["Legal compliance", "Public positions only; no recording violations; no trespass"],
            ["Safety", "Distance, driving, exit plan, check-ins"],
            ["Observation quality", "Specific times, actions, descriptions, gaps noted"],
            ["Discretion", "No staring, no predictable mirroring, plausible presence"],
            ["Documentation", "Contemporaneous, legible, exhibit-linked"],
            ["Composure", "Calm under challenge; de-escalates and disengages"],
            ["Self-awareness", "Names mistakes and a concrete fix"]
          ] },
          { type: "callout", variant: "tip", title: "Debrief like a professional", text: "What happened? What did I see? What did I assume? What would I do differently? What will I practice next? Write it down while it is fresh." },
          { type: "callout", variant: "warning", title: "Practice ethically", text: "No following strangers, no filming into homes, no testing your skill on people who cannot consent. Consent-based drills build technique; unwanted surveillance builds liability." }
        ],
        quiz: [
          {
            q: "What makes a surveillance drill lawful and ethical?",
            options: [
              "Doing it at night",
              "Using consenting partners in public places with no intrusion on others",
              "Following people until you lose them",
              "Recording everyone you see"
            ],
            answer: 1,
            explain: "Practice must not impose on unwitting strangers or enter private space; consented, public drills are the standard."
          },
          {
            q: "Why review your log after a drill?",
            options: [
              "To pad the hours",
              "To identify missed observations, assumptions, and specific techniques to improve",
              "To show the client",
              "Because logs are optional"
            ],
            answer: 1,
            explain: "Deliberate review converts experience into skill; without it, you repeat the same errors."
          },
          {
            q: "Which rubric item is most important when a drill goes wrong?",
            options: [
              "Photography",
              "Legal compliance and safety",
              "Speed",
              "Number of photos"
            ],
            answer: 1,
            explain: "No technique matters if the exercise is unlawful or unsafe; those are gating criteria."
          }
        ]
      },
      {
        id: "drills-interviews",
        title: "Practicum: Interview Role-Plays",
        minutes: 25,
        level: "Applied",
        objectives: [
          "Practice a full interview structure.",
          "Give and receive specific feedback.",
          "Recognize leading questions and missed follow-ups in your own performance."
        ],
        sections: [
          { type: "p", text: "Role-play with a partner, record the session with consent, and score it against the rubric. The discomfort is the point: reviewing your own questions is how you improve." },
          { type: "h", text: "Scenario A: the partial-memory witness" },
          { type: "p", text: "Your partner plays a witness to a minor collision who was distracted, saw only part of it, and is not sure of the time. Goal: capture the free account, establish what they saw versus heard, and get contact and follow-up permission without contaminating their memory." },
          { type: "h", text: "Scenario B: the hostile supervisor" },
          { type: "p", text: "Your partner plays a manager accused of favoritism who is angry about being investigated. Goal: explain the process, stay neutral under hostility, ask factual questions, show documents in a deliberate order, and end professionally without threats or promises." },
          { type: "h", text: "Scenario C: the cooperative claimant" },
          { type: "p", text: "Your partner plays an injured claimant who is friendly but exaggerates and drifts off topic. Goal: get specifics (dates, providers, restrictions, activities), gently reconcile inconsistencies, and document exact statements." },
          { type: "h", text: "Observer rubric (1–5)" },
          { type: "table", head: ["Criterion", "What to look for"], rows: [
            ["Opening & role clarity", "Identifies self, purpose, voluntariness, recording consent"],
            ["Rapport", "Respectful, calm, not fake-friendly"],
            ["Free narrative first", "No early leading or case-theory disclosure"],
            ["Question quality", "Open, then focused; one question at a time"],
            ["Listening & follow-up", "Picks up details, uses silence, clarifies ambiguity"],
            ["Document use", "Purposeful, logged, not theatrical"],
            ["Neutrality", "No disbelief, approval, threats, or promises"],
            ["Closing", "Asks what was missed, contact details, next steps, thanks"],
            ["Notes", "Accurate quotes and observations without editorializing"]
          ] },
          { type: "h", text: "Self-review questions" },
          { type: "ul", items: [
            "How many of my questions were leading? Count them.",
            "Did I let the witness finish before interrupting?",
            "Did I reveal facts from other sources too early?",
            "Did I ask the same question twice and accept a weaker answer?",
            "Did I miss a name, time, or document reference I should have followed?",
            "Was my closing professional?"
          ] },
          { type: "callout", variant: "tip", title: "One improvement per session", text: "Pick the single biggest weakness and drill it next time. Trying to fix everything at once produces no measurable change." }
        ],
        quiz: [
          {
            q: "What is the best structure for a practice interview?",
            options: [
              "Questions immediately, then rapport if time allows",
              "Role clarity and rapport, free narrative, focused questions, documents purposefully, close and follow up",
              "Read the whole case file aloud",
              "Accuse early to see their reaction"
            ],
            answer: 1,
            explain: "This mirrors professional practice and protects the quality of the account."
          },
          {
            q: "How should you review your recorded role-play?",
            options: [
              "Watch for entertainment",
              "Score against a rubric, count leading questions, and choose one specific improvement",
              "Delete it immediately",
              "Only watch the parts where you looked good"
            ],
            answer: 1,
            explain: "Structured self-critique with a single focus produces improvement; vague review does not."
          },
          {
            q: "The witness becomes hostile. What is the professional response?",
            options: [
              "Match their tone",
              "Stay calm, restate the purpose, keep questions factual, and end if safety or effectiveness is compromised",
              "Threaten discipline",
              "Promise them a favorable outcome"
            ],
            answer: 1,
            explain: "Neutrality and boundaries preserve both your safety and the integrity of the process."
          }
        ]
      },
      {
        id: "drills-research",
        title: "Practicum: Records Research Drills",
        minutes: 25,
        level: "Applied",
        objectives: [
          "Practice locating and reading common public records.",
          "Document sources and negative results.",
          "Build a small evidence index from scattered records."
        ],
        sections: [
          { type: "p", text: "Use only lawful public sources and fictional or consenting subjects for these drills. Pick a public business or a fictional person and follow each task." },
          { type: "h", text: "Drill set" },
          { type: "ol", items: [
            "<strong>Property record:</strong> find a deed for a public address in a county recorder or assessor portal. Note the grantor, grantee, date, instrument number, and whether a mortgage or lien appears.",
            "<strong>Court docket:</strong> locate a civil case in a state or federal court portal. Identify the parties, claims, key orders, and whether a judgment was entered.",
            "<strong>Business trace:</strong> pick a local company, find its Secretary of State filing, identify officers or members, and see whether any related entity shares an address.",
            "<strong>License check:</strong> verify a professional license in a regulator's public lookup and note the status, expiration, and any discipline.",
            "<strong>Missing-person resource:</strong> open NamUs and compare two fictional or redacted entries. Note the identifiers that would matter for a match.",
            "<strong>Social media verification:</strong> for a public figure or business, capture a post with URL, timestamp, and archive copy, and record how you verified the account.",
            "<strong>FOIA request:</strong> draft a narrowly tailored request to a local agency for a specific record and include a fee limit."
          ] },
          { type: "h", text: "Deliverable" },
          { type: "p", text: "Produce a one-page source index: record ID, description, source URL or office, date retrieved, what it establishes, and what it does not. Add a 'negative findings' row for every search that produced nothing." },
          { type: "h", text: "Scoring" },
          { type: "table", head: ["Criterion", "Standard"], rows: [
            ["Source quality", "Primary official record, not a random aggregator"],
            ["Identifier matching", "DOB, address, entity number, or other corroboration"],
            ["Documentation", "URL/office, date, and exhibit ID recorded"],
            ["Analysis", "Facts separated from inferences"],
            ["Completeness", "Negative searches recorded"],
            ["Privacy", "No unnecessary personal data collected"]
          ] },
          { type: "callout", variant: "tip", title: "Speed comes from method", text: "Time yourself, but score accuracy higher. A fast wrong record is worse than a slow verified one." },
          { type: "callout", variant: "legal", title: "Do not use real people for practice", text: "Use public entities, public officials acting in their public roles, or fictional subjects. Investigating a private person for practice violates the same privacy and database rules as doing it for a client." }
        ],
        quiz: [
          {
            q: "What makes a records drill professionally useful?",
            options: [
              "Speed alone",
              "Accurate sourcing, identifier matching, documented negative results, and a clean index",
              "Collecting the most personal data possible",
              "Using the first search result"
            ],
            answer: 1,
            explain: "The skill is reliable, documented research, not fastest click."
          },
          {
            q: "Why record negative findings?",
            options: [
              "To fill the page",
              "So the reader knows which sources were checked and what was not found",
              "Because courts require every search",
              "To bill more hours"
            ],
            answer: 1,
            explain: "A documented negative is a real finding and prevents duplicated work."
          },
          {
            q: "Which practice subject is appropriate for a training exercise?",
            options: [
              "A neighbor you are curious about",
              "A public business or a fictional/consenting subject",
              "An ex-partner",
              "A celebrity's children"
            ],
            answer: 1,
            explain: "Practice must not intrude on non-consenting private people; business entities and fictional scenarios teach the same skills."
          }
        ]
      },
      {
        id: "drills-report-testimony",
        title: "Practicum: Report & Testimony Labs",
        minutes: 25,
        level: "Applied",
        objectives: [
          "Write a report from a messy field record.",
          "Self-score against a professional rubric.",
          "Practice answering hostile deposition questions."
        ],
        sections: [
          { type: "h", text: "Lab 1: write the report" },
          { type: "p", text: "Scenario: you worked 14 hours of surveillance over three days on a claimant observed doing yard work, carrying furniture, and driving. Your notes have gaps, one wrong plate digit you corrected, and a neighbor confrontation on day two. Write a report with: header, assignment, summary, chronology, findings tied to exhibits, a limitations section, and a completion list." },
          { type: "h", text: "Report rubric (1–5)" },
          { type: "table", head: ["Criterion", "5 looks like"], rows: [
            ["Accuracy", "Times, plates, addresses, and conditions match the record"],
            ["Objectivity", "No guilt or medical conclusions; observations only"],
            ["Sourcing", "Every exhibit referenced and indexed"],
            ["Completeness", "Gaps, negative periods, and the confrontation disclosed"],
            ["Clarity", "Plain language, chronological, easy to skim"],
            ["Professionalism", "No jokes, editorializing, or speculation"],
            ["Legal awareness", "No trespass or recording issues; limitations stated"]
          ] },
          { type: "h", text: "Lab 2: deposition drill" },
          { type: "p", text: "Have a partner ask these questions, then invent five more. Answer out loud while recording (with consent)." },
          { type: "ol", items: [
            "You were hired by the insurance company, correct? How much have they paid you?",
            "Isn't it true you were parked directly in front of the claimant's house?",
            "You lost sight of him for 40 minutes. You don't know what he did then, do you?",
            "Your report says 'appeared to lift the furniture.' You didn't actually measure it, did you?",
            "You're not a doctor. You cannot say whether that activity violates his restrictions, can you?",
            "You testified last year for the same law firm. Isn't this a repeat business relationship?",
            "You corrected a plate number in your notes. What else did you change?",
            "You confronted the neighbor. Isn't that harassment?",
            "Your video has a time stamp. How do you know the camera clock was accurate?",
            "You want to help the client who pays you, don't you?"
          ] },
          { type: "h", text: "Answer rubric" },
          { type: "ul", items: [
            "Listen fully; pause; answer only the question.",
            "Concede accurate premises; correct inaccurate ones briefly.",
            "Do not speculate; say you would need to check the record.",
            "Stay calm and polite under provocation.",
            "Correct errors immediately.",
            "Never guess at medical or legal conclusions."
          ] },
          { type: "h", text: "Lab 3: final readiness check" },
          { type: "checklist", items: [
            "I can plan a case with hypotheses, budget, and legal review.",
            "I can conduct lawful static and mobile surveillance and write it up.",
            "I can interview a cooperative and a hostile person using open questions.",
            "I can research court, property, business, and licensing records.",
            "I can preserve digital and physical evidence with a chain of custody.",
            "I can spot fraud indicators and know when to bring in an accountant.",
            "I can write a report that separates fact, inference, and limitation.",
            "I can testify honestly about my work and admit what I do not know.",
            "I can explain the licensing path in my jurisdiction.",
            "I am ready to seek supervised field experience or an apprenticeship."
          ] },
          { type: "callout", variant: "tip", title: "Finish with a mentor review", text: "Ask an experienced investigator to critique your report and watch your recorded answers. Their notes are worth more than another ten hours of reading." }
        ],
        quiz: [
          {
            q: "What is the most important quality of a surveillance report?",
            options: [
              "Drama",
              "Accuracy, objectivity, and documentation of sources and gaps",
              "Length",
              "Strong conclusions about guilt"
            ],
            answer: 1,
            explain: "Reports are evidence. They must be accurate, neutral, and complete, including gaps and negative periods."
          },
          {
            q: "Under deposition pressure, the best answer style is:",
            options: [
              "Long and speculative",
              "Listen fully, pause, answer briefly and truthfully, correct errors, and admit what you don't know",
              "Argue with counsel",
              "Guess to look competent"
            ],
            answer: 1,
            explain: "Credibility comes from precision and honesty, not from winning the exchange."
          },
          {
            q: "When are you ready to move into supervised field work?",
            options: [
              "After reading one book",
              "When you can demonstrate the core skills, self-assess honestly, and have a mentor review your practice work",
              "Immediately after buying a camera",
              "Only after ten years of school"
            ],
            answer: 1,
            explain: "Competence is demonstrated through applied practice, feedback, and legal knowledge, then supervised real-world experience."
          }
        ]
      }
    ]
  }
);
