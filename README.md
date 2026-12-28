# SAP FICO learning lab

An interactive, mobile-friendly course for learning SAP FICO with practical, real-world examples. Everything runs in the browser: no installs, no sign-in, no server.

## What's inside

- **180 lessons in 12 parts**: accounting fundamentals, enterprise structure, General Ledger, Accounts Payable, Accounts Receivable, Asset Accounting, Bank Accounting, GST & TDS, Controlling, integration (P2P, O2C, R2R), S/4HANA advanced topics, and practical & interview preparation.
- Every lesson ends with a **Practice this** section: step-by-step exercises in the app and on an SAP training system, what you should see, a self-check, and (where the lesson has a journal entry) a button that loads it into the posting simulator. Each part also has a practice lab.
- Each lesson has a plain explanation, an example at a fictional Indian company (Navya Appliances Pvt Ltd, Hyderabad, company code NA01, fiscal year April–March), T-codes, Fiori apps, configuration paths, journal entries and ECC vs S/4HANA notes.
- **Posting simulator**: post documents with posting keys and SAP-style checks (balance, recon accounts, cost centres, document types, open periods), reverse them, and see ledgers, trial balance, P&L and balance sheet update.
- **Practice tools**: GST calculator with ITC set-off, TDS calculator, depreciation (Companies Act vs Income Tax), bank reconciliation, automatic payment program (F110), ageing & dunning, cost allocation (distribution vs assessment), and step-by-step P2P / O2C / R2R flows.
- **End-to-end project**: set up the company code and run it through a month and year end.
- **Two real-world projects**: an S/4HANA greenfield implementation (design, configuration workbook, test scenarios, migration, cutover, hypercare) and an S/4HANA support engagement (ticket log, change requests, month-end), each with practice deliverables, honest resume bullets and interview stories.
- **Interview prep**: quizzes for every part, 80+ questions with model answers, a timed mock interview, real-time support scenarios, an error guide, resume guidance and a T-code cheat sheet with flashcards and an SAP tables reference.
- Progress is saved in your own browser (localStorage).

## Run it

Open `index.html` in a browser, or enable GitHub Pages for this repository (Settings → Pages → Deploy from branch → `main` / root) and use the Pages link.

## Notes

- All companies, people and numbers are fictional and for learning only.
- Tax content reflects GST rates after 22 Sept 2025 and TDS rates for FY 2026-27 (Income-tax Act, 2025). Laws change: check current rules before using any figure in real work.
- SAP, S/4HANA and Fiori are trademarks of SAP SE. This project is an independent study aid and is not affiliated with SAP.

## Structure

```
index.html      layout and styles
app.js          app logic, simulators and screens
data/p1–p12.js  lessons for each part
data/quiz.js    quizzes
data/interview.js  interview bank, scenarios, error guide
data/extra.js   chart of accounts, presets, flows, project steps, resume tips
data/cases.js   two real-world projects
data/more.js    added lessons, SAP tables reference, extra quiz and interview questions
data/practice.js  step-by-step practice per lesson and practice labs per part
```
