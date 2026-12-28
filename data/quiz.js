/* Quizzes per part: q question, o options, a correct index, e explanation */
window.QZ = {
1: [
 {q:"Which table is the Universal Journal in S/4HANA?", o:["BSEG","ACDOCA","FAGLFLEXT","COEP"], a:1, e:"ACDOCA holds FI, CO, AA, ML and Margin Analysis line items in one table."},
 {q:"Rent paid by bank. Which is debited?", o:["Bank","Rent expense","Capital","Vendor"], a:1, e:"Expenses increase on the debit side; bank (asset) decreases with a credit."},
 {q:"Under the golden rules, a real account is debited when…", o:["The receiver gets value","What comes in","Expenses are incurred","Income is earned"], a:1, e:"Real accounts: debit what comes in, credit what goes out."},
 {q:"Which module is mainly for internal management reporting?", o:["FI","CO","SD","MM"], a:1, e:"CO (Controlling) serves internal reporting; FI serves external, statutory reporting."},
 {q:"What does a trial balance prove?", o:["No errors of principle","Debits equal credits","Profit is correct","Stock is valued"], a:1, e:"It proves arithmetical accuracy only; errors of omission or principle can remain."},
 {q:"SAP's mainstream maintenance for ECC 6.0 ends in…", o:["2025","2027","2030","2035"], a:1, e:"End of 2027, with optional extended maintenance to 2030."},
 {q:"In S/4HANA, cost elements are created in…", o:["KA01","KA06","FS00","KS01"], a:2, e:"Cost elements are GL accounts with type Primary or Secondary costs, created in FS00."},
 {q:"Normal balance of a liability account is…", o:["Debit","Credit","Zero","Depends on period"], a:1, e:"Liabilities, equity and income carry credit balances."},
 {q:"Which statement shows financial position on a date?", o:["P&L","Balance sheet","Cash flow","Trial balance"], a:1, e:"The balance sheet is a snapshot of assets, liabilities and equity."}
],
2: [
 {q:"Fiscal year variant for April–March with 4 special periods?", o:["K4","V3","V6","K1"], a:1, e:"V3 = April to March, 12 periods + 4 special periods. K4 is calendar year."},
 {q:"T-code to open and close posting periods?", o:["OBBO","OB52","OBBP","OB29"], a:1, e:"OB52 maintains open periods; OBBO defines the variant; OBBP assigns it."},
 {q:"Field status suppressed in GL account + required in posting key gives…", o:["Required","Suppressed","Optional","Error"], a:3, e:"Suppress + required is a conflict and gives an error."},
 {q:"Posting key for a vendor invoice line?", o:["21","25","31","40"], a:2, e:"31 = credit vendor invoice. 21 credit memo (Dr), 25 payment (Dr)."},
 {q:"Smallest unit with complete self-contained books?", o:["Client","Company","Company code","Business area"], a:2, e:"The company code is the legal entity level for statutory books."},
 {q:"Document type for a customer payment?", o:["DR","DZ","KZ","SA"], a:1, e:"DZ = customer payment; KZ = vendor payment; DR = customer invoice."},
 {q:"Where do you assign users to employee tolerance groups?", o:["OBA4","OB57","OBA3","OBA0"], a:1, e:"OBA4 defines groups; OB57 assigns users."},
 {q:"Number ranges are defined in…", o:["FBN1","OBA7","OB41","OX02"], a:0, e:"FBN1 per company code and fiscal year; OBA7 links document types to ranges."},
 {q:"Plant to company code assignment T-code?", o:["OX18","OX16","OVX3","OX01"], a:0, e:"OX18. OX16 company code→company, OVX3 sales org, OX01 purchasing org."}
],
3: [
 {q:"Which account should be open-item managed?", o:["Rent expense","GR/IR clearing","Share capital","Sales revenue"], a:1, e:"Transit accounts like GR/IR and bank clearing need OIM to match items."},
 {q:"Before reversing a cleared document you must…", o:["Park it","Reset clearing with FBRA","Close the period","Run F.13"], a:1, e:"FBRA resets clearing; then FB08 can reverse."},
 {q:"T-code to execute recurring entries?", o:["FBD1","F.14","F.81","FBS1"], a:1, e:"F.14 creates a batch session from due recurring documents (created in FBD1)."},
 {q:"Accrual documents with automatic reversal are entered in…", o:["FBS1","FB50","FV50","FBD1"], a:0, e:"FBS1 carries a reversal date; F.81 reverses them."},
 {q:"Foreign currency valuation in S/4HANA?", o:["F.05","FAGL_FCV","OB08","FAGLGVTR"], a:1, e:"FAGL_FCV (new GL / S/4). F.05 is classic."},
 {q:"Parked documents…", o:["Update balances","Do not update balances","Clear open items","Post to CO only"], a:1, e:"Parking stores a document without posting; balances change only on posting (FBV0)."},
 {q:"Retained earnings account is defined in…", o:["OB53","OB58","OBD4","FS00"], a:0, e:"OB53. OB58 is FSV, OBD4 account groups."},
 {q:"FSV debit/credit shift is used for…", o:["Bank that can be overdrawn","Revenue accounts","Recon accounts","Statistical accounts"], a:0, e:"Bank shows as asset when debit, as borrowing when credit."},
 {q:"In S/4HANA, which program activates OIM on an account that has postings?", o:["FAGL_ACTIVATE_OP","F.13","FS00","OB74"], a:0, e:"FAGL_ACTIVATE_OP switches on open item management with existing postings."}
],
4: [
 {q:"Special G/L indicator for vendor down payment?", o:["A","F","W","E"], a:0, e:"A = down payment; F = down payment request (noted item)."},
 {q:"T-code to configure the payment program?", o:["F110","FBZP","FCHI","OBB8"], a:1, e:"FBZP; F110 executes the run."},
 {q:"An invoice is paid in F110 if its due date is…", o:["After next payment date","Before next payment date","Equal to run date only","Any date"], a:1, e:"Items due before the next run date are paid in this run so they aren't late."},
 {q:"Gross method of cash discount books the discount…", o:["At invoice","At payment","At month end","Never"], a:1, e:"Invoice posts full value; discount income posts at payment."},
 {q:"Posting key 25 means…", o:["Vendor invoice","Vendor credit memo","Outgoing payment to vendor","Vendor special G/L credit"], a:2, e:"25 debits the vendor for an outgoing payment."},
 {q:"BP role for FI vendor company code data?", o:["FLCU00","FLVN00","FLVN01","UKM000"], a:1, e:"FLVN00 FI vendor; FLVN01 supplier (purchasing)."},
 {q:"Vendor ageing standard report?", o:["S_ALR_87012078","S_ALR_87012168","FBL5N","AR01"], a:0, e:"S_ALR_87012078 due date analysis for vendors. 87012168 is for customers."},
 {q:"Indian buyer's debit note for returned goods is posted in SAP as…", o:["Vendor invoice","Vendor credit memo","Down payment","Customer invoice"], a:1, e:"It reduces the payable, so it posts like a vendor credit memo (FB65/MIRO credit memo)."},
 {q:"Down payment request F-47 affects GL balances?", o:["Yes","No, it is a noted item","Only CO","Only tax"], a:1, e:"Requests are noted items with no balance effect."}
],
5: [
 {q:"T-code for incoming customer payment?", o:["F-53","F-28","F-29","F-32"], a:1, e:"F-28. F-29 posts a customer down payment; F-32 clears."},
 {q:"Dunning procedure is configured in…", o:["F150","FBMP","OBB8","FD32"], a:1, e:"FBMP; F150 runs dunning."},
 {q:"Credit management in S/4HANA uses…", o:["FD32","OVA8","UKM_BP","OB45"], a:2, e:"SAP Credit Management (FSCM) with UKM_BP; FD32/OVA8 are ECC."},
 {q:"Posting key for customer invoice?", o:["01","11","15","40"], a:0, e:"01 debit customer invoice; 11 credit memo; 15 incoming payment."},
 {q:"A residual payment…", o:["Leaves the invoice open","Clears the invoice and opens a new item for the balance","Posts to tolerance","Is a down payment"], a:1, e:"Partial payment keeps the original open; residual clears it and creates a new item."},
 {q:"Customer advance for goods in India under GST…", o:["Attracts GST at receipt","No GST at receipt","Always IGST","Is TDS"], a:1, e:"Advances for goods are exempt at receipt since Nov 2017; services attract GST."},
 {q:"Customer due date analysis report?", o:["S_ALR_87012168","S_ALR_87012078","KE30","AR02"], a:0, e:"S_ALR_87012168 for customers."},
 {q:"Revenue account in SD billing is found through…", o:["OBYC","VKOA","AO90","OB40"], a:1, e:"VKOA revenue account determination."}
],
6: [
 {q:"T-code to create an asset master?", o:["AS01","AB01","AO90","AFAB"], a:0, e:"AS01; AS11 for sub-numbers."},
 {q:"Depreciation run T-code?", o:["AFAB","AFAR","AJAB","ABUMN"], a:0, e:"AFAB posts depreciation; AFAR recalculates."},
 {q:"Account determination for asset classes?", o:["AO90","OBYC","VKOA","OB40"], a:0, e:"AO90 links account determination keys to APC, depreciation and gain/loss accounts."},
 {q:"Settlement of AUC to a final asset?", o:["AIBU","ABAVN","F-92","AS02"], a:0, e:"AIAB defines distribution rules, AIBU settles."},
 {q:"Asset sale with customer T-code?", o:["F-90","F-92","ABAVN","ABT1N"], a:1, e:"F-92 retirement with revenue to a customer. F-90 is acquisition."},
 {q:"Income Tax half-rate rule applies when an asset is used…", o:["Less than 90 days","Less than 180 days","Less than 1 year","Over 2 years"], a:1, e:"Assets put to use for less than 180 days in the year get half the WDV rate."},
 {q:"Schedule II useful life of end-user computers?", o:["3 years","5 years","6 years","10 years"], a:0, e:"3 years; servers and networks 6 years."},
 {q:"In S/4HANA, the AA fiscal year change AJRW is…", o:["Mandatory monthly","Not needed; FAGLGVTR carries forward","Replaced by AFAB","Run before every sale"], a:1, e:"With new AA in S/4HANA, balance carry-forward covers assets."},
 {q:"Transaction type for external acquisition?", o:["100","200","210","300"], a:0, e:"100 external acquisition; 200 retirement without revenue; 210 with revenue."}
],
7: [
 {q:"House banks in S/4HANA are maintained with…", o:["FI12_HBANK","FI01","FBZP","OT83"], a:0, e:"FI12_HBANK plus Bank Account Management for accounts. FI01 creates bank keys."},
 {q:"EBS global settings T-code?", o:["OT83","FF_5","FEBAN","FF67"], a:0, e:"OT83 holds account symbols, posting rules and transaction types."},
 {q:"Which bank account is normally NOT open-item managed?", o:["Main bank account","Incoming clearing","Outgoing clearing","Cheques issued"], a:0, e:"The main account mirrors the bank; clearing accounts hold open items."},
 {q:"Cheque issued but not presented: from book balance you…", o:["Add it","Subtract it","Ignore it","Reverse it"], a:0, e:"Bank hasn't paid it yet, so the bank balance is higher than the book balance."},
 {q:"Cash journal T-code?", o:["FBCJ","FCHI","FF67","FB50"], a:0, e:"FBCJ; config in FBCJC0, FBCJC2."},
 {q:"Common bank statement format in India?", o:["MT940","BAI2 only","IDoc ORDERS","EDI 850"], a:0, e:"MT940 (SWIFT) is common; BAI2 is US; CAMT.053 is ISO 20022."},
 {q:"T-code to void unused cheques?", o:["FCH3","FCH8","FCH5","FCHI"], a:0, e:"FCH3 voids unused cheques; FCH9 voids issued; FCH8 cancels payment."},
 {q:"Edit/post-process bank statements?", o:["FEBAN","FF_5","OT83","FBZP"], a:0, e:"FEBAN (also FEBA_BANK_STATEMENT)."}
],
8: [
 {q:"Telangana seller ships to Karnataka buyer. GST?", o:["CGST + SGST","IGST","UTGST","No GST"], a:1, e:"Inter-state supply attracts IGST."},
 {q:"IGST credit must be used first against…", o:["CGST","SGST","IGST","Cash"], a:2, e:"IGST credit goes first to IGST liability, then CGST and SGST."},
 {q:"CGST credit can be used against…", o:["CGST then IGST","SGST","Only cash","CGST then SGST"], a:0, e:"CGST credit cannot offset SGST."},
 {q:"Main GST rates after 22 Sept 2025?", o:["5%, 12%, 18%, 28%","5%, 18%, plus 40% on a small list","10%, 20%","Single 18%"], a:1, e:"GST 2.0 moved most items to 5% and 18%, with 40% for luxury/sin goods."},
 {q:"Professional fees ₹1,00,000 + 18% GST, TDS 10%. TDS amount?", o:["₹11,800","₹10,000","₹1,800","₹18,000"], a:1, e:"TDS on the base excluding GST when GST is shown separately."},
 {q:"Indian condition-based tax procedure?", o:["TAXINJ","TAXINN","TAXUS","TAXD"], a:1, e:"TAXINN; TAXINJ was the older formula-based procedure."},
 {q:"Tax code maintenance T-code?", o:["FTXP","OB40","FV11","OBWW"], a:0, e:"FTXP; FV11 creates condition records; OB40 tax accounts."},
 {q:"TDS deposit due date (normal months)?", o:["7th of next month","20th of next month","Quarter end","30 April only"], a:0, e:"7th of the following month; March deductions by 30 April."},
 {q:"Rent of building ₹1,50,000/month: TDS rate?", o:["2%","5%","10%","1%"], a:2, e:"Land/building/furniture 10%; plant & machinery 2%. Threshold ₹50,000 a month."}
],
9: [
 {q:"Distribution keeps which cost element on the receiver?", o:["Secondary 42","Original primary","Category 43","None"], a:1, e:"Distribution moves primary costs under their original elements."},
 {q:"Assessment uses cost element category…", o:["1","21","42","43"], a:2, e:"42 = assessment; 43 = activity allocation; 21 = internal settlement."},
 {q:"Create cost centre T-code?", o:["KS01","KE51","KO01","KL01"], a:0, e:"KS01. KE51 profit centre, KO01 internal order, KL01 activity type."},
 {q:"Real internal orders must be…", o:["Settled","Deleted","Parked","Assessed"], a:0, e:"Real orders carry costs and are settled (KO88) to receivers."},
 {q:"Statistical key figures are posted with…", o:["KB31N","KB21N","KSU5","KP26"], a:0, e:"KB31N actual SKF; KB21N activity allocation."},
 {q:"Standard cost estimate T-code?", o:["CK11N","CK40N","KKS1","CO88"], a:0, e:"CK11N single; CK40N costing run; CK24 releases price."},
 {q:"Account-based COPA in S/4HANA is called…", o:["Margin Analysis","Costing-based COPA","EC-PCA","Profit Center Accounting"], a:0, e:"Margin Analysis lives in ACDOCA."},
 {q:"Controlling area is maintained in…", o:["OKKP","OX02","OKEQ","KANK"], a:0, e:"OKKP; OKEQ versions; KANK number ranges."}
],
10: [
 {q:"MM automatic account determination?", o:["OBYC","VKOA","AO90","OB40"], a:0, e:"OBYC with transaction keys BSX, WRX, GBB, PRD…"},
 {q:"Transaction key for inventory posting?", o:["BSX","WRX","PRD","GBB"], a:0, e:"BSX inventory; WRX GR/IR; PRD price difference."},
 {q:"Goods receipt against PO posts…", o:["Dr Vendor Cr Bank","Dr Inventory Cr GR/IR","Dr GR/IR Cr Vendor","Dr COGS Cr Inventory"], a:1, e:"MIGO 101: inventory (BSX) Dr, GR/IR (WRX) Cr."},
 {q:"Post goods issue in O2C posts…", o:["Dr Customer Cr Revenue","Dr COGS Cr Inventory","Dr Bank Cr Customer","Dr Inventory Cr GR/IR"], a:1, e:"PGI (601): COGS Dr via GBB-VAX, inventory Cr."},
 {q:"Revenue account key in SD pricing?", o:["ERL","ERS","MWS","ERF"], a:0, e:"ERL revenue; ERS deductions; ERF freight; MWS output tax."},
 {q:"In P2P, MIRO debits…", o:["Inventory","GR/IR and input tax","Bank","Revenue"], a:1, e:"Invoice clears GR/IR (Dr) and credits the vendor, with input GST Dr."},
 {q:"Billing not passed to accounting is released with…", o:["VFX3","VF01","VKOA","VL02N"], a:0, e:"VFX3 lists billing documents blocked for accounting."},
 {q:"Valuation class comes from…", o:["Material master accounting view","Vendor master","GL master","Plant"], a:0, e:"The accounting 1 view of the material master."}
],
11: [
 {q:"Standard document splitting method?", o:["0000000012","0000000001","0000000099","1000"], a:0, e:"0000000012 is the standard splitting method."},
 {q:"Ledger configuration T-code in S/4HANA?", o:["FINSC_LEDGER","OB13","OBY6","FAGLGVTR"], a:0, e:"FINSC_LEDGER defines ledgers and currency types."},
 {q:"Material Ledger in S/4HANA is…", o:["Optional","Mandatory","Removed","Only for IS-Retail"], a:1, e:"ML is mandatory for valuation; actual costing remains optional."},
 {q:"Migration cockpit Fiori app?", o:["Migrate Your Data","Manage Journal Entries","Data Load Monitor","Query Browser"], a:0, e:"'Migrate Your Data'; LTMC in older releases."},
 {q:"Balance carry-forward of GL in S/4HANA?", o:["F.16","FAGLGVTR","F.07","AJRW"], a:1, e:"FAGLGVTR; F.07 carries forward AR/AP."},
 {q:"Converting ECC to S/4HANA keeping history is called…", o:["Greenfield","Brownfield (system conversion)","Bluefield only","Upgrade to ECC 7"], a:1, e:"System conversion = brownfield."},
 {q:"Currency type 10 means…", o:["Transaction currency","Company code currency","Group currency","Hard currency"], a:1, e:"00 document, 10 company code, 20 controlling area, 30 group."},
 {q:"Parallel accounting approach SAP favours in S/4HANA?", o:["Accounts approach","Ledger approach","Special ledger","Profit centre approach"], a:1, e:"Ledger approach with leading and non-leading ledgers."}
],
12: [
 {q:"Current SAP implementation methodology?", o:["ASAP","SAP Activate","Waterfall only","ITIL"], a:1, e:"SAP Activate: Discover, Prepare, Explore, Realize, Deploy, Run."},
 {q:"Fit-to-standard workshops happen in…", o:["Explore","Deploy","Run","Prepare"], a:0, e:"Explore phase validates standard processes and finds gaps."},
 {q:"STAR stands for…", o:["Situation, Task, Action, Result","Start, Test, Accept, Run","Scope, Time, Approach, Risk","Setup, Train, Audit, Report"], a:0, e:"A structure for project stories in interviews."},
 {q:"Why run depreciation before cost allocations?", o:["Allocations need final service cost centre costs","Depreciation needs allocations","No reason","Tax law"], a:0, e:"Service cost centres must carry their depreciation before being allocated."},
 {q:"In a resume, listing T-codes you have never used…", o:["Is fine","Invites probing and damages trust","Is required","Helps ATS only"], a:1, e:"Interviewers ask about what you list. Be honest and specific."},
 {q:"UAT is mainly performed by…", o:["Business users","Basis team only","SAP SE","Auditors"], a:0, e:"User acceptance testing is done by key users to sign off."}
]
};
