/* Part 10: Integration */
(window.P = window.P || []).push({
  n: 10, id: "integration", t: "Integration",
  d: "How logistics, assets, banks and tax flow into FI, and the three end-to-end business processes.",
  go: ["flows"],
  L: [
    { t: "FI-MM integration",
      b: ["Every valuated goods movement and invoice in MM posts to FI through automatic account determination (OBYC). The chain is: movement type → transaction/event key (BSX, WRX, GBB, PRD…) → account modifier (for GBB) → valuation class from the material master → GL account, by chart of accounts and valuation grouping code (valuation area grouping)."],
      tc: [["OBYC", "MM automatic account determination"], ["OMWD", "Valuation grouping code"], ["OMSK", "Valuation classes and account category reference"], ["OMWB", "Simulate account determination"]],
      tbl: { h: ["Key", "Meaning", "Example account"], r: [["BSX", "Inventory posting", "150000 Raw material inventory"], ["WRX", "GR/IR clearing", "196000 GR/IR"], ["GBB-VBR", "Consumption for internal goods issue", "400000 Raw material consumption"], ["GBB-AUF", "Goods receipt for production order (offset)", "5xxxxx Factory output"], ["PRD", "Price difference", "48xxxx Price variance"], ["KDM", "Exchange rate difference (MM)", "47xxxx FX difference"], ["FRL/FR1", "Freight clearing / provision", "19xxxx Freight clearing"]] },
      je: [["D", "150000 Raw material inventory (BSX)", 500000, "89"], ["C", "196000 GR/IR clearing (WRX)", 500000, "96"]],
      ex: "MIGO 101 at Navya for 10 tonnes of copper at PO price ₹50/kg: inventory ₹5,00,000 Dr (BSX), GR/IR Cr (WRX). Valuation class 3000 (raw materials) drives the inventory account.",
      k: ["Valuation class comes from the accounting view of the material master", "Account category reference links material types to allowed valuation classes", "Moving average price (V) vs standard price (S) changes who absorbs price differences"] },

    { t: "FI-SD integration",
      b: ["Billing documents post to FI through revenue account determination (VKOA). Condition types in pricing carry account keys: ERL revenue, ERS sales deductions (discounts), ERF freight revenue, MWS output tax. VKOA finds the GL account by application (V), condition type (KOFI), chart of accounts, sales organisation, customer account assignment group, material account assignment group and account key.",
          "Customer recon account comes from the payer's master; output tax accounts from OB40 via the tax condition account key."],
      tc: [["VKOA", "Revenue account determination"], ["OV77", "Customer account assignment groups"], ["OVK5", "Material account assignment groups"], ["VFX3", "Release billing documents blocked for accounting"]],
      je: [["D", "C1001 Sri Lakshmi Traders (payer recon 140000)", 2360000, "01"], ["C", "800000 Sales revenue (ERL)", 2000000, "50"], ["C", "190020 Output IGST (via tax account key)", 360000, "50"]],
      ex: "Navya maps customer group 01 (domestic) + material group 10 (kitchen) + ERL → 800000; customer group 02 (export) → 800100 Export sales.",
      k: ["Billing stuck in VFX3 usually means a missing VKOA entry or a closed period", "PGI (goods issue) posts COGS via OBYC (GBB-VAX), not VKOA"] },

    { t: "FI-PP integration",
      b: ["Production postings flow into FI and CO through the production order life cycle: goods issue of components (movement 261) debits the order and credits inventory; activity confirmations charge machine and labour cost from cost centres; goods receipt of finished goods (101) debits FG inventory and credits the order (factory output); at period-end, overhead is applied, WIP calculated, variances determined and the order settled.",
          "With standard price for FG, the difference between actual order cost and standard goes to price difference on settlement."],
      tc: [["CO01", "Create production order"], ["MIGO 261", "Goods issue to order"], ["CO11N", "Confirmation"], ["MIGO 101", "Goods receipt from order"], ["KKS1", "Variance calculation"], ["CO88", "Collective settlement"]],
      je: [["D", "152000 Finished goods inventory (BSX)", 5836000, ""], ["C", "5xxxxx Factory output – production order (GBB-AUF)", 5836000, ""]],
      ex: "Order for 2,000 MG-750 at standard ₹2,918: FG receipt ₹58,36,000. Actual order costs ₹60,20,000. Settlement posts ₹1,84,000 unfavourable variance to price difference." },

    { t: "FI-AA integration",
      b: ["Asset Accounting posts to the GL through account determination in AO90: for each account determination key (from the asset class), it gives APC, accumulated depreciation, depreciation expense, gain/loss and clearing accounts. Purchasing integrates through account assignment category A on the PO, which capitalises the asset at goods receipt or invoice.",
          "Depreciation (AFAB) posts per cost centre to CO, so production cost centres carry their machine depreciation."],
      tc: [["AO90", "Asset account determination"], ["OAOA", "Asset class with account determination key"], ["ME21N (A)", "PO with account assignment asset"], ["AFAB", "Depreciation run"]],
      ex: "Navya's CNC machine was bought on a PO with account assignment A, asset 200015-0. MIGO 101 debited the asset directly (APC 170000), and MIRO cleared GR/IR." },

    { t: "FI-Bank integration",
      b: ["Bank integration covers payment programs (F110 creating bank files through Payment Medium Workbench), electronic bank statements (FF_5/FEBAN) clearing open items, house bank master data, and cash management/liquidity forecasts.",
          "Many Indian companies use host-to-host (H2H) links or SAP Multi-Bank Connectivity to send payment files and receive MT940 statements automatically."],
      tc: [["F110", "Payment run → DME file"], ["OBPM1–OBPM4", "Payment Medium Workbench"], ["FF_5", "Import bank statement"], ["FF7A / FF7B", "Cash position / liquidity forecast (ECC)"]],
      fi: ["Cash Position", "Liquidity Forecast", "Manage Bank Statements"],
      s4: "In S/4HANA, Cash Management (powered by One Exposure from Operations) replaces FF7A/FF7B with Fiori apps like Cash Position and Liquidity Forecast." },

    { t: "FI-Tax integration",
      b: ["Tax integration determines and posts GST automatically from MM (PO tax code into MIRO), SD (pricing conditions into billing) and FI (tax code in FB60/FB70). Tax accounts come from OB40 by account key. Withholding tax integrates through the vendor master and EWT types.",
          "Statutory reporting then reads the tax lines: GSTR-1 from output tax, GSTR-2B reconciliation from input tax, TDS returns from withholding tax items."],
      tc: [["OB40", "Tax account determination"], ["FTXP", "Tax codes"], ["FV11", "Tax condition records"], ["OBWW", "WHT accounts"]],
      ex: "A Navya PO for motors from Mumbai Circuits carries tax code I8 (18%, IGST via inter-state condition record). MIRO posts input IGST to 180020 without the AP clerk choosing an account." },

    { t: "Procure to Pay (P2P)",
      b: ["P2P is the purchase cycle from need to payment. Finance sees it in three postings: goods receipt, invoice, payment. The GR/IR account bridges goods receipt and invoice."],
      tbl: { h: ["Step", "T-code", "Accounting"], r: [["Purchase requisition", "ME51N", "None"], ["Purchase order", "ME21N", "None (commitment in CO if set)"], ["Goods receipt", "MIGO 101", "Dr Inventory (BSX) / Cr GR/IR (WRX)"], ["Invoice verification", "MIRO", "Dr GR/IR, Dr Input GST / Cr Vendor (+ TDS)"], ["Payment", "F110 / F-53", "Dr Vendor / Cr Bank clearing"], ["Bank statement", "FF_5", "Dr Bank clearing / Cr Bank main"]] },
      ex: "Navya buys 10 t copper at ₹50/kg + 18% GST from Godavari Metals: GR ₹5,00,000; MIRO ₹5,00,000 + ₹90,000 GST = ₹5,90,000 (TDS under purchase-of-goods applies only above ₹50 lakh a year); F110 pays ₹5,90,000.",
      go: "flows" },

    { t: "Order to Cash (O2C)",
      b: ["O2C is the sales cycle. Finance sees goods issue (COGS) and billing (revenue, receivable, output tax), then the customer receipt."],
      tbl: { h: ["Step", "T-code", "Accounting"], r: [["Inquiry/quotation", "VA11 / VA21", "None"], ["Sales order (credit check)", "VA01", "None"], ["Delivery & picking", "VL01N", "None"], ["Post goods issue", "VL02N (PGI, mvt 601)", "Dr COGS (GBB-VAX) / Cr FG inventory (BSX)"], ["Billing", "VF01", "Dr Customer / Cr Revenue / Cr Output GST"], ["Receipt", "F-28 / EBS", "Dr Bank clearing / Cr Customer"]] },
      ex: "500 MG-750 to Sri Lakshmi Traders: PGI at standard cost 500 × ₹2,918 = ₹14,59,000; billing ₹20,00,000 + IGST ₹3,60,000; receipt ₹23,60,000. Gross margin ₹5,41,000.",
      go: "flows" },

    { t: "Record to Report (R2R)",
      b: ["R2R is the accounting cycle from recording transactions to publishing financial statements: journal entries, accruals, depreciation, revaluation, reconciliations, allocations, closing and reporting.",
          "Its quality decides how fast and reliable month-end close is."],
      tbl: { h: ["Step", "T-code"], r: [["Manual journals & accruals", "FB50, FBS1"], ["Recurring entries", "F.14"], ["Depreciation", "AFAB"], ["GR/IR clearing & regrouping", "F.13, F.19 / FAGL_GRIR"], ["Foreign currency valuation", "FAGL_FCV"], ["Allocations & settlements", "KSU5, KSV5, KO88"], ["Reconciliations", "FBL3N/FAGLL03, F.03"], ["Close periods", "OB52, OKP1"], ["Financial statements", "F.01 / Fiori"]] },
      ex: "Navya targets a day-5 close: day 1 accruals and GR/IR, day 2 depreciation and FX, day 3 allocations and settlements, day 4 reconciliations and review, day 5 statements to the CFO.",
      go: "flows" }
  ]
});
