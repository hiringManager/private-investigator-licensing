/* PI Academy curriculum · Part 11
   Post-Conviction & Innocence Investigations · Investigative Analysis & Data */
window.PI_DATA = window.PI_DATA || [];
window.PI_DATA.push(
  {
    id: "post-conviction",
    title: "Post-Conviction & Innocence Investigations",
    icon: "🗝️",
    blurb: "Reviewing old convictions, re-interviewing witnesses, and supporting forensic testing and innocence organizations.",
    lessons: [
      {
        id: "post-conviction-review",
        title: "Case Review & File Triage",
        minutes: 20,
        level: "Advanced",
        objectives: [
          "Identify the records that make up a post-conviction file.",
          "Spot categories of potential error without overstating them.",
          "Work within an attorney's or innocence organization's direction."
        ],
        sections: [
          { type: "p", text: "Post-conviction work asks whether a conviction was wrong or unfair, sometimes decades later. It is slow, document-heavy, and legally constrained. The investigator works for counsel or an innocence organization, not as an independent exoneration machine." },
          { type: "h", text: "The file" },
          { type: "ul", items: [
            "Trial transcripts and pre-trial hearings",
            "Discovery produced by the prosecution, including police reports and lab files",
            "Appellate opinions and post-conviction filings",
            "Original witness statements and trial testimony",
            "Forensic reports and examiner notes",
            "Medical, mental health, and jail records where relevant",
            "Police and prosecution internal files if obtained through litigation",
            "News coverage and community documents",
            "Any earlier investigation reports or expert reviews"
          ] },
          { type: "h", text: "Triage questions" },
          { type: "ul", items: [
            "What was the theory of guilt, and what evidence supported it?",
            "What evidence was not disclosed or not tested?",
            "Did the defense investigate alternatives or call available witnesses?",
            "Were eyewitness procedures suggestive?",
            "Was forensic testimony overstated or unreliable?",
            "Did a witness have a motive or deal that was hidden?",
            "Was the client's statement voluntary and accurate?",
            "Is there a credible alternate suspect or alibi?"
          ] },
          { type: "h", text: "Building a case matrix" },
          { type: "p", text: "For each issue, record: the claim, the supporting document, the witness, legal significance (for counsel), what is missing, and the next step. Rank by potential impact and feasibility, not by how emotionally compelling the story is." },
          { type: "h", text: "Realistic expectations" },
  { type: "ul", items: [
            "Procedural bars, deadlines, and legal standards can prevent relief even when new evidence exists.",
            "Courts value finality; the burden is high.",
            "The client may be traumatized, hopeful, or difficult. Be honest and humane.",
            "You may find evidence that is ambiguous or confirms guilt. Counsel needs to know."
          ] },
          { type: "callout", variant: "legal", title: "Counsel controls strategy", text: "Ineffective assistance, Brady claims, and newly discovered evidence have legal elements. Your facts feed the lawyer's theory; do not give the client legal advice or promises." },
          { type: "callout", variant: "tip", title: "The index is the investigation", text: "Scan every document into an OCR'd, searchable, numbered index with a short description. The ability to search 'deal', a witness name, or a lab lot number will solve more of these cases than any single interview." }
        ],
        quiz: [
          {
            q: "Who directs a post-conviction investigation?",
            options: ["The investigator alone", "Defense counsel or an innocence organization's legal team", "The prosecutor", "The client's family"],
            answer: 1,
            explain: "Legal strategy and privilege are controlled by counsel; the investigator supplies facts and documentation."
          },
          {
            q: "Which is a useful triage question?",
            options: [
              "Was the client's family wealthy?",
              "What evidence existed that was not disclosed, tested, or presented?",
              "What did the media say at trial?",
              "How quickly can we get a headline?"
            ],
            answer: 1,
            explain: "Undisclosed or untested evidence and missed alternatives are central to most wrongful-conviction reviews."
          },
          {
            q: "What should you do with a finding that potentially confirms guilt?",
            options: [
              "Hide it from counsel",
              "Report it candidly; counsel needs to know and must handle disclosure obligations",
              "Leak it to the press",
              "Destroy the notes"
            ],
            answer: 1,
            explain: "Selective investigation is both unethical and legally dangerous; counsel must know the whole picture."
          }
        ]
      },
      {
        id: "post-conviction-records",
        title: "Transcripts, Discovery & Records",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Read trial transcripts efficiently for investigative leads.",
          "Obtain records through post-conviction discovery rules.",
          "Organize a large evidentiary file.",
        ],
        sections: [
          { type: "p", text: "A trial transcript can run thousands of pages. Your job is to find where the record contradicts itself, omits a lead, or shows something that deserves a closer look." },
          { type: "h", text: "Reading strategy" },
          { type: "ul", items: [
            "Start with the charging document, opening statements, and the key prosecution witnesses.",
            "Then read the defense case and closing arguments to understand the theory.",
            "Search for names of alternative suspects, investigators, lab analysts, and jail informants.",
            "Note every reference to a report, photo, test, or witness that may exist outside the transcript.",
            "Compare witness testimony across dates: trial, prior hearings, statements to police, depositions.",
            "Flag objections, sidebars, and rulings that may have excluded defense evidence."
          ] },
          { type: "h", text: "Beyond the transcript" },
 { type: "ul", items: [
            "Police supplemental reports and chain-of-custody documents",
            "Lab bench notes, protocols, and validation studies",
            "911 calls, dispatch logs, and body camera footage",
            "Jail calls and records",
            "Prosecutor and defense attorney notes (often privileged; counsel handles)",
            "Social media and news archives from trial time",
            "Medical and mental health records with authorization or court order",
            "Co-defendant statements and plea agreements",
            "Witness criminal histories and deals"
          ] },
          { type: "h", text: "Obtaining records" },
          { type: "p", text: "Some records are public; others require a subpoena, public-records request, post-conviction discovery motion, or the cooperation of counsel. Preservation is urgent for old evidence: labs, police property rooms, and court exhibits may have retention limits or have destroyed items." },
          { type: "h", text: "Organizing" },
          { type: "ul", items: [
            "Master timeline",
            "Witness index with contact status",
            "Exhibit index with source and custody",
            "Issue list mapped to legal claims (for counsel)",
            "Open leads with priority",
            "Red flags and contradictions",
            "Client communications log"
          ] },
          { type: "callout", variant: "warning", title: "Evidence may already be gone", text: "Old cases often have destroyed or lost evidence. Document what was destroyed, when, by whom, and under what policy, because preservation failures may themselves be legally significant to counsel." },
          { type: "callout", variant: "tip", title: "Read the footnotes and the boring pages", text: "Chain of custody, lab protocols, and booking records hide the details that change cases." }
        ],
        quiz: [
          {
            q: "When reading a long trial transcript, where should you start?",
            options: [
              "Randomly in the middle",
              "The charging document, openings, key prosecution witnesses, defense case, and closing",
              "Only the sentencing",
              "The table of contents"
            ],
            answer: 1,
            explain: "That sequence establishes the theory, the supporting evidence, and the defense narrative before you dig into contradictions."
          },
          {
            q: "Why is preservation urgent in old cases?",
            options: [
              "Because files take up space",
              "Biological and physical evidence may be destroyed under retention policies; preservation failures can matter legally",
              "Because courts require immediate appeals",
              "Because witnesses are always cooperative"
            ],
            answer: 1,
            explain: "Evidence retention is a known crisis; counsel may need to act before items are destroyed."
          },
          {
            q: "Which document can be a goldmine in post-conviction review?",
            options: [
              "A restaurant menu",
              "Lab bench notes and chain-of-custody records",
              "The defendant's elementary school report",
              "A news photo of the courthouse"
            ],
            answer: 1,
            explain: "Lab notes and custody records can reveal testing limitations, contamination, or mishandling that the final report hides."
          }
        ]
      },
      {
        id: "post-conviction-witnesses",
        title: "Witness Re-Interviews & Recantation",
        minutes: 20,
        level: "Advanced",
        objectives: [
          "Re-interview witnesses decades later with care.",
          "Document recantations without pressure.",
          "Avoid witness tampering while investigating aggressively."
        ],
        sections: [
          { type: "p", text: "Witness memories change over decades. Some recant under conscience; some are pressured; some are unreliable either way. Your job is to document what they say now, what they said then, and the surrounding circumstances." },
          { type: "h", text: "Preparation" },
          { type: "ul", items: [
            "Read all prior statements and testimony first.",
            "Understand their relationship to the case and any criminal exposure.",
            "Coordinate with counsel about contact and privilege.",
            "Plan a respectful, non-accusatory approach.",
            "Bring nothing that could look like an inducement."
          ] },
          { type: "h", text: "The interview" },
 { type: "ol", items: [
            "Identify yourself and the client's counsel truthfully.",
            "Explain that they can decline and that this is voluntary.",
            "Ask what they remember independently before showing anything.",
            "Ask about their prior statement: was it accurate, pressured, coached, misunderstood?",
            "Explore what changed and why; the reason matters to reliability.",
            "Ask about documents, promises, threats, or police conduct.",
            "Do not argue, threaten, or offer incentives.",
            "Offer to put them in touch with counsel, and end if they ask.",
            "Document exact words, date/time, setting, and anyone present."
          ] },
          { type: "h", text: "Recantation reliability" },
          { type: "ul", items: [
            "Recantation is often doubted, especially if the witness has changed stories before.",
            "Look for corroboration: records, other witnesses, circumstances, and the timing of the change.",
            "Ask whether the witness was pressured now or then.",
            "A recantation that hurts the client must also be reported."
          ] },
          { type: "h", text: "The tampering line" },
          { type: "p", text: "You may ask questions and encourage witnesses to speak with counsel. You may not threaten, bribe, or tell them not to testify. Document every contact and never contact a represented witness without counsel's guidance." },
          { type: "callout", variant: "tip", title: "Record with consent", text: "A consensual audio or video recording of the interview, plus a signed summary, is stronger than your notes alone. Consent rules and counsel's preferences control." },
          { type: "callout", variant: "warning", title: "Protect vulnerable witnesses", text: "Some witnesses are elderly, ill, addicted, or intimidated by the defendant or police. Their safety and dignity come first." }
        ],
        quiz: [
          {
            q: "What is the best opening focus in a re-interview?",
            options: [
              "Showing them their old statement and demanding an explanation",
              "Asking what they remember independently, then exploring their prior statement",
              "Offering money for a new statement",
              "Telling them the case has been solved"
            ],
            answer: 1,
            explain: "Independent recall first reduces contamination and lets you compare with the old account honestly."
          },
          {
            q: "Which conduct crosses into witness tampering?",
            options: [
              "Asking what the witness saw",
              "Telling them they had better not testify or something bad will happen",
              "Leaving counsel's contact card",
              "Documenting their statement accurately"
            ],
            answer: 1,
            explain: "Threats or coercion to influence testimony are obstructive and criminal."
          },
          {
            q: "A recantation supports the prosecution, not the client. What do you do?",
            options: [
              "Hide it",
              "Report it to counsel, who must handle disclosure obligations",
              "Destroy it",
              "Post it online"
            ],
            answer: 1,
            explain: "Counsel must know all material facts; selective reporting is unethical and legally dangerous."
          }
        ]
      },
      {
        id: "post-conviction-forensics",
        title: "Forensic Testing & Innocence Organizations",
        minutes: 18,
        level: "Advanced",
        objectives: [
          "Identify when DNA or other forensic testing may be possible.",
          "Understand the role of innocence organizations and conviction integrity units.",
          "Set realistic expectations for a years-long process."
        ],
        sections: [
          { type: "p", text: "Post-conviction forensic testing can be decisive, but it is legally and practically constrained. Evidence must exist, be preserved, be testable, and be relevant to the conviction. Not every case has a DNA angle." },
          { type: "h", text: "Testing pathways" },
          { type: "ul", items: [
            "DNA testing motions under state or federal statutes; counsel files them.",
            "Comparison to databases or victim/perpetrator profiles under court rules.",
            "Forensic re-examination of documents, ballistics, fingerprints, fire evidence, and medical findings.",
            "Expert review of flawed trial testimony (e.g., overclaimed comparisons).",
            "Digital evidence from old devices or records, if preserved."
          ] },
          { type: "h", text: "The evidence problem" },
          { type: "p", text: "Many cases lose evidence to retention policies, fire, auction, or poor storage. Find the chain of custody and property records, ask where it went, and document any destruction. Counsel may raise preservation failures. Touch DNA has limits, contamination risks, and interpretive complexity; an expert must explain what a result can and cannot mean." },
          { type: "h", text: "Who does the work" },
          { type: "ul", items: [
            "Innocence organizations: non-profits with legal staff and pro bono partners; they screen cases and control strategy.",
            "Conviction integrity units: prosecutorial offices that review claims of actual innocence or wrongful conviction; rules vary.",
            "Public defender and post-conviction offices.",
            "Private counsel and forensic experts.",
            "Investigators like you: records, witnesses, preservation, coordination."
          ] },
          { type: "h", text: "Supporting the team" },
          { type: "ul", items: [
            "Build the case file and timeline.",
            "Find and preserve evidence before it disappears.",
            "Track down witnesses and expert sources.",
            "Verify alternate suspect leads with corroboration, not just speculation.",
            "Keep client communication compassionate and realistic.",
            "Document everything; post-conviction litigation can last years."
          ] },
          { type: "callout", variant: "legal", title: "Realistic timelines", text: "Screening, investigation, testing, and litigation can take years. A client who expects a quick exoneration needs honest explanation, not false hope." },
          { type: "callout", variant: "tip", title: "The alternate suspect file", text: "A credible alternate suspect needs connection to the crime, opportunity, corroborating evidence, and a reason the original investigation missed or excluded them. A hunch is not a lead." }
        ],
        quiz: [
          {
            q: "Which precondition matters most for post-conviction DNA testing?",
            options: [
              "The client's family has money",
              "Relevant biological evidence still exists and is testable, with a legal basis for testing",
              "The case is famous",
              "The investigator has a lab"
            ],
            answer: 1,
            explain: "Without preserved, relevant evidence and a legal pathway, testing cannot happen, regardless of innocence claims."
          },
          {
            q: "What is a conviction integrity unit?",
            options: [
              "A private investigator agency",
              "A prosecutorial office unit that reviews claims of wrongful conviction, with variable procedures",
              "A prison security team",
              "A defense expert group"
            ],
            answer: 1,
            explain: "CIUs are typically within prosecutors' offices and have different rules and records access than innocence organizations."
          },
          {
            q: "How should an alternate-suspect lead be presented?",
            options: [
              "As a hunch with a name",
              "With connection, opportunity, corroborating evidence, and an explanation of why it was missed or excluded",
              "As an accusation on social media",
              "Only if the person was previously arrested"
            ],
            answer: 1,
            explain: "Credible alternative-suspect work requires evidence and context, not rumor."
          }
        ]
      }
    ]
  },

  {
    id: "investigative-analysis",
    title: "Investigative Analysis & Data",
    icon: "📊",
    blurb: "Link analysis, timelines, spreadsheet analytics, and case-theory testing.",
    lessons: [
      {
        id: "link-analysis",
        title: "Link Analysis & Entity Charts",
        minutes: 17,
        level: "Core",
        objectives: [
          "Build a clear relationship chart from sourced records.",
          "Distinguish verified links from alleged or inferred ones.",
          "Use charts in reports without overstating the evidence."
        ],
        sections: [
          { type: "p", text: "Link analysis turns scattered records into a visual network of people, entities, places, accounts, and events. It is a thinking tool first and a presentation tool second." },
          { type: "h", text: "Building the chart" },
          { type: "ol", items: [
            "Define the question: who controls this asset, who knew whom, where did the money go?",
            "List nodes with unique identifiers: person (name + DOB), company (name + ID), address, phone, account, vehicle.",
            "Add edges only when a source supports them: deed, filing, phone record, interview, payment.",
            "Label the edge with the relationship and date: 'member of', 'paid', 'registered agent for', 'shared address 2023–2025'.",
            "Keep a source key (S1, S2…) so every edge can be traced.",
            "Style by confidence: solid for documented, dashed for reported or inferred.",
            "Simplify: too many nodes hides the pattern; group or filter by time period."
          ] },
          { type: "h", text: "Tools" },
          { type: "ul", items: [
            "Excel or Google Sheets for the underlying edge list.",
            "yEd Graph Editor (free), draw.io, or i2 Analyst's Notebook if available.",
            "Timeline tools for date filtering.",
            "A simple hand-drawn version is often enough for an interview or report."
          ] },
          { type: "h", text: "Pitfalls" },
          { type: "ul", items: [
            "Shared address does not equal shared ownership.",
            "Same name is not the same person.",
            "A registered agent or lawyer is a service link, not control.",
            "A phone call does not establish what was said.",
            "Graphic centrality can make a peripheral person look like the mastermind.",
            "Line thickness and color can imply certainty that the evidence does not support."
          ] },
          { type: "callout", variant: "tip", title: "The chart caption", text: "Every chart in a report needs a caption explaining what the lines mean, the sources, the date range, and the confidence convention. A chart without a legend is an opinion in disguise." }
        ],
        quiz: [
          {
            q: "What does a line between two nodes in a link chart represent?",
            options: [
              "A documented relationship with a source and date, or a clearly labeled inference",
              "Proof of guilt",
              "A rumor",
              "Always a financial transaction"
            ],
            answer: 0,
            explain: "Edges encode relationships, with source and confidence conventions keeping the chart honest."
          },
          {
            q: "Two companies share the same registered address. What can you conclude?",
            options: [
              "The same person owns both",
              "They have a documented connection to the address, but ownership requires separate evidence",
              "One is a fraud",
              "They are the same company"
            ],
            answer: 1,
            explain: "Addresses can be shared by registered agents, law firms, or unrelated tenants; ownership is a separate question."
          },
          {
            q: "Which convention improves an evidence chart?",
            options: [
              "Thick lines for your favorite theory",
              "A legend distinguishing documented links from inferred ones, with source keys",
              "No labels to keep it mysterious",
              "Including every person you found"
            ],
            answer: 1,
            explain: "Clear conventions keep the visual honest and allow a reader to trace each claim."
          }
        ]
      },
      {
        id: "timeline-analysis",
        title: "Timeline Construction",
        minutes: 16,
        level: "Core",
        objectives: [
          "Normalize dates and time zones across sources.",
          "Record confidence and sources for each event.",
          "Use timelines to expose contradictions and gaps."
        ],
        sections: [
          { type: "p", text: "A timeline is the backbone of most complex cases: fraud, custody, deaths, corporate misconduct, missing persons. The goal is not a pretty graphic but a reconciled record of what happened when, according to whom." },
          { type: "h", text: "Columns that matter" },
          { type: "table", head: ["Column", "Purpose"], rows: [
            ["Date/time (normalized)", "One time zone and format; note original value"],
            ["Event", "Short factual description"],
            ["People/entities", "Who was involved"],
            ["Location", "Where"],
            ["Source", "Document, witness, database, URL"],
            ["Confidence", "Documented, reported, estimated, or disputed"],
            ["Exhibit", "File or record ID"],
            ["Notes", "Contradictions, gaps, follow-up"]
          ] },
          { type: "h", text: "Steps" },
          { type: "ol", items: [
            "Collect events from every source without filtering.",
            "Normalize time zones, date formats, and name variants.",
            "Deduplicate events that appear in multiple records.",
            "Mark estimates as estimates; do not let them look precise.",
            "Sort and visualize by day or hour for the critical period.",
            "Mark gaps and contradictions explicitly.",
            "Annotate key legal or financial dates: filing, notice, policy change, death, transfer.",
            "Update as new records arrive, with a version date."
          ] },
          { type: "h", text: "What timelines reveal" },
          { type: "ul", items: [
            "A transfer that happened after the lawsuit was served.",
            "A witness who claims to be elsewhere during a documented event.",
            "A pattern of claims or absences that aligns with something else.",
            "A death or injury chronology that conflicts with the medical record.",
            "The one unexplained gap in a surveillance log.",
            "A policy changed before a loss."
          ] },
          { type: "callout", variant: "tip", title: "Color by source type", text: "Court records, witness statements, financial records, and social media in different colors show at a glance where your facts come from and where they cluster." },
          { type: "callout", variant: "warning", title: "Time zones cause real errors", text: "Surveillance footage, phone records, bank timestamps, and witness recollections may all use different clocks. Normalize and show the conversion." }
        ],
        quiz: [
          {
            q: "Why normalize time zones in a timeline?",
            options: [
              "To make the chart pretty",
              "To compare events accurately across sources that record time differently",
              "Because courts require UTC only",
              "To hide uncertainty"
            ],
            answer: 1,
            explain: "Misaligned clocks create false contradictions or missed connections; document the conversion."
          },
          {
            q: "How should an estimated time be shown?",
            options: [
              "As an exact time to keep the table tidy",
              "Clearly labeled as an estimate with the basis",
              "Omitted entirely",
              "Averaged with documented times"
            ],
            answer: 1,
            explain: "Honest confidence levels preserve the difference between documented and inferred events."
          },
          {
            q: "Which finding is a timeline most likely to expose?",
            options: [
              "The color of a house",
              "A property transfer occurring days after service of a lawsuit",
              "A person's favorite song",
              "The price of milk"
            ],
            answer: 1,
            explain: "Sequence and timing relative to notice dates are exactly what a timeline clarifies."
          }
        ]
      },
      {
        id: "data-analytics",
        title: "Spreadsheet & Data Analytics",
        minutes: 18,
        level: "Core",
        objectives: [
          "Clean and structure data for analysis.",
          "Use pivots, filters, duplicates, and joins to find anomalies.",
          "Present analytical results responsibly."
        ],
        sections: [
          { type: "p", text: "Modern cases often involve spreadsheets, transaction exports, phone records, logs, and databases. Basic data hygiene can turn thousands of rows into a clear finding." },
          { type: "h", text: "Core operations" },
          { type: "ul", items: [
            "Keep an untouched original and work on a copy.",
            "Standardize headers, dates, names, and amounts; record every transformation.",
            "Remove duplicates carefully; apparent duplicates may be separate transactions.",
            "Use filters and pivot tables to summarize by vendor, user, day, amount, or location.",
            "Use VLOOKUP/XLOOKUP or joins to compare lists (payments vs. invoices, employees vs. vendors).",
            "Flag round numbers, weekend entries, just-below-threshold amounts, and outliers.",
            "Reconcile totals to a source statement before drawing conclusions.",
            "Use Benford's Law only with expert understanding; it is not a fraud detector and fails on many data sets."
          ] },
          { type: "h", text: "Useful patterns" },
          { type: "table", head: ["Pattern", "What to test"], rows: [
            ["Duplicate payments", "Same invoice number, amount, and vendor"],
            ["Ghost vendors", "Vendor address matches employee address or PO box cluster"],
            ["Split transactions", "Multiple payments just under approval limits"],
            ["Round-number bias", "Frequent exact amounts in expense claims"],
            ["Payroll anomalies", "Employee with no tax withholding, duplicate bank accounts, overtime spikes"],
            ["Time patterns", "Entries after hours or on weekends when approvals would be absent"],
            ["Sequence gaps", "Missing invoice or check numbers"],
            ["Entity overlap", "Vendor principals share an address or phone with employees"]
          ] },
          { type: "h", text: "Tools" },
          { type: "p", text: "Excel or Google Sheets are enough for most matters. IDEA or ACL handle larger audit sets, but training and documentation are essential. Python or R can automate cleanup for very large data, but another expert should be able to reproduce what you did." },
          { type: "h", text: "Reporting analytics" },
 { type: "ul", items: [
            "Describe the source, date range, row count, and transformations.",
            "Show the query or steps so the result is reproducible.",
            "Separate anomaly from conclusion: an outlier is a question, not fraud.",
            "Include exculpatory results: transactions that followed the rules.",
            "Use clear table titles and units.",
            "Keep the full output available; do not present only the cherry-picked rows."
          ] },
          { type: "callout", variant: "warning", title: "Garbage in, confident garbage out", text: "A pivot table is only as good as the raw data. Reconcile to source totals before you tell anyone what it means." }
        ],
        quiz: [
          {
            q: "What is the first rule of data analysis?",
            options: [
              "Delete anything unusual",
              "Preserve the original and work on a copy, documenting every transformation",
              "Sort by amount immediately",
              "Trust the first pivot table"
            ],
            answer: 1,
            explain: "Preservation and reproducibility protect the evidence and your credibility."
          },
          {
            q: "A vendor address matches an employee's address. What does that mean?",
            options: [
              "It proves fraud",
              "It is a strong indicator requiring verification of ownership, payments, and explanations",
              "It is irrelevant",
              "The vendor must be legitimate"
            ],
            answer: 1,
            explain: "Address overlap is a lead; identity, beneficial ownership, and transaction evidence must confirm it."
          },
          {
            q: "How should an outlier be reported?",
            options: [
              "As proof of wrongdoing",
              "As an anomaly that was identified by a documented method and needs further explanation",
              "Removed from the data",
              "Averaged away"
            ],
            answer: 1,
            explain: "Analytics surfaces questions; investigation and expert review determine significance."
          }
        ]
      },
      {
        id: "case-theory",
        title: "Case Theory & Hypothesis Testing",
        minutes: 17,
        level: "Core",
        objectives: [
          "Turn a client's story into testable hypotheses.",
          "Build an evidence matrix that includes disconfirmation.",
          "Revise the theory when evidence changes.",
        ],
        sections: [
          { type: "p", text: "A case theory explains what happened and why, in a way that can be tested. Good investigators hold theories loosely and evidence tightly." },
          { type: "h", text: "From story to hypothesis" },
          { type: "p", text: "Client story: 'My business partner stole from the company.' Hypotheses: (a) the partner diverted funds through vendors, (b) an employee did it without the partner, (c) the accounting is wrong, (d) the partner took authorized distributions that were not documented, (e) multiple actors. Each predicts different records and observations." },
          { type: "h", text: "The evidence matrix" },
          { type: "table", head: ["Hypothesis", "Expected if true", "Expected if false", "Source", "Status"], rows: [
            ["Partner diverted funds", "Vendor payments to entities he controls", "No ownership link", "SOS, property, bank via discovery", "Open"],
            ["Employee acted alone", "Access logs show employee, partner absent", "Partner approval appears everywhere", "IT logs, approvals", "Open"],
            ["Accounting error", "Duplicates offset, reconciliation explains", "No offset, cash actually missing", "Ledgers, bank statements", "Open"]
          ] },
          { type: "h", text: "Falsification discipline" },
          { type: "ul", items: [
            "Ask what evidence would prove your theory wrong, then look for it.",
            "Assign a confidence level to each hypothesis and update it as records arrive.",
            "Look for evidence that distinguishes hypotheses, not just evidence consistent with all of them.",
            "Invite a colleague to argue the opposite case.",
            "Record dead ends; they are part of the reasoning."
          ] },
          { type: "h", text: "When the theory breaks" },
          { type: "p", text: "Say so early. Clients may be upset, but a wrong theory pursued for weeks is worse. Explain what changed and what alternative is now strongest. Do not bend facts to save the original story." },
          { type: "callout", variant: "tip", title: "The one-paragraph theory", text: "Write: 'The evidence most supports X because A, B, and C. It is less consistent with Y because D. The main remaining uncertainty is E, which we can resolve by F.' That paragraph is the heart of a good report." }
        ],
        quiz: [
          {
            q: "What makes a hypothesis useful?",
            options: [
              "It matches the client's belief",
              "It makes specific predictions that can be tested and potentially disproven",
              "It is complicated",
              "It cannot be checked"
            ],
            answer: 1,
            explain: "Testable predictions distinguish a real hypothesis from a story."
          },
          {
            q: "Why include 'expected if false' in an evidence matrix?",
            options: [
              "To make the table longer",
              "To force consideration of disconfirming evidence and distinguish between hypotheses",
              "To embarrass the client",
              "Because courts require it"
            ],
            answer: 1,
            explain: "Falsification is what separates investigation from rationalization."
          },
          {
            q: "Evidence arrives that contradicts your main theory. What do you do?",
            options: [
              "Ignore it",
              "Report it promptly, reassess, and explain the revised theory",
              "Alter the record",
              "Blame the client"
            ],
            answer: 1,
            explain: "Honest revision protects the case and the client's long-term interests."
          }
        ]
      }
    ]
  }
);
