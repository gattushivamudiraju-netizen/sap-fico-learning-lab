/* Part 1: SAP & accounting fundamentals */
(window.P = window.P || []).push({
  n: 1, id: "fundamentals", t: "SAP & accounting fundamentals",
  d: "What SAP is, how FICO fits inside it, and the accounting logic every posting rests on.",
  go: ["sim"],
  L: [
    { t: "What is SAP?",
      b: ["SAP SE is a German software company founded in 1972 and headquartered in Walldorf. Its name stands for Systems, Applications and Products in data processing. SAP builds enterprise software, and its best-known product is the ERP system that runs finance, purchasing, sales, production and HR for large and mid-sized companies.",
          "The product line evolved from R/2 (mainframe, 1979) to R/3 (client-server, 1992), then SAP ECC 6.0 (2005/06), and SAP S/4HANA (2015), which runs only on SAP's in-memory HANA database.",
          "In India, SAP runs at most large manufacturers, banks, FMCG companies and PSUs, so FICO consultants are in steady demand."],
      k: ["SAP = Systems, Applications and Products in data processing", "R/3 introduced the three-tier client-server model: presentation, application, database", "S/4HANA is the current ERP generation and runs only on HANA", "Users work through SAP GUI (T-codes) or the browser-based Fiori launchpad"],
      ex: "Navya Appliances Pvt Ltd (our fictional Hyderabad company, used throughout this app) makes mixer-grinders and water purifiers. Before SAP, purchase, stores and accounts each kept their own Excel sheets, and closing the month took 12 days. After SAP, a goods receipt in the store instantly posts inventory and the GR/IR liability in accounts.",
      tc: [["SAP GUI", "Desktop client where you type T-codes"], ["/n", "Prefix to open a T-code in the same session, e.g. /nFB50"], ["/o", "Open a T-code in a new session, e.g. /oFBL3N"], ["SE93", "Look up which program a T-code runs"]],
      s4: "ECC can run on Oracle, DB2, SQL Server or HANA. S/4HANA runs only on HANA." },

    { t: "What is ERP?",
      b: ["ERP (Enterprise Resource Planning) is one integrated system with one database that every department uses. Instead of separate software for stores, sales and accounts, each transaction is entered once and flows automatically to every area that needs it.",
          "Integration is the whole point. When stores post a goods issue to a production order, inventory falls, production cost rises, and finance sees the value at the same moment, with no re-keying."],
      k: ["One database, real-time data, no duplicate entry", "Master data (customers, vendors, materials, GL accounts) is shared across modules", "Transactions in logistics create accounting documents automatically", "Best-practice processes come pre-built and are configured, not coded"],
      ex: "At Navya Appliances, a sales order for 500 mixer-grinders to Sri Lakshmi Traders (Bengaluru) checks stock (MM), plans production (PP), checks the customer's credit limit (FI-AR), and on billing posts revenue and IGST (FI) and margin by product (CO-PA), all from one entry." },

    { t: "What is SAP FICO?",
      b: ["SAP FICO is two tightly linked modules. FI (Financial Accounting) records transactions for external reporting: statutory books, balance sheet, P&L, tax returns. CO (Controlling) analyses the same costs and revenues for internal management: which department, product or project made or lost money.",
          "A FICO consultant configures these modules (SPRO), supports users, designs integration with MM, SD and PP, and leads closing and reporting processes."],
      k: ["FI = external, legal reporting; driven by company code", "CO = internal, management reporting; driven by controlling area", "FI sub-modules: GL, AP, AR, AA, Bank, Tax, Special purpose ledger, Consolidation", "CO sub-modules: Cost element accounting, Cost center, Internal orders, Product costing, Profitability analysis, Profit center"],
      ex: "Navya's statutory auditors read FI reports (Schedule III balance sheet). The plant head reads CO reports: the cost of running the moulding shop cost centre versus plan.",
      tc: [["SPRO", "Implementation Guide (IMG): all configuration"], ["SPRO_ADMIN", "Create and manage IMG projects"], ["SM30", "Maintain a configuration table directly"]] },

    { t: "SAP ECC vs SAP S/4HANA",
      b: ["ECC (ERP Central Component) 6.0 is the older generation. SAP's mainstream maintenance for it ends on 31 December 2027, with optional extended maintenance to 2030. That deadline is why so many Indian companies are moving to S/4HANA, and why S/4 skills are prized.",
          "S/4HANA simplifies the data model. FI and CO line items now live in one table, ACDOCA (the Universal Journal). Totals and index tables are gone, so reports read line items directly and closing is faster."],
      k: ["Universal Journal ACDOCA replaces BSEG totals, FAGLFLEXA/T, COEP, ANEP and more as the single source of truth", "Cost elements are GL accounts (created in FS00, not KA01/KA06)", "Business Partner (BP) is mandatory for customers and vendors", "New Asset Accounting and Material Ledger are mandatory", "No FI-CO reconciliation ledger is needed", "Fiori apps alongside classic T-codes", "Credit management moves to SAP Credit Management (FSCM)"],
      tbl: { h: ["Area", "ECC", "S/4HANA"], r: [
        ["Database", "Any certified DB", "HANA only"], ["FI/CO tables", "Separate (BSEG, COEP, FAGLFLEXT)", "One table: ACDOCA"],
        ["Cost elements", "KA01 / KA06", "GL accounts in FS00"], ["Customer/vendor", "XD01 / XK01", "BP transaction"],
        ["Asset accounting", "Classic or new", "New AA only"], ["Credit control", "FD32, OVA8", "UKM_BP (FSCM)"],
        ["UI", "SAP GUI", "Fiori + SAP GUI"], ["Line item reports", "FBL3N", "FAGLL03 / Fiori"]] },
      s4: "Interviewers love this topic. Lead with ACDOCA, BP, cost elements as GL accounts and New AA, then name one business benefit each." },

    { t: "SAP modules overview",
      b: ["SAP is organised into functional modules that share one database. FICO sits in the middle because almost every logistics transaction has a financial value."],
      tbl: { h: ["Module", "Full name", "Talks to FI as"], r: [
        ["MM", "Materials Management", "GR, invoice verification, inventory valuation"], ["SD", "Sales & Distribution", "Billing, revenue, output tax"],
        ["PP", "Production Planning", "Production order costs, WIP, variances"], ["QM", "Quality Management", "Quality inspection stock"],
        ["PM / EAM", "Plant Maintenance", "Maintenance order costs, asset link"], ["PS", "Project System", "WBS costs, AUC settlement"],
        ["HCM / SuccessFactors", "Human capital", "Payroll posting to GL"], ["EWM", "Extended Warehouse Mgmt", "Stock movements via MM"],
        ["TRM", "Treasury & Risk Mgmt", "Loans, investments, FX deals"], ["Ariba", "Procurement cloud", "Supplier invoices"]] },
      k: ["Logistics modules create the most FI postings automatically", "The link between modules is configuration: OBYC (MM), VKOA (SD), AO90 (AA)"] },

    { t: "SAP FICO architecture",
      b: ["Think of FICO as layers. At the top is the organisational structure: client, company code, controlling area, plant, profit centre. Below it is master data: GL accounts, customers, vendors, assets, cost centres. Transactions post documents against that master data. Reports read the documents.",
          "In S/4HANA every financial document line lands in ACDOCA with all dimensions on one row: ledger, company code, account, profit centre, cost centre, segment, functional area, material, customer and more."],
      k: ["Organisational units → master data → transactions → reporting", "FI is legal-entity view (company code); CO is management view (controlling area)", "Subledgers (AR, AP, AA) roll into GL through reconciliation accounts", "Every posting updates GL and its subledger in real time"],
      ex: "A vendor invoice at Navya writes one document: the vendor line updates the AP subledger and the recon account 160000 Sundry creditors at once; the expense line carries cost centre NA-ADMIN so CO sees it too." },

    { t: "Financial Accounting (FI)",
      b: ["FI records every business transaction that affects the company's financial position and produces the statements needed by law: balance sheet, P&L, cash flow, tax reports, and statutory registers.",
          "FI is organised by company code, the smallest unit for which a complete, self-contained set of books is kept."],
      k: ["General Ledger (GL): the complete record of all accounts", "Accounts Payable (AP) and Accounts Receivable (AR): vendor and customer subledgers", "Asset Accounting (AA): fixed assets and depreciation", "Bank Accounting: house banks, payments, statements", "Tax: GST, TDS (withholding tax)"],
      tc: [["FB50", "Post G/L account document"], ["FB60", "Vendor invoice"], ["FB70", "Customer invoice"], ["FS10N", "GL account balance display"]] },

    { t: "Controlling (CO)",
      b: ["CO answers management questions: What did the Hyderabad plant cost this month? Which product line is most profitable? Did the Diwali campaign stay within budget?",
          "CO is organised by controlling area, which can cover one or several company codes that share a chart of accounts and fiscal year variant."],
      k: ["Cost element accounting: what kind of cost", "Cost center accounting: where the cost arose", "Internal orders: for what event or project", "Product costing: what a product costs to make", "Profitability analysis (CO-PA): which market segment earned what", "Profit center accounting: internal P&L by business unit"],
      ex: "Navya's electricity bill of ₹4,20,000 is posted in FI to 450000 Electricity. CO splits it 70% to the moulding shop and 30% to assembly, based on metered units." },

    { t: "Debit & credit rules",
      b: ["Every transaction has two equal sides. Debit means the left side of an account, credit the right. Whether a debit increases or decreases an account depends on the account's type.",
          "In SAP the debit/credit side of each line is decided by the posting key (for example 40 debit, 50 credit for GL accounts)."],
      tbl: { h: ["Account type", "Debit", "Credit", "Normal balance"], r: [
        ["Asset", "Increase", "Decrease", "Debit"], ["Expense", "Increase", "Decrease", "Debit"],
        ["Liability", "Decrease", "Increase", "Credit"], ["Equity / capital", "Decrease", "Increase", "Credit"], ["Income / revenue", "Decrease", "Increase", "Credit"]] },
      k: ["Assets = Liabilities + Equity, always", "Total debits must equal total credits in every SAP document, or it will not post", "Memory aid: DEAD CLIC = Debit Expenses Assets Drawings, Credit Liabilities Income Capital"],
      je: [["D", "420000 Rent expense", 60000, "40"], ["C", "200000 HDFC Bank", 60000, "50"]],
      ex: "Navya pays office rent of ₹60,000 by bank. Rent is an expense (increase = debit). Bank is an asset (decrease = credit)." },

    { t: "Golden rules of accounting",
      b: ["The traditional Indian approach classifies accounts into three types, each with its own rule. These are taught in every B.Com course and asked in many interviews."],
      tbl: { h: ["Account type", "Examples", "Debit", "Credit"], r: [
        ["Personal", "Vendors, customers, banks, capital", "The receiver", "The giver"],
        ["Real", "Cash, machinery, building, stock", "What comes in", "What goes out"],
        ["Nominal", "Salary, rent, interest, sales, discount", "All expenses and losses", "All incomes and gains"]] },
      k: ["Bank accounts are treated as personal accounts (the bank is a person)", "Both systems (golden rules and the modern equation approach) always give the same entry"],
      ex: "Navya buys a CNC machine for cash ₹12,00,000: machine comes in (real, debit), cash goes out (real, credit). It pays salary ₹8,00,000 by bank: salary is an expense (nominal, debit), bank is the giver (personal, credit).",
      je: [["D", "170000 Plant & machinery", 1200000, "70"], ["C", "210000 Cash in hand", 1200000, "50"]] },

    { t: "Journal entries",
      b: ["A journal entry records a transaction in date order with its debit and credit sides and a narration. In SAP the journal entry is called a document: a header (company code, document date, posting date, document type, reference, currency) and at least two line items.",
          "Each line item has a posting key, an account, an amount and account-assignment fields such as cost centre or profit centre, controlled by the field status group of the GL account."],
      k: ["Document date = date on the source document; posting date = date it hits the books and decides the period", "Document type (SA, KR, DR...) controls number range and allowed account types", "Every SAP document number is unique per company code and fiscal year"],
      ex: "On 15 Apr 2026 Navya receives an electricity bill dated 12 Apr for ₹42,000 and pays immediately. Posting date 15.04.2026, document date 12.04.2026, period 01 (April) of fiscal year 2026.",
      je: [["D", "450000 Electricity", 42000, "40"], ["C", "200000 HDFC Bank", 42000, "50"]],
      tc: [["FB50", "Enter G/L account document (Enjoy screen)"], ["F-02", "General posting with posting keys"], ["FB03", "Display document"]],
      fi: ["Post General Journal Entries", "Manage Journal Entries"] },

    { t: "Ledger accounts",
      b: ["A ledger account collects all postings to one account, so you can see its balance. Traditionally drawn as a T-account: debits on the left, credits on the right.",
          "In SAP every GL account is a ledger account. You see its line items in FBL3N (ECC) or FAGLL03 / the Fiori app Display Line Items in General Ledger, and its period totals in FS10N or FAGLB03."],
      k: ["Balance = total debits minus total credits", "Balance sheet accounts carry their balance into the next year", "P&L accounts close to retained earnings at year end"],
      ex: "HDFC Bank account 200000 at Navya in April: opening ₹25,00,000 Dr, customer receipts ₹18,00,000 Dr, payments ₹14,50,000 Cr, closing ₹28,50,000 Dr.",
      tc: [["FS10N", "GL account balance by period"], ["FBL3N", "GL line items (ECC)"], ["FAGLL03", "GL line items (new GL / S/4)"], ["FAGLB03", "GL balances (new GL)"]] },

    { t: "Trial balance",
      b: ["A trial balance lists every GL account with its debit or credit balance at a date. If debits equal credits, the books are arithmetically correct (though errors of principle or omission can still hide).",
          "Because SAP refuses to post an unbalanced document, the trial balance always balances. Its real value is as the starting point for financial statements and audit."],
      k: ["SAP report: S_ALR_87012277 (G/L account balances) or the Fiori Trial Balance app", "Check that recon account balances match subledger totals", "Review unusual balances, e.g. a credit balance in cash"],
      tc: [["S_ALR_87012277", "G/L account balances (trial balance)"], ["F.08", "G/L account balances (classic)"], ["FAGLB03", "Balance display"]],
      fi: ["Trial Balance", "Display G/L Account Balances"], go: "sim" },

    { t: "Profit & Loss account",
      b: ["The P&L (statement of profit and loss) shows income and expenses for a period and the resulting profit or loss. In India, companies present it in the Schedule III format under the Companies Act, 2013.",
          "In SAP, P&L accounts are flagged as such in the GL master (P&L statement account type). The Financial Statement Version (FSV) arranges them into the report layout."],
      k: ["Revenue from operations − expenses = profit before tax", "P&L accounts start each fiscal year at zero", "Net profit flows into retained earnings via balance carry-forward (FAGLGVTR)"],
      ex: "Navya FY 2026-27: revenue ₹48 crore, material ₹29 crore, employee cost ₹6 crore, other expenses ₹5.5 crore, depreciation ₹1.5 crore, finance cost ₹0.8 crore. Profit before tax ₹5.2 crore." },

    { t: "Balance sheet",
      b: ["The balance sheet shows what the company owns (assets) and owes (liabilities and equity) on one date, usually 31 March in India.",
          "Schedule III splits it into equity and liabilities (share capital, other equity, non-current and current liabilities) and assets (non-current: PPE, CWIP, intangibles; current: inventories, trade receivables, cash)."],
      k: ["Assets = Equity + Liabilities", "Current = expected to be settled within 12 months or the operating cycle", "Trade receivables come from the customer recon account; trade payables from the vendor recon account"],
      ex: "Navya at 31 Mar 2027: PPE ₹14 crore, inventory ₹6 crore, receivables ₹8 crore, bank ₹2 crore = ₹30 crore assets; share capital ₹5 crore, other equity ₹11 crore, borrowings ₹6 crore, trade payables ₹8 crore = ₹30 crore.",
      go: "sim" }
  ]
});
