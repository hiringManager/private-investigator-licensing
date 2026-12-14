/* PI Academy curriculum · Part 13
   Probate & Estate Investigations · Cold Case & Long-Term Missing */
window.PI_DATA = window.PI_DATA || [];
window.PI_DATA.push(
  {
    id: "estate-investigations",
    title: "Probate & Estate Investigations",
    icon: "📜",
    blurb: "Heir searches, estate asset tracing, undue influence, capacity concerns, and fiduciary misconduct.",
    lessons: [
      {
        id: "estate-basics",
        title: "Probate System Basics",
        minutes: 18,
        level: "Core",
        objectives: [
          "Explain testate and intestate estates and the roles in probate.",
          "Read a probate docket for useful records.",
          "Identify where an investigator adds value."
        ],
        sections: [
          { type: "p", text: "Probate is the court process that validates a will or establishes heirs, appoints a personal representative, identifies assets and creditors, and supervises distribution. Estate work is a steady niche for investigators because courts, families, and attorneys all need facts." },
          { type: "h", text: "The two paths" },
          { type: "ul", items: [
            "Testate: the deceased left a will. The court proves it, and the named executor (personal representative) is appointed, subject to objections.",
            "Intestate: no valid will. State intestacy law determines who inherits, and the court appoints an administrator.",
            "Some assets pass outside probate: joint accounts, beneficiary designations, life insurance, transfer-on-death deeds, trusts. Those still matter in an investigation.",
            "Small estates may qualify for simplified or summary procedures.",
            "Real property in another state may require ancillary probate."
          ] },
          { type: "h", text: "Who is involved" },
          { type: "ul", items: [
            "Personal representative (executor or administrator)",
            "Heirs and beneficiaries, including unknown or missing ones",
            "Creditors and claimants",
            "Guardians and conservators for incapacitated or minor heirs",
            "Attorneys, appraisers, accountants, and investigators"
          ] },
          { type: "h", text: "The court file" },
          { type: "p", text: "A probate docket commonly contains the petition, will and codicils, death certificate, appointment order, notices to heirs and creditors, inventory and appraisements, accountings, claims, petitions for sale, contested motions, and the final distribution and closing. Read the whole docket, not just the will: the accountings and objections often reveal the real dispute." },
          { type: "h", text: "Where investigators help" },
          { type: "ul", items: [
            "Locating missing heirs or beneficiaries",
            "Verifying identities and family relationships",
            "Finding assets omitted from the inventory",
            "Investigating undue influence or capacity concerns",
            "Reviewing fiduciary conduct and self-dealing",
            "Documenting a beneficiary's circumstances for counsel",
            "Verifying death, marriage, divorce, or adoption records"
          ] },
          { type: "callout", variant: "legal", title: "You are not the lawyer", text: "Probate rules differ by state and court. You gather and explain facts; counsel determines legal heirship, standing, and strategy. Do not promise an inheritance to anyone." },
          { type: "callout", variant: "tip", title: "Start with the docket", text: "It is a table of contents for the entire estate: who is fighting, what assets were disclosed, and what was missed. Pull the filings before doing any field work." }
        ],
        quiz: [
          {
            q: "What is the difference between an executor and an administrator?",
            options: [
              "An executor is named in a will; an administrator is appointed when there is no valid will or the executor cannot serve.",
              "An executor is a lawyer; an administrator is a judge.",
              "They are identical in every state.",
              "An administrator handles only real estate."
            ],
            answer: 0,
            explain: "Both are personal representatives, but the source of appointment differs: the will versus the court in an intestate estate or where the named person cannot serve."
          },
          {
            q: "Which asset typically passes outside probate?",
            options: [
              "A house titled solely in the deceased's name",
              "A life insurance policy with a named beneficiary",
              "A bank account with no beneficiary designation",
              "Personal jewelry in the home"
            ],
            answer: 1,
            explain: "Beneficiary designations and survivorship arrangements can transfer assets outside probate, though they remain relevant to a full asset investigation."
          },
          {
            q: "What is the best early source of information on an estate?",
            options: [
              "The family's social media",
              "The probate court docket and filings",
              "The funeral home's guest book",
              "A neighbor's memory"
            ],
            answer: 1,
            explain: "The docket indexes the will, petition, inventory, accountings, claims, and objections, which direct the rest of the inquiry."
          }
        ]
      },
      {
        id: "heir-searches",
        title: "Heir Searches & Genealogy",
        minutes: 20,
        level: "Advanced",
        objectives: [
          "Build a documented family tree for an intestate estate.",
          "Use records, DNA awareness, and genealogists appropriately.",
          "Contact potential heirs ethically."
        ],
        sections: [
          { type: "p", text: "When someone dies without a will, the state's intestacy statute determines who inherits. Locating and proving those heirs can require genealogical research across generations, states, and countries." },
          { type: "h", text: "The research process" },
          { type: "ol", items: [
            "Start with the decedent: birth, marriage, divorce, children, parents, siblings, and death records.",
            "Build a tree outward by generation, documenting each person with a primary source.",
            "Search vital records, census records, obituaries, cemetery records, newspapers, military files, immigration records, and probate files.",
            "Track name changes, informal adoptions, stepchildren, and out-of-wedlock births carefully; legal inheritance depends on the jurisdiction's rules.",
            "Confirm whether each heir is alive, deceased, or has descendants who inherit.",
            "Use DNA only through a court-approved or counsel-directed process if the estate may rely on it."
          ] },
          { type: "h", text: "Consumer DNA: powerful, not a shortcut", },
          { type: "ul", items: [
            "Consumer kits can suggest relationships, but legal proof may require a certified lab, chain of custody, and court acceptance.",
            "Databases have privacy terms and may be unacceptable in a fiduciary proceeding without consent or a court order.",
            "Ethnic estimates are not identity evidence; shared centimorgans indicate a range of relationships, not a specific one.",
            "A genealogist with estate experience can reconcile documentary and genetic evidence."
          ] },
          { type: "h", text: "Ethics and contact" },
          { type: "ul", items: [
            "Be truthful about who retained you and why.",
            "Do not promise money or imply certainty before the court determines heirship.",
            "Explain that you are not the attorney and cannot give legal advice.",
            "Respect declines and do not pressure grieving or elderly people.",
            "Protect personal information in your reports.",
            "Disclose any contingent fee arrangement clearly; some jurisdictions regulate heir-hunting."
          ] },
          { type: "callout", variant: "tip", title: "Document every link", text: "For each parent-child connection, cite the source that proves it. A beautiful tree with one unsupported generation will not survive an heirship hearing." },
          { type: "callout", variant: "warning", title: "Escheat is real", text: "If no heir is found after diligent search, property may pass to the state. That raises the stakes but never justifies guessing or contacting people recklessly." }
        ],
        quiz: [
          {
            q: "What determines who inherits when there is no will?",
            options: [
              "The family's agreement",
              "The state's intestacy statute",
              "The funeral director",
              "The bank's policy"
            ],
            answer: 1,
            explain: "Intestate succession is set by statute, often prioritizing spouse, descendants, parents, and siblings in a defined order."
          },
          {
            q: "How should consumer DNA results be treated in an heirship matter?",
            options: [
              "As conclusive proof",
              "As a lead, with legal sufficiency and court acceptance requiring counsel-directed testing",
              "As irrelevant",
              "As a substitute for documents"
            ],
            answer: 1,
            explain: "Consumer DNA can guide research but may not meet evidentiary or privacy standards without proper process."
          },
          {
            q: "Which statement should you avoid making to a potential heir?",
            options: [
              "I was retained by the estate's attorney to locate relatives.",
              "You will definitely receive a share of the estate.",
              "You may want to speak with an attorney.",
              "Here is my contact information."
            ],
            answer: 1,
            explain: "Heirship is decided by the court; promising an inheritance is misleading and can create serious liability."
          }
        ]
      },
      {
        id: "estate-assets",
        title: "Locating Estate Assets",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Identify asset classes and where they appear.",
          "Use lawful records and court authority.",
          "Distinguish assets that pass through probate from those that do not."
        ],
        sections: [
          { type: "p", text: "Executors and heirs often do not know the full picture, and some fiduciaries prefer it that way. A systematic asset search protects beneficiaries and supports the court's accounting." },
          { type: "h", text: "Asset classes and sources" },
          { type: "table", head: ["Asset", "Where to look"], rows: [
            ["Real property", "Recorder of deeds, assessor, tax records, mortgages, judgments"],
            ["Bank and brokerage accounts", "Statements in the home, tax returns, probate discovery, subpoenas to institutions"],
            ["Retirement and life insurance", "Beneficiary designations, former employers, policies, insurers"],
            ["Business interests", "Secretary of State filings, operating agreements, UCC records, tax returns"],
            ["Vehicles, boats, aircraft", "Title records through lawful registries"],
            ["Digital assets", "Email accounts, cloud storage, crypto wallet records (access via legal authority)"],
            ["Crypto", "Exchange statements, public addresses in filings, hardware wallets (court process for access)"],
            ["Safe deposit box", "Bank records and court order; never force access"],
            ["Personal property", "Appraisals, photos, insurance riders, receipts"],
            ["Debts owed to the estate", "Promissory notes, judgments, settlement agreements"],
            ["Overlooked income", "Royalties, tax refunds, pensions, unclaimed property databases"]
          ] },
          { type: "h", text: "Methods" },
          { type: "ul", items: [
            "Read the probate inventory, accountings, tax returns, and correspondence.",
            "Check mail at the residence with the personal representative's authority.",
            "Search public records for property, liens, judgments, and entities.",
            "Compare the inventory to the decedent's lifestyle and known income.",
            "Check state unclaimed property databases.",
            "Use discovery or a court order for financial institution records.",
            "Document every source and what it does and does not establish."
          ] },
          { type: "h", text: "Non-probate assets", },
          { type: "p", text: "Life insurance, joint accounts, payable-on-death accounts, transfer-on-death securities, and trusts may bypass probate. They still matter when investigating who benefited, whether the decedent was influenced, or whether a fiduciary disclosed them. Do not assume that what is outside probate is outside scrutiny." },
          { type: "callout", variant: "legal", title: "Court authority first", text: "Banks, brokerages, and safe deposit boxes require proper authority. A personal representative's appointment, a subpoena, or a court order is the route. Pretexting or accessing accounts is a crime." },
          { type: "callout", variant: "tip", title: "The omission is the finding", text: "If the inventory lists a house and a checking account but the decedent owned a business or a brokerage account, document the omission and the source that revealed it. Counsel decides what to do." }
        ],
        quiz: [
          {
            q: "Which asset is typically outside probate but still relevant to an estate investigation?",
            options: [
              "A checking account titled solely in the decedent's name",
              "A life insurance policy with a named beneficiary",
              "A vehicle titled in the decedent's name",
              "A house with no transfer-on-death deed"
            ],
            answer: 1,
            explain: "Beneficiary designations can bypass probate, but they remain part of the overall financial picture and potential disputes."
          },
          {
            q: "How should you obtain bank records for an estate?",
            options: [
              "Call the bank and pretend to be the decedent.",
              "Through the personal representative's authority, discovery, or a court order.",
              "Access the decedent's online banking with a saved password.",
              "Ask a teller for a favor."
            ],
            answer: 1,
            explain: "Lawful authority is required. Unauthorized access is a crime even if the estate is the rightful owner."
          },
          {
            q: "What is a useful cross-check on a probate inventory?",
            options: [
              "The obituary only",
              "Tax returns, public property records, unclaimed property databases, and the decedent's known lifestyle",
              "Neighbors' opinions",
              "The funeral program"
            ],
            answer: 1,
            explain: "Independent records can reveal omissions or inconsistencies that the inventory alone would hide."
          }
        ]
      },
      {
        id: "undue-influence",
        title: "Undue Influence & Capacity Concerns",
        minutes: 20,
        level: "Advanced",
        objectives: [
          "Recognize factual indicators of possible undue influence.",
          "Avoid diagnosing capacity or drawing legal conclusions.",
          "Organize a timeline of documents, people, and medical events."
        ],
        sections: [
          { type: "p", text: "Will and trust contests often allege that a vulnerable person was manipulated into changing an estate plan. Undue influence is a legal concept, and capacity is a legal determination informed by medicine. Your job is to document facts that help counsel assess both." },
          { type: "h", text: "Indicators worth documenting" },
          { type: "ul", items: [
            "A drastic change in an estate plan, especially shortly after illness, a new relationship, or a caregiver's arrival.",
            "Isolation from family and longtime advisors, or controlled access to the person.",
            "A beneficiary who arranged the attorney, witnesses, transportation, or signing ceremony.",
            "Unnatural provisions: a sudden transfer of the home to a new friend while children are excluded.",
            "Secrecy, urgency, or unusual signing circumstances.",
            "Changes in the person's mental state, medication, sleep, or mood around the time of signing.",
            "Financial transfers, joint accounts, powers of attorney, or deeds contemporaneous with the will change.",
            "Conflicts among family, caregivers, and romantic partners with access to money."
          ] },
          { type: "h", text: "Records and sources" },
          { type: "ul", items: [
            "Probate filings, prior wills, codicils, and trusts",
            "Deeds, account changes, powers of attorney, and beneficiary designations",
            "Medical records obtained by authorization or legal process",
            "Pharmacy and appointment records",
            "Attorney and notary records, subject to privilege",
            "Witness and family interviews",
            "Caregiver employment records and schedules",
            "Criminal and financial histories of the persons involved, where lawful",
            "A master timeline around each contested document"
          ] },
          { type: "h", text: "What not to say" },
          { type: "p", text: "Do not say the decedent 'lacked capacity' or that someone 'brainwashed' them. Describe what you observed and what records show: confusion on dates, decisions made in a single day, who was present, what changed. A medical expert assesses capacity; counsel argues undue influence." },
          { type: "callout", variant: "tip", title: "The suspension-of-disbelief timeline", text: "Lay out normal life, then the change: isolation begins, documents change, money moves, the will is signed, the person dies. A clear chronology makes a complicated claim understandable." },
          { type: "callout", variant: "warning", title: "Family disputes cut both ways", text: "Accusations are not evidence. A disappointed heir may be sincere or manipulative. Apply the same standard to every party, including your client's side." }
        ],
        quiz: [
          {
            q: "Which is a factual indicator worth documenting in an undue-influence inquiry?",
            options: [
              "The decedent had grandchildren",
              "A sudden estate-plan change accompanied by isolation and a new caregiver controlling access",
              "The family lived in different states",
              "The decedent liked a particular charity"
            ],
            answer: 1,
            explain: "The combination of vulnerability, isolation, access, and a drastic change is a classic pattern to document."
          },
          {
            q: "Who should determine whether the decedent had testamentary capacity?",
            options: [
              "The investigator",
              "Medical experts and ultimately the court",
              "The caregiver",
              "The beneficiary"
            ],
            answer: 1,
            explain: "Capacity is a legal conclusion informed by medical evidence; investigators gather facts."
          },
          {
            q: "What is the most useful format for presenting influence-related facts?",
            options: [
              "A list of rumors",
              "A sourced timeline linking documents, people, medical events, and financial changes",
              "A character assessment of the family",
              "A social media summary"
            ],
            answer: 1,
            explain: "A chronology with sources shows patterns and allows counsel to test each claim."
          }
        ]
      },
      {
        id: "fiduciary-misconduct",
        title: "Executor & Fiduciary Misconduct",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Identify indicators of breach of fiduciary duty.",
          "Compare accountings with independent records.",
          "Report factually to counsel or beneficiaries."
        ],
        sections: [
          { type: "p", text: "A personal representative, trustee, guardian, or conservator owes duties of loyalty, impartiality, prudence, and accounting. Misconduct can be passive neglect or active self-dealing. Beneficiaries often need an investigator to make the pattern visible." },
          { type: "h", text: "Red flags" },
          { type: "ul", items: [
            "No inventory, late filings, or vague accountings.",
            "Assets sold to the fiduciary, a relative, or a business associate below market.",
            "Commingling estate funds with personal accounts.",
            "Excessive fees, unexplained expenses, or duplicate reimbursements.",
            "Delayed distribution while the fiduciary uses an estate asset.",
            "Missing personal property, jewelry, or cash.",
            "Unapproved loans, gifts, or transfers to insiders.",
            "Failure to pursue a known debt or to challenge a suspicious claim.",
            "Unequal treatment of similarly situated beneficiaries.",
            "A sudden change of professionals or resistance to appointed appraisers."
          ] },
          { type: "h", text: "Analysis" },
          { type: "ol", items: [
            "Read the will or trust, the appointment order, and the fiduciary's duties.",
            "Compare the inventory to independent records and the decedent's lifestyle.",
            "Reconcile the accounting: opening balance + income − expenses = closing balance.",
            "Check transaction dates, valuations, and related-party names.",
            "Search property and business records for transfers.",
            "Obtain appraisals or market data for suspicious sales.",
            "Interview beneficiaries and advisors with consent.",
            "Build a discrepancy schedule with document references."
          ] },
          { type: "h", text: "Remedies and caution" },
          { type: "p", text: "Beneficiaries can object to accountings, petition for removal, seek surcharge or an accounting, or pursue civil claims. Those are counsel's decisions. Your report should be neutral: what the records show, what is unexplained, and what additional documents would resolve it." },
          { type: "callout", variant: "legal", title: "Privilege and confidentiality", text: "The fiduciary may be represented by counsel, and some communications are privileged. Direct contact with a represented fiduciary should go through counsel. Beneficiary communications may be sensitive; document rather than argue." },
          { type: "callout", variant: "tip", title: "The three-column discrepancy", text: "A simple table (what the accounting says | what the record shows | the difference) is the most persuasive work product you can produce for an estate attorney." }
        ],
        quiz: [
          {
            q: "Which is a red flag for fiduciary misconduct?",
            options: [
              "The executor files the inventory on time",
              "Estate property is sold below market to the executor's relative",
              "The executor communicates with heirs",
              "The executor hires an appraiser"
            ],
            answer: 1,
            explain: "Self-dealing and below-market sales can be breaches of the duty of loyalty and prudence."
          },
          {
            q: "What is the core arithmetic check on an accounting?",
            options: [
              "Opening balance + receipts − disbursements = closing balance",
              "Assets minus heirs",
              "Will plus obituary",
              "Fees divided by beneficiaries"
            ],
            answer: 0,
            explain: "Reconciling the accounting to itself and to bank records exposes gaps or unexplained entries."
          },
          {
            q: "What is the investigator's proper output in a fiduciary case?",
            options: [
              "A legal conclusion that the executor is guilty",
              "A neutral, sourced discrepancy schedule and open questions for counsel",
              "A public accusation",
              "A recommendation for a criminal sentence"
            ],
            answer: 1,
            explain: "Courts decide breach and remedies; investigators document the pattern and the missing explanations."
          }
        ]
      }
    ]
  },

  {
    id: "cold-case",
    title: "Cold Case & Long-Term Missing",
    icon: "🧊",
    blurb: "Case triage, evidence preservation, re-interviews, genetic genealogy awareness, and work with families and agencies.",
    lessons: [
      {
        id: "cold-case-triage",
        title: "Cold Case Triage",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Assess a cold case for viability and priority.",
          "Identify solvability factors and evidence gaps.",
          "Set realistic expectations with everyone involved."
        ],
        sections: [
          { type: "p", text: "A cold case is not a closed case; it is a case without a current path. Triage asks what changed since the original investigation and whether any of those changes create a new path: forensic science, a witness's circumstances, digital records, or a new investigative angle." },
          { type: "h", text: "Read the original file", },
          { type: "ul", items: [
            "Offense reports, supplemental narratives, and scene diagrams",
            "Victim and suspect backgrounds, relationships, and timelines",
            "Witness statements and their reliability",
            "Forensic reports, lab notes, and chain of custody",
            "Media coverage and community rumors",
            "What detectives believed then and why"
          ] },
          { type: "h", text: "Solvability factors to score" },
          { type: "table", head: ["Factor", "Question"], rows: [
            ["Evidence available", "Does physical or digital evidence still exist, and is it preserved?"],
            ["Forensic opportunity", "Is there DNA, prints, ballistics, or data that modern methods could exploit?"],
            ["Witnesses", "Are key witnesses alive, locatable, and willing?"],
            ["Relationship evidence", "Is there a documented suspect, motive, or pattern?"],
            ["Records", "Are there documents, journals, or digital accounts not explored?"],
            ["Agency posture", "Is the agency open, hostile, or overloaded? Who is the point of contact?"],
            ["Family", "Do they want it pursued, and what can they provide?"]
          ] },
          { type: "h", text: "Prioritize honestly" },
          { type: "p", text: "Not every case can be solved. A case with no preserved evidence, dead witnesses, and a resolved suspect is different from one with a preserved item, an untested stain, and living witnesses. Explain the difference to the client and to the family without extinguishing hope or promising an outcome." },
          { type: "callout", variant: "tip", title: "The case matrix", text: "One page per case: what is known, what is assumed, what is missing, who has it, and what could change the answer. Compare cases side by side before committing resources." },
          { type: "callout", variant: "legal", title: "Roles matter", text: "If police are still investigating, coordinate rather than interfere. If you are retained by defense counsel in a post-conviction matter, different rules apply. Know who your client is." }
        ],
        quiz: [
          {
            q: "What makes a cold case a good candidate for renewed work?",
            options: [
              "Media attention alone",
              "Preserved evidence, living witnesses, unexplored records, and a forensic avenue",
              "A family's certainty about a suspect",
              "The age of the case"
            ],
            answer: 1,
            explain: "Viability depends on what can still be examined and connected, not just on emotion or publicity."
          },
          {
            q: "How should an investigator discuss an unsolved case with a family?",
            options: [
              "Promise a resolution",
              "Be honest about evidence limits and explain the realistic path, with compassion",
              "Refuse to speak with them",
              "Blame the police"
            ],
            answer: 1,
            explain: "Honesty with empathy respects the family and prevents damaging false hope."
          },
          {
            q: "When police are actively investigating, the private investigator should:",
            options: [
              "Confront suspects independently",
              "Coordinate with counsel and the agency, avoid interference, and document their own work",
              "Access police files by pretext",
              "Publish evidence online"
            ],
            answer: 1,
            explain: "Parallel investigations require care: lawful cooperation and clear client roles protect the case."
          }
        ]
      },
      {
        id: "cold-case-evidence",
        title: "Evidence Preservation & Modern Forensics",
        minutes: 20,
        level: "Advanced",
        objectives: [
          "Locate and assess old evidence.",
          "Understand modern forensic opportunities and their limits.",
          "Coordinate testing with labs and counsel."
        ],
        sections: [
          { type: "p", text: "Evidence in old cases may be in a police property room, a lab, a hospital, a funeral home, or gone. Finding out what exists is often the decisive step." },
          { type: "h", text: "Where evidence goes" },
          { type: "ul", items: [
            "Police and court exhibits",
            "Crime lab samples and notes",
            "Hospitals and medical examiners (biological samples, records)",
            "Coroner or funeral home",
            "Prosecutor files",
            "The victim's or suspect's family (personal items)",
            "Digital systems (911 audio, photos, case-management scans)"
          ] },
          { type: "h", text: "Assessing condition" },
          { type: "ul", items: [
            "Packaging, seals, and chain-of-custody documentation",
            "Storage conditions: heat, moisture, contamination",
            "Prior testing that consumed samples",
            "Whether the item was handled without gloves",
            "Whether the record describes what is actually there"
          ] },
          { type: "h", text: "Modern opportunities" },
          { type: "table", head: ["Method", "Can do", "Limit"], rows: [
            ["DNA (STR)", "Compare profiles to known persons or databases", "Degradation, mixtures, chain issues, legal consent"],
            ["Touch DNA", "Possibly identify recent contact", "Easy transfer, low levels, interpretive complexity"],
            ["Investigative genetic genealogy", "Find relatives through SNP profiles in opt-in databases", "Months of work; privacy; not probable cause by itself"],
            ["Fingerprint re-entry", "Search old latents against modern databases", "Sixty-year-old prints may be unusable"],
            ["Ballistics / NIBIN", "Link firearms and incidents", "Not every gun is in the database"],
            ["Digital forensics", "Recover old devices, disks, and camera files", "Data may be overwritten or media degraded"],
            ["Document examination", "Ink, paper, handwriting, alterations", "Examiners need originals and comparators"]
          ] },
          { type: "h", text: "Coordinating testing" },
          { type: "ul", items: [
            "Have counsel send preservation letters immediately.",
            "Choose accredited labs and disclose all parties per court rules.",
            "Consent and chain of custody for comparison samples.",
            "Understand whether testing consumes the sample.",
            "Anticipate that results may be inconclusive or exclude your theory.",
            "Report to counsel before family or media."
          ] },
          { type: "callout", variant: "warning", title: "Do not handle old evidence yourself", text: "Even careful handling can contaminate or consume it. Locate, document, and arrange for a qualified examiner." },
          { type: "callout", variant: "legal", title: "Testing laws vary", text: "Post-conviction DNA statutes, consent rules, and preservation duties differ. Counsel determines the legal route." }
        ],
        quiz: [
          {
            q: "What is the first step when old evidence is located?",
            options: [
              "Open it to see what it is",
              "Document its condition and custody and arrange for qualified examination",
              "Throw away degraded items",
              "Test it yourself"
            ],
            answer: 1,
            explain: "Documentation and controlled handling prevent contamination and preserve legal viability."
          },
          {
            q: "Which forensic avenue is most limited by sample degradation?",
            options: [
              "DNA testing",
              "Ballistic database search",
              "Document examination",
              "Witness interviews"
            ],
            answer: 0,
            explain: "DNA can degrade with heat, moisture, and time, and prior testing may have consumed the sample."
          },
          {
            q: "Who decides the legal route for post-conviction testing?",
            options: [
              "The investigator",
              "Counsel, under applicable statutes and court rules",
              "The family",
              "The lab"
            ],
            answer: 1,
            explain: "Testing motions, consent, and disclosure are legal matters; the investigator supports with facts and logistics."
          }
        ]
      },
      {
        id: "cold-case-witnesses",
        title: "Re-Interviewing After Years",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Plan re-interviews with awareness of memory decay.",
          "Document changes and the reasons behind them.",
          "Avoid pressure while pursuing the truth."
        ],
        sections: [
          { type: "p", text: "Old witnesses may be frightened, loyal, ill, incarcerated, or dead. Their memories have been shaped by decades of media, family talk, and repeated telling. Your job is to capture what they say now and compare it to the original record." },
          { type: "h", text: "Preparation" },
          { type: "ul", items: [
            "Read every prior statement and transcript before contact.",
            "Identify what changed in their life: relationships, safety, beliefs, legal status.",
            "Plan who should contact them and whether counsel should be involved.",
            "Prepare a truthful introduction and an easy way to decline.",
            "Bring the old statement only if the strategy calls for it; showing it early can contaminate."
          ] },
          { type: "h", text: "The interview" },
          { type: "ol", items: [
            "Identify yourself and your client's role.",
            "Explain voluntariness and the purpose in plain language.",
            "Ask for their independent recollection first.",
            "Then ask about the prior statement: was it accurate, was it pressured, was it made with an attorney?",
            "Explore the reason for any change: conscience, pressure then or now, new information, or memory drift.",
            "Ask who else might know something.",
            "Close with gratitude and a clear way to follow up.",
            "Write your notes immediately and preserve any recording with consent."
          ] },
          { type: "h", text: "Assessing reliability" },
          { type: "ul", items: [
            "Is the new account consistent with documents or physical evidence?",
            "Does it explain details the witness could not have known otherwise?",
            "Is it changing a core fact or adding context?",
            "Was the original interview coercive or suggestive?",
            "Is there a personal interest in the new version?",
            "Has the witness changed versions repeatedly?"
          ] },
          { type: "callout", variant: "warning", title: "No promises, no threats", text: "Offering leniency, money, or protection in exchange for testimony can be witness tampering and destroys credibility. Refer requests for protection to counsel and law enforcement." },
          { type: "callout", variant: "tip", title: "Record the circumstances", text: "Where, when, who was present, whether the witness was ill or medicated, and what was shown to them. Reliability questions begin with the conditions of the interview." }
        ],
        quiz: [
          {
            q: "Why should the old statement not be shown at the start of a re-interview?",
            options: [
              "It is confidential",
              "It can contaminate the witness's independent recollection",
              "It is illegal",
              "Witnesses cannot read"
            ],
            answer: 1,
            explain: "Independent recall first preserves the ability to compare accounts honestly."
          },
          {
            q: "What is a legitimate reason a witness's account changes decades later?",
            options: [
              "Only threats",
              "Memory decay, changed circumstances, conscience, or prior coercion, each of which must be assessed",
              "Witnesses always tell the truth",
              "The investigator's suggestion"
            ],
            answer: 1,
            explain: "Changes have many causes; corroboration and context determine reliability."
          },
          {
            q: "Which conduct risks witness tampering?",
            options: [
              "Asking open questions",
              "Promising money or leniency for testimony",
              "Leaving a business card",
              "Documenting exact words"
            ],
            answer: 1,
            explain: "Inducements to testify are obstruction and are ethically prohibited."
          }
        ]
      },
      {
        id: "forensic-genealogy",
        title: "Investigative Genetic Genealogy Awareness",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Explain the IGG process and its limits.",
          "Recognize privacy and ethical issues.",
          "Describe the investigator's supporting role."
        ],
        sections: [
          { type: "p", text: "Investigative genetic genealogy (IGG) combines a DNA profile with traditional genealogy to identify a person or relative. It has resolved old cold cases and is also a privacy controversy. Investigators should understand the process even if they never run it." },
          { type: "h", text: "How it works" },
          { type: "ol", items: [
            "A DNA sample from a victim or suspect is developed into an SNP profile by a qualified lab.",
            "The profile is uploaded to a database whose terms permit law enforcement or identification use, depending on consent and policy.",
            "Matching relatives appear at various distances.",
            "Genealogists build family trees from those matches using birth, marriage, death, obituary, and other records.",
            "Candidates are narrowed by age, location, and other case evidence.",
            "A confirmatory sample from the candidate is obtained through lawful process, not trickery."
          ] },
          { type: "h", text: "Limits and ethics" },
          { type: "ul", items: [
            "A genealogy lead is not probable cause; it must be corroborated.",
            "Databases have different consent models; the terms change over time.",
            "Relatives of a suspect are implicated by a match even though they did nothing wrong.",
            "Genetic data is sensitive and can reveal health and family secrets.",
            "Communication with families must be handled by trained professionals.",
            "The work is slow and expensive, often months or years."
          ] },
          { type: "h", text: "The investigator's supporting role" },
          { type: "ul", items: [
            "Locate documentary records and build family timelines.",
            "Verify relationships with primary sources.",
            "Preserve case evidence and coordinate testing with counsel.",
            "Check candidate backgrounds and locations against case facts.",
            "Keep genealogy data segregated and access-controlled.",
            "Prepare a clear, sourced report that separates the genetic lead from the case evidence."
          ] },
          { type: "callout", variant: "legal", title: "Consent and process", text: "Who may upload a sample, which databases are permissible, and how a confirmatory sample may be obtained are legal questions. Follow counsel and court orders." },
          { type: "callout", variant: "tip", title: "Documentation is the product", text: "A candidate tree with unsourced branches is worthless. Each generational link needs a record and a note about uncertainty." }
        ],
        quiz: [
          {
            q: "How is investigative genetic genealogy best described?",
            options: [
              "A magic DNA test that names the suspect",
              "A combination of DNA matching and documentary genealogy that produces leads requiring corroboration",
              "A database any investigator can browse for anyone",
              "A way to access private bank records"
            ],
            answer: 1,
            explain: "IGG narrows candidates through relative matching and records; it does not replace traditional evidence."
          },
          {
            q: "Why is IGG ethically sensitive?",
            options: [
              "It can implicate relatives, reveal family secrets, and involves genetic privacy",
              "It is illegal everywhere",
              "It requires no consent",
              "It is only used for animals"
            ],
            answer: 0,
            explain: "Third-party relatives and sensitive genetic data create real privacy and consent concerns that policy and law must address."
          },
          {
            q: "What is a proper investigator contribution to an IGG effort?",
            options: [
              "Uploading samples to any database",
              "Documentary research, verification, evidence preservation, and candidate background checks",
              "Contacting the candidate directly",
              "Publishing the candidate's name"
            ],
            answer: 1,
            explain: "The investigator supports with records and verification while the lab, genealogist, and counsel handle their roles."
          }
        ]
      },
      {
        id: "cold-case-families",
        title: "Families, Media & Agency Partnerships",
        minutes: 16,
        level: "Advanced",
        objectives: [
          "Communicate with victims' families over years.",
          "Handle media without harming the case.",
          "Coordinate with law enforcement and advocates."
        ],
        sections: [
          { type: "p", text: "Families live with the case long after the file goes cold. A professional investigator can be a steady, honest presence, or a source of new pain. The difference is mostly communication discipline." },
          { type: "h", text: "Working with families" },
          { type: "ul", items: [
            "Ask how they want to be contacted and how much detail they want.",
            "Set a realistic update schedule and keep it, even when there is nothing new.",
            "Never promise resolution or identify a suspect prematurely.",
            "Remember anniversaries, birthdays, and holidays, which can be especially hard.",
            "Offer victim-advocate resources; you are not their therapist.",
            "Respect conflicting family members and avoid becoming a partisan in family disputes.",
            "Explain what you can and cannot share because of the investigation."
          ] },
          { type: "h", text: "Media strategy" },
          { type: "ul", items: [
            "Coordinate with counsel and the investigating agency before speaking.",
            "Decide in advance what details are approved, what is protected, and who speaks.",
            "Avoid speculation about suspects or evidence that could taint an investigation or defame someone.",
            "Use the family's voice for human context, with consent.",
            "Prepare for misinformation and online sleuths; correct only what matters, calmly.",
            "Keep a log of interviews and public statements."
          ] },
          { type: "h", text: "Agency partnerships" },
          { type: "ul", items: [
            "Identify the current detective or cold-case unit and the proper channel.",
            "Share information in writing, with sources, and let them lead if they are active.",
            "Do not bypass the agency to run a parallel investigation on witnesses or suspects.",
            "Understand that agencies are constrained by resources, evidence rules, and statute.",
            "Use victim advocates as bridges where they exist."
          ] },
          { type: "callout", variant: "tip", title: "The long game", text: "Cold-case relationships can last years. Consistency, discretion, and honesty are more valuable than dramatic progress claims." }
        ],
        quiz: [
          {
            q: "How should you update a missing person's family?",
            options: [
              "Only when you have solved the case",
              "On a realistic schedule, honestly, even when there is nothing new",
              "Through social media",
              "Every hour with every rumor"
            ],
            answer: 1,
            explain: "Predictable, honest communication reduces harm; silence and false hope both damage trust."
          },
          {
            q: "What should you do before speaking to media about a cold case?",
            options: [
              "Share every theory",
              "Coordinate with counsel and the agency on approved details and who speaks",
              "Name a suspect",
              "Post the case file"
            ],
            answer: 1,
            explain: "Premature disclosure can taint the case, harm reputations, and compromise an investigation."
          },
          {
            q: "If police are actively working the case, what is the proper posture?",
            options: [
              "Compete with them",
              "Coordinate, share documented information through proper channels, and avoid interfering",
              "Ignore them",
              "Interview suspects without telling anyone"
            ],
            answer: 1,
            explain: "Cooperation protects the case and the family; private work should complement, not undermine, official process."
          }
        ]
      }
    ]
  }
);
