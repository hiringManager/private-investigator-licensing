/* PI Academy curriculum · Part 10
   Insurance Claims Practice · Tort Litigation Specialties */
window.PI_DATA = window.PI_DATA || [];
window.PI_DATA.push(
  {
    id: "insurance-claims",
    title: "Insurance Claims Practice",
    icon: "🛡️",
    blurb: "Auto, property and fire, liability, life/health/disability claims, and SIU case management.",
    lessons: [
      {
        id: "auto-claims",
        title: "Auto Liability & Collision Claims",
        minutes: 20,
        level: "Advanced",
        objectives: [
          "Distinguish first-party and third-party auto claim work.",
          "Document damage, liability, and injury indicators.",
          "Recognize common staged-accident and exaggeration patterns."
        ],
        sections: [
          { type: "p", text: "Auto claims are the most common insurance investigation. The work combines scene documentation, statements, records, and sometimes surveillance. The carrier decides coverage and liability; you supply facts." },
          { type: "h", text: "Claim types you may see" },
          { type: "table", head: ["Type", "Who is covered", "Investigator focus"], rows: [
            ["Liability (third-party)", "The insured driver who allegedly caused harm", "Fault facts, injury claims, damages, exaggeration"],
            ["Collision / comprehensive", "The policyholder's own vehicle", "Damage consistency, total loss, prior damage, theft"],
            ["Uninsured / underinsured motorist", "The policyholder injured by another driver", "The other driver's identity and lack of coverage, injury proof"],
            ["Personal injury protection / med pay", "No-fault and medical payments", "Treatment, causation, billing, exaggeration"],
            ["Commercial auto", "Business vehicles and drivers", "Employment, logs, maintenance, policy compliance"]
          ] },
          { type: "h", text: "Standard investigative tasks" },
          { type: "ul", items: [
            "Obtain the police report, 911 audio, and scene photos.",
            "Inspect and photograph vehicles; compare damage to the claimed impact.",
            "Take recorded statements where authorized and consented.",
            "Locate and interview independent witnesses.",
            "Verify the driver, passengers, ownership, and coverage facts.",
            "Check prior claims, litigation history, and social media lawfully.",
            "Document medical treatment, restrictions, and activity where assigned.",
            "Preserve evidence for possible litigation, including video and vehicle data."
          ] },
          { type: "h", text: "Red flags" },
          { type: "ul", items: [
            "Multiple occupants claiming injury from a low-impact collision.",
            "Damage inconsistent with the described mechanism or speed.",
            "Claimant had a prior injury to the same body part or a prior claim.",
            "Treatment from a clinic with suspicious patterns or attorney-solicited providers.",
            "Staged patterns: sudden brake-check, intentional collision, multiple claimants, identical wording.",
            "Late reporting, inconsistent stories, or avoidance of a statement.",
            "Vehicle repaired quickly before inspection.",
            "Social media activity inconsistent with claimed restrictions."
          ] },
          { type: "h", text: "Documentation" },
          { type: "p", text: "Write a clear chronology, identify every source, attach exhibits, and distinguish what you observed from what the claimant or witness said. Include negative findings: no witnesses at the scene, no prior claims found in the counties searched, no activity observed during six hours. That is evidence of diligence, not failure." },
          { type: "callout", variant: "legal", title: "No verdicts", text: "Avoid saying 'the claim is fraudulent' unless the evidence and the carrier's instructions support that language. Indicators are indicators; the carrier and its counsel decide." },
          { type: "callout", variant: "tip", title: "The damage-to-story comparison", text: "A low-speed bumper impact and a claim of catastrophic spinal injury are not automatically inconsistent, but the medical and mechanism questions deserve expert review. Document precisely and let qualified people assess." }
        ],
        quiz: [
          {
            q: "Which is a first-party auto claim?",
            options: ["A third party claims the insured hit them", "The policyholder claims damage to their own vehicle under collision coverage", "A witness claims injury", "A pedestrian sues the driver"],
            answer: 1,
            explain: "First-party claims are made by the policyholder against their own policy; third-party claims are made by others against the insured."
          },
          {
            q: "Damage that does not match the described impact should be:",
            options: [
              "Ignored to keep the claim moving",
              "Documented carefully as an inconsistency for the carrier and experts to evaluate",
              "Photoshopped to match",
              "Posted online"
            ],
            answer: 1,
            explain: "You record the inconsistency; determining what it means requires claims and medical or reconstruction professionals."
          },
          {
            q: "Which practice keeps an auto claim report useful?",
            options: [
              "Concluding fraud on page one",
              "A sourced chronology, exhibits, and clear separation of observed, reported, and inferred facts",
              "Only including evidence favorable to the carrier",
              "Leaving out negative findings"
            ],
            answer: 1,
            explain: "Balanced, well-sourced reports survive deposition and help the carrier make defensible decisions."
          }
        ]
      },
      {
        id: "property-fire-claims",
        title: "Property & Fire Claims",
        minutes: 20,
        level: "Advanced",
        objectives: [
          "Identify investigative tasks in property claims.",
          "Understand the limits of fire-scene work.",
          "Spot financial-motive and contents-claim indicators."
        ],
        sections: [
          { type: "p", text: "Property claims involve homes, businesses, vehicles, and contents. Fire claims add danger, origin-and-cause experts, and financial motive. An investigator may support the adjuster, the SIU, or counsel." },
          { type: "h", text: "Investigative tasks" },
          { type: "ul", items: [
            "Confirm ownership, occupancy, policy history, and prior claims.",
            "Document the property condition and the reported loss from safe, lawful positions.",
            "Collect financial records through lawful means: liens, judgments, bankruptcy, tax issues, mortgage status.",
            "Verify contents: receipts, serial numbers, photographs, purchase records, ownership.",
            "Interview neighbors, tenants, employees, and witnesses.",
            "Check social media and public records for recent changes, disputes, or financial pressure.",
            "Review the insurer's file for inconsistencies in the reported cause, timing, or inventory.",
            "Coordinate with fire origin-and-cause experts and counsel."
          ] },
          { type: "h", text: "Fire scene awareness" },
          { type: "ul", items: [
            "Do not enter a fire scene; structural collapse, toxic residue, and electrical hazards are real.",
            "Origin and cause are determined by trained fire investigators, often through the fire marshal or the insurer's expert.",
            "Photograph from safe, permitted areas and document what you can see without contaminating evidence.",
            "Preserve the site: do not clean, remove, or repair until authorized and documented.",
            "Electrical, chemical, or suspicious circumstances may make the scene a crime scene."
          ] },
          { type: "h", text: "Red flags" },
          { type: "ul", items: [
            "Recent increase in coverage or new policy.",
            "Financial distress, foreclosure, divorce, or business failure.",
            "Contents claim full of valuable items without receipts or serial numbers.",
            "Occupancy inconsistencies: vacant, tenants, or someone living elsewhere.",
            "Multiple prior losses or claims at different addresses.",
            "Pets or family members allegedly absent in suspicious circumstances.",
            "Resistance to records requests or inconsistent timelines.",
            "Fire at a time when no one could have been hurt, with valuables removed."
          ] },
          { type: "h", text: "Contents and documentation" },
          { type: "p", text: "Inventory claims line by line. Ask for proof of ownership and value, not just a list. Compare with photos of the home, bank records, insurance schedules, and prior inventories. A missing diamond necklace and a flat-screen TV are different evidentiary problems." },
          { type: "callout", variant: "warning", title: "Arson is a legal finding", text: "Only qualified fire investigators, the court, or the parties in litigation should characterize a fire as arson. You document motive indicators, inconsistencies, and the condition of the scene." },
          { type: "callout", variant: "tip", title: "Motive is not proof", text: "Financial pressure is common in innocent fires too. Build a timeline of policy changes, transfers, purchases, and statements, then let counsel decide what matters." }
        ],
        quiz: [
          {
            q: "Who should determine the origin and cause of a fire?",
            options: ["The insurance investigator from a photo", "A trained fire origin-and-cause investigator or fire marshal", "The homeowner", "The claims adjuster alone"],
            answer: 1,
            explain: "Origin and cause require specialized training, scene access, and scientific method; investigators support and document."
          },
          {
            q: "Which is a legitimate red flag in a property claim?",
            options: [
              "The homeowner has receipts for the claimed items",
              "Coverage was increased sharply shortly before a total loss, combined with financial distress",
              "The home is occupied",
              "The owner reports the loss promptly"
            ],
            answer: 1,
            explain: "Timing plus financial motive is an indicator for further inquiry, not proof of wrongdoing."
          },
          {
            q: "What should you do at a fire scene?",
            options: [
              "Enter to check the origin",
              "Stay out, photograph from safe permitted areas, preserve, and coordinate with experts",
              "Clean up debris for the client",
              "Take the homeowner's valuables for safekeeping"
            ],
            answer: 1,
            explain: "Safety and scene preservation are paramount; specialists handle the interior and evidence."
          }
        ]
      },
      {
        id: "liability-premises-claims",
        title: "Liability & Premises Claims",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Document a slip, trip, fall, or other premises incident.",
          "Recognize notice and maintenance issues.",
          "Balance claimant and insured evidence fairly."
        ],
        sections: [
          { type: "p", text: "Premises claims involve injuries on someone else's property: stores, apartment buildings, sidewalks, parking lots, homes, and construction sites. Investigators work for claimants, defendants, or insurers, and the same standards apply: accurate facts, complete context." },
          { type: "h", text: "The elements (for orientation, not legal advice)" },
          { type: "ul", items: [
            "Duty: the property owner or occupier owed a standard of care to the person on the property.",
            "Notice: they knew or should have known about the condition.",
            "Breach: they failed to maintain or warn.",
            "Causation: the condition caused the injury.",
            "Damages: the injury and losses."
          ] },
          { type: "h", text: "Documentation checklist" },
          { type: "checklist", items: [
            "Exact location and condition at the time (or as soon as possible afterward)",
            "Photographs with scale, lighting, and context",
            "Warnings, cones, mats, lighting, and handrails",
            "Maintenance and inspection logs",
            "Incident report and employee notes",
            "Video footage (preserve quickly)",
            "Witness identities and independent accounts",
            "Medical treatment and prior injuries",
            "Prior similar incidents or complaints",
            "Weather and lighting conditions",
            "Lease, contract, and responsibility for the area"
          ] },
          { type: "h", text: "Investigative angles" },
          { type: "ul", items: [
            "Was the condition transient (spill) or ongoing (broken step)? Notice analysis differs.",
            "Who controlled the area: owner, tenant, contractor, city?",
            "Were there prior complaints or similar accidents?",
            "Did the claimant's own conduct contribute?",
            "Are the claimant's injuries and limitations supported by records and activity?",
            "Are damages documented: bills, wage loss, treatment?"
          ] },
          { type: "h", text: "Red flags on either side" },
          { type: "ul", items: [
            "Delayed reporting or no incident report.",
            "Changing mechanism of injury.",
            "Prior injuries or claims to the same body part.",
            "Claimed injury inconsistent with observed activity (documented carefully).",
            "Property owner's logs that are suspiciously perfect or missing.",
            "Video that appears to have been edited or overwritten.",
            "Witnesses who work for the owner and give identical stories.",
            "A hazard that was fixed immediately and not preserved."
          ] },
          { type: "callout", variant: "tip", title: "Preserve the condition", text: "The most valuable evidence is often the scene before repair. Ask counsel to send a preservation letter immediately, and photograph what remains." },
          { type: "callout", variant: "legal", title: "Both sides deserve accuracy", text: "If you are hired by the defense, document genuinely dangerous conditions. If you are hired by the plaintiff, document inconsistencies honestly. A balanced report is harder to attack." }
        ],
        quiz: [
          {
            q: "Why is 'notice' central in a premises claim?",
            options: [
              "Because the owner must have known or should have known about the condition to be responsible for it",
              "Because it is the claimant's job to fix the property",
              "Because all accidents are the owner's fault",
              "Because notice is only about written letters"
            ],
            answer: 0,
            explain: "Whether the condition was known, discoverable, or transient affects the analysis of responsibility."
          },
          {
            q: "What should you do when you learn a hazard was repaired right after an incident?",
            options: [
              "Nothing; the fix is good",
              "Document what remains, seek maintenance records and photos, and notify counsel about preservation",
              "Assume the repair proves liability",
              "Ask the owner to undo it"
            ],
            answer: 1,
            explain: "The pre-repair condition matters, and records may preserve what the scene no longer shows. Repair alone does not prove liability."
          },
          {
            q: "Which practice makes a premises report more credible?",
            options: [
              "Only photographing the claimant's best evidence",
              "Documenting the condition, records, witnesses, and contradictions on both sides",
              "Using adjectives instead of measurements",
              "Relying on the claimant's statement alone"
            ],
            answer: 1,
            explain: "Completeness and neutrality are what survive cross-examination and help the fact-finder."
          }
        ]
      },
      {
        id: "life-health-disability",
        title: "Life, Health & Disability Claims",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Identify the different issues in life, health, and disability claims.",
          "Verify claims with sensitivity and lawful records.",
          "Recognize fraud indicators without practicing medicine."
        ],
        sections: [
          { type: "p", text: "These claims affect people in crisis. Accuracy, privacy, and basic decency matter as much as technique." },
          { type: "h", text: "Life insurance" },
          { type: "ul", items: [
            "Confirm the policy, beneficiary, cause of death, and coverage status.",
            "During the contestability period, carriers may examine misrepresentations on the application.",
            "Check for suicide exclusions, undisclosed medical history, and competing beneficiaries.",
            "Review MIB disclosures (with legal authority), medical records, death certificate, and police report as appropriate.",
            "Be respectful with grieving families and avoid unnecessary disclosure."
          ] },
          { type: "h", text: "Health insurance" },
          { type: "ul", items: [
            "Provider fraud: billing for services not rendered, upcoding, unbundling, phantom patients, unnecessary treatments.",
            "Member fraud: identity misuse, undisclosed coverage, residency or eligibility misrepresentation.",
            "Coordination of benefits: multiple policies, workers' comp, auto med-pay.",
            "HIPAA and state privacy rules apply; use authorization or legal process.",
            "Medical review belongs to clinicians, not investigators."
          ] },
          { type: "h", text: "Disability claims" },
          { type: "ul", items: [
            "Short-term and long-term disability, occupational vs. any-occupation definitions, and policy exclusions.",
            "Verify employment, income, and claimed restrictions.",
            "Document activity through lawful surveillance and public sources carefully; occasional activity is not the same as ability to work.",
            "Check for undeclared work or business ownership through public records.",
            "Coordinate with the carrier's medical and vocational reviewers.",
            "Video of a claimant at a child's birthday party must be evaluated in context, not edited to mock."
          ] },
          { type: "h", text: "Sensitivity and ethics" },
          { type: "ul", items: [
            "Do not film in hospitals, treatment centers, or private grief moments.",
            "Do not disclose a person's medical condition to neighbors or relatives.",
            "Avoid of the claimant's children as subjects.",
            "Report what you saw, with duration, context, and limitations.",
            "Do not diagnose or say 'she is faking'."
          ] },
          { type: "callout", variant: "warning", title: "The line between verification and cruelty", text: "Documenting inconsistency is legitimate. Humiliating a sick or grieving person is not, and it can taint the case and your reputation." }
        ],
        quiz: [
          {
            q: "In a disability claim, a single video of the claimant doing yard work proves:",
            options: [
              "Nothing at all",
              "That the claimant performed that activity at that time; consistency with claimed restrictions requires expert review",
              "That the policy must be denied",
              "That the claimant is lying about everything"
            ],
            answer: 1,
            explain: "Activity is one fact. Duration, context, pain behavior, and medical restrictions determine significance."
          },
          {
            q: "How should medical records be obtained?",
            options: [
              "Through authorization, subpoena, or other legal process",
              "By calling the doctor as a family member",
              "By reading a portal with a guessed password",
              "By asking the claimant's employer for their full file"
            ],
            answer: 0,
            explain: "Privacy law and ethics require lawful authority; deception or unauthorized access is prohibited."
          },
          {
            q: "Which practice is appropriate in a life insurance claim with a grieving family?",
            options: [
              "Repeated unannounced visits",
              "Respectful, necessary contact with clear purpose and minimal disclosure",
              "Sharing the investigation on social media",
              "Filming the funeral for inconsistencies"
            ],
            answer: 1,
            explain: "The claim may need verification, but dignity and privacy remain professional obligations."
          }
        ]
      },
      {
        id: "siu-case-management",
        title: "SIU Case Management",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Run an SIU assignment from referral to closure.",
          "Manage budget, communication, and documentation.",
          "Apply ethical and legal checks at each stage."
        ],
        sections: [
          { type: "p", text: "A Special Investigation Unit handles suspected fraud, exaggeration, and complex claims. Field investigators are one part of a team that includes adjusters, managers, medical reviewers, and counsel." },
          { type: "h", text: "The assignment cycle" },
          { type: "ol", items: [
            "<strong>Referral:</strong> the adjuster or underwriter identifies indicators and defines the question.",
            "<strong>File review:</strong> policy, claim history, prior investigations, damages, legal status, and deadlines.",
            "<strong>Plan:</strong> records first, then statements, activity checks, surveillance, and medical review as needed; budget and checkpoints.",
            "<strong>Fieldwork:</strong> lawful, documented, proportionate.",
            "<strong>Interim communication:</strong> no surprises; report early if the plan is failing or evidence changes the picture.",
            "<strong>Report:</strong> findings, exhibits, limitations, and recommended next steps for the carrier.",
            "<strong>Closure:</strong> final billing, file retention, and testimony readiness.",
            "<strong>Referral to counsel or law enforcement:</strong> the carrier decides, with legal input."
          ] },
          { type: "h", text: "Budget and documentation" },
          { type: "ul", items: [
            "Track hours by task and mileage; keep receipts.",
            "Stop or check in when the value of further work drops.",
            "Never bill for unworked hours or pad surveillance time.",
            "Keep a master exhibit index and an investigation log.",
            "Preserve originals and hash digital media.",
            "Record negative findings and dead ends; they justify closure."
          ] },
          { type: "h", text: "Ethical and legal checks" },
 { type: "checklist", items: [
            "Is the purpose lawful and within the carrier's instructions?",
            "Do I have authority for each database query, record request, and recording?",
            "Am I avoiding harassment, trespass, and privacy violations?",
            "Is my report honest about the limits of the evidence?",
            "Would I be comfortable testifying to every action?",
            "Have I disclosed conflicts or gifts from the carrier?",
            "Am I treating the claimant as a person, regardless of the suspicion?"
          ] },
          { type: "h", text: "Metrics and pressure" },
          { type: "p", text: "Carriers track cycle time, savings, and quality. Pressure to find fraud is real. The professional answer is: document thoroughly, report what exists, and refuse to manufacture indicators. A closed file with a negative finding is a valid outcome." },
          { type: "callout", variant: "tip", title: "The one-page case summary", text: "Allegation, question, work done, findings, exhibits, limits, next step. Adjusters and counsel will read that page first, and it keeps the file honest." }
        ],
        quiz: [
          {
            q: "What should come first after an SIU referral?",
            options: [
              "Immediate 3-day surveillance",
              "File review and a documented plan tied to the specific question",
              "Calling the claimant to accuse them",
              "Posting the claim online"
            ],
            answer: 1,
            explain: "Records and context are cheaper and often more decisive than immediate field work; the plan should target the actual question."
          },
          {
            q: "Which is a legitimate reason to stop surveillance early?",
            options: [
              "You are bored",
              "The question is answered, the budget is nearly spent, or legal/safety risk outweighs value",
              "The claimant stayed home",
              "The video is boring"
            ],
            answer: 1,
            explain: "Surveillance is a tool with diminishing returns; documenting why you stopped is part of good case management."
          },
          {
            q: "Pressure from a carrier to 'find fraud' should be met with:",
            options: [
              "Fabricated indicators",
              "Documented, objective findings and a clear explanation of what the evidence does and does not show",
              "Silence",
              "Ignoring the pressure and billing anyway"
            ],
            answer: 1,
            explain: "Professional integrity and accurate reporting protect the carrier, the claimant, and the investigator."
          }
        ]
      }
    ]
  },

  {
    id: "tort-litigation",
    title: "Tort Litigation Specialties",
    icon: "🧑‍⚖️",
    blurb: "Practice-area depth for trucking, premises, products, malpractice, dram shop, construction, and industrial cases.",
    lessons: [
      {
        id: "trucking-cases",
        title: "Trucking & Commercial Vehicle Investigations",
        minutes: 20,
        level: "Advanced",
        objectives: [
          "Identify high-value evidence that disappears quickly.",
          "Document driver, vehicle, and corporate responsibility issues.",
          "Assist reconstruction and medical experts with organized facts."
        ],
        sections: [
          { type: "p", text: "Commercial vehicle collisions are complex: big vehicles, federal regulations, corporate policies, and injuries. Evidence disappears within days, so preservation is the first job." },
          { type: "h", text: "Preserve immediately" },
          { type: "checklist", items: [
            "Electronic logging device (ELD) data and driver hours-of-service records",
            "Dispatch and messaging records",
            "Driver qualification file: license, medical certificate, training, prior violations",
            "Vehicle maintenance and inspection records",
            "Weigh tickets, bills of lading, and cargo loading records",
            "Event data recorder / engine control module data",
            "Dash cameras and collision-avoidance system data",
            "Drug and alcohol testing results within legal limits",
            "Policies on hours, speed, phone use, and fatigue",
            "GPS and route data",
            "Police commercial vehicle inspection reports"
          ] },
          { type: "h", text: "Driver and company issues" },
          { type: "ul", items: [
            "Fatigue and hours-of-service violations",
            "Distraction: phone, dispatch, navigation",
            "Speed, following distance, and load weight",
            "Inadequate training or supervision",
            "Negligent hiring or retention: disqualifying history ignored",
            "Maintenance failures: brakes, tires, lights",
            "Unrealistic scheduling pressures",
            "Cargo securement"
          ] },
          { type: "h", text: "Scene and witnesses" },
          { type: "p", text: "Document road geometry, lighting, signage, sight distance, and traffic. Interview independent witnesses, first responders, and other drivers. Obtain 911 audio and any video. Keep the vehicles and data preserved through counsel." },
          { type: "h", text: "Experts" },
          { type: "p", text: "Reconstruction experts analyze speed and cause; medical experts address injury; human factors experts may address visibility and reaction time; corporate practices may need a motor carrier safety expert. Your job is organized inputs and a clean exhibit index." },
          { type: "callout", variant: "warning", title: "Act fast on ELD data", text: "Carriers may retain data for limited periods and can be subject to overwriting. Preservation letters and court orders should go out immediately." },
          { type: "callout", variant: "tip", title: "Read the carrier's own rules", text: "A driver's conduct can be measured against the company's written policies, not just the federal regulations. Those documents are often decisive." }
        ],
        quiz: [
          {
            q: "Which evidence is most urgent to preserve in a trucking case?",
            options: [
              "The driver's favorite route",
              "ELD hours-of-service data, dispatch messages, camera and ECM data",
              "The trucking company's marketing brochure",
              "The color of the trailer"
            ],
            answer: 1,
            explain: "Electronic data can be overwritten or purged; preserving it early is essential."
          },
          {
            q: "A carrier's own policy required a following distance greater than the legal minimum. Why does that matter?",
            options: [
              "It does not",
              "The company's standard can establish what a reasonable driver in that company should have done, and may show inadequate supervision enforcement",
              "It automatically proves liability",
              "It is only relevant to criminal charges"
            ],
            answer: 1,
            explain: "Internal policies are evidence of the company's own expectations and can inform negligence analysis; counsel decides their legal effect."
          },
          {
            q: "What is the investigator's role with reconstruction experts?",
            options: [
              "Give independent speed opinions",
              "Provide preserved data, scene documentation, exhibits, and an organized index; do not opine",
              "Tell them the conclusion the client wants",
              "Keep them away from counsel"
            ],
            answer: 1,
            explain: "Investigators gather and organize; qualified experts analyze and testify."
          }
        ]
      },
      {
        id: "premises-liability-litigation",
        title: "Premises Liability Support",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Build a complete conditions-and-notice record.",
          "Locate witnesses and documentary evidence.",
          "Document both liability and damages evidence impartially."
        ],
        sections: [
          { type: "p", text: "Premises cases turn on the condition, notice, and what was reasonable. Investigators often work for one side, but the strongest file is a complete one." },
          { type: "h", text: "The records trail" },
          { type: "ul", items: [
            "Incident reports, employee statements, and call logs",
            "Maintenance, inspection, cleaning, and repair logs",
            "Complaint history and prior incidents",
            "Video and access records",
            "Contracts allocating responsibility (owner, manager, tenant, vendor)",
            "Policies, training materials, and staffing levels",
            "Code requirements, permits, and inspection records",
            "Photos from before and after the incident"
          ] },
          { type: "h", text: "Witness work" },
          { type: "p", text: "Interview independently: employees, customers, tenants, contractors, first responders. Separate accounts before sharing. Ask what they actually saw, not what they think the policy is. Document relationships that may affect credibility." },
          { type: "h", text: "Damages-side investigation" },
          { type: "ul", items: [
            "Medical treatment and prior injuries",
            "Claimed limitations vs. documented activity",
            "Employment and wage loss",
            "Social media and public statements, used cautiously",
            "Rehab and future care indicators (expert territory)"
          ] },
          { type: "h", text: "Comparative fault evidence" },
          { type: "p", text: "Lighting, distractions, footwear, warnings, barriers, and the claimant's conduct all matter. Document objectively, including evidence favorable to the other side." },
          { type: "callout", variant: "legal", title: "Mode of operation and notice", text: "For recurring hazards, the number of incidents, the lack of cleaning system, and staff training can matter. Legal theories belong to counsel; you document the facts that support or undermine them." },
          { type: "callout", variant: "tip", title: "The before/after rule", text: "Try to obtain an image or record of the condition before the incident, not just the repair. Prior complaints or inspections often fill that gap." }
        ],
        quiz: [
          {
            q: "Which record is most useful for notice in a recurring-spill case?",
            options: [
              "The brand of floor cleaner",
              "Cleaning logs, prior incident reports, and staffing/training records showing how the hazard was managed",
              "The claimant's shoe size",
              "The property's resale value"
            ],
            answer: 1,
            explain: "Notice can be shown by how long the condition existed and whether the operator had a reasonable system to discover and address it."
          },
          {
            q: "When interviewing property employees, you should:",
            options: [
              "Interview them together",
              "Interview separately and document their exact accounts and relationships to the case",
              "Tell them the answer you expect",
              "Skip them; they are biased"
            ],
            answer: 1,
            explain: "Separate, neutral interviews protect independence and reveal both helpful and unhelpful facts."
          },
          {
            q: "What is the best damages-side practice?",
            options: [
              "Only collect evidence that helps your side",
              "Document treatment, activity, employment, and inconsistencies fully and fairly",
              "Exaggerate on social media",
              "Film the claimant's children"
            ],
            answer: 1,
            explain: "Completeness and fairness are both ethical and strategically stronger; jurors punish selective files."
          }
        ]
      },
      {
        id: "products-liability",
        title: "Product Liability Support",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Preserve a product and its history without alteration.",
          "Research manufacturer, warnings, recalls, and complaints.",
          "Document user conduct and damages fairly."
        ],
        sections: [
          { type: "p", text: "Product cases involve an injury allegedly caused by a defective product or inadequate warning. The product itself is the central evidence and must not be changed." },
          { type: "h", text: "Preserve the product" },
          { type: "ul", items: [
            "Photograph the product as found, with labels, serial numbers, and damage.",
            "Do not clean, repair, disassemble, or test it yourself.",
            "Store it securely with a custody record.",
            "Keep manuals, packaging, receipts, and any warnings or instructions.",
            "Identify where and when it was purchased and who used it.",
            "Coordinate an expert inspection with counsel and all parties as required by the rules."
          ] },
          { type: "h", text: "Research sources" },
 { type: "ul", items: [
            "Manufacturer filings and corporate structure",
            "Patent records for design intent",
            "Recall databases (CPSC, NHTSA, FDA) and regulatory reports",
            "Adverse event databases (e.g., FDA MAUDE for devices)",
            "Consumer complaints, litigation history, and news",
            "Product manuals, warning labels, and marketing claims",
            "Standards organizations and industry practices",
            "Retailer records and supply chain",
            "Social media complaints, used cautiously"
          ] },
          { type: "h", text: "Theories in plain terms" },
          { type: "ul", items: [
            "Manufacturing defect: this item was not made as designed.",
            "Design defect: the design itself was unreasonably dangerous or had a safer alternative.",
            "Warning defect: inadequate instructions or warnings.",
            "Breach of warranty: the product did not perform as promised.",
            "Counsel evaluates which theories apply; you document facts."
          ] },
          { type: "h", text: "Damages and comparative evidence" },
          { type: "p", text: "Document the injury, treatment, lost earnings, and the user's conduct (misuse, modification, ignoring warnings) fairly. A product case with a sympathetic plaintiff still needs an accurate file." },
          { type: "callout", variant: "warning", title: "Alteration destroys cases", text: "Even well-intentioned cleaning or repair can defeat a claim or defense. Preserve first, inspect later with experts and chain of custody." },
          { type: "callout", variant: "tip", title: "The warning label timeline", text: "Compare the label on the product with later versions. A warning added after the injury is often significant, and it is discoverable through the manufacturer's records." }
        ],
        quiz: [
          {
            q: "You receive the allegedly defective product. What do you do?",
            options: [
              "Test it yourself and repair the obvious flaw",
              "Preserve it unaltered with photos, labels, packaging, and a custody record; coordinate expert inspection",
              "Throw away the packaging",
              "Clean it thoroughly"
            ],
            answer: 1,
            explain: "The product is evidence; alteration can destroy both the claim and your credibility."
          },
          {
            q: "Which is a useful public source for product complaints?",
            options: [
              "The manufacturer's marketing site only",
              "Recall databases, regulatory adverse-event databases, and court records",
              "A single anonymous post",
              "The client's memory alone"
            ],
            answer: 1,
            explain: "Official complaints, recalls, and litigation records are more reliable and can be compared with the specific product."
          },
          {
            q: "Why compare warning labels over time?",
            options: [
              "To see if the manufacturer later recognized a risk and changed its warnings",
              "To check the font",
              "To prove the user cannot read",
              "To find a different product"
            ],
            answer: 0,
            explain: "Later warnings can show what the manufacturer knew or later perceived; counsel and experts evaluate the legal significance."
          }
        ]
      },
      {
        id: "medical-malpractice",
        title: "Medical Malpractice Support",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Organize complex medical records into a defensible chronology.",
          "Research providers, policies, and standards without practising medicine.",
          "Document damages evidence with sensitivity."
        ],
        sections: [
          { type: "p", text: "Medical malpractice cases require expert medical review. Investigators support counsel by building the record, finding witnesses, and documenting damages. They do not decide whether care was negligent." },
          { type: "h", text: "Records work" },
          { type: "ul", items: [
            "Complete provider list and dates of care",
            "Emergency records, admission history, consents",
            "Physician notes, nursing notes, orders, medication administration",
            "Imaging and lab results with interpretations",
            "Operative reports and anesthesia records",
            "Discharge summaries and follow-up",
            "Billing records, which can reveal services not documented",
            "Prior conditions and comparative records",
            "Electronic health record audit trails, if available through discovery"
          ] },
          { type: "h", text: "Chronology and issues" },
          { type: "p", text: "Build a day-by-day or hour-by-hour timeline for the critical event. Flag: delayed diagnosis, missed test results, conflicting entries, orders not followed, staffing issues, undocumented care, and later alterations to records (with metadata questions). Experts decide whether these depart from the standard of care." },
          { type: "h", text: "Other investigation" },
  { type: "ul", items: [
            "Provider credentials, disciplinary history, licenses, and training",
            "Hospital policies, staffing ratios, and accreditation records",
            "Peer review material (often privileged; counsel must handle)",
            "Witnesses: family, other clinicians, staff",
            "Informed consent documents",
            "Damages: life care planning, employment, costs, family impact",
            "Defendant and insurer background where relevant"
          ] },
          { type: "h", text: "Defense-side considerations" },
          { type: "p", text: "If retained by the defense or insurer, document the plaintiff's condition and damages claims accurately and respectfully. Surveillance in medical cases carries extra ethical risk; never film treatment areas or grieving families, and always follow counsel's direction." },
          { type: "callout", variant: "legal", title: "Expert-driven", text: "Most jurisdictions require expert testimony for the standard of care and causation. Your chronology should make the expert's work possible, not replace it." },
          { type: "callout", variant: "tip", title: "Watch the metadata question", text: "When records appear amended or inconsistent, preserve the electronic originals and ask counsel about audit trails and a forensic review before alleging alteration." }
        ],
        quiz: [
          {
            q: "What is the investigator's role in a malpractice case?",
            options: [
              "Determine whether the doctor was negligent",
              "Build and organize the medical record, research providers/policies, find witnesses, and document damages for counsel and experts",
              "Testify as the treating physician",
              "Settle the case"
            ],
            answer: 1,
            explain: "Negligence and causation are medical expert questions; investigators create the factual foundation."
          },
          {
            q: "Which record discrepancy deserves expert review?",
            options: [
              "A typo in the address",
              "A billing entry for a procedure with no corresponding note, or an order that was never carried out",
              "Two nurses with the same first name",
              "A patient's preferred language"
            ],
            answer: 1,
            explain: "Clinical inconsistencies can indicate care failures or documentation errors; experts evaluate their significance."
          },
          {
            q: "In a defense-retained damages investigation, what is appropriate?",
            options: [
              "Film hospital treatment areas",
              "Document claimed limitations and activities lawfully, respectfully, and within counsel's instructions",
              "Confront the plaintiff in the hospital",
              "Obtain records by deception"
            ],
            answer: 1,
            explain: "Damages evidence can be legitimate, but medical settings, privacy, and ethical limits require restraint and direction."
          }
        ]
      },
      {
        id: "dram-shop-construction",
        title: "Dram Shop, Construction & Industrial Cases",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Investigate alcohol-service liability records.",
          "Document construction and industrial accidents.",
          "Recognize overlapping regulatory and civil proceedings."
        ],
        sections: [
          { type: "h", text: "Dram shop cases" },
          { type: "p", text: "Dram shop laws can impose liability on establishments that serve visibly intoxicated people or minors. Investigators gather service records, video, receipts, employee statements, policies, and training records." },
          { type: "ul", items: [
            "POS receipts and tab records: times, number of drinks, who was served.",
            "Video of the person entering, being served, and leaving; preserve it fast.",
            "Bartender and server statements, separately interviewed.",
            "Training and policy on ID checks and cutoffs.",
            "Prior citations or incidents at the establishment.",
            "Police reports, breath/blood results, and toxicology.",
            "The person's conduct before arrival at other venues.",
            "The injured person's own conduct and comparative fault."
          ] },
          { type: "h", text: "Construction and industrial accidents" },
  { type: "ul", items: [
            "OSHA or other regulator reports, citations, and investigation files.",
            "Contracts, subcontracts, indemnity clauses, and insurance certificates.",
            "Site safety plans, training records, toolbox talks, and inspections.",
            "Equipment maintenance and operator certification.",
            "Witnesses from multiple trades, separately interviewed.",
            "Photographs and video, including site cameras and crane data.",
            "Employment records and work status of the injured person.",
            "Medical records and damages documentation."
          ] },
          { type: "h", text: "Overlapping proceedings" },
          { type: "p", text: "A workplace accident may involve a workers' compensation claim, an OSHA investigation, a civil suit, and possibly criminal charges. Coordinate with counsel on parallel proceedings, privilege, and what can be shared. Do not interfere with a regulator's investigation or tell witnesses what to say."
          },
          { type: "callout", variant: "legal", title: "Regulatory findings are not civil verdicts", text: "An OSHA citation or a liquor license suspension can be powerful evidence, but different standards and parties apply. Counsel decides how to use it." },
          { type: "callout", variant: "tip", title: "Contracts explain the money", text: "Who indemnifies whom, who had control of the site, and who employed the worker often shape the litigation. Gather the whole contract chain early." }
        ],
        quiz: [
          {
            q: "Which evidence is central in a dram shop case?",
            options: [
              "The establishment's menu",
              "Service records, video, employee statements, and evidence of visible intoxication or minor status",
              "The customer's favorite drink",
              "The owner's personal car"
            ],
            answer: 1,
            explain: "The case is about who was served, when, in what condition, and what the establishment knew or should have known."
          },
          {
            q: "In a construction accident, why gather the full contract chain?",
            options: [
              "To find the architect's fee",
              "To identify employment relationships, control, indemnity, and insurance that affect who is responsible",
              "To avoid documenting the scene",
              "To prove the worker was careless"
            ],
            answer: 1,
            explain: "Multi-employer sites create overlapping duties and contractual risk transfers; counsel needs the whole chain."
          },
          {
            q: "When a workplace accident has both OSHA and civil proceedings, the investigator should:",
            options: [
              "Share everything with everyone",
              "Coordinate with counsel about parallel proceedings, privilege, and witness handling",
              "Tell witnesses what to tell OSHA",
              "Destroy duplicate records"
            ],
            answer: 1,
            explain: "Parallel investigations have different rules and risks; counsel should direct information flow and witness contacts."
          }
        ]
      }
    ]
  }
);
