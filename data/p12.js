/* Part 12: Practical & interview preparation */
(window.P = window.P || []).push({
  n: 12, id: "practical", t: "Practical & interview preparation",
  d: "Run a full FICO project end to end, then prepare to win the interview.",
  go: ["project", "interview", "mock"],
  L: [
    { t: "SAP FICO end-to-end project",
      b: ["A real SAP project moves through phases. SAP Activate (the current methodology) uses Discover, Prepare, Explore, Realize, Deploy and Run. Older projects used ASAP: Project preparation, Business blueprint, Realization, Final preparation, Go-live & support.",
          "As a FICO consultant you run fit-to-standard workshops, document the design (BBP/design document), configure, write functional specs for gaps (reports, interfaces, enhancements, forms), test (unit, integration, UAT), migrate data, train users, and support hypercare."],
      tbl: { h: ["Phase (Activate)", "FICO deliverables"], r: [["Prepare", "Project plan, landscape, team onboarding"], ["Explore", "Fit-to-standard workshops, design document, gap list"], ["Realize", "Configuration, FS for RICEFW, unit & integration tests, migration mock loads"], ["Deploy", "UAT sign-off, cutover, end-user training, go-live"], ["Run", "Hypercare, tickets, month-end support, improvements"]] },
      ex: "This app's project tab walks you through Navya Appliances' implementation: 24 practical steps from company code to year-end, each with the T-code, values to enter and the expected result.",
      go: "project" },

    { t: "Company code configuration",
      b: ["Configure the enterprise structure in this order so each step has what it needs. Use your own sample values and keep a configuration log (step, T-code, values, transport number); interviewers often ask you to walk through it."],
      tbl: { h: ["#", "Step", "T-code", "Navya value"], r: [["1", "Define company", "OX15", "NAVYA"], ["2", "Define company code", "OX02", "NA01, INR, IN"], ["3", "Assign company code to company", "OX16", "NA01 → NAVYA"], ["4", "Chart of accounts", "OB13 / OB62", "NACA"], ["5", "Fiscal year variant", "OB37", "V3"], ["6", "Posting period variant & open periods", "OBBO, OBBP, OB52", "NA01"], ["7", "Field status variant", "OBC4, OBC5", "NA01 (copy of 0001)"], ["8", "Document number ranges", "FBN1", "01, 14, 15, 18, 19"], ["9", "Tolerance groups", "OBA4, OB57", "blank, FIMG"], ["10", "Global parameters", "OBY6", "VAT reg no, negative postings"], ["11", "Controlling area & assignment", "OKKP", "NA00"], ["12", "Retained earnings", "OB53", "110000"]] },
      go: "project" },

    { t: "GL creation & posting",
      b: ["Create account groups (OBD4), then GL accounts in FS00 using the right account type and field status group, then test postings with FB50 and check the result in FAGLL03 and FS10N. Practise the classic cases: expense with cost centre, bank receipt, accrual with reversal, reversal of a wrong entry."],
      k: ["Create: 200000 Bank (G005), 450000 Electricity (Primary costs, G004), 197000 Accrued expenses (OIM)", "Post: FB50 electricity ₹42,000 to NA-MAINT", "Check: FS10N period 01 balance", "Reverse: FB08 reason 01"],
      go: "sim" },

    { t: "Vendor invoice & payment",
      b: ["Practise the full AP cycle: create the vendor (BP role FLVN00), post a non-PO invoice with GST and TDS (FB60), view it in FBL1N, run F110 or post F-53, and check that the item is cleared and TDS is open for challan."],
      tbl: { h: ["Step", "T-code", "Check"], r: [["Vendor BP", "BP", "Recon 160000, terms Z001, WHT type"], ["Invoice", "FB60", "Vendor ₹1,08,000, TDS ₹10,000, GST ₹18,000"], ["Line items", "FBL1N", "Open item due on net due date"], ["Payment", "F110 / F-53", "Cleared, bank clearing credited"], ["TDS challan", "J1INCHLN", "TDS item cleared"]] },
      go: "app" },

    { t: "Customer invoice & receipt",
      b: ["Practise AR: customer BP, FB70 invoice (or VF01 via SD), F-28 receipt with a small difference within tolerance, a partial payment, and the ageing report."],
      k: ["Invoice ₹23,60,000 with IGST", "Receipt ₹23,59,900: within tolerance, ₹100 to payment difference", "Partial ₹10,00,000 against another invoice: item stays open", "S_ALR_87012168 ageing"],
      go: "aging" },

    { t: "Asset creation & depreciation",
      b: ["Create the asset (AS01) in the right class, acquire it (F-90 or PO with account assignment A), check planned depreciation in AW01N, run AFAB in test then update mode, and retire or sell it to see gain/loss postings."],
      k: ["Asset 200015-0 CNC machine ₹24,60,000", "AW01N: area 01 vs area 15 values", "AFAB period by period", "F-92 sale: gain or loss"],
      go: "dep" },

    { t: "GST & TDS transactions",
      b: ["Post one intra-state purchase (CGST+SGST), one inter-state purchase (IGST), an intra-state and an inter-state sale, a credit note, a reverse charge service, and a TDS-liable invoice. Then reconcile input/output GST accounts and run a TDS challan."],
      k: ["Use the GST calculator to check every amount before posting", "Watch the TDS base: excludes GST when shown separately", "Month-end: set off input against output, pay balance"],
      go: "gst" },

    { t: "Bank reconciliation",
      b: ["Upload or enter a bank statement (FF_5 or FF67), let it clear the incoming and outgoing clearing accounts, post bank charges and interest from the statement, and investigate what is left. Prepare the BRS from the open items."],
      go: "brs" },

    { t: "Month-end closing",
      b: ["Run a complete month-end on sample data with a checklist, owners and timings. Know why each step comes where it does: depreciation before allocation (so service cost centres carry depreciation), allocation before settlement, valuation before statements."],
      go: "project" },

    { t: "Year-end closing",
      b: ["Practise opening the new year: number ranges, periods, FAGLGVTR, F.07, AJAB, and audit postings in special periods. Check that P&L accounts start at zero and retained earnings changed by the profit."],
      go: "project" },

    { t: "Real-time scenarios",
      b: ["Support projects are mostly tickets. The 'Scenarios' tab in this app has realistic problems with how a consultant diagnoses and fixes them, and the 'Error doctor' lists common FICO error messages with causes and fixes."],
      go: "scen" },

    { t: "SAP FICO interview questions",
      b: ["Answer with structure: definition in one line, how SAP does it (T-code, config), a real example with numbers, and one S/4HANA difference. Interviewers probe what you claim on your resume, so be ready to explain every T-code you list.",
          "This app has a large question bank with model answers, filtered by part, plus a mock interview mode."],
      k: ["Use the STAR format for project questions: Situation, Task, Action, Result", "Say 'I haven't configured that, but I know it works like…' rather than bluffing", "Bring one strong month-end or integration story"],
      go: "interview" },

    { t: "Resume preparation",
      b: ["A FICO resume should show modules, process areas, implementation vs support experience, S/4HANA exposure, and measurable outcomes. Freshers and career changers should show their accounting base and hands-on practice clearly and honestly, without inventing project experience.",
          "The Resume tab in this app has a structure, strong verbs, bullet patterns to adapt to your real experience, and red flags to avoid."],
      go: "resume" },

    { t: "Mock interviews",
      b: ["Practise speaking answers out loud under time pressure. The mock interview mode picks questions across parts, times you, reveals the model answer, and lets you rate yourself. Repeat weak areas until your answers are crisp in under two minutes."],
      go: "mock" }
  ]
});
