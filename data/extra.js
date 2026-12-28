/* Shared master data, presets, flows, project steps and resume content */

/* Chart of accounts NACA (simulator). k: A asset, L liability, E equity, R revenue, X expense. r: recon type */
window.COA = [
 ["100000","Share capital","E"],["110000","Retained earnings","E"],["120000","Term loan – SBI","L"],
 ["140000","Trade receivables (customer recon)","A","D"],["150000","Raw material inventory","A"],["152000","Finished goods inventory","A"],
 ["160000","Trade payables (vendor recon)","L","K"],["170000","Plant & machinery (asset recon)","A","A"],["171000","Accumulated depreciation – P&M","A"],
 ["180000","Input CGST","A"],["180010","Input SGST","A"],["180020","Input IGST","A"],
 ["190000","Output CGST","L"],["190010","Output SGST","L"],["190020","Output IGST","L"],
 ["195000","TDS payable","L"],["196000","GR/IR clearing","L"],["197000","Accrued expenses","L"],["198000","Prepaid expenses","A"],
 ["200000","HDFC Bank – main","A"],["200010","HDFC incoming clearing","A"],["200020","HDFC outgoing clearing","A"],["210000","Cash in hand","A"],
 ["400000","Raw material consumption","X"],["410000","Salaries & wages","X"],["420000","Rent","X"],["430000","Depreciation","X"],
 ["440000","Professional fees","X"],["450000","Electricity","X"],["460000","Bank charges","X"],["470000","Loss on sale of assets","X"],
 ["800000","Sales revenue","R"],["810000","Interest income","R"],["820000","Cash discount received","R"]
];
window.SUBS = {
 D: [["C1001","Sri Lakshmi Traders, Bengaluru"],["C1002","Deccan Electricals, Hyderabad"],["C1003","Hari Home Appliances, Vijayawada"]],
 K: [["V2001","Godavari Metals Pvt Ltd, Hyderabad"],["V2002","Mumbai Circuits Pvt Ltd, Mumbai"],["V2003","Rao & Associates (CA), Hyderabad"],["V2004","Banjara Estates (landlord)"],["V2005","Pune Precision Machines"]],
 A: [["200015-0","CNC turning centre, Line 2"],["200016-0","Injection moulding machine"]]
};
window.RECON = {D:"140000",K:"160000",A:"170000"};
window.CCS = ["NA-MOULD","NA-ASSY","NA-MAINT","NA-IT","NA-ADMIN","NA-SALES","NA-RND"];
/* posting keys: side, account type, name */
window.PK = {"40":["D","S","Debit entry"],"50":["C","S","Credit entry"],"01":["D","D","Customer invoice"],"11":["C","D","Customer credit memo"],"15":["C","D","Incoming payment"],
 "31":["C","K","Vendor invoice"],"21":["D","K","Vendor credit memo"],"25":["D","K","Outgoing payment"],"70":["D","A","Debit asset"],"75":["C","A","Credit asset"]};
window.DT = {SA:["G/L account document","S",1e8],KR:["Vendor invoice","KSA",19e8],KZ:["Vendor payment","KS",15e8],DR:["Customer invoice","DS",18e8],DZ:["Customer payment","DS",14e8],AA:["Asset posting","ASKD",1e8]};

