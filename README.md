# PI Academy

An extensive, self-paced web course covering the skills and knowledge required to work as a private investigator: legal foundations, case management, surveillance, interviews, records research, background screening, fraud and corporate investigations, digital investigations, field craft and safety, specialty casework, testimony, and the business of running an investigative practice.

## Run it

It's a static site with no build step and no dependencies.

- **Easiest:** double-click `index.html` (works from the file system in modern browsers). Note: some browsers isolate storage for `file://` pages, so saved progress, notes, bookmarks, and exam drafts may not survive a reload. Serve over HTTP if you want persistence.
- **Local server (recommended):**

  ```powershell
  # from this folder
  python -m http.server 8080
  # or, with Node installed
  npx serve .
  ```

  Then open http://localhost:8080

## What's inside

| Area | Details |
| --- | --- |
| Curriculum | 35 modules, 140 lessons, each module with a full overview (description, coverage, skills, wider context, good-to-know notes); lessons include objectives, tables, checklists and callouts |
| Quizzes | A knowledge check after every lesson (420 questions), graded instantly with explanations |
| Final assessment | A random 30-question practice exam drawn from the full question bank, with resumable drafts and non-repeating consecutive attempts |
| Study & Review | Spaced-repetition flashcards generated from every quiz question, with a due queue, SM-2-style scheduling, and a no-pressure practice mode |
| Progress | Lesson completion, quiz scores, per-lesson notes, saved lessons, review schedule and best exam result saved in `localStorage`, with JSON export/import backup |
| Licensing by State | All 50 states + D.C. with regulator, licensing model, official links, search and status filters |
| Forms & Templates | 23 field-ready documents (intake, engagement letter, surveillance log, report, chain of custody, expert letter, post-conviction review, estate inventory, cold-case matrix, site security, and more) with copy/download |
| Glossary | 154 investigator, legal and technical terms, filterable |
| Extras | Full-text search across lesson content, saved lessons, read-aloud (browser speech), light/dark theme, print-friendly lessons, keyboard shortcut `/` for search, accessible navigation and focus management |

## Files

```
index.html
assets/
  css/styles.css
  js/
    app.js                 # routing, rendering, quizzes, progress, exam, licensing directory
    data/
      course-1.js          # Foundations, Legal, Case Management, Surveillance
      course-2.js          # Interviews, Research, Background, Fraud & Corporate
      course-3.js          # Digital, Field Craft & Safety, Specialties
      course-4.js          # Testimony & Court, Business, Capstones
      course-5.js          # Advanced Surveillance, Financial Investigations, Cyber & Tech
      course-6.js          # Vulnerable Persons, International Work, Courtroom Mastery
      course-7.js          # Behavioral Science, Case Labs II
      course-8.js          # Licensing Pathways
      course-9.js          # Accident & Injury, Forensic Literacy, Field Practicum
      course-10.js         # Insurance Claims, Tort Litigation Specialties
      course-11.js         # Post-Conviction, Investigative Analysis
      course-12.js         # Technical Security, Professional Sustainability
      course-13.js         # Probate & Estate Investigations, Cold Case & Long-Term Missing
      course-14.js         # Security & Risk Assessment
      licensing.js         # 50 states + D.C. licensing directory
      glossary.js
      resources.js
README.md
```

## Add or edit content

Course content lives in `assets/js/data/course-*.js`. Each file pushes modules onto `window.PI_DATA`:

```js
window.PI_DATA.push({
  id: "my-module",
  title: "My Module",
  icon: "🔎",
  blurb: "Short description for the module card.",
  lessons: [
    {
      id: "my-lesson",
      title: "My Lesson",
      minutes: 15,
      level: "Core",
      objectives: ["What the reader will learn"],
      sections: [
        { type: "p", text: "Paragraph." },
        { type: "h", text: "Heading." },
        { type: "ul", items: ["Point one", "Point two"] },
        { type: "table", head: ["A", "B"], rows: [["1", "2"]] },
        { type: "callout", variant: "legal", title: "Legal note", text: "Callout body." }
      ],
      quiz: [
        { q: "Question?", options: ["A", "B", "C"], answer: 1, explain: "Why B is right." }
      ]
    }
  ]
});
```

Supported section types: `p`, `h`, `h3`, `ul`, `ol`, `checklist`, `table`, `callout` (`variant`: `note`, `tip`, `warning`, `legal`), `quote`, `hr`.

Progress is stored per browser under the key `pi-academy-progress-v1`; use **Reset all progress** on the dashboard to clear it.

## Important note

This is educational content, **not legal advice**, and it does not confer a license or certification. Private investigation is regulated differently in every jurisdiction; verify licensing, recording, privacy and data rules with your local authority and a qualified attorney. Several lessons summarize U.S. federal frameworks (FCRA, DPPA, GLBA, HIPAA, wiretap law); readers elsewhere should map the principles to their own legal regime.

The **Licensing by State** directory was compiled in December 2026 from regulator sources and compliance directories. Entries marked "Cross-checked" were confirmed against official or multiple independent sources; others are directory entries. Statuses can change by legislation or sunset provisions (Colorado's PI licensing program, for example, was repealed in 2022). Always confirm with the official agency before applying, paying, or advertising services.
