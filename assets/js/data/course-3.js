/* PI Academy curriculum · Part 3
   Digital Investigations · Field Craft & Safety · Specialized Casework */
window.PI_DATA = window.PI_DATA || [];
window.PI_DATA.push(
  {
    id: "digital",
    title: "Digital Investigations",
    icon: "💻",
    blurb: "OSINT methodology, digital evidence preservation, media verification, cyber-abuse cases, and operational security.",
    lessons: [
      {
        id: "osint-social-media",
        title: "OSINT & Social Media Investigation",
        minutes: 22,
        level: "Core",
        objectives: [
          "Run an OSINT inquiry with a documented methodology.",
          "Use advanced search operators and archive tools effectively.",
          "Preserve and verify online findings so they hold up later."
        ],
        sections: [
          { type: "p", text: "Open-source intelligence (OSINT) is information gathered from publicly available sources: social media, forums, news, registries, maps, and archives. The skill is not finding content; it is verifying it, preserving it, and knowing its limits." },
          { type: "h", text: "The OSINT workflow" },
          { type: "ol", items: [
            "<strong>Objective:</strong> what question are you answering? 'Is the claimant employed?' is better than 'Find everything.'",
            "<strong>Collection:</strong> search the subject's known handles, names, emails, phones, addresses, and associates across platforms and archives.",
            "<strong>Verification:</strong> corroborate identity and content with independent sources; check dates and context.",
            "<strong>Preservation:</strong> capture URL, timestamp, full page, metadata, and hash where possible.",
            "<strong>Analysis:</strong> connect findings, note contradictions, and separate fact from inference.",
            "<strong>Reporting:</strong> cite each source with a link, capture date, and a clear statement of what it shows."
          ] },
          { type: "h", text: "Search operators worth knowing" },
          { type: "table", head: ["Operator", "Example", "Effect"], rows: [
            ["site:", "site:linkedin.com Jane Doe", "Search one site or domain"],
            ["\"exact phrase\"", "\"Jane Doe\" \"Acme Corp\"", "Require exact text"],
            ["-", "Jane Doe -facebook", "Exclude a term"],
            ["OR", "\"J. Doe\" OR \"Jane A. Doe\"", "Either term"],
            ["filetype:", "filetype:pdf Acme annual report", "Find document types"],
            ["intitle:", "intitle:resume \"Jane Doe\"", "Search page titles"],
            ["related:", "related:acme.com", "Similar sites"],
            ["before:/after:", "before:2024-06-01", "Date-bounded results (supported in some engines)"]
          ] },
          { type: "h", text: "Platforms and techniques" },
          { type: "ul", items: [
            "Use each platform's own search plus site-scoped search engines; results differ.",
            "Check usernames across platforms with a username search, then verify the person before assuming the same identity.",
            "Search images with Google Lens, TinEye, Yandex, and Bing; each finds different matches.",
            "Use the Wayback Machine and archive.today for deleted posts and old company pages.",
            "Check maps and Street View to verify locations shown in posts.",
            "Read reviews, marketplace listings, forum posts, and professional profiles for employment or asset clues.",
            "Cross-reference email addresses and phone numbers carefully; they can be shared or reassigned.",
            "For businesses: registries, annual reports, SEC EDGAR, IRS Form 990, licensing boards, complaints."
          ] },
          { type: "h", text: "Verification questions" },
          { type: "ul", items: [
            "Is this account really the subject? Look for photos across platforms, mutual connections, bio details, and consistency.",
            "When was this posted, and was it edited or reposted? Check the original source and archive copies.",
            "Is the image original? Reverse search and examine cropping, reflections, and metadata.",
            "Does the content fit the known timeline, or is it out of context?",
            "Could a joke, quote, retweet, or parody be misattributed?",
            "Is there a second independent source?"
          ] },
          { type: "h", text: "Preservation for court"},
          { type: "p", text: "Screenshots alone are weak. Best practice: capture the full page including URL and date, record the device and account used, compute a hash of the files, and document the collection method. Where a case may be litigated, consider a forensic capture tool or have an examiner preserve the material. Authentication may require live testimony from the person who captured it, or platform records obtained through legal process." },
          { type: "callout", variant: "legal", title: "Public does not mean anything goes", text: "Do not create fake accounts to befriend or follow subjects, do not access private content, do not impersonate, and do not monitor protected activity such as union organizing. Platform terms and state laws (including cyberstalking and privacy statutes) still apply." },
          { type: "callout", variant: "tip", title: "Note the negative space", text: "An account that was scrubbed, a company page deleted, or an inconsistent absence can be significant. Document what you looked for and did not find, and when." }
        ],
        quiz: [
          {
            q: "Which is the strongest preservation of a social media post for a disputed legal matter?",
            options: [
              "A cropped screenshot saved to the camera roll.",
              "A full-page capture with URL and timestamp, plus hash and documented collection method, ideally via a forensic tool.",
              "A note that says 'I saw it.'",
              "Retweeting it."
            ],
            answer: 1,
            explain: "Courts weigh authenticity and integrity. Cropped images are easy to alter and hard to authenticate; documented, hashed captures are far stronger."
          },
          {
            q: "What does the search `site:linkedin.com \"Jane Doe\" \"Acme\"` do?",
            options: [
              "Searches LinkedIn for the exact phrases within its pages.",
              "Sends Jane Doe a LinkedIn message.",
              "Deletes results from LinkedIn.",
              "Finds Jane Doe's password."
            ],
            answer: 0,
            explain: "site: restricts results to a domain; quoted terms require exact matches."
          },
          {
            q: "A subject has deleted an old company page. What is a legitimate OSINT approach?",
            options: [
              "Hack the account.",
              "Check web archives such as the Wayback Machine and archive.today.",
              "Call the company pretending to be police.",
              "Give up; deleted content is always gone."
            ],
            answer: 1,
            explain: "Archives frequently preserve deleted pages. Hacking or pretexting is unlawful."
          }
        ]
      },
      {
        id: "digital-evidence",
        title: "Digital Evidence Fundamentals",
        minutes: 20,
        level: "Core",
        objectives: [
          "Identify where digital evidence lives and preserve it before it changes.",
          "Explain hashing, metadata, and chain of custody for digital items.",
          "Know when to bring in a forensic examiner."
        ],
        sections: [
          { type: "p", text: "Digital evidence is fragile. A phone can sync and overwrite messages; a laptop can wipe logs on shutdown; a social post can disappear in seconds. The first priority is always preservation, not exploration." },
          { type: "h", text: "Where digital evidence lives" },
          { type: "ul", items: [
            "Phones and tablets: messages, call logs, photos, location history, app data.",
            "Computers and laptops: documents, email archives, browser history, deleted files.",
            "Cloud accounts: email, photos, backups, shared drives.",
            "Social media and messaging platforms: posts, messages, metadata.",
            "Vehicles: infotainment and telematics data (increasingly important, requires experts).",
            "IoT devices: cameras, doorbells, fitness trackers, smart home logs.",
            "Business systems: email servers, badge logs, ERP and CRM records, security cameras.",
            "Financial and transaction records."
          ] },
          { type: "h", text: "Preservation principles" },
          { type: "ol", items: [
            "Do not turn a device on or off without advice; do not browse it.",
            "Photograph the device and scene; record make, model, serial, condition, and who had it.",
            "Keep devices charged or in a shielded state as counsel/examiner directs.",
            "Preserve accounts by changing nothing; use export/download features where authorized.",
            "Record hashes (SHA-256) of collected files and keep an original, read-only copy.",
            "Maintain a custody log for every device, drive, and file transfer.",
            "Document who collected what, with what tool, when, and from which account/device."
          ] },
          { type: "table", head: ["Evidence", "First move"], rows: [
            ["Phone in a civil matter", "Photograph; secure; do not browse; counsel/examiner decides on extraction"],
            ["Social media post", "Full-page capture with URL/date; archive; hash; note account"],
            ["Email thread", "Preserve headers and full message; export rather than forward"],
            ["Company laptop", "Preserve with IT/counsel; image before use; logs preserved"],
            ["USB drive", "Photograph, hash, scan safely, work from a copy"],
            ["CCTV video", "Obtain the original file, not a phone recording of a screen; note system time and camera"],
            ["Deleted messages", "Stop using the device; an examiner may recover from backups or storage"]
          ] },
          { type: "h", text: "Metadata matters" },
          { type: "p", text: "Metadata can show when a document was created, who edited it, GPS coordinates in a photo, or the source of an email. It can also be altered or stripped. Treat metadata as corroboration, not magic. Preserve originals so its integrity can be examined." },
          { type: "h", text: "When to call an examiner" },
          { type: "ul", items: [
            "The device is central to the case and may contain deleted or hidden data.",
            "Authenticity or tampering is likely to be challenged.",
            "Criminal or high-stakes civil litigation.",
            "You need a bit-for-bit image or expert report.",
            "There is risk you might accidentally alter evidence."
          ] },
          { type: "callout", variant: "legal", title: "Consent and authority", text: "You need legal authority to access a device or account: the owner's consent, a court order, or another lawful basis. Employer devices, shared accounts, and minors' devices have layered rules. When in doubt, preserve and ask counsel rather than exploring." }
        ],
        quiz: [
          {
            q: "You are handed a phone that may contain relevant messages. What should you do first?",
            options: [
              "Open it and read the messages.",
              "Preserve it: photograph it, record details, do not browse it, and consult counsel or an examiner.",
              "Factory reset it.",
              "Turn it on and install an app."
            ],
            answer: 1,
            explain: "Opening the device can alter data and metadata. Preservation and expert advice come first."
          },
          {
            q: "What does a SHA-256 hash of a digital file provide?",
            options: [
              "A fingerprint that changes if the file changes, supporting integrity claims.",
              "A password to open the file.",
              "A backup of the file.",
              "A guarantee the file is authentic."
            ],
            answer: 0,
            explain: "A hash is a mathematical fingerprint. It supports integrity claims, but it does not by itself prove the file is authentic or truthful."
          },
          {
            q: "Which is the best copy of CCTV footage?",
            options: [
              "A phone video of the monitor.",
              "The original exported file (or drive image), with system time notes and custody records.",
              "A screenshot of one frame.",
              "A witness description."
            ],
            answer: 1,
            explain: "Original files preserve quality and metadata. Recordings of screens lose detail and are hard to authenticate."
          }
        ]
      },
      {
        id: "geolocation-verification",
        title: "Geolocation & Media Verification",
        minutes: 18,
        level: "Core",
        objectives: [
          "Verify where and when a photo or video was captured.",
          "Use reverse image search, maps, shadows, and weather data together.",
          "Recognize the limits of verification and the risk of AI-generated media."
        ],
        sections: [
          { type: "p", text: "Images are persuasive and easy to fake or mislabel. Verification means building an independent case that the media shows what and where someone claims." },
          { type: "h", text: "A verification workflow" },
          { type: "ol", items: [
            "Provenance: where did the file come from, who posted it first, and when?",
            "Reverse image search: Google Lens, TinEye, Yandex, Bing. Older copies may show a different context.",
            "Metadata: EXIF may show device, date, GPS if it survived upload. Many platforms strip it.",
            "Visual matching: landmarks, street signs, storefronts, road markings, terrain, compare with Google Earth or Street View.",
            "Shadow analysis: use SunCalc or similar to test whether shadows are consistent with the claimed date, time, and place.",
            "Weather: historical weather records for the alleged date and location can confirm or undermine the scene.",
            "Corroboration: news reports, traffic cameras, flight data, event schedules, and other witnesses.",
            "Chronology: does the video's internal sequence and language fit the claimed event?"
          ] },
          { type: "h", text: "Geolocation in practice" },
          { type: "ul", items: [
            "Identify distinctive buildings, mountain profiles, utility poles, signage, and language.",
            "Match road geometry and lane markings with satellite imagery.",
            "Check the direction of sunlight and the season through shadows and vegetation.",
            "Look for reflections that reveal the photographer or other context.",
            "Use the subject's own posts as hypotheses, then verify independently; they may lie or joke.",
            "Record your reasoning and the comparison images as an exhibit."
          ] },
          { type: "h", text: "AI-generated and manipulated media" },
          { type: "p", text: "Deepfakes and AI images are improving quickly. Detection is probabilistic, not certain. Look for inconsistencies in text, hands, reflections, shadows, physics, and background details, but do not rely on 'it looks fake'. Better practice: verify provenance, seek the original source, and use an expert when the media is central to a high-stakes matter. Label your confidence honestly." },
          { type: "callout", variant: "warning", title: "Verification is not belief", text: "A video that fits the story may still be from another time or place. A video that contradicts the client's theory deserves the same rigor. Your job is to test, not to confirm." },
          { type: "callout", variant: "tip", title: "Document the process", text: "Keep the original file, your search history of sources, comparison screenshots, and a short written explanation of how you reached the location/date conclusion. That documentation is what makes verification usable." }
        ],
        quiz: [
          {
            q: "Which combination best supports a geolocation conclusion?",
            options: [
              "The poster said it was there.",
              "Landmark matching, road geometry, shadow direction consistent with the date, and corroborating context.",
              "The image looks familiar.",
              "A comment under the post."
            ],
            answer: 1,
            explain: "Independent, mutually consistent evidence is the standard. A claim by the poster is a hypothesis, not proof."
          },
          {
            q: "Why is EXIF metadata alone insufficient to verify a photo's date and location?",
            options: [
              "EXIF is illegal.",
              "It can be stripped by platforms or altered, and it only describes the file, not necessarily the truth.",
              "It only works on videos.",
              "It contains no useful information."
            ],
            answer: 1,
            explain: "Metadata is helpful corroboration but can be lost or edited. Independent visual and contextual verification is needed."
          },
          {
            q: "How should you treat a possible AI-generated image in a report?",
            options: [
              "State it is definitely fake.",
              "Describe the indicators, your level of confidence, and recommend expert examination if it matters.",
              "Ignore it.",
              "Assume it is real unless proven otherwise."
            ],
            answer: 1,
            explain: "Detection is uncertain. Honest confidence levels and expert referral are more defensible than overclaiming."
          }
        ]
      },
      {
        id: "cyber-harassment-opsec",
        title: "Cyber Harassment Cases & Operational Security",
        minutes: 20,
        level: "Core",
        objectives: [
          "Preserve online abuse evidence and support a victim safely.",
          "Explain platform, civil, and criminal options.",
          "Protect your own devices, accounts, and client data."
        ],
        sections: [
          { type: "h", text: "Cyber harassment, stalking, and identity theft" },
          { type: "p", text: "Clients may be dealing with impersonation, doxxing, threats, non-consensual imagery, account takeover, or relentless messaging. Your role can include evidence preservation, identifying the source within legal limits, coordinating with counsel, and helping the victim harden their digital life. Safety and emotional support come before the investigation." },
          { type: "h", text: "First response" },
          { type: "checklist", items: [
            "Do not engage the harasser; advise the client to stop responding.",
            "Preserve everything: full messages with headers, URLs, usernames, dates, and screenshots; do not delete original emails.",
            "Report to the platform and to law enforcement if there are threats, intimate imagery, or stalking.",
            "Help with account security: unique passwords, MFA, check for unauthorized sessions, review recovery emails.",
            "Check for device compromise only with proper consent and expertise.",
            "Protect location: privacy settings, address confidentiality programs, remove personal data from data brokers.",
            "Consider a protective order or civil remedies with counsel.",
            "Document the impact on the victim's life for court or platform purposes."
          ] },
          { type: "h", text: "Legal and platform options" },
          { type: "ul", items: [
            "Platform reporting and blocking; some platforms have dedicated safety centers for intimate imagery.",
            "Criminal complaints for stalking, threats, harassment, or identity theft, depending on jurisdiction and evidence.",
            "Civil protective orders, cease-and-desist letters through counsel, and defamation or privacy claims in some cases.",
            "Content removal services and legal takedown requests.",
            "Address confidentiality and victim advocate programs."
          ] },
          { type: "h", text: "Attribution: proceed carefully" },
          { type: "p", text: "Identifying an anonymous harasser requires lawful methods: platform legal process through counsel, subpoenas, public posting analysis, and metadata where available. Do not hack, do not use pretext accounts, and do not confront a suspected harasser yourself. Misattribution can harm an innocent person and destroy the case." },
          { type: "h", text: "Operational security for investigators" },
          { type: "p", text: "You hold sensitive data about clients and subjects. A breach is both a professional failure and a client injury." },
          { type: "checklist", items: [
            "Use a password manager with unique passwords and MFA on every account.",
            "Encrypt devices (BitLocker, FileVault) and portable drives.",
            "Use a reputable VPN on untrusted networks; understand its limits.",
            "Keep operating systems and apps updated; remove unused software.",
            "Separate personal and professional accounts where practical.",
            "Store case files in encrypted, access-controlled folders with need-to-know sharing.",
            "Back up to encrypted storage, test restores, and keep a copy offline.",
            "Avoid discussing cases on social media, forums, or unencrypted messaging.",
            "Have an incident response plan: revoke credentials, notify counsel/client as required, preserve logs, and learn from it."
          ] },
          { type: "callout", variant: "legal", title: "Burner accounts and deception", text: "Platform terms, state law, and ethics constrain undercover online activity. Never use a fake identity to harass, defraud, or access private content. If a case truly requires an undercover account, get counsel's written guidance and document the authorization." }
        ],
        quiz: [
          {
            q: "What is the first practical step when a client is being harassed online?",
            options: [
              "Confront the harasser publicly.",
              "Stop engagement, preserve evidence, secure accounts, and report threats to platforms and police.",
              "Delete all messages to clean up.",
              "Hack the account to see who it is."
            ],
            answer: 1,
            explain: "Safety, preservation, and account security come first. Deleting messages destroys evidence; hacking is unlawful."
          },
          {
            q: "Which is the best way to attribute an anonymous account?",
            options: [
              "Guess based on the writing style and accuse the person.",
              "Use lawful process through counsel (subpoenas to platforms), public-source analysis, and corroboration.",
              "Create a fake account to flirt with them.",
              "Check their followers and pick the most suspicious one."
            ],
            answer: 1,
            explain: "Attribution must be lawful and evidence-based. Speculation or entrapment-style tactics risk harming innocents and the case."
          },
          {
            q: "Which practice best protects client data?",
            options: [
              "Reusing one strong password.",
              "Encrypted storage, MFA, unique passwords, access control, and encrypted backups.",
              "Emailing reports to your personal address for convenience.",
              "Storing case files on a shared family computer."
            ],
            answer: 1,
            explain: "Layered protection (encryption, authentication, access control, backups) is standard practice for sensitive investigative data."
          }
        ]
      }
    ]
  },

  {
    id: "fieldcraft",
    title: "Field Craft & Safety",
    icon: "🧰",
    blurb: "Photography and video evidence, pretext and elicitation, process serving, personal safety, and working with law enforcement.",
    lessons: [
      {
        id: "photo-video-evidence",
        title: "Photography & Video Evidence",
        minutes: 18,
        level: "Field",
        objectives: [
          "Capture images that are clear, contextual, and authentic.",
          "Document time, place, and continuity.",
          "Store and label media for evidentiary use."
        ],
        sections: [
          { type: "p", text: "A useful evidence image answers: who, what, where, when, and so what. Artistic merit is irrelevant; clarity, context, and integrity matter." },
          { type: "h", text: "Legal basics" },
          { type: "p", text: "Photograph only from lawful vantage points. Public streets and business floors are generally fair game; homes, fenced yards, and private areas are not. Respect audio recording rules (video with audio can be a wiretap issue). Do not photograph people in private moments without a legitimate case purpose." },
          { type: "h", text: "Technical basics" },
          { type: "ul", items: [
            "Learn your camera's focus, shutter, and exposure before the case; practice in low light.",
            "Use a tripod or dash mount where possible; stabilize video.",
            "Set the correct date and time zone and note it. Time stamps must be accurate.",
            "Shoot wide (establishing), medium (subject and context), and close (face, plate, action).",
            "Get faces and plates when possible, but do not sacrifice context for a close-up.",
            "Use optical zoom and good lighting; digital zoom is usually weak evidence.",
            "Keep the original files; never edit the originals."
          ] },
          { type: "h", text: "Video that tells a story" },
          { type: "ul", items: [
            "Begin with the location and surroundings if safe.",
            "Show the subject entering, doing the activity, and leaving; continuity matters.",
            "Keep the clip long enough to establish duration and identity, not just a flash of motion.",
            "Narrate notes separately (in your log), not by talking over the footage if audio consent is an issue.",
            "Note conditions: distance, obstructions, weather, lighting, camera movement."
          ] },
          { type: "h", text: "Exhibit management" },
          { type: "table", head: ["Element", "Example"], rows: [
            ["Exhibit number", "CASE-2026-014-V003"],
            ["Source", "Canon camcorder, 64GB SD card #2"],
            ["Original storage", "Encrypted case drive, read-only"],
            ["Working copy", "MP4 export for client review"],
            ["Log entry", "Date/time, location, subject, distance, duration, conditions"],
            ["Hash", "SHA-256 at ingest and after transfer"],
            ["Custody", "Who transferred, when, to whom, purpose"]
          ] },
          { type: "callout", variant: "tip", title: "The still that decides the case", text: "A clear still of a claimant carrying heavy materials, timestamped and placed in context, often communicates more than hours of video. Review footage while it is fresh and isolate the exhibits that prove the finding." },
          { type: "callout", variant: "warning", title: "Do not over-record illegally", text: "Parked outside a bedroom window with a zoom lens is not surveillance, it is intrusion. Filming into a home or recording private audio can be a crime. When the boundary is unclear, stop and ask counsel." }
        ],
        quiz: [
          {
            q: "Which image set best supports a surveillance finding?",
            options: [
              "One blurry close-up of a face.",
              "Wide establishing shot, medium shot with subject and activity, close-up of face or plate, with accurate time and location notes.",
              "A heavily filtered video uploaded to social media.",
              "A screenshot of the subject's profile photo."
            ],
            answer: 1,
            explain: "Context plus identification plus accurate documentation makes the evidence meaningful."
          },
          {
            q: "Why should original media files be preserved unedited?",
            options: [
              "Because edited files cannot be viewed.",
              "Authentication and integrity depend on originals, metadata, and a documented chain of custody.",
              "Because courts ban all working copies.",
              "To make the file larger."
            ],
            answer: 1,
            explain: "Originals preserve metadata and support integrity checks. Work from copies and document any processing."
          },
          {
            q: "What audio issue can arise when recording video during surveillance?",
            options: [
              "None; video is never regulated.",
              "Recording audio may implicate wiretap or consent laws, especially in all-party consent jurisdictions or where people have a reasonable expectation of privacy.",
              "Audio makes video inadmissible everywhere.",
              "Only police can record audio."
            ],
            answer: 1,
            explain: "Video with audio is still an audio recording. Know the consent rule and avoid capturing private conversations."
          }
        ]
      },
      {
        id: "pretext-elicitation",
        title: "Pretext & Elicitation",
        minutes: 18,
        level: "Field",
        objectives: [
          "Use lawful pretext appropriately and never impersonate authority.",
          "Apply elicitation techniques in conversation.",
          "Recognize when undercover activity requires legal review."
        ],
        sections: [
          { type: "p", text: "Elicitation is the art of getting information through conversation without asking direct questions. It is a core investigative skill, useful in interviews, canvassing, and professional networking, and it is very different from fraud." },
          { type: "h", text: "Lawful pretext versus prohibited deception" },
          { type: "table", head: ["Situation", "Usually acceptable", "Usually prohibited"], rows: [
            ["Door knock", "Asking if a person lives there; leaving a card with your real name", "Claiming to be police, a government agent, or a utility inspector with authority you lack"],
            ["Business inquiry", "Calling as a potential customer or vendor", "Impersonating a bank or phone company to get account records"],
            ["Online research", "Viewing public posts", "Fake accounts to befriend or access private content"],
            ["Reference check", "Professional tone, within FCRA/DPPA rules", "Getting records under false pretenses or bribing staff"],
            ["Employment context", "Approved undercover role with client authorization", "Hacking, harassing, or pressuring coworkers"]
          ] },
          { type: "h", text: "Elicitation techniques" },
          { type: "ul", items: [
            "<strong>Assumed knowledge:</strong> 'I heard the project moved to the north site' invites correction.",
            "<strong>Error correction:</strong> state a plausible-but-wrong detail; people like to correct it.",
            "<strong>Flattery of expertise:</strong> 'You know this system better than anyone; how does it actually work?'",
            "<strong>Quid pro quo of harmless info:</strong> share non-sensitive context to get context back.",
            "<strong>Naive outsider:</strong> ask for help navigating something complicated.",
            "<strong>Active listening:</strong> let silence and follow-up details draw out more.",
            "<strong>Opposite framing:</strong> 'Most places seem to do X; is that true here?'"
          ] },
          { type: "h", text: "Limits" },
          { type: "p", text: "Elicitation crosses a line when it targets protected information, involves impersonating authority, exploits a vulnerable person, or creates legal exposure (computer access, financial records, phone records, medical info). Keep it professional, stop when someone declines, and never use it to gather information you would not be allowed to possess." },
          { type: "h", text: "Undercover work" },
          { type: "p", text: "Undercover in a workplace or community setting is a major undertaking: written client authorization, legal review, carefully limited role, safety plan, documentation, and a clear exit. It is not a license to lie about everything or to entrap people. Many agencies avoid it except in specialized corporate environments with counsel oversight." },
          { type: "callout", variant: "tip", title: "The best cover is a real role", text: "A plausible, minimal pretext is easier to maintain than an elaborate fiction. The more lies you tell, the more you have to remember and the more damage when the truth emerges." }
        ],
        quiz: [
          {
            q: "Which pretext is clearly prohibited?",
            options: [
              "Knocking on a door and asking if someone lives there.",
              "Calling a bank pretending to be the account holder.",
              "Visiting a public business as a potential customer.",
              "Attending a public event under your real name."
            ],
            answer: 1,
            explain: "Impersonating a customer to get financial records is pretexting and violates federal law."
          },
          {
            q: "The elicitation technique 'error correction' works by:",
            options: [
              "Accusing the person of lying.",
              "Stating a plausible but incorrect detail that people are motivated to correct.",
              "Threatening to report them.",
              "Paying them for information."
            ],
            answer: 1,
            explain: "People often volunteer accurate detail to fix an error, which makes it a conversational elicitation tool."
          },
          {
            q: "What should precede an undercover operation?",
            options: [
              "Nothing; undercover is always allowed.",
              "Written client authorization, legal review, a defined scope, safety plan, and documentation.",
              "A fake police badge.",
              "A public social media announcement."
            ],
            answer: 1,
            explain: "Undercover carries legal, ethical, and safety risks. Formal authorization and planning are essential."
          }
        ]
      },
      {
        id: "process-serving",
        title: "Process Serving",
        minutes: 18,
        level: "Field",
        objectives: [
          "Follow the service rules for the case and jurisdiction.",
          "Attempt service with diligence and document every attempt.",
          "Complete a clear, accurate affidavit of service."
        ],
        sections: [
          { type: "p", text: "Process serving delivers legal documents (summons, complaints, subpoenas, orders) in a way the court accepts. Mistakes can delay or dismiss a case, so follow the rules exactly." },
          { type: "h", text: "Know the rules before you knock" },
          { type: "ul", items: [
            "Who may be served, and where?",
            "What counts as personal service, substituted service, or service by mail/publication?",
            "What due-diligence attempts are required before substituted service?",
            "What are the time limits and proof-of-service requirements?",
            "Are there restrictions for protected persons, minors, or parties represented by counsel?",
            "Is there a service fee and a return-of-service form?",
            "Are you registered or appointed as required in this jurisdiction?"
          ] },
          { type: "h", text: "Field practice" },
          { type: "checklist", items: [
            "Verify the address and the person before serving; wrong-person service is worse than no service.",
            "Dress professionally and identify yourself appropriately.",
            "Serve promptly, at plausible times, with multiple attempts at different hours.",
            "Document every attempt: date, time, location, who answered, what was said, vehicles observed.",
            "If substituted service is authorized, follow the exact statutory method and mail requirements.",
            "Do not force your way in, refuse to leave, or serve a minor unless allowed.",
            "Use caution with hostile subjects; leave if threatened.",
            "Return the original completed affidavit promptly and keep copies."
          ] },
          { type: "h", text: "Locating evasive respondents" },
          { type: "p", text: "Use lawful skip tracing, work schedules, court dates, stakeouts from public areas, and professional databases. Do not impersonate, trespass, or harass. If the person is evading service, courts may allow alternative service; build a diligent-attempt record that shows real effort." },
          { type: "h", text: "The affidavit of service" },
          { type: "p", text: "The affidavit is sworn testimony. Include your name and license/registration, the case caption and number, the documents served, date/time/place, the person served with description, the method, any fees tendered where required, and your signature under penalty of perjury. Errors and exaggeration can be exposed under cross-examination and can end your career." },
          { type: "callout", variant: "legal", title: "Do not overstate", text: "If you handed the papers to a roommate and mailed a copy, say exactly that. Never claim personal service you did not achieve. Judges and opposing counsel routinely test affidavits." },
          { type: "callout", variant: "warning", title: "Safety", text: "You are delivering news people may react to badly. Park legally with an exit, stay near the door, keep your phone ready, do not step inside, and leave if the situation turns hostile. Report threats to law enforcement and the client." }
        ],
        quiz: [
          {
            q: "What is the most important thing to do before attempting service?",
            options: [
              "Knock loudly at midnight.",
              "Read the service rules for the jurisdiction and case type.",
              "Bring a friend for intimidation.",
              "Serve anyone at the address."
            ],
            answer: 1,
            explain: "Service methods, time limits, eligibility, and proof requirements are set by rules. Following them prevents dismissal and delay."
          },
          {
            q: "Which entry belongs in a diligence record for substituted service?",
            options: [
              "Tried once at noon, nobody home.",
              "Multiple dated attempts at varied times, with observed vehicles/lights, inquiries, and any mail/notice steps authorized.",
              "Left papers with a neighbor and said it was done.",
              "Gave up after a week."
            ],
            answer: 1,
            explain: "Courts look for genuine, documented effort: repeated attempts, varied times, and lawful inquiries."
          },
          {
            q: "Your affidavit should describe:",
            options: [
              "Only that service happened.",
              "Exactly what happened: documents, person served, date/time/place, method, and your qualifications under oath.",
              "Your opinion of the defendant's character.",
              "The client's chances of winning."
            ],
            answer: 1,
            explain: "An affidavit is sworn factual testimony. Precision and honesty protect the case and the server."
          }
        ]
      },
      {
        id: "field-safety-law-enforcement",
        title: "Field Safety & Working with Law Enforcement",
        minutes: 18,
        level: "Field",
        objectives: [
          "Assess field risk before and during an assignment.",
          "Use de-escalation and check-in practices.",
          "Understand the investigator's proper relationship with police."
        ],
        sections: [
          { type: "h", text: "Risk assessment" },
          { type: "ul", items: [
            "Who is the subject, and what is known about violence, weapons, substance use, or mental health crisis?",
            "Where are you going: isolated area, hostile neighborhood, dark time of day?",
            "Are there restraining orders or domestic conflict?",
            "Is the client pushing you toward confrontation?",
            "Do you have an exit route, phone signal, and someone expecting your check-in?"
          ] },
          { type: "h", text: "Lone worker practices" },
          { type: "checklist", items: [
            "Share your location and expected check-in with a colleague or trusted contact.",
            "Keep your phone charged, with emergency numbers and a coded check-in if needed.",
            "Park legally facing out, with an escape route.",
            "Stay in public, well-lit areas; do not enter a stranger's home.",
            "Trust your instincts: leave when something feels wrong, before it becomes obvious.",
            "Avoid confronting angry subjects; de-escalate and withdraw.",
            "Keep a first-aid kit, flashlight, water, and weather gear.",
            "Follow local law on any defensive equipment; many investigators carry none."
          ] },
          { type: "h", text: "De-escalation" },
          { type: "ul", items: [
            "Speak calmly and slowly; use the person's name if known.",
            "Keep distance and an exit; avoid blocking someone in.",
            "Acknowledge their feelings without agreeing to false facts.",
            "Offer choices and explain your purpose briefly.",
            "Do not argue politics, morals, or the case."
            , "If a weapon appears, leave and call emergency services."
          ] },
          { type: "h", text: "Use of force and weapons" },
          { type: "p", text: "Private investigators have the same self-defense rights as anyone else, subject to local law. Many agencies prohibit or heavily regulate firearms. Use of force is a last resort, legally fraught, and often bad for the case. Prevention, distance, and disengagement are far better. Know your jurisdiction's rules and your employer's policy." },
          { type: "h", text: "Working with law enforcement" },
          { type: "ul", items: [
            "PIs are not police; never imply otherwise.",
            "Report crimes in progress; do not intervene in a dangerous situation.",
            "Preserve evidence and give police the original or a proper copy with custody documentation.",
            "Do not interfere with a scene or an investigation.",
            "Coordinate through counsel when a case involves parallel civil and criminal proceedings.",
            "Be honest about your role and methods; deception of police damages credibility.",
            "Understand that police may record or share information differently than you expect."
          ] },
          { type: "h", text: "Citizen's arrest" },
          { type: "p", text: "Statutes vary, and a mistake can lead to kidnapping or assault charges. Detaining someone is dangerous and legally risky. Unless you are trained and the law clearly permits it for a serious offense, call police instead and document what you observed." },
          { type: "callout", variant: "warning", title: "Your first duty is to come home", text: "No client, case, or retainer is worth an assault, a crash, or a confrontation. A professional who disengages, documents, and reports is more valuable than one who escalates." }
        ],
        quiz: [
          {
            q: "Which is a sound lone-worker practice?",
            options: [
              "Entering a stranger's home to ask questions.",
              "Sharing your location and check-in time, parking with an exit route, and staying in public areas.",
              "Confronting an angry subject to assert authority.",
              "Leaving your phone in the car."
            ],
            answer: 1,
            explain: "Planning, communication, and avoidance of risky environments reduce the chance that an ordinary assignment turns dangerous."
          },
          {
            q: "If a subject becomes hostile during a door knock, you should:",
            options: [
              "Step inside to explain.",
              "Stay calm, keep distance, de-escalate briefly, and leave.",
              "Argue about the case.",
              "Refuse to leave until they answer."
            ],
            answer: 1,
            explain: "De-escalation and withdrawal are the priority. Escalating or entering the home increases legal and physical risk."
          },
          {
            q: "What is the correct relationship between a PI and law enforcement?",
            options: [
              "A PI may give orders to officers.",
              "A PI is a private citizen who should report crimes, preserve evidence, avoid interfering, and be honest about their role.",
              "A PI can impersonate an officer if licensed.",
              "A PI should hide evidence from police."
            ],
            answer: 1,
            explain: "Private investigators cooperate lawfully and honestly without claiming police authority or obstructing investigations."
          }
        ]
      }
    ]
  },

  {
    id: "specialties",
    title: "Specialized Casework",
    icon: "🗺️",
    blurb: "Domestic and custody matters, missing persons, civil litigation support, and criminal defense investigations.",
    lessons: [
      {
        id: "domestic-infidelity",
        title: "Domestic & Infidelity Investigations",
        minutes: 18,
        level: "Core",
        objectives: [
          "Manage an emotionally charged client professionally.",
          "Plan lawful surveillance and evidence collection for a domestic case.",
          "Recognize boundaries around children, third parties, and harassment."
        ],
        sections: [
          { type: "p", text: "Domestic cases are high-emotion, high-risk, and often legally misunderstood. Clients may want 'proof' for a divorce, custody case, or peace of mind. Your job is to clarify what the law cares about and what you can lawfully deliver." },
          { type: "h", text: "Client intake and expectations" },
          { type: "ul", items: [
            "Explain that many jurisdictions have no-fault divorce; infidelity evidence may matter more for custody, asset, or negotiation issues than for the legal ground of divorce.",
            "Ask what decision the client will make with the information.",
            "Warn about cost, time, uncertainty, and the emotional impact of findings.",
            "Screen for domestic violence risk, restraining orders, and children's safety.",
            "Do not take a case intended to harass, frighten, or stalk the other party.",
            "Set boundaries: no contacting the third party, no using children as informants, no illegal recording."
          ] },
          { type: "h", text: "Evidence collection" },
          { type: "ul", items: [
            "Surveillance from public places: residence, workplace, restaurants, hotels (public areas only).",
            "Document times, locations, vehicles, affection, cohabitation indicators, and overnight stays.",
            "Public social media and court records (marriage, divorce, property, protective orders).",
            "Financial indicators via lawful public records and discovery, not bank account access.",
            "Interviews with neighbors or associates only truthfully and respectfully.",
            "Photographs that are relevant and not gratuitously intimate."
          ] },
          { type: "callout", variant: "legal", title: "No hotel-room keys, no tracking without law", text: "Accessing a partner's phone, email, or accounts may violate computer privacy laws even in a marriage. Planting a GPS tracker, entering a hotel room, or recording private conversations can be criminal. If the client already has legal access (shared property, consent), document how." },
          { type: "h", text: "Children and third parties" },
          { type: "p", text: "Never involve children in surveillance or questioning. Do not follow or photograph the third party's children. Keep the investigation focused on the client's lawful objective. A report that shows a parent's behavior in front of a child must be factual and carefully documented, not editorialized." },
          { type: "h", text: "Safety planning" },
          { type: "p", text: "If there is any indication of violence, provide local resources, suggest counsel, and avoid actions that could provoke confrontation. The client may need a protective order or a safety plan before the investigation continues." },
          { type: "callout", variant: "tip", title: "The report the attorney needs", text: "A chronology, corroborated observations, exhibits, and clear limits. Not moral judgment. Let the attorney and court decide what it means." }
        ],
        quiz: [
          {
            q: "What is usually the most important intake question in a domestic case?",
            options: [
              "What car does the spouse drive?",
              "What decision will the client make with this information, and is there a safety risk?",
              "Can we tap the spouse's phone?",
              "How angry is the client?"
            ],
            answer: 1,
            explain: "Purpose shapes scope, budget, and legality. Safety screening should come before any field work."
          },
          {
            q: "Which action is unlawful in a domestic investigation?",
            options: [
              "Photographing a subject in a public restaurant.",
              "Installing a GPS tracker on the spouse's car without legal basis or consent.",
              "Checking public property records.",
              "Reviewing public social media posts."
            ],
            answer: 1,
            explain: "Tracking statutes and privacy law can make covert GPS tracking a crime, regardless of the marital relationship."
          },
          {
            q: "How should children be treated in a domestic case?",
            options: [
              "Ask them what their parent is doing.",
              "Never involve them in surveillance or questioning; document only what is lawfully observed.",
              "Follow them to school for information.",
              "Use their social media accounts."
            ],
            answer: 1,
            explain: "Children must be protected from the conflict. Investigative tactics involving them create harm and legal risk."
          }
        ]
      },
      {
        id: "child-custody",
        title: "Child Custody & Family-Law Support",
        minutes: 17,
        level: "Core",
        objectives: [
          "Document parenting-time and home-environment facts objectively.",
          "Avoid conduct that looks like coaching, harassment, or illegal recording.",
          "Write family-law findings that are useful to counsel and the court."
        ],
        sections: [
          { type: "p", text: "Family-law investigations are delicate. Courts focus on the best interests of the child, not on who is angrier. Your report should be a calm, factual record that counsel can use." },
          { type: "h", text: "Typical assignments" },
          { type: "ul", items: [
            "Verifying compliance with a parenting-time order (pickup/drop-off times, overnights, attendance).",
            "Documenting a parent's condition or behavior in public while responsible for a child.",
            "Nanny or caregiver screening and background checks.",
            "Locating a parent or child after a move-away or abduction concern (coordinate with police and counsel).",
            "Asset and employment checks for support matters, within lawful limits.",
            "Serving process in custody or support cases."
          ] },
          { type: "h", text: "Objectivity standards" },
          { type: "checklist", items: [
            "Read the court order and record exactly what it requires.",
            "Log dates, times, locations, who was present, and observable behavior.",
            "Distinguish what you saw from what someone told you.",
            "Avoid diagnosing substance use or mental health; describe observations (stumbling, slurred speech, erratic driving) and note when you called authorities if safety was at risk.",
            "Document positive parenting too if observed; completeness matters.",
            "Use school, court, and public records lawfully; don't interrogate children or school staff under false pretenses.",
            "Respect privacy of the child; avoid gratuitous images."
          ] },
          { type: "h", text: "Recording and photography" },
          { type: "p", text: "Recording laws still apply. You generally cannot record private conversations without consent, and filming children in private settings raises serious privacy concerns. Public observation and documentation are safer. Follow the court's rules and counsel's direction." },
          { type: "h", text: "Report structure" },
          { type: "ol", items: [
            "Assignment and court-order background.",
            "Scope, dates, hours, and limitations.",
            "Chronology of observations.",
            "Exhibits with dates and descriptions.",
            "Summary of factual findings.",
            "Negative findings and open questions.",
            "Statement that you do not offer a custody recommendation unless qualified and retained as an expert."
          ] },
          { type: "callout", variant: "warning", title: "Do not become a weapon", text: "A client may want you to manufacture evidence or provoke the other parent. Decline. A report tainted by coaching or harassment harms the child and can destroy the client's credibility in court." }
        ],
        quiz: [
          {
            q: "What is the central standard in custody cases?",
            options: [
              "The parent's income.",
              "The best interests of the child.",
              "Which parent hired the better investigator.",
              "The parent who complains first."
            ],
            answer: 1,
            explain: "Custody decisions are guided by the child's best interests, which is why objective documentation and avoiding conflict matter."
          },
          {
            q: "You observe a parent staggering and slurring words at a school pickup. What is the best documentation?",
            options: [
              "Write 'the parent is an alcoholic'.",
              "Record observable facts (time, behavior, driving), note safety concerns, and contact authorities if the child is in immediate danger.",
              "Confront the parent with accusations.",
              "Post it online."
            ],
            answer: 1,
            explain: "Describe behavior, not diagnoses. If immediate safety is at risk, intervention by police/child services may be appropriate."
          },
          {
            q: "Which practice risks undermining a custody case?",
            options: [
              "Logging parenting-time compliance accurately.",
              "Coaching a child to record the other parent.",
              "Checking public records.",
              "Reporting both positive and negative observations."
            ],
            answer: 1,
            explain: "Involving children in the dispute is harmful and can be seen as alienating or coaching, damaging the client's credibility."
          }
        ]
      },
      {
        id: "missing-persons",
        title: "Missing Persons",
        minutes: 18,
        level: "Core",
        objectives: [
          "Take a complete missing-person intake.",
          "Coordinate with law enforcement without interfering.",
          "Use appropriate databases, search methods, and family communication."
        ],
        sections: [
          { type: "p", text: "A missing-person case is urgent and emotional. Most jurisdictions do not require a 24-hour wait to report an adult missing, and runaways, endangered adults, and children should be reported immediately. The investigator can supplement police work, help the family organize, and pursue records and leads." },
          { type: "h", text: "Intake details" },
          { type: "checklist", items: [
            "Full name, aliases, DOB, physical description, photo, clothing, distinguishing marks.",
            "Last known location, time, and who saw them.",
            "Vehicle make/model/plate, phone number and carrier, email, social handles.",
            "Medical conditions, medication, mental state, disability, addiction, threats of self-harm.",
            "Relationships: partner, ex, family, friends, conflicts, protective orders.",
            "Financial: cards, accounts, recent withdrawals, debts, sudden money activity.",
            "Work/school: schedule, recent behavior, attendance.",
            "Devices: phone, laptop, tablet, wearable, cloud accounts (preserve; don't hack).",
            "Any note, message, or unusual communication.",
            "Whether a police report has been filed and the case number."
          ] },
          { type: "h", text: "Immediate steps" },
          { type: "ol", items: [
            "Confirm the police report and get the case number and detective contact.",
            "Preserve the person's room, devices, and papers; do not erase anything.",
            "Ask family to check Find My/Google location, shared accounts, and recent messages (with legal access).",
            "Contact hospitals, jails, shelters, and friends; check social media and recent posts.",
            "Gather a recent photo and a written description for flyers.",
            "Check NamUs and, for children, NCMEC; police enter NCIC records.",
            "Organize a family communication channel so information is not duplicated or distorted.",
            "Start a timeline of known movements."
          ] },
          { type: "h", text: "Searching" },
          { type: "ul", items: [
            "Prioritize places tied to the person's habits, stressors, medical needs, and relationships.",
            "Use police, family, and volunteers appropriately; do not send untrained people into dangerous areas or private property.",
            "Check transit hubs, hospitals, hotels, shelters, parks, and waterways (with trained teams).",
            "Review public camera footage quickly, before it is overwritten; coordinate with businesses and police.",
            "For suspected foul play or abduction, do not interfere with scenes; call police.",
            "For adults who chose to leave, respect their autonomy and do-not-contact wishes where safe; report that they are safe if they consent."
          ] },
          { type: "h", text: "Children and endangered adults" },
          { type: "p", text: "Report immediately to police. For suspected parental abduction, court orders, custody documents, passport information, and the other parent's details matter. For endangered adults (dementia, disability, crisis), quick action, door-to-door checks, and silver alert programs may apply." },
          { type: "callout", variant: "warning", title: "Avoid creating harm", text: "Do not dox the missing person, accuse relatives publicly, or send untrained volunteers into hazardous places. Family conflict is common; stay professional and fact-focused." },
          { type: "callout", variant: "tip", title: "Case management", text: "Use a shared timeline and log. Assign tasks: records, social media, hospitals, flyers, search coordination. Check in with the family on a schedule and be honest when a lead is exhausted." }
        ],
        quiz: [
          {
            q: "Is there generally a mandatory 24-hour wait to report a missing adult to police?",
            options: [
              "Yes, always.",
              "No; most jurisdictions accept reports immediately, and endangered cases should be reported right away.",
              "Only for missing children.",
              "Only if a crime is suspected."
            ],
            answer: 1,
            explain: "The 24-hour myth delays help. Report immediately, especially for children, endangered adults, or suspicious circumstances."
          },
          {
            q: "What should family do with the missing person's devices?",
            options: [
              "Factory reset them to check for viruses.",
              "Preserve them and consult police or an expert; do not browse or alter data if foul play may be involved.",
              "Sell them.",
              "Delete messages to protect privacy."
            ],
            answer: 1,
            explain: "Devices can hold critical location and communication evidence. Altering them destroys leads."
          },
          {
            q: "Which is a useful immediate source for a missing person's recent activity?",
            options: [
              "A psychic hotline.",
              "Hospitals, jails, shelters, friends, and social media, coordinated with the police case.",
              "Randomly accusing relatives.",
              "Waiting a week for records."
            ],
            answer: 1,
            explain: "Fast, concrete institution checks and social sources often produce the first real lead, alongside the police investigation."
          }
        ]
      },
      {
        id: "civil-litigation-support",
        title: "Civil Litigation Support",
        minutes: 18,
        level: "Core",
        objectives: [
          "Identify the tasks investigators perform for plaintiffs and defendants.",
          "Work within an attorney's direction and discovery rules.",
          "Prepare useful witness statements and scene documentation."
        ],
        sections: [
          { type: "p", text: "Litigation investigators are the attorney's extended eyes: locating witnesses, documenting scenes, serving process, finding assets, and preparing exhibits for deposition and trial." },
          { type: "h", text: "Common assignments" },
          { type: "table", head: ["Task", "What it involves"], rows: [
            ["Witness locate and interview", "Skip trace, contact, written or recorded statement, report to counsel"],
            ["Scene documentation", "Photos, measurements, lighting, signage, conditions, comparison with incident date"],
            ["Background of parties/witnesses", "Court records, corporate, property, media, credibility material"],
            ["Asset search", "Public records and lawful discovery support for judgment collection"],
            ["Service of process", "Summons, subpoenas, notices, with affidavits"],
            ["Records retrieval", "Court filings, agency records, FOIA requests, depositions"],
            ["Trial preparation", "Exhibit organization, timeline, witness logistics, demonstratives"],
            ["Jury research", "Public-info-based venue analysis (within ethics rules; no juror harassment)"]
          ] },
          { type: "h", text: "Plaintiff vs. defense work" },
          { type: "p", text: "Plaintiff investigators often document damages, find witnesses, establish liability facts, and locate assets. Defense investigators often verify the plaintiff's claims, find contrary witnesses, document the scene differently, and build impeachment material. The professional standard is the same: accurate facts, not advocacy disguised as investigation." },
          { type: "h", text: "Witness statements" },
          { type: "ul", items: [
            "Identify yourself and the party you work for; do not pretend to be neutral if you are retained by one side.",
            "Explain that the witness may decline; no pressure or inducement.",
            "Ask for a free account, then clarify with open questions.",
            "Record only with consent, or take careful notes and have the witness review a written statement.",
            "Include date, time, place, conditions, witness visibility, and prior knowledge.",
            "Do not put words in the witness's mouth; quote exactly.",
            "Do not contact represented parties or witnesses in violation of no-contact rules."
          ] },
          { type: "h", text: "Scene documentation" },
          { type: "p", text: "Photograph wide, medium, close, and scale reference. Note lighting, weather, signage, obstructions, and changes since the incident. Use a measurement method (tape, laser, GPS where appropriate). A scene visit months later is still useful if you clearly document what may have changed. Do not enter private property without permission or legal authority." },
          { type: "h", text: "Working with counsel" },
          { type: "ul", items: [
            "Get assignments in writing with scope, deadline, budget, and deliverable.",
            "Understand privilege: reports to counsel may be privileged, but facts and your methods can still be discoverable.",
            "Do not destroy drafts or notes improperly.",
            "Disclose conflicts and prior relationships.",
            "Keep billing clean and entries specific.",
            "Testify to what you did and observed, not to legal conclusions."
          ] },
          { type: "callout", variant: "tip", title: "Make the attorney's job easier", text: "Organize the file with an index, numbered exhibits, a chronology, and a one-page summary. Attorneys keep hiring investigators who make their work faster and more reliable." }
        ],
        quiz: [
          {
            q: "Which is a typical civil litigation support task?",
            options: [
              "Issuing a final ruling.",
              "Locating and interviewing witnesses, documenting scenes, and serving process.",
              "Representing the client in court.",
              "Sentencing a defendant."
            ],
            answer: 1,
            explain: "Investigators support attorneys with factual work; legal representation and decisions remain with counsel."
          },
          {
            q: "When interviewing a witness for one side, you should:",
            options: [
              "Pretend to be neutral or from the court.",
              "Identify who retained you, explain they may decline, and avoid pressure or inducements.",
              "Offer money for a favorable statement.",
              "Tell them what to say."
            ],
            answer: 1,
            explain: "Honesty about your role and voluntariness protects the statement's credibility and is ethically required."
          },
          {
            q: "How should scene photographs be organized for counsel?",
            options: [
              "A random camera roll.",
              "Wide, medium, close, and scale images, with notes on date, time, location, conditions, and changes since the incident.",
              "Only the most dramatic photo.",
              "Heavily filtered images."
            ],
            answer: 1,
            explain: "Systematic, contextual, documented images are far more useful for deposition and trial than scattered pictures."
          }
        ]
      },
      {
        id: "criminal-defense",
        title: "Criminal Defense Investigations",
        minutes: 20,
        level: "Core",
        objectives: [
          "Work under the direction of defense counsel.",
          "Identify and pursue exculpatory, mitigating, and impeachment evidence.",
          "Avoid witness tampering and obstruction while investigating aggressively.",
        ],
        sections: [
          { type: "p", text: "Defense investigators work for the defense attorney, not directly for the accused. The attorney sets strategy, directs assignments, and controls what is disclosed. Your job is to find facts that help the defense or that counsel needs to know about, even when they are unfavorable." },
          { type: "h", text: "Central principles" },
          { type: "ul", items: [
            "Presumption of innocence and the government's burden of proof.",
            "Brady: the prosecution must disclose exculpatory evidence. Defense investigations help identify what should exist.",
            "Giglio: impeachment material about government witnesses can be significant.",
            "Attorney-client privilege and work product must be protected.",
            "The accused's constitutional rights (counsel, silence) should never be undermined by the investigation."
          ] },
          { type: "h", text: "Common assignments" },
          { type: "ul", items: [
            "Interview the client (with counsel present or under counsel's guidance).",
            "Locate and interview witnesses; document their accounts.",
            "Visit and document the scene; compare with police reports and testimony.",
            "Check alibi evidence: receipts, cameras, transit, phone data, employment, medical records via counsel.",
            "Obtain public records, prior case history, and background on prosecution witnesses.",
            "Locate experts (forensics, medical, accident reconstruction, digital) for counsel to retain.",
            "Review discovery for inconsistencies and missing items.",
            "Prepare counsel and witnesses for hearings and trial."
          ] },
          { type: "h", text: "Client interviews" },
          { type: "p", text: "Be clear about your role and confidentiality. Let counsel lead on legal advice. Ask for the full story, including bad facts, because surprises at trial are worse. Do not promise outcomes. Document only what counsel directs; label notes carefully." },
          { type: "h", text: "Witness interviews: the legal line" },
          { type: "p", text: "You may ask people what they saw and whether they would speak with counsel. You may point out inconsistencies in their account. You may not threaten, bribe, pressure, or tell them not to testify. That is witness tampering and obstruction, a crime. If a witness is represented by counsel, go through that counsel. If a witness asks you to leave, leave." },
          { type: "table", head: ["Permissible", "Impermissible"], rows: [
            ["Asking for an account", "Threatening consequences for testifying"],
            ["Offering your business card", "Offering money or favors for a statement"],
            ["Pointing out a contradiction in their own words", "Harassing them repeatedly after they decline"],
            ["Suggesting they speak with defense counsel", "Advising them to skip court"],
            ["Documenting their statement accurately", "Altering or destroying their statement"]
          ] },
          { type: "h", text: "Scene work" },
          { type: "p", text: "Compare the police report's description with what is physically there: distances, sightlines, lighting, noise, traffic, exits, camera locations. Photograph and measure. Preserve what may change. Do not disturb evidence or a crime scene; coordinate with counsel." },
          { type: "h", text: "Reports to counsel" },
          { type: "p", text: "Be factual, timely, and candid. Include negative results and concerns. Counsel decides strategy. You may testify as a fact witness about your investigation; expert testimony requires qualification and disclosure." },
          { type: "callout", variant: "legal", title: "Discovery and disclosure", text: "Defense work product is not automatically immune from discovery. Anything you create may become relevant. Write professionally, keep originals, and follow counsel's instructions on privilege labels and retention." }
        ],
        quiz: [
          {
            q: "Who is the client in a criminal defense investigation?",
            options: [
              "The defendant directly",
              "The defense attorney, who directs the work",
              "The prosecutor",
              "The court"
            ],
            answer: 1,
            explain: "The investigator works at counsel's direction, which protects privilege and ensures that legal strategy governs what is done with findings."
          },
          {
            q: "Which conduct is witness tampering?",
            options: [
              "Asking a witness what they saw",
              "Telling a witness that testifying will put them in danger",
              "Leaving a business card with defense counsel's number",
              "Pointing out a contradiction in the witness's own statement"
            ],
            answer: 1,
            explain: "Threatening a witness to influence testimony is obstruction/tampering and a crime. Factual investigation and encouraging contact with counsel are different."
          },
          {
            q: "What should you do if you discover evidence that hurts the defense?",
            options: [
              "Bury it.",
              "Report it candidly to counsel; they need to know to prepare and advise the client.",
              "Give it to the media.",
              "Destroy your notes."
            ],
            answer: 1,
            explain: "Counsel must know the bad facts to advise the client and prepare. Concealing or destroying evidence is unethical and can be obstruction."
          },
          {
            q: "Brady material is:",
            options: [
              "Evidence the prosecution must disclose because it is favorable to the defense.",
              "A type of subpoena.",
              "A defense investigator's billing code.",
              "A witness's criminal record only."
            ],
            answer: 0,
            explain: "Brady v. Maryland requires prosecution disclosure of exculpatory evidence; defense investigators help surface facts that should trigger it."
          }
        ]
      }
    ]
  }
);