/* Presets: [name, doc type, text, lines [pk, account, amount, costcentre]] */
window.PRE = [
 ["Capital introduced","SA","Equity infusion by promoters",[["40","200000",5000000],["50","100000",5000000]]],
 ["Term loan received","SA","SBI term loan disbursed",[["40","200000",3000000],["50","120000",3000000]]],
 ["Machine bought from vendor (IGST)","AA","CNC machine, Pune Precision",[["70","200015-0",2400000],["40","180020",432000],["31","V2005",2832000]]],
 ["Raw material bought (CGST+SGST)","KR","Copper wire, Godavari Metals",[["40","150000",500000],["40","180000",45000],["40","180010",45000],["31","V2001",590000]]],
 ["Audit fees with TDS","KR","Rao & Associates – audit support",[["40","440000",100000,"NA-ADMIN"],["40","180000",9000],["40","180010",9000],["31","V2003",108000],["50","195000",10000]]],
 ["Sale to Bengaluru (IGST)","DR","500 MG-750 to Sri Lakshmi Traders",[["01","C1001",2360000],["50","800000",2000000],["50","190020",360000]]],
 ["Raw material consumed","SA","Issue to assembly",[["40","400000",400000,"NA-ASSY"],["50","150000",400000]]],
 ["Customer receipt","DZ","RTGS from Sri Lakshmi Traders",[["40","200000",2360000],["15","C1001",2360000]]],
 ["Vendor payment","KZ","NEFT to Godavari Metals",[["25","V2001",590000],["50","200000",590000]]],
 ["Salary with TDS","SA","April salary",[["40","410000",820000,"NA-ADMIN"],["50","195000",62000],["50","200000",758000]]],
 ["Office rent","SA","April office rent",[["40","420000",60000,"NA-ADMIN"],["50","200000",60000]]],
 ["Depreciation","SA","AFAB April (simplified)",[["40","430000",12983,"NA-MOULD"],["50","171000",12983]]],
 ["Electricity accrual","SA","March power, bill awaited",[["40","450000",380000,"NA-MAINT"],["50","197000",380000]]],
 ["Bank charges","SA","HDFC charges",[["40","460000",1180,"NA-ADMIN"],["50","200000",1180]]]
];
window.MISTAKES = [
 ["Post to a recon account directly","SA","Rent posted to payables GL",[["40","420000",60000,"NA-ADMIN"],["50","160000",60000]]],
 ["Unbalanced document","SA","Typo in amount",[["40","420000",60000,"NA-ADMIN"],["50","200000",6000]]],
 ["Expense without cost centre","SA","Missing CO object",[["40","450000",42000],["50","200000",42000]]],
 ["Wrong document type","DR","Vendor in a customer invoice type",[["40","440000",10000,"NA-ADMIN"],["31","V2003",10000]]]
];

