/* Part 7: Bank Accounting */
(window.P = window.P || []).push({
  n: 7, id: "bank", t: "Bank Accounting",
  d: "House banks, bank GL design, statements, reconciliation, cash journal and cheques.",
  go: ["brs"],
  L: [
    { t: "House bank",
      b: ["A house bank is a bank where the company code holds accounts. It has a 5-character ID, points to a bank key from the bank directory, and holds one or more account IDs, each linked to a GL account.",
          "The payment program, EBS and cheque management all use house bank and account ID."],
      tc: [["FI12", "Maintain house banks (ECC)"], ["FI12_HBANK", "House banks (S/4)"], ["NWBC / Manage Bank Accounts", "Bank Account Management (S/4)"]],
      fi: ["Manage Bank Accounts", "Manage Banks"],
      ex: "Navya has house bank HDFC1 (HDFC Bank, Banjara Hills branch, IFSC used as bank key) with account IDs CUR01 (current account, GL 200000) and EEFC1 (USD account for exports).",
      s4: "In S/4HANA bank accounts are master data managed in Bank Account Management (Fiori), with change approval workflows; FI12_HBANK maintains the house bank ID and link." },

    { t: "Bank master data",
      b: ["The bank directory stores every bank the company deals with: its own house banks and vendors' and customers' banks. In India the bank key is usually the IFSC code; SWIFT/BIC is stored for foreign banks.",
          "Bank details in vendor masters reference this directory, so the payment program knows where to send money."],
      tc: [["FI01", "Create bank"], ["FI02", "Change bank"], ["FI03", "Display bank"], ["BAUP", "Import bank directory"]],
      ex: "Navya's vendor Godavari Metals banks with State Bank of India, Secunderabad. The vendor master's bank tab holds IFSC (bank key), account number and account holder name." },

    { t: "Bank GL accounts",
      b: ["Good practice is one main bank GL account per bank account plus clearing (sub) accounts for transactions in transit: incoming payments, outgoing payments (cheques, transfers), and sometimes bank charges. Payments post to clearing accounts; the bank statement moves amounts from clearing to the main account.",
          "This way the main account always equals the bank's balance and the clearing accounts' open items are exactly the reconciling items."],
      tbl: { h: ["Account", "Name", "Open item mgmt"], r: [["200000", "HDFC Bank main", "No"], ["200010", "HDFC incoming clearing", "Yes"], ["200020", "HDFC outgoing clearing", "Yes"], ["200030", "HDFC cheques issued", "Yes"]] },
      k: ["Field status group G005 (bank accounts) makes value date required", "Set 'Post automatically only' on main account if all postings come through EBS", "House bank and account ID in the GL master link the account to the bank"] },

    { t: "Incoming bank transactions",
      b: ["When a customer pays, the receipt is first posted against the customer and the incoming clearing account. When the bank statement arrives, the bank line credits incoming clearing and debits the main bank account, clearing the open item.",
          "With EBS, both steps can happen automatically if the statement note contains the invoice or document number."],
      je: [["D", "200010 HDFC incoming clearing", 2360000, "40"], ["C", "C1001 Sri Lakshmi Traders", 2360000, "15"], ["D", "200000 HDFC Bank main (on statement)", 2360000, "40"], ["C", "200010 HDFC incoming clearing (cleared)", 2360000, "50"]],
      ex: "A ₹23,60,000 RTGS from Sri Lakshmi Traders. AR posts F-28 on the day of the remittance advice; the MT940 statement next morning clears it." },

    { t: "Outgoing bank transactions",
      b: ["Vendor payments (F-53 or F110) debit the vendor and credit the outgoing clearing account. When the bank debits the account, the statement line debits outgoing clearing and credits the main bank account.",
          "Cheques sit on the clearing account until presented; transfers clear within a day."],
      je: [["D", "V2003 Rao & Associates", 108000, "25"], ["C", "200020 HDFC outgoing clearing", 108000, "50"], ["D", "200020 HDFC outgoing clearing (on statement)", 108000, "40"], ["C", "200000 HDFC Bank main", 108000, "50"]],
      ex: "Navya's F110 on Tuesday creates an H2H bank file for 34 vendors. HDFC debits the account the same day; Wednesday's statement clears all 34 items." },

    { t: "Bank reconciliation",
      b: ["Bank reconciliation proves that the bank balance in the books agrees with the bank's statement. Differences come from timing (cheques issued but not presented, deposits not yet credited) and from items the bank knows first (bank charges, interest, direct debits).",
          "The bank reconciliation statement (BRS) starts from one balance and adjusts for each reconciling item to reach the other. With the clearing-account design, the open items on clearing accounts are the BRS."],
      tbl: { h: ["Start from book balance", "Adjust"], r: [["Add", "Cheques issued but not yet presented"], ["Less", "Cheques deposited but not yet credited"], ["Less", "Bank charges not yet booked"], ["Add", "Interest credited by bank not yet booked"], ["Result", "Balance as per bank statement"]] },
      tc: [["FF67", "Manual bank statement"], ["FEBAN", "Post-process electronic bank statement"], ["FBL3N/FAGLL03", "Open items on clearing accounts"]],
      ex: "Navya's book balance on 30 Apr is ₹28,50,000. Cheque 004512 of ₹1,20,000 to a vendor is not yet presented; a ₹3,00,000 cheque deposit is not yet credited; bank charges ₹1,180 not booked. Bank shows ₹26,68,820.",
      go: "brs" },

    { t: "Electronic Bank Statement (EBS)",
      b: ["EBS imports the bank's statement file (MT940 is common in India; also BAI2, CAMT.053) and posts automatically. Each bank transaction code (external transaction) maps to a posting rule, which says which accounts to debit and credit in GL (posting area 1) and subledger (posting area 2). Interpretation algorithms read the note to find documents to clear.",
          "Items the system cannot match go to post-processing (FEBAN), where users assign them manually."],
      cfg: "SPRO → Financial Accounting → Bank Accounting → Business Transactions → Payment Transactions → Electronic Bank Statement → Make Global Settings for Electronic Bank Statement (OT83)",
      tc: [["OT83", "EBS global settings: account symbols, posting rules, transaction types"], ["FF_5", "Import electronic bank statement"], ["FEBAN", "Edit/post-process bank statement"], ["FEBA_BANK_STATEMENT", "Reprocess bank statement items"]],
      fi: ["Manage Bank Statements", "Reprocess Bank Statement Items", "Manage Incoming Payment Files"],
      tbl: { h: ["Step", "Example"], r: [["Account symbols", "BANK → 200000, INCL → 200010, OUTCL → 200020, CHRG → 460000"], ["Posting rule", "ZRCV: Dr BANK Cr INCL (area 1)"], ["Transaction type", "HDFC-MT940"], ["External code → rule", "NEFT CR → ZRCV, algorithm 001"], ["Assign to bank account", "HDFC1 / CUR01 → HDFC-MT940"]] },
      k: ["Algorithm 001 = standard (search by document number or reference)", "Algorithm 011 = outgoing cheque where cheque number differs from payment document number", "Unmatched items must be cleared daily or BRS ages"] },

    { t: "Bank clearing accounts",
      b: ["Clearing accounts are open-item managed GL accounts that hold transactions in transit. They let you post a payment before the bank confirms it and then clear it when the statement arrives, so every reconciling item stays visible as an open item.",
          "A healthy clearing account has only recent open items. Old items mean missing statement postings, duplicate payments, or wrongly cleared entries."],
      tc: [["F-03", "Manual clearing of GL open items"], ["F.13", "Automatic clearing"], ["FAGLL03", "Open items report"]],
      ex: "In Navya's 200020 outgoing clearing, a ₹45,000 item has been open since January. Investigation shows the cheque was never presented and the vendor lost it: cancel with FCH8 and reissue." },

    { t: "Cash journal",
      b: ["The cash journal (FBCJ) manages petty cash. Each cash journal is linked to a GL account and has business transactions: E expense, R revenue, B cash transfer to/from bank, C transfer between cash journals, D customer, K vendor. Users enter receipts and payments; saved entries post to the GL.",
          "It prints a cash book and supports closing balances by day."],
      cfg: "SPRO → Financial Accounting → Bank Accounting → Business Transactions → Cash Journal",
      tc: [["FBCJ", "Cash journal"], ["FBCJC0", "Define cash journal"], ["FBCJC2", "Business transactions"], ["FBCJC3", "Print parameters"]],
      je: [["D", "48xxxx Office expenses (cost centre NA-ADMIN)", 2500, "40"], ["C", "210000 Cash in hand", 2500, "50"]],
      ex: "Navya's Hyderabad office cash journal 0001 opens with ₹25,000 withdrawn from HDFC (transaction B). Courier ₹850, tea and snacks ₹1,650 (transaction E). Closing balance ₹22,500.",
      k: ["Cash transactions above ₹10,000 per day to one person are disallowed for income tax; above ₹2 lakh receipt is prohibited", "Daily cash count supports internal audit"] },

    { t: "Check management",
      b: ["Cheque management controls pre-numbered cheque stationery. Cheque lots (FCHI) define number ranges per house bank account and payment method; each payment run or manual cheque consumes a number and records it in the cheque register.",
          "Wrongly printed or lost cheques are voided; issued cheques can be cancelled together with the payment document."],
      tc: [["FCHI", "Cheque lots"], ["FCH5", "Create manual cheque"], ["FCH1", "Display cheque"], ["FCH3", "Void unused cheques"], ["FCH9", "Void issued cheque"], ["FCH8", "Cancel payment (reverse and void)"], ["FCH7", "Reprint cheque"], ["FCHN", "Cheque register"]],
      ex: "Navya's lot 1 covers cheques 004501–004600 for HDFC1/CUR01, method C. A cheque spoiled at printing is voided with FCH3 reason 'damaged'." }
  ]
});
