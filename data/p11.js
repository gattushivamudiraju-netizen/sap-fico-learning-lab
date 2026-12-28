/* Part 11: SAP S/4HANA advanced topics */
(window.P = window.P || []).push({
  n: 11, id: "s4", t: "SAP S/4HANA advanced topics",
  d: "Universal Journal, new architecture, parallel accounting, migration and closing in S/4HANA.",
  go: ["project"],
  L: [
    { t: "Universal Journal (ACDOCA)",
      b: ["ACDOCA is the single line-item table for accounting in S/4HANA. Every FI, CO, AA, Material Ledger and Margin Analysis posting writes one row per line, with all dimensions: ledger, company code, account, amounts in up to 10 currencies, profit centre, cost centre, segment, functional area, order, WBS, asset, material, customer, supplier, and market segment characteristics.",
          "Classic tables (BSEG remains for the FI entry view; BSIS, BSAS, BSID, BSAD, BSIK, BSAK, GLT0, FAGLFLEXT, COEP, ANEP…) are either gone or replaced by compatibility CDS views, so old custom reports keep working."],
      tbl: { h: ["Field", "Meaning"], r: [["RLDNR", "Ledger (0L, 2L…)"], ["RBUKRS", "Company code"], ["GJAHR / BELNR / DOCLN", "Fiscal year / document / line"], ["RACCT", "GL account"], ["HSL / KSL / TSL", "Company code / group / transaction currency amount"], ["PRCTR / RCNTR / SEGMENT", "Profit centre / cost centre / segment"], ["RFAREA", "Functional area"], ["MATNR / KUNNR / LIFNR", "Material / customer / supplier"]] },
      k: ["Single source of truth: no FI-CO reconciliation", "Real-time reporting on line items, no totals tables", "Extension ledgers add adjustment postings without copying all data"],
      ex: "One Navya billing line in ACDOCA carries account 800000, profit centre PC-KITCHEN, segment SEG-CONS, customer C1001, material MG-750, region KA and distribution channel 10, so FI, profit centre and margin reports all read the same row." },

    { t: "Business Partner approach",
      b: ["S/4HANA makes BP the only way to maintain customers and suppliers. Before converting from ECC, every customer and vendor must be converted to BP through Customer-Vendor Integration (CVI), with number range and grouping mapping decided in advance.",
          "Benefits: one address and bank record, time-dependent data, multiple roles, and a modern API for integration."],
      tc: [["BP", "Maintain BP"], ["CVI_COCKPIT", "CVI conversion guide"], ["MDS_LOAD_COCKPIT", "Mass synchronisation"], ["MDS_PPO2", "Post-processing of synchronisation errors"]],
      k: ["Decide: same numbers for BP and customer/vendor (common) or different", "Clean data before conversion: duplicates, missing tax numbers, blocked masters", "Contact persons become BP relationships"] },

    { t: "New Asset Accounting",
      b: ["New AA is mandatory in S/4HANA. Each depreciation area posts in real time to the ledger of its accounting principle; there is no periodic APC posting program (RAPERB2000) and no delta depreciation areas for parallel ledgers.",
          "Integrated acquisitions post the asset in all areas through a technical clearing account; asset values sit in ACDOCA with a statistical subledger table for detail."],
      k: ["Ledger approach recommended for parallel valuation", "Technical clearing account for integrated asset acquisition", "AJRW not needed; FAGLGVTR carries forward assets", "Legacy data transfer uses the migration cockpit or ABLDT/AS91-equivalent apps"],
      ex: "Navya's area 01 (Ind AS) posts to ledger 0L and area 32 (parent's IFRS group view) posts to non-leading ledger 2L, both in real time at acquisition." },

    { t: "Fiori applications",
      b: ["SAP Fiori is the role-based, browser and mobile UI for S/4HANA. Users launch apps as tiles from the Fiori launchpad. App types: transactional (create and post, e.g. Post General Journal Entries), analytical (KPIs and drill-down, e.g. Trial Balance), and fact sheets (360° view of an object).",
          "The Fiori Apps Reference Library lists every app with its ID, roles, and technical requirements."],
      tbl: { h: ["Classic T-code", "Fiori app"], r: [["FB50", "Post General Journal Entries"], ["FB03", "Manage Journal Entries"], ["FBL3N", "Display Line Items in General Ledger"], ["F110", "Manage Automatic Payments"], ["FBL1N", "Manage Supplier Line Items"], ["FBL5N", "Manage Customer Line Items"], ["AS01", "Manage Fixed Assets"], ["OB52", "Manage Posting Periods"], ["FF67/FEBAN", "Manage Bank Statements"]] },
      k: ["Roles (catalogs, groups/spaces) decide which tiles a user sees", "Many GUI T-codes are also available as tiles in the launchpad"] },

    { t: "Embedded analytics",
      b: ["Embedded analytics lets users report on live transactional data inside S/4HANA. It is built on Core Data Services (CDS) views: interface views, consumption views and analytical queries. Users consume them via Fiori analytical apps, Query Browser, Analysis for Office, or embedded SAP Analytics Cloud stories.",
          "Key-users can build their own reports with Custom Analytical Queries and Custom CDS Views without ABAP."],
      fi: ["Query Browser", "Custom Analytical Queries", "Custom CDS Views", "Trial Balance", "Financial Statement"],
      ex: "Navya's CFO uses a Fiori KPI tile 'DSO by region' that reads ACDOCA live; clicking it drills into overdue items by customer." },

    { t: "Document splitting",
      b: ["Document splitting splits lines that lack a characteristic (vendor, tax, bank) by the characteristics of the lines that have it (profit centre, segment, business area), so each characteristic gets a balanced document and a full balance sheet.",
          "Configuration: activate splitting, choose the splitting method (standard 0000000012), classify document types to business transactions/variants, assign item categories to GL accounts, define splitting characteristics with zero-balance and mandatory flags, and set a zero-balance clearing account."],
      cfg: "SPRO → Financial Accounting → General Ledger Accounting → Business Transactions → Document Splitting",
      tbl: { h: ["Line", "Before split", "After split PC-KITCHEN", "After split PC-WATER"], r: [["Expense", "60,000 Dr (KITCHEN) + 40,000 Dr (WATER)", "60,000 Dr", "40,000 Dr"], ["Input GST", "18,000 Dr (no PC)", "10,800 Dr", "7,200 Dr"], ["Vendor", "1,18,000 Cr (no PC)", "70,800 Cr", "47,200 Cr"]] },
      k: ["Passive split: payments and clearings inherit the split from the invoice", "Zero-balance clearing makes each characteristic balance per document", "Activating splitting in a live system is a project (subsequent implementation of document splitting)"],
      ex: "A Navya maintenance invoice for both product lines splits the vendor and GST lines 60:40 so each profit centre shows its own payable." },

    { t: "Parallel accounting",
      b: ["Parallel accounting keeps books under more than one set of rules: Ind AS for statutory accounts, IFRS for a foreign parent, local tax rules. SAP offers the ledger approach (separate ledgers per principle; postings tagged with ledger groups) and the accounts approach (one ledger, parallel GL accounts per principle).",
          "S/4HANA favours the ledger approach and supports extension ledgers for adjustments."],
      k: ["Ledger approach: cleaner reports, same account numbers in every ledger", "Accounts approach: simpler set-up but more accounts and harder reports", "Ledger-specific postings: FB50L, ledger groups in ACDOCA (RLDNR)"],
      ex: "Navya's leading ledger 0L follows Ind AS; non-leading ledger 2L follows IFRS for its UAE parent. A provision that differs between the two posts only to its ledger." },

    { t: "Ledger configuration",
      b: ["Ledgers are defined in FINSC_LEDGER: one leading ledger (0L), standard non-leading ledgers, and extension ledgers. Each ledger gets an accounting principle, currency types per company code, fiscal year variant and posting period variant.",
          "Ledger groups bundle ledgers for postings that should hit several at once."],
      cfg: "SPRO → Financial Accounting → Financial Accounting Global Settings → Ledgers → Ledger → Define Settings for Ledgers and Currency Types",
      tc: [["FINSC_LEDGER", "Define ledgers and currency types"], ["FINSC_ACC_PRINCIPLE", "Accounting principles"]],
      tbl: { h: ["Currency type", "Meaning"], r: [["00", "Document (transaction) currency"], ["10", "Company code currency"], ["20", "Controlling area currency"], ["30", "Group currency"], ["40/50", "Hard / index-based currency"]] } },

    { t: "Material Ledger",
      b: ["Material Ledger (ML) is mandatory in S/4HANA for inventory valuation. It records material values in up to three currencies/valuations and keeps price history. Actual costing (optional) revalues inventory and COGS at period-end to actual cost through the closing cockpit (CKMLCP).",
          "This is useful where standard costs drift from actuals, such as copper-heavy products with volatile metal prices."],
      tc: [["CKM3", "Material price analysis"], ["CKMLCP", "Actual costing cockpit"], ["CKMLQS", "Valuated quantity structure"]],
      ex: "Copper prices rose 8% in Q2. With actual costing active, Navya revalues closing stock and COGS so June's margin reflects the real metal cost." },

    { t: "Migration Cockpit",
      b: ["The SAP S/4HANA Migration Cockpit (Fiori app 'Migrate Your Data', older LTMC) loads data for new implementations (greenfield) using predefined migration objects: GL balances, open items AR/AP, fixed assets with values, banks, cost centres, BP, materials, and more.",
          "You can load from files (Excel/XML templates) or staging tables; the object modeler (LTMOM) adjusts mappings."],
      fi: ["Migrate Your Data – Migration Cockpit"],
      tc: [["LTMC", "Migration cockpit (older releases)"], ["LTMOM", "Migration object modeler"]],
      tbl: { h: ["Approach", "What it means"], r: [["Greenfield", "New implementation; migrate master data, balances and open items"], ["Brownfield", "System conversion of ECC to S/4 keeping history (SUM, readiness check)"], ["Selective (bluefield)", "Move chosen company codes/years via specialist tools"]] } },

    { t: "Data migration",
      b: ["Finance data migration needs a cutover plan and reconciliations at each step. Typical order: org structure and config → GL master → cost/profit centres → BP (customers, vendors) → banks → assets (with values) → GL balances → AR/AP open items → inventory → validation.",
          "Use migration clearing (offset) accounts for each load so the sum of loads nets to zero once all pieces are in."],
      je: [["D", "C1001 open invoice (migrated; recon 140000 updates automatically)", 2360000, "01"], ["C", "199900 Migration clearing", 2360000, "50"]],
      k: ["Load open items individually (for clearing, ageing, dunning)", "Recon accounts get their balance from open item loads, not GL loads; every other load posts its offset to the same migration clearing account", "Sign-off: legacy trial balance = SAP trial balance after migration", "Zero balance on all migration clearing accounts at the end"],
      ex: "Navya goes live on 1 Apr 2027. Cutover weekend: assets with accumulated depreciation as of 31 Mar 2027, 2,310 customer open items, 1,140 vendor open items, GL balances; migration clearing accounts end at zero." },

    { t: "Month-end closing",
      b: ["Month-end close turns a month of postings into reliable numbers. It follows a fixed calendar with owners and dependencies: logistics cut-off first, then accounting adjustments, then CO allocations, then reconciliation and reporting.",
          "S/4HANA supports this with SAP S/4HANA Financial Closing cockpit (formerly Advanced Financial Closing) or the classic Schedule Manager (SCMA)."],
      tbl: { h: ["Order", "Task", "T-code"], r: [["1", "Open next period; close MM period", "OB52, MMPV"], ["2", "Post accruals, provisions, recurring entries", "FBS1, F.14"], ["3", "GR/IR clearing and analysis", "F.13, MR11"], ["4", "Depreciation run", "AFAB"], ["5", "Foreign currency valuation", "FAGL_FCV"], ["6", "Overhead, WIP, variances, settlement", "KGI2, KKAO, KKS1, CO88"], ["7", "Cost centre allocations", "KSV5, KSU5"], ["8", "GR/IR regrouping, reclassification of payables/receivables", "FAGL_GRIR, FAGLF101"], ["9", "Reconciliation (subledger, bank, intercompany)", "FAGLL03, FBICR3"], ["10", "Close FI/CO periods, report", "OB52, OKP1, Fiori statements"]] },
      go: "project" },

    { t: "Year-end closing",
      b: ["Year-end adds statutory steps to the month-end list: physical verification of assets and inventory, provisions and ECL review, deferred tax, final valuation, special period adjustments (13–16), audit adjustments, balance carry-forward, and new-year preparations.",
          "In India the year ends 31 March, statutory audit follows, and AGM approval follows within six months."],
      tbl: { h: ["Task", "T-code"], r: [["Open new fiscal year periods; create number ranges", "OB52, FBN1/OBH2"], ["Year-end FX valuation", "FAGL_FCV"], ["Regroup receivables/payables (current vs non-current)", "FAGLF101"], ["Asset year-end closing", "AJAB (AJRW only in ECC)"], ["Carry forward GL balances", "FAGLGVTR"], ["Carry forward AR/AP balances", "F.07"], ["Special period postings (audit)", "FB50 with period 13–16"], ["Close old year", "OB52, AJAB"]] },
      ex: "Navya: physical stock count 28–30 Mar, AFAB for March, FAGL_FCV at 31 Mar rates, audit adjustments in period 13 in May, FAGLGVTR into 2027, AJAB once the auditor signs." },

    { t: "Financial reporting",
      b: ["Financial reporting delivers statutory statements (balance sheet, P&L, cash flow and notes in Schedule III Division II format for Ind AS companies), management reports and group consolidation.",
          "SAP tools: FSV-based reports, Fiori Financial Statement and Trial Balance apps, embedded analytics, SAP S/4HANA Finance for group reporting (consolidation), and Disclosure Management in SAP Analytics Cloud."],
      tc: [["F.01 / S_ALR_87012284", "Financial statements"], ["S_ALR_87012277", "Trial balance"], ["FAGLB03", "Balances"]],
      fi: ["Financial Statement", "Trial Balance", "Balance Sheet/Income Statement", "Group Reports (Group Reporting)"],
      ex: "Navya produces Schedule III statements from FSV NA01 in the Fiori Financial Statement app, exports to Excel for the auditors, and uploads into the group's consolidation." }
  ]
});