/* End-to-end flows: steps [title, tcode, what, je [[side, account, amt]]] */
window.FLOWS = {
 p2p: {t:"Procure to Pay", d:"Navya buys 10 tonnes of copper wire at ₹50/kg + 18% GST from Godavari Metals (Hyderabad).", s:[
  ["Purchase requisition","ME51N","Production planner raises a PR for 10,000 kg copper wire. No accounting entry.",[]],
  ["Purchase order","ME21N","Buyer converts the PR to a PO at ₹50/kg, tax code for 18% intra-state. A commitment may update CO; FI is untouched.",[]],
  ["Goods receipt","MIGO 101","Stores receives 10,000 kg. Inventory is valued at PO price; GR/IR records the liability for goods not yet invoiced.",[["D","150000 Raw material inventory (BSX)",500000],["C","196000 GR/IR clearing (WRX)",500000]]],
  ["Invoice verification","MIRO","Three-way match of PO, GR and invoice. GR/IR is cleared, input GST claimed, vendor credited.",[["D","196000 GR/IR clearing",500000],["D","180000 Input CGST 9%",45000],["D","180010 Input SGST 9%",45000],["C","160000 Godavari Metals (vendor)",590000]]],
  ["Payment run","F110","Tuesday's run pays the invoice by NEFT to the vendor's SBI account.",[["D","160000 Godavari Metals (vendor)",590000],["C","200020 HDFC outgoing clearing",590000]]],
  ["Bank statement","FF_5","MT940 shows the debit; EBS clears the outgoing clearing item.",[["D","200020 HDFC outgoing clearing",590000],["C","200000 HDFC Bank – main",590000]]]]},
 o2c: {t:"Order to Cash", d:"Navya sells 500 mixer-grinders (standard cost ₹2,918, price ₹4,000) to Sri Lakshmi Traders, Bengaluru.", s:[
  ["Sales order","VA01","Order for 500 units; pricing finds ₹4,000/unit and 18% IGST; credit check passes. No accounting entry.",[]],
  ["Delivery","VL01N","Warehouse picks and packs 500 units. No accounting entry yet.",[]],
  ["Post goods issue","VL02N (601)","Stock leaves at standard cost; COGS is recognised.",[["D","5xxxxx Cost of goods sold (GBB-VAX)",1459000],["C","152000 Finished goods inventory (BSX)",1459000]]],
  ["Billing","VF01","Invoice to the customer; revenue via VKOA (ERL), output IGST via OB40; e-invoice IRN generated.",[["D","140000 Sri Lakshmi Traders (customer)",2360000],["C","800000 Sales revenue",2000000],["C","190020 Output IGST 18%",360000]]],
  ["Customer receipt","F-28","RTGS received quoting the invoice; AR clears it.",[["D","200010 HDFC incoming clearing",2360000],["C","140000 Sri Lakshmi Traders (customer)",2360000]]],
  ["Bank statement","FF_5","Statement confirms the credit; incoming clearing is cleared.",[["D","200000 HDFC Bank – main",2360000],["C","200010 HDFC incoming clearing",2360000]]]]},
 r2r: {t:"Record to Report", d:"Navya closes April 2026 by day 5.", s:[
  ["Accruals","FBS1","Accrue unbilled power for April; it reverses on 1 May.",[["D","450000 Electricity",380000],["C","197000 Accrued expenses",380000]]],
  ["Depreciation","AFAB","Post planned depreciation by cost centre.",[["D","430000 Depreciation",1420000],["C","171000 Accumulated depreciation",1420000]]],
  ["Prepaid release","FB50","Release one month of annual insurance.",[["D","48xxxx Insurance expense",20000],["C","198000 Prepaid expenses",20000]]],
  ["FX valuation","FAGL_FCV","Revalue the USD 20,000 payable at ₹87.20 (booked at ₹85.20).",[["D","47xxxx Unrealized FX loss",40000],["C","160000 Vendor valuation adjustment",40000]]],
  ["Allocations","KSU5 / KSV5","Assess IT costs and distribute electricity to production cost centres (CO only, no FI balance change in total).",[]],
  ["Reconcile & close","FAGLL03 / OB52","Check subledgers vs recon accounts, bank, GR/IR; close April for normal users.",[]],
  ["Report","Fiori Financial Statement","Trial balance, P&L and balance sheet by FSV NA01 to the CFO.",[]]]}
};

