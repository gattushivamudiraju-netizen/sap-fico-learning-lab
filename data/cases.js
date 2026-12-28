/* Two end-to-end real-world projects (fictional companies, realistic scope) */
window.CASES = [
{
 id: "impl",
 t: "S/4HANA greenfield implementation",
 co: "Kaveri Foods Pvt Ltd",
 sub: "FMCG snacks and spices · Bengaluru HQ, Hyderabad plant, Chennai depot · SAP S/4HANA on-premise, SAP Activate",
 tabs: [
  ["Overview", [
   {kv: [["Client", "Kaveri Foods Pvt Ltd (fictional), FMCG: packaged snacks, spice blends, exports to the Gulf"], ["Turnover", "About ₹850 crore a year; 3 GST registrations (Karnataka 29, Telangana 36, Tamil Nadu 33)"], ["Legacy", "Tally plus Excel; month-end took 9 working days, bank reconciliation done by hand"], ["Project type", "Greenfield S/4HANA implementation, Finance + Controlling with MM, SD, PP integration"], ["Methodology", "SAP Activate: Prepare → Explore → Realize → Deploy → Run"], ["Timeline", "Kick-off 1 July 2025 · go-live 1 April 2026 (start of FY 2026-27) · hypercare to 31 May 2026"], ["Team", "Client finance key users (6), FICO team of 4 (2 FI, 1 CO, 1 lead), MM, SD, PP, ABAP, Basis"], ["Your role (to practise)", "FICO consultant: GL, AP, AR, AA, Bank, GST/TDS, document splitting, testing, migration, cutover, hypercare"]]},
   {p: "Business goals agreed in the project charter: close books in 5 working days, automate bank reconciliation, product-line and segment P&L, GST e-invoicing on every B2B invoice, and audit-ready fixed asset registers for both Companies Act and Income Tax."},
   {tbl: {h: ["Phase", "Dates", "FICO deliverables"], r: [["Prepare", "Jul 2025", "Project plan, landscape (DEV 100 / QAS 200 / PRD 300), team onboarding, standards"], ["Explore", "Aug–Oct 2025", "18 fit-to-standard workshops, design document (BBP), gap list with 14 RICEFW items, sign-off"], ["Realize", "Nov 2025–Feb 2026", "Configuration in sprints, functional specs, unit tests, 3 mock migrations, SIT cycles 1 and 2"], ["Deploy", "Mar 2026", "UAT with key users, end-user training (62 users), cutover rehearsal, go/no-go"], ["Run", "Apr–May 2026", "Hypercare, first month-end and first quarter-end close support, handover to support team"]]}}
  ]],
  ["Design", [
   {h: "Enterprise structure"},
   {tbl: {h: ["Object", "Value", "Why"], r: [["Company code", "KF01 Kaveri Foods Pvt Ltd, INR", "One legal entity (one PAN)"], ["Chart of accounts", "KFCA, 8-digit", "Room for growth and group mapping"], ["Fiscal year variant", "V3 (Apr–Mar, 4 special periods)", "Indian statutory year"], ["Controlling area", "KF00, INR", "One controlling area for one company code"], ["Plants", "KFH1 Hyderabad (factory), KFC1 Chennai (depot)", "Valuation at plant level"], ["Business places", "2901 Bengaluru, 3601 Hyderabad, 3301 Chennai", "One per GSTIN for GST returns"], ["Profit centres", "PC-SNACK, PC-SPICE, PC-EXPORT, PC-CORP", "Product-line P&L asked by the CFO"], ["Segments", "SEG-DOM, SEG-EXP", "Ind AS 108 segment reporting"], ["Sales organisation", "KFS1 → KF01", "Single sales org, 3 distribution channels"]]}},
   {h: "Key design decisions"},
   {list: ["Document splitting active on profit centre and segment (method 0000000012) so each profit centre gets a full balance sheet, including payables and receivables.", "Leading ledger 0L for Ind AS. Asset area 01 posts real time; area 15 (Income Tax block WDV) does not post and feeds the deferred tax working.", "GST with condition-based procedure TAXINN, three business places, e-invoicing and e-way bills through SAP Document and Reporting Compliance.", "TDS through Extended Withholding Tax with invoice-time and payment-time types for contractors, professionals, rent and purchase of goods.", "Two house banks (HDFC1 for collections, ICICI1 for payments) with MT940 statements and host-to-host payment files from F110.", "Credit management with SAP Credit Management: risk classes A to D and automatic block at sales order.", "Material Ledger with actual costing for spice raw materials, whose prices swing every month.", "Margin Analysis (account-based CO-PA) with characteristics region, channel, brand and customer group.", "Validation: every P&L line needs a cost object; substitution derives the functional area from the cost centre category."]}
  ]],
  ["Configuration", [
   {p: "The configuration workbook you'd maintain on this project. Practise each row on a training system and record the transport number."},
   {tbl: {h: ["Area", "Setting", "T-code", "Value"], r: [
    ["Org", "Company code, company assignment", "OX02, OX16", "KF01 → KAVERI"], ["Org", "Plant to company code", "OX18", "KFH1, KFC1 → KF01"], ["GL", "Chart of accounts and assignment", "OB13, OB62", "KFCA"], ["GL", "Fiscal year variant", "OB37", "V3"], ["GL", "Posting period variant", "OBBO, OBBP", "KF01, two intervals"], ["GL", "Field status variant", "OBC4, OBC5", "KF01 (copy of 0001)"], ["GL", "Number ranges", "FBN1", "01, 14, 15, 18, 19, 49 for 2026"], ["GL", "Tolerance groups", "OBA4, OB57", "Blank ₹10 lakh; FIMG ₹5 crore"], ["GL", "Retained earnings", "OB53", "31000000"], ["GL", "Ledgers and currencies", "FINSC_LEDGER", "0L, currency types 10 and 30"], ["GL", "Document splitting", "IMG: Document Splitting", "Method 0000000012, PRCTR + SEGMENT, zero-balance 19999999"], ["GL", "FSV (Schedule III)", "OB58", "KF01"], ["AP/AR", "Vendor and customer BP groupings", "BUCF, CVI mapping", "Vendor 2xxxxx, customer 1xxxxx"], ["AP/AR", "Payment terms", "OBB8", "N030, N045, Z210 (2% 10 net 30)"], ["AP", "Payment program", "FBZP", "Methods T (NEFT/RTGS) and C (cheque)"], ["AR", "Dunning procedure", "FBMP", "KF01, 4 levels"], ["AA", "Chart of depreciation", "EC08, OAOB", "KFIN copied from 1IN"], ["AA", "Asset classes and account determination", "OAOA, AO90", "8 classes incl. AUC"], ["Bank", "House banks and accounts", "FI12_HBANK / Manage Bank Accounts", "HDFC1, ICICI1"], ["Bank", "Electronic bank statement", "OT83", "MT940 posting rules, algorithms 001 and 011"], ["Tax", "Tax codes and condition records", "FTXP, FV11", "I5, I8, IR, O5, O8, O0"], ["Tax", "Withholding tax", "EWT IMG, OBWW", "Contractor, professional, rent, goods types"], ["CO", "Controlling area and assignment", "OKKP", "KF00"], ["CO", "Cost and profit centre hierarchies", "OKEON, KCH1", "KF-ALL, 86 cost centres; 4 profit centres"], ["CO", "Assessment cycles", "KSU1", "Canteen, IT and admin by headcount"], ["Integration", "MM account determination", "OBYC", "BSX, WRX, GBB-VBR, PRD"], ["Integration", "Revenue account determination", "VKOA", "Domestic and export"], ["Integration", "Asset PO account assignment", "ME21N category A", "Capitalise at goods receipt"]]}}
  ]],
  ["Testing", [
   {p: "System integration test (SIT) scenarios with the expected accounting. Write each as a test script: step, T-code, data, expected result, actual result, pass/fail."},
   {tbl: {h: ["ID", "Scenario", "T-codes", "Expected accounting"], r: [
    ["SIT-01", "Domestic purchase of chilli (intra-state)", "ME21N, MIGO, MIRO, F110", "GR: Dr inventory, Cr GR/IR. MIRO: Dr GR/IR, Dr input CGST/SGST, Cr vendor. F110: Dr vendor, Cr outgoing clearing"], ["SIT-02", "Inter-state purchase of packaging", "ME21N, MIGO, MIRO", "Input IGST; TDS on goods once the vendor passes ₹50 lakh in the year"], ["SIT-03", "Service invoice with TDS", "FB60", "Dr expense + input GST; Cr vendor net of TDS; Cr TDS payable"], ["SIT-04", "Domestic sale with credit check", "VA01, VL02N, VF01", "PGI: Dr COGS, Cr FG. Billing: Dr customer, Cr revenue, Cr output GST; e-invoice IRN"], ["SIT-05", "Export sale under LUT", "VA01, VF01", "No IGST; revenue to export account; customer in USD"], ["SIT-06", "Customer receipt by EBS", "FF_5, FEBAN", "Dr bank, Cr incoming clearing; invoice cleared by algorithm 001"], ["SIT-07", "Asset purchase with PO", "ME21N (A), MIGO, MIRO, AW01N", "Dr asset APC; input GST; planned depreciation in areas 01 and 15"], ["SIT-08", "Monthly depreciation", "AFAB", "Dr depreciation by cost centre, Cr accumulated depreciation"], ["SIT-09", "Document splitting check", "FB60 with 2 profit centres", "Vendor and GST lines split 60:40 to PC-SNACK and PC-SPICE"], ["SIT-10", "Month-end FX valuation", "FAGL_FCV", "Unrealised gain/loss on USD receivables, reversed next day"], ["SIT-11", "Assessment of canteen costs", "KSU5", "Canteen cost centre to zero; receivers by headcount under assessment element"], ["SIT-12", "Period close", "OB52, MMPV, OKP1", "Old period closed for normal users"]]}}
  ]],
  ["Migration & cutover", [
   {tbl: {h: ["Object", "Volume", "Tool", "Reconciliation"], r: [["GL account master", "640", "Migration Cockpit", "Count and attribute check"], ["Cost and profit centres", "86 / 4", "Migration Cockpit", "Hierarchy compared with design"], ["Business partners", "1,950 customers, 1,420 suppliers", "Migration Cockpit (BP)", "GSTIN and PAN format validation"], ["Customer open items", "3,240 items, ₹62.4 crore", "Migration Cockpit", "Equals legacy ageing at 31 Mar 2026"], ["Vendor open items", "1,980 items, ₹41.7 crore", "Migration Cockpit", "Equals legacy creditors list"], ["Fixed assets with values", "2,150 assets", "Migration Cockpit (fixed asset)", "Gross block and accumulated depreciation by class"], ["GL balances", "410 accounts", "Migration Cockpit", "Legacy trial balance = SAP trial balance"], ["Inventory", "4,800 material-plant lines", "MM migration", "Stock value = inventory GL"]]}},
   {p: "Each load posts against migration clearing accounts. After the last load, all migration clearing accounts must be zero; any balance is investigated before go-live."},
   {tbl: {h: ["When", "Cutover activity", "Owner"], r: [["T−10 days", "Freeze master data changes in legacy", "Business"], ["T−5", "Transport all configuration to PRD; open periods 2026/01", "Basis + FICO"], ["T−3", "Load masters: GL, cost/profit centres, BP, banks", "FICO"], ["T−1 (31 Mar)", "Legacy year-end close; extract balances and open items", "Business"], ["T (1 Apr)", "Load assets, open items, GL balances, inventory; reconcile", "FICO + MM"], ["T+1", "Go/no-go sign-off by CFO; users start posting", "Steering committee"], ["T+2 onward", "Hypercare war room", "All"]]}}
  ]],
  ["Hypercare", [
   {p: "Realistic issues from the first weeks after go-live and how they're fixed."},
   {tbl: {h: ["Issue", "Root cause", "Fix"], r: [["Billing documents not passed to accounting", "New material group missing in VKOA", "Added VKOA entry via transport; released from VFX3"], ["F110 skipped 40 vendors", "Bank details missing after BP migration", "Corrected BP bank data; ran a new proposal"], ["Expense posting error: profit centre missing", "Cost centres created without profit centre", "Maintained profit centre in KS02; set it as required"], ["EBS left 30% of lines unmatched", "Bank narration had invoice numbers in a different position", "Added a search string to extract the invoice number"], ["GSTR-1 short by 12 invoices", "Credit notes posted without the original invoice reference", "Corrected references; added a validation rule"], ["Depreciation not posted for 60 assets", "Cost centres locked for the new year", "Unlocked; AFAB repeat run"], ["Users couldn't post into March after go-live", "Posting period variant closed the old year for everyone", "Interval 1 for closing team with authorisation group"], ["Tolerance error on large payments", "Users left in blank tolerance group", "Assigned treasury users to FIMG in OB57"]]}},
   {h: "Outcomes the client measured (case targets)"},
   {list: ["Month-end close from 9 days to 5 days by the third close", "About 85% of bank statement lines cleared automatically", "Product-line and segment P&L available on day 5", "All B2B invoices with e-invoice IRN from day one"]}
  ]]
 ],
 tasks: [
  ["Explore", "Write a one-page design document for enterprise structure and the reasons", "Design note with the table above in your own words"],
  ["Explore", "List 10 gaps and classify them as RICEFW", "Gap list"],
  ["Realize", "Configure company code KF01 end to end on a training system", "Config workbook with transport numbers"],
  ["Realize", "Configure document splitting and test SIT-09", "Screenshots of split document"],
  ["Realize", "Set up GST tax codes and post SIT-01 and SIT-04", "Two test scripts with document numbers"],
  ["Realize", "Set up EWT and post SIT-03", "Test script"],
  ["Realize", "Configure FBZP and run F110", "Payment proposal and payment document"],
  ["Realize", "Configure EBS posting rules and import a sample MT940", "Cleared items list"],
  ["Realize", "Create asset classes, buy an asset by PO, run AFAB", "Asset Explorer screenshot"],
  ["Realize", "Create an assessment cycle and run it", "Cost centre report before/after"],
  ["Deploy", "Prepare a migration template for customer open items and reconcile it", "Reconciliation sheet"],
  ["Deploy", "Write the cutover plan for FICO", "Cutover checklist"],
  ["Run", "Solve three hypercare issues and write root-cause notes", "Issue log"],
  ["Run", "Run a full month-end close using the checklist", "Close calendar with times"]
 ],
 resume: [
  "Implemented SAP S/4HANA Finance for an FMCG company (practice project): enterprise structure, GL, AP, AR, Asset Accounting and Bank Accounting for company code KF01.",
  "Configured document splitting by profit centre and segment to produce product-line balance sheets and segment reporting.",
  "Set up GST with condition-based tax (TAXINN) for three state registrations and TDS with Extended Withholding Tax.",
  "Configured the automatic payment program (FBZP/F110) and electronic bank statement (OT83, MT940) with posting rules and interpretation algorithms.",
  "Wrote and executed 12 integration test scenarios across P2P, O2C, asset and closing processes.",
  "Planned and reconciled data migration of open items, fixed assets and GL balances using the S/4HANA Migration Cockpit."
 ],
 star: [
  {q: "Tell me about a design decision you made.", a: "Situation: the CFO wanted a full P&L and balance sheet by product line. Task: design it without separate company codes. Action: I proposed profit centres per product line with document splitting on profit centre and segment, tested it with SIT-09 where a vendor invoice for two product lines split 60:40. Result: each profit centre has its own payables and receivables, and segment reporting comes from the same data."},
  {q: "How did you handle data migration?", a: "I loaded masters first, then assets with accumulated depreciation, then customer and vendor open items individually so clearing and ageing keep working, and finally GL balances, all against migration clearing accounts. Every load was reconciled to the legacy trial balance and ageing, and the migration clearing accounts ended at zero before go-live."},
  {q: "Describe a go-live issue.", a: "On day two, 40 vendors were missing from the payment proposal. The F110 exception log showed missing bank details: bank data hadn't come across in the BP migration for one vendor group. I corrected the BP records with a mass update, re-ran the proposal and added a bank-data check to the migration validation list."}
 ]
},
{
 id: "ams",
 t: "S/4HANA support and rollout (AMS)",
 co: "Sahyadri Auto Components Ltd",
 sub: "Automotive parts · Pune HQ and plant, new Chennai plant · Application management support with change requests",
 tabs: [
  ["Overview", [
   {kv: [["Client", "Sahyadri Auto Components Ltd (fictional), brake and clutch parts for car makers"], ["System", "SAP S/4HANA live since 2023; company code SA01; 2 plants plus a new Chennai plant rolled out during support"], ["Project type", "Application management support (AMS) plus change requests"], ["Support model", "L1 key users → L2 functional consultants (you) → L3 developers/Basis; ServiceNow-style ticket tool"], ["Your role (to practise)", "L2 FICO support consultant: incidents, service requests, change requests, month-end support, user training"], ["Volume", "About 70 FICO tickets a month"]]},
   {tbl: {h: ["Priority", "Meaning", "Response", "Resolution"], r: [["P1", "Business stopped (no payments, no billing)", "30 minutes", "4 hours"], ["P2", "Major function impaired, workaround hard", "2 hours", "1 business day"], ["P3", "Single user or minor issue", "8 hours", "3 business days"], ["P4", "Question or service request", "1 business day", "5 business days"]]}}
  ]],
  ["Ticket log", [
   {p: "Sample incidents in the order they'd typically arrive. Try to diagnose each before reading the fix."},
   {tbl: {h: ["Ticket", "Prio", "Issue", "Root cause", "Resolution"], r: [
    ["INC-1012", "P2", "Posting period 012 2026 not open", "Closing team not in interval 1 group", "Added users to authorisation group; no period reopened for all"],
    ["INC-1019", "P1", "Payment run file rejected by bank", "Beneficiary IFSC wrong after vendor bank change", "Corrected BP bank data with approval; regenerated DME"],
    ["INC-1023", "P3", "Cost centre required error for a GL", "Account created with field status group G004 by mistake", "Changed field status group in FS00 after checking postings"],
    ["INC-1031", "P2", "Billing blocked in VFX3", "New export customer group missing in VKOA", "Configured VKOA; released billing"],
    ["INC-1040", "P3", "TDS not deducted on consultant invoice", "WHT type missing in vendor BP", "Updated BP; posted TDS adjustment before challan"],
    ["INC-1046", "P2", "AFAB error for 12 assets", "Assets assigned to a closed cost centre", "Moved assets to valid cost centre; repeat run"],
    ["INC-1052", "P3", "Customer payment can't be cleared", "Difference over tolerance", "Posted residual with reason code after AR approval"],
    ["INC-1058", "P2", "GR/IR balances growing", "Invoices posted to wrong PO lines", "Reversed with MR8M, reposted, cleared with F.13"],
    ["INC-1064", "P3", "Duplicate invoice posted", "Double-invoice check off for the vendor", "Reversed duplicate; switched check on"],
    ["INC-1071", "P1", "No user can post on 1 April", "Number ranges for 2026 missing", "Created ranges with FBN1/OBH2; added to year-end checklist"],
    ["INC-1077", "P3", "FX valuation posted twice", "Run repeated without reversal setting", "Reversed second run; corrected run parameters"],
    ["INC-1083", "P3", "Ageing report shows wrong buckets", "Users ran it on posting date not net due date", "Trained users; saved a correct variant"]]}}
  ]],
  ["Change requests", [
   {tbl: {h: ["CR", "Change", "What you configure", "Testing"], r: [
    ["CR-201", "Roll out Chennai plant SAC3 (new GSTIN 33)", "Plant to company code (OX18), valuation, business place 3301, GST condition records, cost and profit centres, OBYC check, house bank for local payments", "Purchase, production, sale and payment from the new plant; GSTR-1 by business place"],
    ["CR-214", "GST rate changes from 22 Sept 2025", "New condition records in FV11 with validity dates for affected HSN codes; old records end-dated", "Invoices before and after the date pick the right rate"],
    ["CR-226", "TDS under the Income-tax Act, 2025 (from 1 Apr 2026)", "Update official section codes and descriptions for reports and returns; rates kept where unchanged", "Invoice, challan and certificate run for April 2026"],
    ["CR-231", "New house bank for collections", "House bank, bank accounts, GL accounts, EBS posting rules and transaction type", "Import sample statement; automatic clearing rate"],
    ["CR-240", "Parked invoice approval", "Workflow for parked supplier invoices above ₹5 lakh", "Park, approve, post; rejection path"]]}}
  ]],
  ["Month-end", [
   {tbl: {h: ["Day", "Task", "T-code", "Who"], r: [["−2", "Remind users of cut-off; check open parked items", "FBV0", "You"], ["0", "MMPV; open next FI period for all, keep old for closers", "MMPV, OB52", "You"], ["1", "Accruals and recurring entries", "FBS1, F.14", "GL team, you support"], ["1", "GR/IR analysis and clearing", "F.13, MR11", "AP + you"], ["2", "Depreciation run", "AFAB", "You"], ["2", "Foreign currency valuation", "FAGL_FCV", "You"], ["3", "Settlements and allocations", "KO88, KSU5", "CO"], ["3", "GR/IR regrouping", "FAGL_GRIR", "You"], ["4", "Reconciliations and review", "FAGLL03, F.03", "GL team"], ["5", "Close old period; statements to CFO", "OB52, Fiori", "You + controller"]]}}
  ]]
 ],
 tasks: [
  ["Incidents", "Reproduce INC-1012 on a training system and fix it the right way", "Before/after screenshots"],
  ["Incidents", "Reproduce INC-1031 (VKOA) and release the billing", "Ticket note with root cause"],
  ["Incidents", "Reproduce INC-1071 (number ranges) and fix it", "Ticket note"],
  ["Incidents", "Write a root-cause note for INC-1058 (GR/IR)", "One-page note"],
  ["Changes", "Write a functional spec for CR-201 Chennai plant rollout", "FS document"],
  ["Changes", "Configure CR-214 rate change with validity dates and test both sides of the date", "Test script"],
  ["Changes", "Configure a new house bank and EBS for CR-231", "Config log"],
  ["Month-end", "Run the full month-end calendar and time each step", "Close calendar with times"],
  ["Reporting", "Save report variants for ageing, trial balance and cost centre variance", "Variant list"],
  ["Training", "Prepare a 10-slide user guide for F110 for the AP team", "User guide"]
 ],
 resume: [
  "Provided L2 SAP S/4HANA FICO support (practice project) across GL, AP, AR, AA and Bank: about 70 tickets a month in a simulated AMS set-up, within SLA.",
  "Diagnosed and resolved common production issues: period control, VKOA revenue determination, withholding tax, depreciation runs, GR/IR clearing and number ranges.",
  "Delivered change requests: plant rollout with a new GST registration, GST rate changes with dated condition records, and TDS updates for the Income-tax Act, 2025.",
  "Supported month-end close: MMPV, AFAB, FAGL_FCV, GR/IR regrouping, settlements and period close, with a timed close calendar.",
  "Wrote functional specifications and test scripts, and prepared end-user guides for the payment run."
 ],
 star: [
  {q: "Tell me about a P1 ticket you handled.", a: "Situation: on 1 April no one could post in SAP. Task: restore posting fast. Action: the error said there was no number range for fiscal year 2026; I created the ranges by copying the previous year with OBH2, tested a posting, and informed users. Result: posting resumed within the hour, and I added number ranges to the year-end checklist so it can't happen again."},
  {q: "How do you handle a change request?", a: "I understand the requirement with the business, write a functional spec, configure in development, unit test, move it to quality for user testing, get sign-off and schedule the transport to production. For the GST rate change, I created new condition records with validity from 22 September and tested invoices on both sides of the date."},
  {q: "How do you prioritise tickets?", a: "By business impact and SLA: P1 issues like a stopped payment run or billing come first, then P2. I tell users the status and expected time, and I log the root cause so repeat issues get a permanent fix."}
 ]
}
];
