/* Content review additions: lessons appended to parts (existing lesson numbers unchanged), tables reference, extra quiz and interview questions */
(function () {
  const part = n => (window.P || []).find(p => p.n === n);
  const add = (n, arr) => { const p = part(n); if (p) p.L.push(...arr); };

  add(3, [
    { t: "Validations and substitutions",
      b: ["Validations check a document against your own rules before it posts and stop it (error) or warn (warning). Substitutions fill or change field values automatically. Both use Boolean rules (prerequisite → check, or prerequisite → new value) at three call-up points: 1 document header, 2 line item, 3 complete document.",
          "They are the standard way to enforce company policy without code, such as 'expense accounts need a cost centre from the same company code' or 'derive the profit centre from the business place'."],
      tc: [["OB28", "Activate FI validations by company code and call-up point"], ["GGB0", "Create/maintain validations"], ["OBBH", "Activate FI substitutions"], ["GGB1", "Create/maintain substitutions"], ["GCX2", "Regenerate validations/substitutions after transport"]],
      ex: "Navya adds a line-item validation: if account is 420000 Rent, the user must enter a cost centre starting NA-ADMIN or NA-SALES, else error 'Rent belongs to admin or sales cost centres'. A substitution sets the assignment field to the vendor's GSTIN state code on every vendor line.",
      k: ["Prerequisite, check and message make a validation step", "Validations are client-wide rules activated per company code", "Test with a few documents before activating in production; a wrong rule can stop all postings"] },
    { t: "Intercompany postings",
      b: ["A cross-company code document posts in two or more company codes at once, for example when one company pays an expense for another. SAP creates a separate document in each company code, links them with a cross-company code number, and posts automatically to intercompany receivable/payable (clearing) accounts set up for the company code pair.",
          "Trading partner on the lines lets group reporting eliminate intercompany balances at consolidation."],
      tc: [["OBYA", "Clearing accounts for cross-company code transactions"], ["FB50 / F-02", "Post with lines in two company codes"], ["FBU3", "Display cross-company code document"], ["FBU8", "Reverse cross-company code document"], ["FBICR3", "Intercompany reconciliation"]],
      je: [["D", "NA01: 13xxxx Receivable from NA02 (auto)", 300000, "40"], ["C", "NA01: 200000 HDFC Bank", 300000, "50"], ["D", "NA02: Rent expense", 300000, "40"], ["C", "NA02: 23xxxx Payable to NA01 (auto)", 300000, "50"]],
      ex: "Navya India (NA01) pays ₹3,00,000 rent for its sister company NA02's Pune office. One entry in FB50 with the rent line in NA02 creates two linked documents; OBYA supplies the intercompany accounts.",
      s4: "Group reporting in S/4HANA uses the trading partner and partner company fields on ACDOCA for matching and elimination." },
    { t: "Reporting tools",
      b: ["Beyond standard reports, consultants build their own. Report Painter/Report Writer (GR55 to run) builds row-and-column financial and CO reports from summary tables. SAP Query and QuickViewer (SQ01, SQVI) join tables for ad-hoc lists. SE16N/SE16H browse tables directly. In S/4HANA, Fiori Custom Analytical Queries and CDS-based apps read ACDOCA live.",
          "Knowing which table holds what (see the SAP tables reference) is what makes these tools useful."],
      tc: [["GRR1 / GRR2", "Create / change Report Painter report"], ["GR52 / GR55", "Report group / execute report group"], ["SQVI", "QuickViewer"], ["SQ01", "SAP Query"], ["SE16N / SE16H", "Table display"], ["S_ALR_*", "Standard report tree reports"]],
      fi: ["Custom Analytical Queries", "Query Browser"],
      ex: "Navya's controller wants a monthly cost centre report with plan, actual and variance % for 7 cost centres side by side. You build it in Report Painter on library 1VK and assign it to a report group for GR55." }
  ]);

  add(6, [
    { t: "Unplanned depreciation, impairment & write-ups",
      b: ["Besides planned depreciation, assets can lose value suddenly (damage, obsolescence, falling market value). Under Ind AS 36 an impairment loss is recognised when the carrying amount exceeds the recoverable amount. In SAP this posts as unplanned depreciation, which reduces net book value and adjusts future planned depreciation.",
          "A write-up reverses earlier unplanned depreciation (within limits) or corrects values. Revaluation (Ind AS 16 revaluation model) increases values with the gain going to revaluation surplus."],
      tc: [["ABAA", "Unplanned depreciation"], ["ABMA", "Manual depreciation"], ["ABZU", "Write-up"], ["ABAW", "Balance sheet revaluation"], ["AW01N", "Check impact"]],
      je: [["D", "4xxxxx Impairment loss", 400000, "40"], ["C", "Asset 200016-0 accumulated depreciation (unplanned)", 400000, "75"]],
      ex: "Navya's injection moulding machine (NBV ₹14 lakh) is partly obsolete after a design change; its recoverable amount is ₹10 lakh. ABAA posts ₹4 lakh unplanned depreciation; planned depreciation drops for the remaining life." }
  ]);

  add(8, [
    { t: "Reverse charge and imports under GST",
      b: ["Under reverse charge (RCM), the recipient pays GST instead of the supplier: for example goods transport agency services, legal services from an advocate, and certain supplies from unregistered persons. The recipient pays the RCM tax in cash and can then claim input credit if eligible.",
          "On imports of goods, IGST is paid with customs duty on the bill of entry and is available as credit; basic customs duty is part of the cost. Imports of services are taxed under reverse charge."],
      je: [["D", "4xxxxx Freight inward (GTA)", 100000, "40"], ["D", "180020 Input IGST (RCM) 5%", 5000, "40"], ["C", "V2006 Transporter", 100000, "31"], ["C", "19xxxx RCM IGST payable", 5000, "50"]],
      tc: [["FTXP", "RCM tax code posting both input and payable lines"], ["MIRO", "Import invoice and customs (planned delivery costs)"]],
      ex: "A transporter (GTA) bills Navya ₹1,00,000 for inter-state freight at 5% under RCM. Navya pays the ₹5,000 IGST in cash in GSTR-3B and claims it back as input credit the same month.",
      k: ["RCM liability can't be paid from input credit; it's paid in cash", "The tax code posts both a credit line (liability) and a debit line (input credit)", "Self-invoice is needed when buying from unregistered suppliers under RCM"] },
    { t: "TCS (tax collected at source)",
      b: ["TCS is collected by the seller from the buyer on specified transactions and deposited with the government. It applies to items such as sale of scrap (1%), sale of a motor vehicle above ₹10 lakh (1%) and certain notified luxury goods above ₹10 lakh. The general TCS on sale of goods above ₹50 lakh was removed from 1 April 2025, and the provisions now sit in the Income-tax Act, 2025.",
          "In SAP, TCS is set up with customer withholding tax types and codes (or a pricing condition in SD) so billing adds the TCS amount to the customer line and credits TCS payable."],
      je: [["D", "C1004 Kakatiya Scrap Traders", 120180, "01"], ["C", "8xxxxx Scrap sales", 100000, "50"], ["C", "190000/190010 Output GST 18%", 18000, "50"], ["C", "19xxxx TCS payable 1%", 1180, "50"]],
      ex: "Navya sells moulding scrap worth ₹1,00,000 + 18% GST. TCS at 1% is calculated on the total invoice value including GST, here ₹1,180, collected from the buyer and paid by the 7th of the next month.",
      k: ["TCS on scrap is calculated on the sale value including GST", "Check current law for rates and the list of covered goods"] }
  ]);

  add(9, [
    { t: "Overheads and variance analysis",
      b: ["Overhead costing applies indirect costs to orders or products using a costing sheet: base rows (e.g. raw material), overhead rates (e.g. 10%) and credit rows (which cost centre is credited). It runs at plan in the cost estimate and at actual with KGI2/CO43.",
          "Variance calculation splits the difference between actual cost and the standard cost of output into categories, which tells you why costs moved."],
      tc: [["KZS2", "Costing sheet"], ["KGI2 / CO43", "Actual overhead (individual / collective)"], ["KKS1 / KKS2", "Variance calculation"], ["KKBC_ORD", "Order cost analysis"]],
      tbl: { h: ["Variance category", "Meaning"], r: [["Input price", "Actual price of materials/activities differs from plan"], ["Resource-usage", "A different material or activity was used"], ["Input quantity", "More or less quantity used than planned"], ["Lot size", "Fixed costs spread over a different lot size"], ["Output price", "Order credited at a price different from standard"], ["Remaining", "Anything not explained above"]] },
      ex: "Navya's April order for MG-750 shows a ₹1,84,000 unfavourable variance: ₹1,10,000 input price (copper up), ₹52,000 input quantity (scrap in moulding) and ₹22,000 lot size (short run)." }
  ]);

  add(11, [
    { t: "Group reporting and consolidation",
      b: ["Groups with several companies must publish consolidated statements. SAP S/4HANA Finance for group reporting reads company data from ACDOCA (or uploads it), maps GL accounts to group FS items, converts currencies, matches and eliminates intercompany balances, and eliminates investments against equity.",
          "Good consolidation starts in the company books: trading partner on every intercompany posting, consistent group account mapping and aligned closing dates."],
      fi: ["Data Monitor", "Consolidation Monitor", "Intercompany Matching and Reconciliation", "Group Reports"],
      k: ["Consolidation unit = usually one company code", "FS items = the group chart of accounts", "Data Monitor tasks: release, currency translation, validation; Consolidation Monitor tasks: eliminations"],
      ex: "The Navya Group consolidates NA01 (India) and NA02 (UAE): NA02's AED books are translated at closing and average rates, the ₹3 lakh intercompany rent is eliminated, and Navya's investment in NA02 is eliminated against NA02's share capital." }
  ]);

  add(12, [
    { t: "Consultant toolkit: tables, notes and finding answers",
      b: ["Good consultants find answers fast. Look at the data with SE16N (filter tables), find which table a field lives in with F1 → Technical information, trace configuration from a message with its long text and 'where-used', and search SAP Notes and the SAP Community for known issues.",
          "Use the SAP tables reference in this app to learn the core tables. Interviewers often ask for 8 to 10 table names."],
      tc: [["SE16N", "Display table data"], ["SE11", "Data dictionary (table structure)"], ["SE93", "Program behind a T-code"], ["F1 → Technical info", "Table and field of a screen field"], ["SU53", "Last failed authorisation check"], ["SM35", "Batch input sessions"], ["SM37", "Background jobs"], ["ST22", "Short dumps"]],
      go: "tables" },
    { t: "Certification path",
      b: ["SAP's associate certification for Financial Accounting with SAP S/4HANA is the most recognised credential for FICO roles. SAP updates exam codes with releases, so check the current exam and learning journey on SAP's learning site before you book.",
          "Certification helps with shortlisting, but interviews test applied knowledge: configuration steps, integration and real-time issues. Pair it with the practice projects in this app."],
      k: ["Study the learning journey topics, then practise on a system", "Use the quizzes and mock interviews here to test recall", "List the certification on your resume only after you pass, with the year"] }
  ]);

  /* SAP tables reference: [table, description, area, S/4 note] */
  window.TABLES = [
    ["ACDOCA", "Universal Journal line items", "S/4 core", "Single source for FI, CO, AA, ML, Margin Analysis"],
    ["BKPF", "Accounting document header", "FI", "Still used"], ["BSEG", "Accounting document line items (entry view)", "FI", "Still used; reporting reads ACDOCA"],
    ["BSIS / BSAS", "GL open / cleared items index", "FI", "Compatibility views in S/4"], ["BSID / BSAD", "Customer open / cleared items", "AR", "Compatibility views in S/4"], ["BSIK / BSAK", "Vendor open / cleared items", "AP", "Compatibility views in S/4"],
    ["FAGLFLEXT", "New GL totals", "GL", "Compatibility view in S/4"], ["GLT0", "Classic GL totals", "GL", "Obsolete in S/4"],
    ["SKA1 / SKB1 / SKAT", "GL master: chart of accounts / company code / texts", "GL", "Still used"],
    ["T001", "Company codes", "Org", "Still used"], ["T001W", "Plants", "Org", "Still used"], ["TKA01", "Controlling areas", "CO", "Still used"],
    ["T003 / TBSL", "Document types / posting keys", "Config", "Still used"], ["T030", "Automatic account determination (OBYC etc.)", "Config", "Still used"],
    ["BUT000", "Business partner general data", "BP", "S/4 master for partners"], ["LFA1 / LFB1", "Vendor general / company code data", "AP", "Kept in sync by CVI"], ["KNA1 / KNB1", "Customer general / company code data", "AR", "Kept in sync by CVI"],
    ["ANLA / ANLZ", "Asset master / time-dependent data", "AA", "Still used"], ["ANLC / ANEP", "Asset values / line items", "AA", "Values in ACDOCA in S/4"],
    ["CSKS / CSKB", "Cost centre master / cost elements", "CO", "Cost elements are GL accounts in S/4"], ["CEPC", "Profit centre master", "CO", "Still used"], ["COEP", "CO line items", "CO", "Compatibility view in S/4"], ["AUFK", "Order master (internal orders)", "CO", "Still used"],
    ["BNKA", "Bank master", "Bank", "Still used"], ["T012 / T012K", "House banks / house bank accounts", "Bank", "Still used"], ["FEBKO / FEBEP", "Bank statement header / items", "Bank", "Still used"], ["REGUH / REGUP", "Payment run data", "AP", "Still used"],
    ["WITH_ITEM", "Withholding tax items", "Tax", "Still used"], ["BSET", "Tax data per document", "Tax", "Still used"],
    ["EKKO / EKPO", "Purchase order header / items", "MM", "Still used"], ["RBKP / RSEG", "Invoice verification header / items", "MM", "Still used"], ["MATDOC", "Material documents", "MM", "Replaces MKPF/MSEG in S/4"],
    ["VBRK / VBRP", "Billing header / items", "SD", "Still used"], ["PRCD_ELEMENTS", "Pricing conditions", "SD", "Replaces KONV in S/4"]
  ];

  /* Extra quiz questions */
  const q = window.QZ || {};
  const qa = (n, arr) => (q[n] = q[n] || []).push(...arr);
  qa(3, [{ q: "T-code to activate FI validations?", o: ["OB28", "OBBH", "GGB1", "OB52"], a: 0, e: "OB28 activates validations; OBBH activates substitutions; GGB0/GGB1 maintain them." },
         { q: "Clearing accounts for cross-company postings are set in…", o: ["OBYA", "OBYC", "OB40", "FBZP"], a: 0, e: "OBYA defines intercompany receivable/payable accounts per company code pair." }]);
  qa(8, [{ q: "RCM tax liability can be paid with…", o: ["Input tax credit", "Cash only", "TDS", "Either"], a: 1, e: "Reverse charge tax is paid in cash; credit can be claimed afterwards if eligible." },
         { q: "TCS on sale of scrap is…", o: ["0.1%", "1%", "2%", "5%"], a: 1, e: "1% on scrap. The general TCS on sale of goods was removed from 1 April 2025." }]);
  qa(6, [{ q: "Unplanned depreciation for impairment is posted with…", o: ["ABAA", "AFAB", "ABZU", "AIBU"], a: 0, e: "ABAA posts unplanned depreciation; ABZU is a write-up." }]);
  qa(9, [{ q: "Variance from using a different material than planned is…", o: ["Input price", "Resource-usage", "Lot size", "Output price"], a: 1, e: "Resource-usage variance: a different resource was used." }]);

  /* Extra interview questions */
  (window.IQ = window.IQ || []).push(
    { p: 3, l: "I", q: "What are validations and substitutions? Give an example.", a: "Validations check documents against rules at header, line item or complete-document level and give an error or warning (OB28/GGB0). Substitutions fill or replace field values (OBBH/GGB1). Example: a line-item validation that rent postings must carry an admin or sales cost centre; a substitution that derives the functional area from the cost centre." },
    { p: 3, l: "I", q: "How do cross-company code postings work?", a: "One entry with lines in two company codes creates a document in each, linked by a cross-company code number. SAP posts automatic intercompany receivable/payable lines from OBYA. Display with FBU3, reverse with FBU8. Trading partner on the lines supports elimination in consolidation." },
    { p: 1, l: "B", q: "Name important FI and CO tables.", a: "BKPF (document header), BSEG (line items), ACDOCA (Universal Journal), SKA1/SKB1 (GL master), LFA1/KNA1 and BUT000 (vendor, customer, business partner), ANLA (asset master), CSKS (cost centre), CEPC (profit centre), T001 (company codes), T030 (account determination), REGUH (payment run), BSET (tax), WITH_ITEM (withholding tax). In S/4, BSIS/BSAS/BSID/BSIK and FAGLFLEXT are compatibility views over ACDOCA." },
    { p: 8, l: "I", q: "How is reverse charge handled in SAP?", a: "With an RCM tax code whose conditions post two lines: input tax (debit, if eligible) and RCM tax payable (credit), so the vendor is paid only the base. The liability is paid in cash through GSTR-3B; credit is claimed afterwards. Self-invoices are needed for purchases from unregistered suppliers." },
    { p: 8, l: "I", q: "What is TCS and how do you configure it?", a: "Tax collected at source by the seller on specified sales such as scrap or a motor vehicle above ₹10 lakh. Configure customer withholding tax types and codes (or an SD pricing condition) so billing adds TCS to the customer line and credits TCS payable; deposit and report like TDS." },
    { p: 6, l: "I", q: "How do you record impairment of an asset?", a: "Under Ind AS 36, compare carrying amount with recoverable amount; the shortfall is an impairment loss. In SAP post unplanned depreciation with ABAA; future planned depreciation recalculates on the lower net book value. A later reversal uses a write-up (ABZU) within limits." },
    { p: 9, l: "A", q: "Explain variance categories in product costing.", a: "Input side: price (actual price differs), resource-usage (different material/activity), quantity (more or less used), remaining input. Output side: lot-size (fixed costs over a different lot size), output price (credit at a non-standard price), mixed-price. KKS1/KKS2 calculate them; settlement sends them to price difference and Margin Analysis." },
    { p: 9, l: "I", q: "What is a costing sheet?", a: "Configuration (KZS2) that applies overheads: base rows (which costs), overhead rates (percentages or quantity-based), and credit keys (which cost centre is credited). Used in cost estimates and actual overhead calculation (KGI2/CO43)." },
    { p: 11, l: "I", q: "What does group reporting do in S/4HANA?", a: "It consolidates company results: reads ACDOCA data, maps to FS items, translates currencies, matches and eliminates intercompany balances using trading partner, eliminates investment against equity, and produces group statements, managed through the Data Monitor and Consolidation Monitor." },
    { p: 12, l: "B", q: "How do you find which table a field is stored in?", a: "Put the cursor on the field, press F1, then Technical information to see the table and field name; then check the data with SE16N or the structure in SE11. For S/4 reporting, ACDOCA usually holds the accounting value." },
    { p: 3, l: "I", q: "What is Report Painter used for?", a: "Building custom row/column reports on summary data for FI and CO (e.g. cost centre plan vs actual with variance %) without ABAP. Create with GRR1, assign to a report group (GR52), execute with GR55." },
    { p: 2, l: "I", q: "What is the difference between a transport request and a client copy?", a: "A transport request carries specific configuration or development objects between systems (DEV → QAS → PRD) through STMS. A client copy (SCC1, SCCL, SCC9) copies a whole client's data or customising, typically for setting up test clients." }
  );
})();