/* End-to-end project: [phase, title, tcode, do, expect, presetIndex(es) or tool] */
window.PROJ = [
 ["Set up","Define company and company code","OX15, OX02, OX16","Company NAVYA; company code NA01 Navya Appliances Pvt Ltd, Hyderabad, IN, INR; assign NA01 → NAVYA.","NA01 exists and is assigned to NAVYA."],
 ["Set up","Chart of accounts","OB13, OB62","Create NACA (6-digit), assign to NA01.","NA01 uses chart NACA."],
 ["Set up","Fiscal year and periods","OB37, OBBO, OBBP, OB52","Assign V3; create variant NA01; open period 1–12 of 2026.","Postings in April 2026 accepted, March 2027 accepted, April 2027 refused."],
 ["Set up","Field status, document types, number ranges","OBC4/OBC5, OBA7, FBN1","Copy variant 0001 → NA01; keep standard types; ranges 01, 14, 15, 18, 19 for 2026.","FB50 posts and gets a 01-range number."],
 ["Set up","Tolerances and global parameters","OBA4, OB57, OBY6","Blank group ₹10 lakh/document; FIMG ₹5 crore; allow negative postings.","Large postings need FIMG users."],
 ["Set up","Controlling area and cost centres","OKKP, OKEON, KS01","NA00 covering NA01; hierarchy NA-ALL with 7 cost centres.","Expense postings accept NA-MOULD etc."],
 ["Master data","GL accounts","OBD4, FS00","Create the 34 simulator accounts with correct types, OIM and field status groups.","Recon accounts 140000/160000/170000 block direct posting."],
 ["Master data","Customers, vendors, assets","BP, AS01","BPs C1001–C1003, V2001–V2005 with recon accounts and terms; asset 200015-0 in class 2000.","Masters usable in postings."],
 ["Master data","Tax and withholding tax","FTXP, FV11, EWT IMG","Tax codes I8/O8 etc.; WHT codes for professional fees 10%, rent 10%, contractors 1%/2%.","FB60 calculates GST and TDS automatically."],
 ["April transactions","Owners bring in capital","FB50","₹50,00,000 to HDFC Bank, credit share capital.","Bank ₹50 lakh Dr.",0],
 ["April transactions","Term loan disbursed","FB50","₹30,00,000 from SBI.","Liability 120000 ₹30 lakh Cr.",1],
 ["April transactions","Buy CNC machine","F-90 / MIRO (A)","₹24,00,000 + IGST ₹4,32,000 from Pune Precision Machines.","Asset APC ₹24 lakh; input IGST ₹4.32 lakh.",2],
 ["April transactions","Buy raw material","MIGO/MIRO (simplified FB60)","Copper ₹5,00,000 + CGST/SGST.","Inventory ₹5 lakh; vendor ₹5.9 lakh.",3],
 ["April transactions","Professional fees with TDS","FB60","Audit support ₹1,00,000 + GST, TDS 10%.","TDS payable ₹10,000.",4],
 ["April transactions","Consume material","MIGO 261 (simplified)","Issue ₹4,00,000 to assembly.","Consumption on NA-ASSY.",6],
 ["April transactions","Sell to Bengaluru","VF01 (simplified FB70)","500 MG-750 at ₹4,000 + IGST.","Revenue ₹20 lakh; customer ₹23.6 lakh.",5],
 ["April transactions","Receive and pay","F-28, F110","Customer pays ₹23,60,000; pay Godavari ₹5,90,000.","Customer and vendor cleared.",[7,8]],
 ["April transactions","Salary, rent, bank charges","FB50","Salary ₹8,20,000 with TDS; rent ₹60,000; charges ₹1,180.","Expenses on cost centres.",[9,10,13]],
 ["Month-end","Depreciation run","AFAB","CNC machine ₹12,983 for April.","Accumulated depreciation ₹12,983.",11],
 ["Month-end","Accrue electricity","FBS1","₹3,80,000 bill awaited, reversal 1 May.","Accrued expenses ₹3.8 lakh.",12],
 ["Month-end","Bank reconciliation","FF_5 / BRS","Match statement with books; book charges and interest.","BRS agrees.","brs"],
 ["Month-end","Allocations and review","KSU5, S_ALR_87013611","Assess IT costs by headcount; review cost centre variances.","Service cost centres at zero.","co"],
 ["Year-end","Close year and carry forward","AFAB, FAGL_FCV, FAGLGVTR, F.07, AJAB","Final depreciation and FX valuation; carry balances into 2027; close AA year.","P&L accounts zero in 2027; retained earnings up by profit."],
 ["Year-end","Statements","Fiori Financial Statement","Produce trial balance, P&L and balance sheet in Schedule III format.","Statements balance; auditors get the asset history sheet.","stmts"]
];

/* Resume guidance */
window.RES = {
 sections: [
  ["Header","Name, city, phone, email, LinkedIn. One line: 'SAP FICO consultant | S/4HANA Finance | GL, AP, AR, AA, CO'. Use only what is true for you."],
  ["Summary (3–4 lines)","Years of experience (or accounting background), modules, implementation vs support, S/4HANA exposure, and one outcome."],
  ["Skills","Group by area: FI (GL, AP, AR, AA, Bank, GST/TDS), CO (CCA, PCA, IO, PC, COPA), Integration (MM, SD, PP), S/4HANA (ACDOCA, BP, New AA, Fiori), Tools (SAP GUI, Fiori, Excel, ticketing)."],
  ["Experience / projects","For each: client industry, project type (implementation, rollout, support, conversion), your role, team size, then 4–6 result-focused bullets."],
  ["Education & certifications","Degree (B.Com, M.Com, MBA Finance, CA/CMA if any). Certifications only if actually held, with year."],
  ["Accounting experience (career changers)","Put your real accounting work in SAP terms: vendor invoices and payments = AP (FB60, F110); customer receipts and follow-up = AR (F-28, ageing); bank reconciliation = BRS (FF_5); accruals and month-end = Record to Report (FBS1); GST and TDS filing = tax postings and challans. Call it accounting experience. If you used SAP as an end user, name the T-codes you really ran. List your SAP practice on its own."],
  ["Practice project 1: FICO set-up for a sample manufacturer","Hands-on practice, training system. Set up company code NA01 for a sample appliance maker: company and company code (OX15, OX02), chart of accounts NACA, fiscal year V3 and posting periods (OB52), document types and number ranges (FBN1), tolerance groups (OBA4), 34 GL accounts (FS00), customers and vendors as Business Partners (BP), GST tax codes (FTXP) and TDS codes. Tested each step with sample postings and wrote down the T-code, values and result."],
  ["Practice project 2: P2P, O2C and month-end close","Hands-on practice, training system. Ran Procure to Pay (ME21N, MIGO, MIRO, F110) and Order to Cash (VA01, VL02N, VF01, F-28) with CGST/SGST and IGST, and TDS on professional fees and rent. Closed April: accruals (FBS1), depreciation (AFAB), bank reconciliation (FF_5), cost centre assessment (KSU5) and trial balance. Checked the vendor and customer subledgers against their recon accounts."],
  ["Hands-on practice (freshers)","Describe your practice honestly, e.g. 'Configured a sample company code end to end on a training system and documented each step'. Never present practice as a client project."]
 ],
 verbs: ["Configured","Designed","Led","Reduced","Automated","Reconciled","Migrated","Tested","Trained","Resolved","Documented","Streamlined"],
 bullets: [
  "Configured enterprise structure, GL, AP and AR for a new company code, including fiscal year variant V3, posting period control and tolerance groups.",
  "Set up the automatic payment program (FBZP/F110) with bank file output, cutting weekly payment preparation from [X] hours to [Y].",
  "Designed GST condition-based tax set-up (TAXINN) for [N] state registrations with business places and e-invoice integration.",
  "Resolved [N] support tickets a month across GL, AP, AR and AA within SLA; wrote root-cause notes for recurring issues.",
  "Ran month-end close activities (AFAB, FAGL_FCV, F.13, allocations) and reduced close time from [X] to [Y] days.",
  "Prepared functional specifications for [report/interface] and tested delivered objects through unit and integration testing.",
  "Processed [N] vendor invoices a month with GST input credit and TDS, reconciled vendor ledgers and cleared open items before payment.",
  "Prepared monthly bank reconciliations for [N] accounts and cleared reconciling items within [X] days.",
  "Supported month-end close with accruals, provisions and prepaid releases, and filed GST and TDS returns on time for [N] months.",
  "Migrated [N] open items and [N] fixed assets using the S/4HANA Migration Cockpit with full reconciliation to legacy trial balance."
 ],
 flags: ["Listing every T-code you've heard of","Claiming 'end-to-end implementation' without being able to explain the phases","Fake projects or inflated years (background checks are routine)","Two-page skill lists with no outcomes","Counting accounting years as SAP years (say '2 years in accounting', then your SAP practice)","Spelling SAP terms wrong (S/4 HANA vs S/4HANA, Fico vs FICO)"]
};
