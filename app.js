{
/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const inr = n => (n < 0 ? "−" : "") + "₹" + Math.abs(Math.round(n)).toLocaleString("en-IN");
const num = n => Math.round(n).toLocaleString("en-IN");
const pad = n => String(n).padStart(2, "0");
const localDate = (d = new Date()) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const pd = s => { const [y, m, d] = String(s).split("-").map(Number); return new Date(y, (m || 1) - 1, d || 1); };
const addDays = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return localDate(d); };
const days = (a, b) => Math.round((pd(b) - pd(a)) / 864e5);
const fdate = s => { const d = pd(s); return d.getDate() + " " + d.toLocaleString("en-IN", { month: "short" }) + " " + d.getFullYear(); };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const view = $("#view");
const clone = o => (typeof structuredClone === "function" ? structuredClone(o) : JSON.parse(JSON.stringify(o)));

/* ---------- data ---------- */
const PARTS = (window.P || []).sort((a, b) => a.n - b.n);
const LES = [];
PARTS.forEach(p => p.L.forEach((l, i) => { l.id = p.n + "-" + (i + 1); l.p = p.n; l.i = i; LES.push(l); }));
const LID = Object.fromEntries(LES.map(l => [l.id, l]));
const TOOLS = {
  sim: ["Posting simulator", "Post documents with posting keys and watch ledgers, trial balance, P&L and balance sheet update."],
  gst: ["GST calculator", "CGST, SGST, UTGST or IGST by state, the journal entry, and monthly ITC set-off."],
  tds: ["TDS calculator", "Section-wise TDS with thresholds, no-PAN rate, due date and entry."],
  dep: ["Depreciation calculator", "Companies Act SLM/WDV vs Income Tax WDV, year by year."],
  brs: ["Bank reconciliation", "Match a bank statement to the books and prepare the BRS."],
  app: ["Payment run (F110)", "Parameters, proposal, exceptions, payment and bank file."],
  aging: ["Ageing & dunning", "Bucket open items, set dunning levels and calculate DSO."],
  co: ["Cost allocation", "Distribution vs assessment with your own tracing factors."],
  flows: ["P2P, O2C, R2R", "Step through each process with T-codes and live T-accounts."],
  project: ["End-to-end project", "Set up Navya Appliances and run it through month and year end."],
  cases: ["Two real-world projects", "An S/4HANA implementation and a support project, with resume lines and interview stories."],
  interview: ["Interview bank", "Model answers filtered by part and level."],
  mock: ["Mock interview", "Timed questions, reveal answers, rate yourself."],
  scen: ["Real-time scenarios", "Support tickets and how a consultant solves them."],
  errors: ["Error doctor", "Common FICO error messages, causes and fixes."],
  resume: ["Resume guide", "Structure, strong bullets and red flags."],
  tcodes: ["T-code cheat sheet", "Every T-code in the course, searchable."],
  tables: ["SAP tables reference", "The FI/CO tables interviewers ask about, with S/4HANA changes."],
  drill: ["T-code drill", "Flashcards to lock T-codes into memory."]
};
const ICON = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  learn: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M8 7h7"/>',
  practice: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10"/>',
  interview: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  tc: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h2M7 14h6M13 10h4"/>'
};
const ic = (n, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]}</svg>`;

/* ---------- state ---------- */
const KEY = "ficoLab.v1";
const DEF = { prac: {}, lab: {}, caseTab: {}, caseDone: {}, done: {}, qz: {}, qbest: {}, proj: {}, docs: [], nr: {}, draft: null, open: { fy: 2026, from: 1, to: 12 }, simTab: "post", inp: {}, conf: {}, mock: null, mockHist: [], drill: null, brs: null, app: null, flow: { k: "p2p", i: 0 }, streak: { d: "", n: 0 }, last: "" };
let S;
try { S = Object.assign(clone(DEF), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { S = clone(DEF); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => S);
const touchStreak = () => {
  const t = localDate(), y = addDays(t, -1);
  if (S.streak.d === t) return;
  S.streak = { d: t, n: S.streak.d === y ? S.streak.n + 1 : 1 };
};
const inp = (id, d) => (S.inp[id] ?? d);

/* ---------- progress ---------- */
const partDone = n => LES.filter(l => l.p === n && S.done[l.id]).length;
const totalDone = () => LES.filter(l => S.done[l.id]).length;
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const bar = (p, cls = "") => `<div class="bar ${cls}" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`;
const ring = (p, size = 96) => { const r = size / 2 - 7, c = 2 * Math.PI * r; return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-label="${p}% complete"><circle cx="${size/2}" cy="${size/2}" r="${r}" class="rbg"/><circle cx="${size/2}" cy="${size/2}" r="${r}" class="rfg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p / 100)}"/><text x="50%" y="50%" dy=".35em" text-anchor="middle">${p}%</text></svg>`; };

/* ---------- shared renderers ---------- */
const jeTable = (je, note) => {
  if (!je || !je.length) return "";
  let d = 0, c = 0;
  const rows = je.map(([s, a, amt, pk]) => { s === "D" ? d += amt : c += amt; return `<tr><td class="pk">${esc(pk || "")}</td><td>${esc(a)}</td><td class="num dr">${s === "D" ? num(amt) : ""}</td><td class="num cr">${s === "C" ? num(amt) : ""}</td></tr>`; }).join("");
  return `<div class="scroll"><table class="je"><thead><tr><th>PK</th><th>Account</th><th class="num">Debit ₹</th><th class="num">Credit ₹</th></tr></thead><tbody>${rows}</tbody><tfoot><tr><td></td><td>Total</td><td class="num dr">${num(d)}</td><td class="num cr">${num(c)}</td></tr></tfoot></table></div>${note ? `<p class="small">${note}</p>` : ""}`;
};
const tbl = t => `<div class="scroll"><table class="grid"><thead><tr>${t.h.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${t.r.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' class="name"' : ""}>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const tcList = tc => `<ul class="tcl">${tc.map(([c, d]) => `<li><code>${esc(c)}</code><span>${esc(d)}</span></li>`).join("")}</ul>`;
const crumbs = a => `<nav class="crumbs">${a.map(([t, h]) => h ? `<a href="#${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`).join('<span class="sep">/</span>')}</nav>`;
const toolCard = k => `<a class="tool" href="#${k}"><b>${esc(TOOLS[k][0])}</b><span>${esc(TOOLS[k][1])}</span></a>`;
const field = (id, label, html) => `<label class="fld" for="${id}"><span>${label}</span>${html}</label>`;
const numIn = (id, d, extra = "") => `<input id="${id}" type="number" inputmode="decimal" value="${esc(inp(id, d))}" data-in="${id}" ${extra}>`;
const sel = (id, d, opts) => `<select id="${id}" data-in="${id}">${opts.map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}"${String(inp(id, d)) === String(v) ? " selected" : ""}>${esc(t)}</option>`; }).join("")}</select>`;
const dateIn = (id, d) => `<input id="${id}" type="date" value="${esc(inp(id, d))}" data-in="${id}">`;

/* ---------- HOME ---------- */
function vHome() {
  const td = totalDone(), p = pct(td, LES.length);
  const next = LES.find(l => !S.done[l.id]) || LES[0];
  const cont = S.last && LID[S.last] ? LID[S.last] : next;
  const last = S.docs.filter(d => !d.rv).slice(-1)[0];
  const sample = last ? last : { no: 100000017, dt: "KR", date: "2026-04-18", text: "Rao & Associates – audit support", lines: [{ pk: "40", acc: "440000", amt: 100000, cc: "NA-ADMIN" }, { pk: "40", acc: "180000", amt: 9000 }, { pk: "40", acc: "180010", amt: 9000 }, { pk: "31", acc: "V2003", amt: 108000 }, { pk: "50", acc: "195000", amt: 10000 }] };
  return `
  <section class="hero">
    <div class="hero-l">
      <p class="kicker">Navya Appliances Pvt Ltd · company code NA01 · FY 2026-27</p>
      <h1>SAP FICO learning lab</h1>
      <p class="lede">Twelve parts, ${LES.length} lessons with Indian business examples, ten working simulators, a full company-code project and interview preparation.</p>
      <div class="hero-prog">${ring(p)}<div><b>${td} of ${LES.length} lessons learned</b><span>${S.streak.n ? `${S.streak.n}-day streak` : "Start your streak today"}</span></div></div>
      <div class="row">
        <a class="btn pri" href="#lesson-${cont.id}">${S.last ? "Continue" : "Start"}: ${esc(cont.t)}</a>
        <a class="btn" href="#sim">Open posting simulator</a>
      </div>
    </div>
    <div class="hero-r">${docPlate(sample, !last)}</div>
  </section>
  <section class="band">
    <div class="sh"><h2>The course</h2><a href="#learn">All parts</a></div>
    <div class="parts">${PARTS.map(partCard).join("")}</div>
  </section>
  <section class="band alt">
    <div class="sh"><h2>Practise like it's your client's system</h2><a href="#practice">All tools</a></div>
    <div class="tools">${["sim", "project", "cases", "flows", "gst", "tds", "dep", "brs", "app", "aging", "co"].map(toolCard).join("")}</div>
  </section>
  <section class="band">
    <div class="sh"><h2>Get interview-ready</h2><a href="#interview">Question bank</a></div>
    <div class="tools">${["cases", "interview", "mock", "scen", "errors", "resume", "tables", "drill"].map(toolCard).join("")}</div>
  </section>`;
}
function docPlate(d, isSample) {
  let dr = 0, cr = 0;
  const lines = d.lines.map(l => { const k = PK[l.pk]; const s = k ? k[0] : "D"; s === "D" ? dr += +l.amt : cr += +l.amt; return `<tr><td class="pk">${esc(l.pk)}</td><td>${esc(accName(l.acc))}${l.cc ? `<small>${esc(l.cc)}</small>` : ""}</td><td class="num dr">${s === "D" ? num(l.amt) : ""}</td><td class="num cr">${s === "C" ? num(l.amt) : ""}</td></tr>`; }).join("");
  return `<figure class="plate">
    <div class="plate-h"><div><span>Document</span><b>${esc(d.no)}</b></div><div><span>Type</span><b>${esc(d.dt)}</b></div><div><span>Posting date</span><b>${fdate(d.date)}</b></div><div><span>Company code</span><b>NA01</b></div></div>
    <p class="plate-t">${esc(d.text || "")}</p>
    <div class="scroll"><table class="je"><thead><tr><th>PK</th><th>Account</th><th class="num">Debit</th><th class="num">Credit</th></tr></thead><tbody>${lines}</tbody><tfoot><tr><td></td><td>Balanced</td><td class="num dr">${num(dr)}</td><td class="num cr">${num(cr)}</td></tr></tfoot></table></div>
    <figcaption>${isSample ? "Sample document: debits in blue, credits in red. Post your own in the simulator and it appears here." : "Your latest posting from the simulator."}</figcaption>
  </figure>`;
}
function partCard(p) {
  const d = partDone(p.n), b = S.qbest[p.n];
  return `<a class="part" href="#part-${p.n}"><span class="pn">Part ${p.n}</span><b>${esc(p.t)}</b><span class="pd">${esc(p.d)}</span>${bar(pct(d, p.L.length))}<span class="pm">${d}/${p.L.length} lessons${b != null ? ` · quiz best ${b}%` : ""}</span></a>`;
}

/* ---------- LEARN ---------- */
function vLearn() {
  return `<header class="ph"><h1>The course</h1><p>Work through the parts in order the first time; later, jump to what you need. Each part ends with a quiz.</p></header><div class="parts">${PARTS.map(partCard).join("")}</div>`;
}
function vPart(n) {
  const p = PARTS.find(x => x.n === n); if (!p) return vNotFound();
  const d = partDone(n);
  return `${crumbs([["Course", "learn"], ["Part " + n]])}
  <header class="ph"><p class="kicker">Part ${n} of ${PARTS.length}</p><h1>${esc(p.t)}</h1><p>${esc(p.d)}</p>${bar(pct(d, p.L.length))}<p class="small">${d} of ${p.L.length} learned${S.qbest[n] != null ? ` · quiz best ${S.qbest[n]}%` : ""}</p></header>
  <ol class="lessons">${p.L.map(l => `<li><a href="#lesson-${l.id}" class="${S.done[l.id] ? "done" : ""}"><span class="ck" aria-hidden="true"></span><span>${esc(l.t)}</span>${S.prac[l.id] ? `<em>practised</em>` : ""}</a></li>`).join("")}</ol>
  ${labBlock(n)}
  <div class="row"><a class="btn pri" href="#quiz-${n}">Take the Part ${n} quiz (${(QZ[n] || []).length} questions)</a>${(p.go || []).map(k => `<a class="btn" href="#${k}">${esc(TOOLS[k][0])}</a>`).join("")}</div>`;
}
function vLesson(id) {
  const l = LID[id]; if (!l) return vNotFound();
  S.last = id; save();
  const p = PARTS.find(x => x.n === l.p), i = LES.indexOf(l), prev = LES[i - 1], next = LES[i + 1];
  return `${crumbs([["Course", "learn"], ["Part " + l.p, "part-" + l.p], [l.t]])}
  <article class="lesson">
    <header class="ph"><p class="kicker">Part ${l.p} · lesson ${l.i + 1} of ${p.L.length}</p><h1>${esc(l.t)}</h1></header>
    <div class="prose">${l.b.map(t => `<p>${esc(t)}</p>`).join("")}</div>
    ${l.k ? `<section class="blk"><h2>Key points</h2><ul class="kp">${l.k.map(t => `<li>${esc(t)}</li>`).join("")}</ul></section>` : ""}
    ${l.tbl ? `<section class="blk">${tbl(l.tbl)}</section>` : ""}
    ${l.ex ? `<section class="ex"><h2>At Navya Appliances</h2><p>${esc(l.ex)}</p></section>` : ""}
    ${l.je ? `<section class="blk"><h2>Journal entry</h2>${jeTable(l.je)}</section>` : ""}
    ${l.cfg ? `<section class="blk"><h2>Configuration path</h2><div class="cfg"><code>${esc(l.cfg)}</code><button class="btn sm" data-act="copy" data-v="${esc(l.cfg)}">Copy</button></div></section>` : ""}
    ${l.tc ? `<section class="blk"><h2>T-codes</h2>${tcList(l.tc)}</section>` : ""}
    ${l.fi ? `<section class="blk"><h2>Fiori apps</h2><div class="chips">${l.fi.map(f => `<span class="chip">${esc(f)}</span>`).join("")}</div></section>` : ""}
    ${l.s4 ? `<section class="note"><h2>ECC vs S/4HANA</h2><p>${esc(l.s4)}</p></section>` : ""}
    ${pracBlock(l)}
    ${l.go && TOOLS[l.go] ? `<a class="try" href="#${l.go}"><span>Try it</span><b>${esc(TOOLS[l.go][0])}</b><em>${esc(TOOLS[l.go][1])}</em></a>` : ""}
    <div class="lnav">
      ${prev ? `<a class="btn" href="#lesson-${prev.id}">Previous</a>` : `<span></span>`}
      <button class="btn ${S.done[id] ? "" : "pri"}" data-act="done" data-id="${id}">${S.done[id] ? "Learned ✓ (undo)" : "Mark learned & next"}</button>
      ${next ? `<a class="btn" href="#lesson-${next.id}">Next</a>` : `<a class="btn" href="#quiz-${l.p}">Quiz</a>`}
    </div>
  </article>`;
}

/* ---------- PRACTICE ---------- */
const isCode = c => /^[A-Z][A-Z0-9_.\-]{1,20}$/.test(c) && !/^SAP$/.test(c);
function jeToDraft(l) {
  if (!l.je) return null;
  const lines = [];
  for (const [side, label, amt, pk0] of l.je) {
    const tok = String(label).split(/[\s/]+/).find(t => COAM[t] || SUBM[t]);
    if (!tok) return null;
    const t = COAM[tok] ? (COAM[tok][3] ? null : "S") : SUBM[tok].t;
    if (!t) return null;
    let pk = PK[pk0] && PK[pk0][1] === t && PK[pk0][0] === side ? pk0 : null;
    if (!pk) pk = { S: { D: "40", C: "50" }, D: { D: "01", C: "15" }, K: { D: "25", C: "31" }, A: { D: "70", C: "75" } }[t][side];
    lines.push({ pk, acc: tok, amt: String(amt), cc: t === "S" && COAM[tok][2] === "X" ? "NA-ADMIN" : "" });
  }
  const has = k => lines.some(x => PK[x.pk][1] === k);
  const dt = has("A") ? "AA" : has("K") ? (lines.some(x => x.pk === "25") ? "KZ" : "KR") : has("D") ? (lines.some(x => x.pk === "15") ? "DZ" : "DR") : "SA";
  return { dt, date: (S.draft && S.draft.date) || "2026-04-15", text: l.t, lines };
}
function pracBlock(l) {
  const c = PRAC[l.id];
  let app = c && c.app ? c.app.slice() : [], sap = c && c.sap ? c.sap.slice() : [];
  const dr = jeToDraft(l);
  if (!c) {
    if (dr) app.push("Press 'Practise this entry' to load the journal entry above into the posting simulator, press Check, then Post.", "Open the Ledgers tab and find each account you posted to.");
    const go = l.go || (PARTS.find(p => p.n === l.p).go || [])[0];
    if (go && TOOLS[go] && !dr) app.push(`Open ${TOOLS[go][0]} and work through it: ${TOOLS[go][1].replace(/\.$/, "").toLowerCase()}.`);
    if (l.cfg) sap.push(`Open SPRO and follow: ${l.cfg}. Read each field on the screen and note what it controls.`);
    (l.tc || []).filter(t => isCode(t[0])).slice(0, 3).forEach(t => sap.push(`Run ${t[0]} (${t[1]}) on a training system with Navya-style sample values and note what you see.`));
    if (l.je) sap.push("Post the journal entry above with FB50 (or F-02 using the posting keys shown), display it with FB03 and check the accounts in FAGLL03.");
  }
  const rc = (l.tc || []).find(t => isCode(t[0]));
  const done = !!S.prac[l.id];
  return `<section class="prac"><h2>Practice this</h2>
  <div class="two">
    ${app.length ? `<div><h3>In this app</h3><ol>${app.map(x => `<li>${esc(x)}</li>`).join("")}</ol></div>` : ""}
    ${sap.length ? `<div><h3>On an SAP training system</h3><ol>${sap.map(x => `<li>${esc(x)}</li>`).join("")}</ol></div>` : ""}
  </div>
  ${c && c.ok ? `<p class="okline"><b>You should see:</b> ${esc(c.ok)}</p>` : ""}
  <h3>Check yourself</h3><ul class="kp"><li>Close this page and explain "${esc(l.t)}" in three sentences using the Navya example.</li>${rc ? `<li>Without looking, name the T-code for: ${esc(rc[1])}. <details class="rev"><summary>Show answer</summary><code>${esc(rc[0])}</code></details></li>` : ""}${l.je ? `<li>Write the journal entry from memory, then compare with the table above.</li>` : ""}</ul>
  <div class="row">${dr ? `<button class="btn pri" data-act="loadje" data-id="${l.id}">Practise this entry in the simulator</button>` : ""}${l.go && TOOLS[l.go] ? `<a class="btn" href="#${l.go}">Open ${esc(TOOLS[l.go][0])}</a>` : ""}<button class="btn ${done ? "" : "ghost"}" data-act="pracdone" data-id="${l.id}" aria-pressed="${done}">${done ? "Practised ✓" : "I practised this"}</button></div></section>`;
}
function labBlock(n) {
  const L = (window.PLAB || {})[n]; if (!L) return "";
  return `<section class="blk"><h2>Part ${n} practice lab</h2><p class="small">Do these after the lessons. Each one joins several topics the way a real task does.</p>${L.map((x, i) => { const k = n + "-" + i, d = !!S.lab[k]; return `<div class="card lab ${d ? "done" : ""}"><h3>${i + 1}. ${esc(x.t)}</h3><div class="two">${x.app ? `<div><h4>In this app</h4><ol>${x.app.map(s => `<li>${esc(s)}</li>`).join("")}</ol></div>` : ""}${x.sap ? `<div><h4>On an SAP training system</h4><ol>${x.sap.map(s => `<li>${esc(s)}</li>`).join("")}</ol></div>` : ""}</div>${x.ok ? `<p class="okline"><b>You should see:</b> ${esc(x.ok)}</p>` : ""}<div class="row">${x.go && TOOLS[x.go] ? `<a class="btn" href="#${x.go}">Open ${esc(TOOLS[x.go][0])}</a>` : ""}<button class="btn ${d ? "" : "pri"}" data-act="labdone" data-k="${k}">${d ? "Done ✓" : "Mark lab done"}</button></div></div>`; }).join("")}</section>`;
}

/* ---------- QUIZ ---------- */
function vQuiz(n) {
  const Q = QZ[n]; if (!Q) return vNotFound();
  const st = S.qz[n] || (S.qz[n] = { i: 0, ans: [] });
  const p = PARTS.find(x => x.n === n);
  const head = `${crumbs([["Course", "learn"], ["Part " + n, "part-" + n], ["Quiz"]])}<header class="ph"><p class="kicker">Part ${n} quiz</p><h1>${esc(p.t)}</h1></header>`;
  if (st.i >= Q.length) {
    const sc = st.ans.filter((a, i) => a === Q[i].a).length, pc = pct(sc, Q.length);
    return `${head}<div class="card center"><div class="big">${sc}/${Q.length}</div><p>${pc >= 80 ? "Strong. You're ready for the next part." : pc >= 50 ? "Good base. Review the questions you missed." : "Re-read the lessons, then try again."}</p><p class="small">Best score ${S.qbest[n]}%</p><div class="row c"><button class="btn pri" data-act="qreset" data-n="${n}">Try again</button>${PARTS.find(x => x.n === n + 1) ? `<a class="btn" href="#part-${n + 1}">Part ${n + 1}</a>` : `<a class="btn" href="#mock">Mock interview</a>`}</div></div>
    <section class="blk"><h2>Review</h2>${Q.map((q, i) => `<div class="rv ${st.ans[i] === q.a ? "ok" : "bad"}"><b>${i + 1}. ${esc(q.q)}</b><p>Answer: ${esc(q.o[q.a])}${st.ans[i] !== q.a ? ` · you chose ${esc(q.o[st.ans[i]] ?? "–")}` : ""}</p><p class="small">${esc(q.e)}</p></div>`).join("")}</section>`;
  }
  const q = Q[st.i], a = st.ans[st.i];
  return `${head}${bar(pct(st.i, Q.length))}<div class="card quiz"><p class="small">Question ${st.i + 1} of ${Q.length}</p><h2>${esc(q.q)}</h2>
  <div class="opts">${q.o.map((o, j) => `<button class="opt ${a != null ? (j === q.a ? "ok" : j === a ? "bad" : "") : ""}" data-act="qans" data-n="${n}" data-j="${j}" ${a != null ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>
  ${a != null ? `<p class="exp ${a === q.a ? "ok" : "bad"}">${a === q.a ? "Correct. " : "Not quite. "}${esc(q.e)}</p><button class="btn pri" data-act="qnext" data-n="${n}">${st.i + 1 < Q.length ? "Next question" : "See score"}</button>` : ""}</div>`;
}

/* ---------- PRACTICE HUB ---------- */
function vPractice() {
  return `<header class="ph"><h1>Practice</h1><p>Every tool uses the same fictional company, Navya Appliances (Hyderabad), so numbers connect across lessons.</p></header>
  <div class="tools">${["sim", "project", "cases", "flows", "gst", "tds", "dep", "brs", "app", "aging", "co"].map(toolCard).join("")}</div>
  <h2 class="mt">Interview & reference</h2><div class="tools">${["cases", "interview", "mock", "scen", "errors", "resume", "tables", "tcodes", "drill"].map(toolCard).join("")}</div>`;
}

/* ---------- POSTING SIMULATOR ---------- */
const COAM = Object.fromEntries(COA.map(a => [a[0], a]));
const SUBM = {}; Object.entries(SUBS).forEach(([t, arr]) => arr.forEach(([k, n]) => SUBM[k] = { t, n }));
Object.assign(PK, { "12": ["C", "D", "Reverse invoice"], "02": ["D", "D", "Reverse credit memo"], "05": ["D", "D", "Outgoing payment"], "22": ["D", "K", "Reverse invoice"], "32": ["C", "K", "Reverse credit memo"], "35": ["C", "K", "Incoming payment"] });
const REVK = { "40": "50", "50": "40", "01": "12", "12": "01", "11": "02", "02": "11", "15": "05", "05": "15", "31": "22", "22": "31", "21": "32", "32": "21", "25": "35", "35": "25", "70": "75", "75": "70" };
const accName = a => COAM[a] ? a + " " + COAM[a][1] : SUBM[a] ? a + " " + SUBM[a].n : a;
const newDraft = () => ({ dt: "SA", date: "2026-04-15", text: "", lines: [{ pk: "40", acc: "", amt: "", cc: "" }, { pk: "50", acc: "", amt: "", cc: "" }] });
if (!S.draft) S.draft = newDraft();
const periodOf = s => { const d = pd(s), m = d.getMonth() + 1, y = d.getFullYear(); return { per: m >= 4 ? m - 3 : m + 9, fy: m >= 4 ? y : y - 1 }; };
function validate(dr) {
  const E = [];
  const dt = DT[dr.dt];
  const { per, fy } = periodOf(dr.date);
  if (fy !== S.open.fy || per < S.open.from || per > S.open.to) E.push(["Posting period " + pad(per) + " " + fy + " is not open", "Check OB52. The simulator's open periods are " + S.open.from + "–" + S.open.to + " of " + S.open.fy + ". With variant V3, April is period 01."]);
  const L = dr.lines.filter(l => l.acc || +l.amt);
  if (L.length < 2) E.push(["A document needs at least two line items", "Every posting has a debit side and a credit side."]);
  let d = 0, c = 0;
  L.forEach((l, i) => {
    const k = PK[l.pk], n = i + 1;
    if (!(+l.amt > 0)) E.push(["Line " + n + ": enter an amount greater than zero", "Amounts are always positive; the posting key gives the side."]);
    if (!l.acc) { E.push(["Line " + n + ": enter an account", ""]); return; }
    const t = k[1];
    if (t === "S") {
      const a = COAM[l.acc];
      if (!a) E.push(["Line " + n + ": " + l.acc + " is not a G/L account", "Key " + l.pk + " posts to G/L accounts. Use 01/11/15 for customers, 31/21/25 for vendors, 70/75 for assets."]);
      else if (a[3]) E.push(["Account " + l.acc + " is a reconciliation account and cannot be posted directly", "Post through the " + ({ D: "customer", K: "vendor", A: "asset" })[a[3]] + " subledger with the matching posting key; the recon account updates automatically."]);
      else if (a[2] === "X" && !l.cc) E.push(["Line " + n + ": field Cost Center is required for account " + l.acc, "Expense accounts use field status group G004 and are cost elements in S/4HANA, so they need a CO object."]);
    } else if (!SUBM[l.acc] || SUBM[l.acc].t !== t) E.push(["Line " + n + ": account " + l.acc + " doesn't fit posting key " + l.pk, "Key " + l.pk + " (" + k[2] + ") expects a " + ({ D: "customer", K: "vendor", A: "asset" })[t] + "."]);
    if (dt && !dt[1].includes(t)) E.push(["Document type " + dr.dt + " is not allowed for account type " + t, "In this simulator's OBA7 set-up " + dr.dt + " allows account types " + dt[1].split("").join(", ") + "."]);
    k[0] === "D" ? d += +l.amt || 0 : c += +l.amt || 0;
  });
  if (L.length >= 2 && Math.round(d * 100) !== Math.round(c * 100)) E.push(["Balance in transaction currency: " + inr(d - c), "Debits (" + inr(d) + ") must equal credits (" + inr(c) + ")."]);
  return { E, d, c, L };
}
function postDoc(dr) {
  const v = validate(dr);
  if (v.E.length) return v;
  const base = DT[dr.dt][2];
  S.nr[base] = (S.nr[base] || 0) + 1;
  const doc = { no: base + S.nr[base], dt: dr.dt, date: dr.date, text: dr.text, lines: v.L.map(l => ({ pk: l.pk, acc: l.acc, amt: +l.amt, cc: l.cc || "" })) };
  S.docs.push(doc); touchStreak(); save();
  return { ok: doc };
}
function balances() {
  const G = {}, SB = {};
  S.docs.forEach(doc => doc.lines.forEach(l => {
    const s = PK[l.pk][0] === "D" ? 1 : -1, t = PK[l.pk][1];
    const gl = t === "S" ? l.acc : RECON[t];
    G[gl] = (G[gl] || 0) + s * l.amt;
    if (t !== "S") SB[l.acc] = (SB[l.acc] || 0) + s * l.amt;
  }));
  return { G, SB };
}
let simMsg = null;
function vSim() {
  const tabs = [["post", "Post"], ["docs", "Documents"], ["ledger", "Ledgers"], ["tb", "Trial balance"], ["pl", "P&L"], ["bs", "Balance sheet"]];
  return `${crumbs([["Practice", "practice"], ["Posting simulator"]])}
  <header class="ph"><h1>Posting simulator</h1><p>Company code NA01, chart NACA, variant V3. Post like you would in FB50/F-02; SAP's checks are built in, so mistakes give real-style messages.</p></header>
  <div class="tabs" role="tablist">${tabs.map(([k, t]) => `<button role="tab" aria-selected="${S.simTab === k}" data-act="simtab" data-k="${k}">${t}</button>`).join("")}</div>
  <div id="simbody">${simBody()}</div>`;
}
function simBody() {
  const t = S.simTab;
  if (t === "post") return simPost();
  if (t === "docs") return simDocs();
  if (t === "ledger") return simLedger();
  if (t === "tb") return simTB();
  return simStmt(t);
}
function accOpts(type, cur) {
  let o = '<option value="">Choose account…</option>';
  if (type === "S") o += COA.map(a => `<option value="${a[0]}"${a[0] === cur ? " selected" : ""}>${a[0]} ${esc(a[1])}${a[3] ? " (recon)" : ""}</option>`).join("");
  else o += SUBS[type].map(([k, n]) => `<option value="${k}"${k === cur ? " selected" : ""}>${k} ${esc(n)}</option>`).join("");
  return o;
}
function simPost() {
  const dr = S.draft, v = validate(dr);
  const per = periodOf(dr.date);
  const lines = dr.lines.map((l, i) => {
    const k = PK[l.pk] || PK["40"], t = k[1];
    const needCC = t === "S" && COAM[l.acc] && COAM[l.acc][2] === "X";
    return `<div class="line ${k[0] === "D" ? "isdr" : "iscr"}">
      <span class="ln">${i + 1}</span>
      <label class="fld"><span>Posting key</span><select data-l="${i}" data-f="pk">${Object.entries(PK).filter(([c]) => !["12","02","05","22","32","35"].includes(c)).map(([c, x]) => `<option value="${c}"${c === l.pk ? " selected" : ""}>${c} · ${x[0] === "D" ? "Dr" : "Cr"} ${esc(x[2])}</option>`).join("")}</select></label>
      <label class="fld grow"><span>${({ S: "G/L account", D: "Customer", K: "Vendor", A: "Asset" })[t]}</span><select data-l="${i}" data-f="acc">${accOpts(t, l.acc)}</select></label>
      <label class="fld"><span>Amount ₹</span><input type="number" inputmode="decimal" min="0" value="${esc(l.amt)}" data-l="${i}" data-f="amt"></label>
      <label class="fld"><span>Cost centre${needCC ? " *" : ""}</span><select data-l="${i}" data-f="cc"><option value="">—</option>${CCS.map(c => `<option${c === l.cc ? " selected" : ""}>${c}</option>`).join("")}</select></label>
      <button class="x" data-act="delline" data-i="${i}" aria-label="Remove line ${i + 1}">×</button>
    </div>`;
  }).join("");
  return `<div class="simgrid">
  <div class="card">
    <div class="hdr4">
      ${field("s_dt", "Document type", `<select id="s_dt" data-d="dt">${Object.entries(DT).map(([k, x]) => `<option value="${k}"${k === dr.dt ? " selected" : ""}>${k} · ${esc(x[0])}</option>`).join("")}</select>`)}
      ${field("s_date", `Posting date <em>period ${pad(per.per)}/${per.fy}</em>`, `<input id="s_date" type="date" value="${esc(dr.date)}" data-d="date">`)}
      ${field("s_text", "Header text", `<input id="s_text" value="${esc(dr.text)}" data-d="text" maxlength="60" placeholder="e.g. April office rent">`)}
    </div>
    <div class="lines">${lines}</div>
    <div class="row"><button class="btn sm" data-act="addline">Add line</button><span class="tot">Dr <b class="dr">${num(v.d)}</b> · Cr <b class="cr">${num(v.c)}</b> ${Math.round(v.d * 100) === Math.round(v.c * 100) && v.d > 0 ? '<i class="okb">balanced</i>' : ""}</span></div>
    ${simMsg ? `<div class="msg ${simMsg.ok || simMsg.okcheck ? "ok" : "bad"}">${simMsg.ok ? `Document ${simMsg.ok.no} was posted in company code NA01.` : simMsg.E.map(e => `<p><b>${esc(e[0])}</b>${e[1] ? `<br><span>${esc(e[1])}</span>` : ""}</p>`).join("")}</div>` : ""}
    <div class="row"><button class="btn pri" data-act="post">Post</button><button class="btn" data-act="simulate">Check (simulate)</button><button class="btn ghost" data-act="clear">Clear</button></div>
  </div>
  <aside class="card sside">
    <h3>Load a business transaction</h3>
    <div class="presets">${PRE.map((p, i) => `<button class="pre" data-act="pre" data-i="${i}">${esc(p[0])}<em>${p[1]}</em></button>`).join("")}</div>
    <h3>Try a mistake</h3>
    <div class="presets">${MISTAKES.map((p, i) => `<button class="pre bad" data-act="mis" data-i="${i}">${esc(p[0])}</button>`).join("")}</div>
    <h3>OB52 open periods</h3>
    <div class="hdr3">${field("o_fy", "Fiscal year", `<input id="o_fy" type="number" value="${S.open.fy}" data-o="fy">`)}${field("o_from", "From", `<input id="o_from" type="number" min="1" max="16" value="${S.open.from}" data-o="from">`)}${field("o_to", "To", `<input id="o_to" type="number" min="1" max="16" value="${S.open.to}" data-o="to">`)}</div>
    <p class="small">Posted documents stay in your browser. <button class="lnk" data-act="simreset">Reset all postings</button></p>
  </aside></div>`;
}
function simDocs() {
  if (!S.docs.length) return empty("No documents yet", "Post one on the Post tab, or load the April sample month from the project.", "project", "Open project");
  return `<div class="docs">${S.docs.slice().reverse().map(d => {
    const rows = d.lines.map(l => ({ s: PK[l.pk][0], a: accName(l.acc) + (l.cc ? " · " + l.cc : ""), amt: l.amt, pk: l.pk })).map(r => [r.s, r.a, r.amt, r.pk]);
    return `<div class="card doc"><div class="dh"><b>${d.no}</b><span>${d.dt} · ${fdate(d.date)}</span>${d.rv ? `<span class="tag">Reversal of ${d.rv}</span>` : d.rb ? `<span class="tag bad">Reversed by ${d.rb}</span>` : `<button class="btn sm" data-act="rev" data-no="${d.no}">Reverse (FB08)</button>`}</div><p class="small">${esc(d.text || "")}</p>${jeTable(rows)}</div>`;
  }).join("")}</div>`;
}
function simLedger() {
  const { G, SB } = balances();
  const accs = [...Object.keys(G).sort(), ...Object.keys(SB).sort()];
  if (!accs.length) return empty("Ledgers are empty", "Post a document first.", "sim", "Post");
  const cur = inp("led", accs[0]);
  const isSub = !!SUBM[cur];
  let run = 0;
  const rows = [];
  S.docs.forEach(doc => doc.lines.forEach(l => {
    const t = PK[l.pk][1], gl = t === "S" ? l.acc : RECON[t];
    if ((isSub && l.acc === cur) || (!isSub && gl === cur)) {
      const s = PK[l.pk][0]; run += s === "D" ? l.amt : -l.amt;
      rows.push(`<tr><td>${doc.no}</td><td>${fdate(doc.date)}</td><td>${esc(doc.text || "")}${!isSub && t !== "S" ? ` <small>${esc(l.acc)}</small>` : ""}</td><td class="num dr">${s === "D" ? num(l.amt) : ""}</td><td class="num cr">${s === "C" ? num(l.amt) : ""}</td><td class="num">${num(Math.abs(run))} ${run >= 0 ? "Dr" : "Cr"}</td></tr>`);
    }
  }));
  return `<div class="card">${field("led", "Account (G/L or subledger)", `<select id="led" data-in="led" data-rerender="sim">${accs.map(a => `<option value="${a}"${a === cur ? " selected" : ""}>${esc(accName(a))}</option>`).join("")}</select>`)}
  <div class="scroll"><table class="grid stack"><thead><tr><th>Document</th><th>Date</th><th>Text</th><th class="num">Debit</th><th class="num">Credit</th><th class="num">Balance</th></tr></thead><tbody>${rows.join("")}</tbody></table></div>
  <p class="small">${isSub ? "Subledger account: its total also sits on recon account " + RECON[SUBM[cur].t] + "." : COAM[cur] && COAM[cur][3] ? "Reconciliation account: every line comes from a subledger posting." : "Like FAGLL03 / Display Line Items in General Ledger."}</p></div>`;
}
function simTB() {
  const { G } = balances();
  const ks = Object.keys(G).filter(k => Math.round(G[k])).sort();
  if (!ks.length) return empty("Nothing to show yet", "Post documents to build the trial balance.", "sim", "Post");
  let d = 0, c = 0;
  return `<div class="card"><div class="scroll"><table class="grid"><thead><tr><th>Account</th><th class="num">Debit ₹</th><th class="num">Credit ₹</th></tr></thead><tbody>${ks.map(k => { const v = G[k]; v > 0 ? d += v : c -= v; return `<tr><td class="name">${esc(accName(k))}</td><td class="num dr">${v > 0 ? num(v) : ""}</td><td class="num cr">${v < 0 ? num(-v) : ""}</td></tr>`; }).join("")}</tbody><tfoot><tr><td>Total</td><td class="num dr">${num(d)}</td><td class="num cr">${num(c)}</td></tr></tfoot></table></div><p class="small">Like S_ALR_87012277 or the Fiori Trial Balance app. It always balances because SAP refuses unbalanced documents.</p></div>`;
}
function stmtData() {
  const { G } = balances(); const g = k => G[k] || 0;
  const by = t => COA.filter(a => a[2] === t && Math.round(g(a[0]))).map(a => [a[0], a[1], t === "A" || t === "X" ? g(a[0]) : -g(a[0])]);
  const R = by("R"), X = by("X"); const profit = R.reduce((s, a) => s + a[2], 0) - X.reduce((s, a) => s + a[2], 0);
  return { R, X, profit, A: by("A"), L: by("L"), E: by("E") };
}
function simStmt(t) {
  const D = stmtData();
  const rows = arr => arr.map(a => `<tr><td class="name">${esc(a[0] + " " + a[1])}</td><td class="num">${num(a[2])}</td></tr>`).join("");
  const sum = arr => arr.reduce((s, a) => s + a[2], 0);
  if (!S.docs.length) return empty("No postings yet", "Load the April sample month from the project to see full statements.", "project", "Open project");
  if (t === "pl") return `<div class="card stmt"><h3>Statement of profit and loss · FY 2026-27 to date</h3><table class="grid"><tbody><tr class="sub"><td>Revenue</td><td></td></tr>${rows(D.R)}<tr class="tot"><td>Total income</td><td class="num">${num(sum(D.R))}</td></tr><tr class="sub"><td>Expenses</td><td></td></tr>${rows(D.X)}<tr class="tot"><td>Total expenses</td><td class="num">${num(sum(D.X))}</td></tr><tr class="grand ${D.profit >= 0 ? "pos" : "neg"}"><td>${D.profit >= 0 ? "Profit" : "Loss"} before tax</td><td class="num">${inr(D.profit)}</td></tr></tbody></table></div>`;
  const ta = sum(D.A), tl = sum(D.L), te = sum(D.E) + D.profit;
  return `<div class="card stmt"><h3>Balance sheet as at today's postings</h3><div class="two"><table class="grid"><tbody><tr class="sub"><td>Assets</td><td></td></tr>${rows(D.A)}<tr class="grand"><td>Total assets</td><td class="num">${num(ta)}</td></tr></tbody></table>
  <table class="grid"><tbody><tr class="sub"><td>Equity</td><td></td></tr>${rows(D.E)}<tr><td class="name">Profit for the period (not yet carried forward)</td><td class="num">${num(D.profit)}</td></tr><tr class="sub"><td>Liabilities</td><td></td></tr>${rows(D.L)}<tr class="grand"><td>Total equity & liabilities</td><td class="num">${num(te + tl)}</td></tr></tbody></table></div>
  <p class="msg ${Math.round(ta) === Math.round(te + tl) ? "ok" : "bad"}">${Math.round(ta) === Math.round(te + tl) ? "Assets = Equity + Liabilities. The accounting equation holds." : "Out of balance: check postings."} Accumulated depreciation shows as a negative asset here; Schedule III nets it in PPE.</p></div>`;
}
const empty = (h, p, go, b) => `<div class="card center"><h3>${esc(h)}</h3><p>${esc(p)}</p><a class="btn pri" href="#${go}">${esc(b)}</a></div>`;
function loadPreset(arr, i) {
  const p = arr[i];
  S.draft = { dt: p[1], date: S.draft.date || "2026-04-15", text: p[2], lines: p[3].map(([pk, acc, amt, cc]) => ({ pk, acc, amt: String(amt), cc: cc || "" })) };
}
function postPreset(i, date) {
  const p = PRE[i];
  return postDoc({ dt: p[1], date: date || "2026-04-20", text: p[2], lines: p[3].map(([pk, acc, amt, cc]) => ({ pk, acc, amt, cc: cc || "" })) });
}
function reverse(no) {
  const d = S.docs.find(x => x.no === no); if (!d || d.rb || d.rv) return;
  S.nr[1e8] = (S.nr[1e8] || 0) + 1;
  const r = { no: 1e8 + S.nr[1e8], dt: "AB", date: d.date, text: "Reversal of " + no, rv: no, lines: d.lines.map(l => ({ ...l, pk: REVK[l.pk] || l.pk })) };
  d.rb = r.no; S.docs.push(r); save();
}

/* ---------- GST ---------- */
const STATES = [["36", "Telangana"], ["29", "Karnataka"], ["27", "Maharashtra"], ["33", "Tamil Nadu"], ["37", "Andhra Pradesh"], ["32", "Kerala"], ["07", "Delhi"], ["24", "Gujarat"], ["19", "West Bengal"], ["09", "Uttar Pradesh"], ["04", "Chandigarh (UT)"], ["38", "Ladakh (UT)"]];
const UT = ["04", "38", "31", "35", "26"];
function vGST() {
  const dir = inp("g_dir", "sale"), val = +inp("g_val", 100000), rate = +inp("g_rate", 18), from = inp("g_from", "36"), to = inp("g_to", "29"), itc = inp("g_itc", "yes");
  const intra = from === to, tax = val * rate / 100;
  const half = tax / 2, utg = intra && UT.includes(to);
  const parts = intra ? [["CGST", rate / 2, half], [utg ? "UTGST" : "SGST", rate / 2, half]] : [["IGST", rate, tax]];
  const total = val + tax;
  let je;
  const cust = to === "29" ? "C1001 Sri Lakshmi Traders" : "Customer";
  if (dir === "sale") je = [["D", cust + " (recon 140000)", total, "01"], ["C", "800000 Sales revenue", val, "50"], ...parts.map(p => ["C", "Output " + p[0] + " " + p[1] + "%", p[2], "50"])];
  else if (itc === "yes") je = [["D", "Expense / inventory", val, "40"], ...parts.map(p => ["D", "Input " + p[0] + " " + p[1] + "%", p[2], "40"]), ["C", "Vendor (recon 160000)", total, "31"]];
  else je = [["D", "Expense incl. non-creditable GST (blocked credit)", total, "40"], ["C", "Vendor (recon 160000)", total, "31"]];
  const cond = dir === "sale" ? (intra ? "JOCG + JOSG" : "JOIG") : itc === "yes" ? (intra ? "JICG + JISG" : "JIIG") : (intra ? "JICN + JISN (non-deductible)" : "JIIN (non-deductible)");
  // set-off
  const oi = +inp("so_oi", 360000), oc = +inp("so_oc", 90000), os = +inp("so_os", 90000), ii = +inp("so_ii", 432000), icr = +inp("so_ic", 54000), isr = +inp("so_is", 54000);
  let L = { I: oi, C: oc, S: os }, CR = { I: ii, C: icr, S: isr }, steps = [];
  const use = (from, to, label) => { const u = Math.min(CR[from], L[to]); if (u > 0) { CR[from] -= u; L[to] -= u; steps.push([label, u]); } };
  use("I", "I", "IGST credit → IGST"); use("I", "C", "IGST credit → CGST"); use("I", "S", "IGST credit → SGST");
  use("C", "C", "CGST credit → CGST"); use("C", "I", "CGST credit → IGST"); use("S", "S", "SGST credit → SGST"); use("S", "I", "SGST credit → IGST");
  return `${crumbs([["Practice", "practice"], ["GST calculator"]])}<header class="ph"><h1>GST calculator</h1><p>Rates after the GST 2.0 changes of 22 Sept 2025: 5% and 18% for most items, 40% for a short list. Always confirm the rate for the actual HSN/SAC.</p></header>
  <div class="two">
  <div class="card">
    <div class="hdr2">${field("g_dir", "Transaction", sel("g_dir", "sale", [["sale", "Sale (output GST)"], ["purchase", "Purchase (input GST)"]]))}${field("g_rate", "GST rate", sel("g_rate", 18, [["0", "0% (nil)"], ["5", "5%"], ["18", "18%"], ["40", "40%"], ["12", "12% (pre-22 Sept 2025)"], ["28", "28% (pre-22 Sept 2025)"]]))}
    ${field("g_from", "Supplier state", sel("g_from", "36", STATES.map(s => [s[0], s[0] + " " + s[1]])))}${field("g_to", "Place of supply", sel("g_to", "29", STATES.map(s => [s[0], s[0] + " " + s[1]])))}
    ${field("g_val", "Taxable value ₹", numIn("g_val", 100000, 'min="0"'))}${dir === "purchase" ? field("g_itc", "Input tax credit", sel("g_itc", "yes", [["yes", "Eligible"], ["no", "Blocked (sec 17(5))"]])) : ""}</div>
  </div>
  <div class="card result">
    <p class="kicker">${intra ? "Intra-state supply" : "Inter-state supply"}${utg ? " · Union Territory" : ""}</p>
    <div class="stats">${parts.map(p => `<div><span>${p[0]} ${p[1]}%</span><b>${inr(p[2])}</b></div>`).join("")}<div><span>Invoice total</span><b>${inr(total)}</b></div></div>
    <p class="small">SAP: tax procedure TAXINN, condition types ${cond}; tax accounts via OB40.</p>
  </div></div>
  <section class="blk"><h2>Journal entry</h2>${jeTable(je)}</section>
  <section class="blk"><h2>Monthly ITC set-off</h2><p class="small">Enter the month's output tax and available credit. Order follows the GST rules: IGST credit first against IGST, then CGST and SGST (any order or proportion; shown CGST first); CGST credit never against SGST, and vice versa.</p>
  <div class="card"><div class="hdr3">${field("so_oi", "Output IGST", numIn("so_oi", 360000))}${field("so_oc", "Output CGST", numIn("so_oc", 90000))}${field("so_os", "Output SGST", numIn("so_os", 90000))}${field("so_ii", "ITC IGST", numIn("so_ii", 432000))}${field("so_ic", "ITC CGST", numIn("so_ic", 54000))}${field("so_is", "ITC SGST", numIn("so_is", 54000))}</div>
  <div class="steps">${steps.map(s => `<div class="st"><span>${s[0]}</span><b>${inr(s[1])}</b></div>`).join("") || "<p>No credit used.</p>"}</div>
  <div class="stats"><div><span>Cash payable IGST</span><b>${inr(L.I)}</b></div><div><span>Cash payable CGST</span><b>${inr(L.C)}</b></div><div><span>Cash payable SGST</span><b>${inr(L.S)}</b></div><div><span>Credit carried forward</span><b>${inr(CR.I + CR.C + CR.S)}</b></div></div></div></section>`;
}

/* ---------- TDS ---------- */
const TDS = [
  ["194C", "Contractor", "393(1) Sl.6(i)", "1023 / 1024", { ind: 1, oth: 2 }, "c"],
  ["194J-P", "Professional services", "393(1) Sl.6(iii)", "1027", 10, "y50"],
  ["194J-T", "Technical services", "393(1) Sl.6(iii)", "1026", 2, "y50"],
  ["194I-B", "Rent: land, building, furniture", "393(1) Sl.2(ii)", "1009", 10, "m50"],
  ["194I-M", "Rent: plant & machinery", "393(1) Sl.2(ii)", "1008", 2, "m50"],
  ["194H", "Commission/brokerage", "393(1) Sl.1(ii)", "1006", 2, "y20"],
  ["194A", "Interest (non-bank payer)", "393(1) Sl.5(iii)", "1022", 10, "y10"],
  ["194Q", "Purchase of goods", "393(1) Sl.8(ii)", "1031", 0.1, "q"]
];
function vTDS() {
  const k = inp("t_sec", "194J-P"), s = TDS.find(x => x[0] === k) || TDS[1];
  const ptype = inp("t_type", "oth"), pan = inp("t_pan", "yes"), amt = +inp("t_amt", 100000), gst = +inp("t_gst", 18000), prev = +inp("t_prev", 0), dt = inp("t_date", "2026-05-18");
  let rate = typeof s[4] === "object" ? s[4][ptype] : s[4];
  if (pan === "no") rate = s[5] === "q" ? 5 : Math.max(20, rate * 2);
  let base = amt, why = "", deduct = true;
  const agg = prev + amt;
  if (s[5] === "c") { if (agg > 100000 && prev <= 100000 && prev > 0) { base = agg; why = "Aggregate crosses ₹1,00,000 this year: TDS on the full aggregate, including earlier payments."; } else if (amt > 30000) why = "Single payment above ₹30,000."; else if (agg > 100000) { why = prev <= 100000 && prev > 0 ? "Aggregate crosses ₹1,00,000 this year: TDS on the full aggregate, including earlier payments." : "Aggregate above ₹1,00,000."; if (prev <= 100000) base = agg; } else { deduct = false; why = "Below ₹30,000 single and ₹1,00,000 aggregate."; } }
  else if (s[5][0] === "y") { const th = +s[5].slice(1) * 1000; if (agg > th) { why = `Aggregate this year above ₹${num(th)}.`; if (prev <= th) { base = agg; if (prev > 0) why += " First crossing: earlier payments are included."; } } else { deduct = false; why = `Aggregate ₹${num(agg)} is within the ₹${num(th)} threshold.`; } }
  else if (s[5] === "m50") { if (amt > 50000) why = "Rent above ₹50,000 for the month."; else { deduct = false; why = "Monthly rent within ₹50,000."; } }
  else if (s[5] === "q") { const th = 5000000; if (agg > th) { base = Math.min(amt, agg - th); why = "TDS only on purchases above ₹50 lakh in the year (buyer's turnover above ₹10 crore)."; } else { deduct = false; why = "Purchases this year within ₹50 lakh."; } }
  const tds = deduct ? Math.round(base * rate / 100) : 0;
  const d = pd(dt), m = d.getMonth() + 1;
  const due = m === 3 ? d.getFullYear() + "-04-30" : localDate(new Date(d.getFullYear(), d.getMonth() + 1, 7));
  const exp = s[0].startsWith("194I") ? "420000 Rent" : s[0] === "194C" ? "Contract labour expense" : s[0] === "194H" ? "Commission expense" : s[0] === "194A" ? "Interest expense" : s[0] === "194Q" ? "150000 Raw material inventory" : "440000 Professional fees";
  const je = [["D", exp, amt, "40"], ...(gst ? [["D", "Input GST", gst, "40"]] : []), ["C", "Vendor (recon 160000)", amt + gst - tds, "31"], ...(tds ? [["C", "195000 TDS payable", tds, "50"]] : [])];
  return `${crumbs([["Practice", "practice"], ["TDS calculator"]])}<header class="ph"><h1>TDS calculator</h1><p>FY 2026-27 rates and thresholds. From 1 April 2026 the Income-tax Act, 2025 applies: sections are renumbered under section 393 with new payment codes, while rates and limits largely carried over. Check current law before relying on figures.</p></header>
  <div class="two"><div class="card"><div class="hdr2">
  ${field("t_sec", "Nature of payment", sel("t_sec", "194J-P", TDS.map(x => [x[0], x[0].replace(/-[A-Z]$/, "") + " · " + x[1]])))}
  ${s[5] === "c" ? field("t_type", "Payee", sel("t_type", "oth", [["ind", "Individual / HUF (1%)"], ["oth", "Company / firm (2%)"]])) : ""}
  ${field("t_pan", "Valid PAN with payee?", sel("t_pan", "yes", [["yes", "Yes"], ["no", "No (higher rate)"]]))}
  ${field("t_amt", "Invoice base amount ₹ (excl. GST)", numIn("t_amt", 100000, 'min="0"'))}
  ${field("t_gst", "GST shown separately ₹", numIn("t_gst", 18000, 'min="0"'))}
  ${field("t_prev", "Already paid to this payee this FY ₹", numIn("t_prev", 0, 'min="0"'))}
  ${field("t_date", "Invoice / credit date", dateIn("t_date", "2026-05-18"))}</div></div>
  <div class="card result"><p class="kicker">${esc(s[1])} · new ref ${esc(s[2])} · payment code ${esc(s[3])}</p>
  <div class="stats"><div><span>TDS rate</span><b>${deduct ? rate + "%" : "—"}</b></div><div><span>TDS amount</span><b>${inr(tds)}</b></div><div><span>Pay vendor</span><b>${inr(amt + gst - tds)}</b></div><div><span>Deposit by</span><b>${fdate(due)}</b></div></div>
  <p>${esc(why)}${deduct && base !== amt ? ` TDS base ${inr(base)}.` : ""}</p><p class="small">TDS is on the amount excluding GST when GST is shown separately. No valid PAN: 20% or twice the rate, whichever is higher (5% for purchase of goods).</p></div></div>
  <section class="blk"><h2>Journal entry (FB60 with withholding tax)</h2>${jeTable(je)}</section>`;
}

/* ---------- DEPRECIATION ---------- */
function vDep() {
  const cost = Math.max(1, +inp("d_cost", 2460000) || 0), res = +inp("d_res", 5), life = Math.max(1, +inp("d_life", 15)), date = inp("d_date", "2026-09-25"), meth = inp("d_meth", "slm"), trate = +inp("d_trate", 15);
  const resv = cost * res / 100;
  const { fy, per } = periodOf(date);
  const firstM = 13 - per;
  const wr = resv > 0 ? 1 - Math.pow(resv / cost, 1 / life) : 1 - Math.pow(0.0001, 1 / life);
  const slmA = (cost - resv) / life;
  let rem = life * 12, open = cost, topen = cost, rows = [], y = fy, first = true;
  const fyEnd = (fy + 1) + "-03-31", used = days(date, fyEnd) + 1, half = used < 180;
  for (let n = 0; n < 40 && (rem > 0 || n < 8); n++) {
    let m = first ? Math.min(firstM, rem) : Math.min(12, rem), dep = 0;
    if (m > 0) { dep = meth === "slm" ? slmA * m / 12 : open * wr * m / 12; if (rem - m <= 0 || open - dep < resv) dep = Math.max(0, open - resv); }
    const tdep = topen * trate / 100 * (first && half ? 0.5 : 1);
    rows.push([y, open, dep, open - dep, tdep, topen - tdep]);
    open -= dep; topen -= tdep; rem -= m; y++; first = false;
    if (rem <= 0 && n >= 7) break;
  }
  const m1 = rows[0][2] / Math.max(1, Math.min(firstM, life * 12));
  return `${crumbs([["Practice", "practice"], ["Depreciation calculator"]])}<header class="ph"><h1>Depreciation calculator</h1><p>Book depreciation (Companies Act, Schedule II) beside Income Tax block WDV, the way areas 01 and 15 run side by side in SAP.</p></header>
  <div class="two"><div class="card"><div class="hdr2">
  ${field("d_cost", "Capitalised cost ₹", numIn("d_cost", 2460000, 'min="0"'))}${field("d_res", "Residual value %", numIn("d_res", 5, 'min="0" max="50"'))}
  ${field("d_life", "Useful life (years)", numIn("d_life", 15, 'min="1" max="60"'))}${field("d_date", "Put to use on", dateIn("d_date", "2026-09-25"))}
  ${field("d_meth", "Book method (area 01)", sel("d_meth", "slm", [["slm", "Straight line (SLM)"], ["wdv", "Written down value (WDV)"]]))}
  ${field("d_trate", "Income Tax WDV rate (area 15)", sel("d_trate", 15, [["10", "10% buildings, furniture"], ["15", "15% plant & machinery, cars"], ["25", "25% intangibles"], ["40", "40% computers, software"]]))}</div></div>
  <div class="card result"><div class="stats"><div><span>${meth === "slm" ? "SLM per year" : "WDV rate"}</span><b>${meth === "slm" ? inr(slmA) : (wr * 100).toFixed(2) + "%"}</b></div><div><span>Monthly (first year)</span><b>${inr(m1)}</b></div><div><span>Months in FY ${fy}-${String(fy + 1).slice(2)}</span><b>${Math.min(firstM, life * 12)}</b></div><div><span>Tax: days used in year 1</span><b>${used}${half ? " (half rate)" : " (full rate)"}</b></div></div>
  <p class="small">Period control: book depreciation from the month of capitalisation (pro rata). Tax: half rate if used under 180 days in the first year.</p></div></div>
  <section class="blk"><h2>Year by year</h2><div class="scroll"><table class="grid"><thead><tr><th>FY</th><th class="num">Book opening</th><th class="num">Book dep.</th><th class="num">Book closing</th><th class="num">Tax dep.</th><th class="num">Tax WDV closing</th><th class="num">Book − tax</th></tr></thead><tbody>${rows.map(r => `<tr><td class="name">${r[0]}-${String(r[0] + 1).slice(2)}</td><td class="num">${num(r[1])}</td><td class="num">${num(r[2])}</td><td class="num">${num(r[3])}</td><td class="num">${num(r[4])}</td><td class="num">${num(r[5])}</td><td class="num ${r[2] - r[4] < 0 ? "cr" : "dr"}">${num(r[2] - r[4])}</td></tr>`).join("")}</tbody></table></div><p class="small">The last column is the timing difference that drives deferred tax. Tax WDV never reaches zero while the block exists.</p></section>
  <section class="blk"><h2>Monthly AFAB posting (area 01)</h2>${jeTable([["D", "430000 Depreciation (cost centre NA-MOULD)", Math.round(m1), "40"], ["C", "171000 Accumulated depreciation", Math.round(m1), "50"]])}</section>`;
}

/* ---------- BRS ---------- */
const BOOK = [["b1", "2026-04-03", "RTGS receipt – Sri Lakshmi Traders", 1800000, "D"], ["b2", "2026-04-08", "Chq 004511 – Godavari Metals", 590000, "C"], ["b3", "2026-04-12", "Chq 004512 – Mumbai Circuits", 120000, "C"], ["b4", "2026-04-21", "F110 payment batch", 1040000, "C"], ["b5", "2026-04-29", "Chq deposited – Deccan Electricals", 300000, "D"]];
const BANK = [["s1", "2026-04-03", "RTGS SRI LAKSHMI TRADERS", 1800000, "D"], ["s2", "2026-04-10", "CHQ 004511", 590000, "W"], ["s3", "2026-04-22", "BULK PAY F110", 1040000, "W"], ["s4", "2026-04-25", "NEFT DECCAN ELECTRICALS", 50000, "D"], ["s5", "2026-04-30", "SERVICE CHARGES INCL GST", 1180, "W"], ["s6", "2026-04-30", "INTEREST CREDIT", 4500, "D"]];
function vBRS() {
  const st = S.brs || (S.brs = { m: [], sel: null });
  const mb = new Set(st.m.map(x => x[0])), ms = new Set(st.m.map(x => x[1]));
  const open = 2500000, book = open + BOOK.reduce((s, b) => s + (b[4] === "D" ? b[3] : -b[3]), 0), bank = open + BANK.reduce((s, b) => s + (b[4] === "D" ? b[3] : -b[3]), 0);
  const ub = BOOK.filter(b => !mb.has(b[0])), us = BANK.filter(b => !ms.has(b[0]));
  const done = st.m.length >= 3;
  const item = (b, side) => { const m = side === "b" ? mb.has(b[0]) : ms.has(b[0]); return `<button class="bi ${m ? "m" : ""} ${st.sel === b[0] ? "on" : ""}" data-act="brs" data-id="${b[0]}" ${m ? "disabled" : ""}><span>${fdate(b[1])}</span><b>${esc(b[2])}</b><em class="${(side === "b" ? b[4] === "D" : b[4] === "D") ? "dr" : "cr"}">${side === "b" ? (b[4] === "D" ? "Dr " : "Cr ") : (b[4] === "D" ? "Dep " : "Wdl ")}${num(b[3])}</em></button>`; };
  let brs = "";
  if (done) {
    const a = ub.filter(b => b[4] === "C").reduce((s, b) => s + b[3], 0), l = ub.filter(b => b[4] === "D").reduce((s, b) => s + b[3], 0);
    const bc = us.filter(b => b[4] === "W").reduce((s, b) => s + b[3], 0), bi = us.filter(b => b[4] === "D").reduce((s, b) => s + b[3], 0);
    const res = book + a - l - bc + bi;
    brs = `<section class="blk"><h2>Bank reconciliation statement · 30 Apr 2026</h2><div class="card"><table class="grid"><tbody>
    <tr><td class="name">Balance as per books (200000)</td><td class="num">${num(book)}</td></tr>
    ${ub.filter(b => b[4] === "C").map(b => `<tr><td class="name">Add: cheque issued, not presented – ${esc(b[2])}</td><td class="num">${num(b[3])}</td></tr>`).join("")}
    ${ub.filter(b => b[4] === "D").map(b => `<tr><td class="name">Less: deposited, not yet credited – ${esc(b[2])}</td><td class="num">(${num(b[3])})</td></tr>`).join("")}
    ${us.filter(b => b[4] === "W").map(b => `<tr><td class="name">Less: debited by bank, not in books – ${esc(b[2])}</td><td class="num">(${num(b[3])})</td></tr>`).join("")}
    ${us.filter(b => b[4] === "D").map(b => `<tr><td class="name">Add: credited by bank, not in books – ${esc(b[2])}</td><td class="num">${num(b[3])}</td></tr>`).join("")}
    <tr class="grand"><td>Balance as per bank statement</td><td class="num">${num(res)}</td></tr></tbody></table>
    <p class="msg ${Math.round(res) === Math.round(bank) ? "ok" : "bad"}">${Math.round(res) === Math.round(bank) ? "Agrees with the statement balance of " + inr(bank) + "." : "Doesn't agree yet. Check your matches."}</p></div>
    <h3>Entries to post in SAP from the statement</h3>${jeTable([["D", "460000 Bank charges", 1000, "40"], ["D", "180000/180010 Input GST on charges", 180, "40"], ["C", "200000 HDFC Bank", 1180, "50"], ["D", "200000 HDFC Bank", 4500, "40"], ["C", "810000 Interest income", 4500, "50"], ["D", "200000 HDFC Bank", 50000, "40"], ["C", "C1002 Deccan Electricals", 50000, "15"]])}<p class="small">With EBS (FF_5), posting rules post these automatically; cheques in transit stay as open items on the clearing accounts.</p></section>`;
  }
  return `${crumbs([["Practice", "practice"], ["Bank reconciliation"]])}<header class="ph"><h1>Bank reconciliation</h1><p>HDFC current account, April 2026. Opening balance ${inr(open)} in both. Tap a book entry, then the matching statement line. Match all three pairs to see the BRS.</p></header>
  <div class="stats wide"><div><span>Book balance</span><b>${inr(book)}</b></div><div><span>Bank statement balance</span><b>${inr(bank)}</b></div><div><span>Pairs matched</span><b>${st.m.length} of 3</b></div></div>
  <div class="two"><div class="card"><h3>Books (bank column)</h3>${BOOK.map(b => item(b, "b")).join("")}</div><div class="card"><h3>Bank statement (MT940)</h3>${BANK.map(b => item(b, "s")).join("")}</div></div>
  <div class="row"><button class="btn ghost" data-act="brsreset">Start over</button><span id="brsmsg" class="small" aria-live="polite"></span></div>${brs}`;
}

/* ---------- F110 ---------- */
const INV = [
  ["1900000101", "V2001", "Godavari Metals", "2026-05-10", "Z001", 590000, "T", true],
  ["1900000118", "V2001", "Godavari Metals", "2026-06-01", "Z001", 354000, "T", true],
  ["1900000109", "V2002", "Mumbai Circuits", "2026-05-25", "N030", 236000, "T", true],
  ["1900000097", "V2002", "Mumbai Circuits", "2026-05-12", "N030", 472000, "T", true],
  ["1900000104", "V2003", "Rao & Associates", "2026-05-15", "N030", 108000, "T", true],
  ["1900000115", "V2004", "Banjara Estates", "2026-06-01", "N010", 162000, "T", true],
  ["1900000093", "V2005", "Pune Precision Machines", "2026-05-08", "N030", 2832000, "T", false]
];
const TERMS = { Z001: [10, 2, 30], N030: [0, 0, 30], N010: [0, 0, 10] };
function vAPP() {
  const st = S.app || (S.app = { step: 1, blk: { "1900000115": true } });
  const run = inp("a_run", "2026-06-09"), nxt = inp("a_next", "2026-06-16");
  const res = INV.map(v => {
    const [dd, dp, net] = TERMS[v[4]], disc = dd ? addDays(v[3], dd) : null, due = addDays(v[3], net);
    let st2, pay = 0, dis = 0, why;
    if (st.blk[v[0]]) { st2 = "ex"; why = "Payment block A on the invoice"; }
    else if (v[6] === "T" && !v[7]) { st2 = "ex"; why = "No bank details in vendor master for method T"; }
    else if (disc && disc >= run && disc < nxt) { st2 = "pay"; dis = v[5] * dp / 100; pay = v[5] - dis; why = `Pay now to take ${dp}% (discount ends ${fdate(disc)}, before next run)`; }
    else if (due < nxt) { st2 = "pay"; pay = v[5]; why = due < run ? `Overdue since ${fdate(due)}` : `Due ${fdate(due)}, before next run`; }
    else { st2 = "no"; why = `Due ${fdate(due)}: next run is in time`; }
    return { v, st: st2, pay, dis, why, due };
  });
  const payd = res.filter(r => r.st === "pay"), tot = payd.reduce((s, r) => s + r.pay, 0), totd = payd.reduce((s, r) => s + r.dis, 0);
  const byV = {}; payd.forEach(r => { (byV[r.v[1]] = byV[r.v[1]] || { n: r.v[2], g: 0, p: 0, d: 0 }); byV[r.v[1]].g += r.v[5]; byV[r.v[1]].p += r.pay; byV[r.v[1]].d += r.dis; });
  const stepsUI = ["Parameters", "Proposal", "Payment run", "Bank file"].map((t, i) => `<button class="stp ${st.step === i + 1 ? "on" : ""} ${st.step > i + 1 ? "dn" : ""}" data-act="appstep" data-s="${i + 1}"><i>${i + 1}</i>${t}</button>`).join("");
  let body = "";
  if (st.step === 1) body = `<div class="card"><div class="hdr4">${field("a_run", "Run date", dateIn("a_run", "2026-06-09"))}${field("a_id", "Identification", `<input id="a_id" value="NA01A" readonly>`)}${field("a_next", "Next payment date", dateIn("a_next", "2026-06-16"))}${field("a_m", "Payment methods", `<input id="a_m" value="T (NEFT/RTGS), C (cheque)" readonly>`)}</div>
    <p class="small">Company code NA01 · vendors V2001–V2005 · house bank HDFC1/CUR01. Toggle payment blocks below to see how the proposal changes.</p>
    <div class="scroll"><table class="grid stack"><thead><tr><th>Invoice</th><th>Vendor</th><th>Date</th><th>Terms</th><th class="num">Amount</th><th>Block</th></tr></thead><tbody>${INV.map(v => `<tr><td>${v[0]}</td><td>${esc(v[2])}</td><td>${fdate(v[3])}</td><td>${v[4]}</td><td class="num">${num(v[5])}</td><td><button class="btn sm ${st.blk[v[0]] ? "bad" : ""}" data-act="appblk" data-id="${v[0]}">${st.blk[v[0]] ? "Blocked (A)" : "Free"}</button></td></tr>`).join("")}</tbody></table></div>
    <div class="row"><button class="btn pri" data-act="appstep" data-s="2">Schedule proposal</button></div></div>`;
  if (st.step === 2) body = `<div class="card"><h3>Proposal log</h3><div class="scroll"><table class="grid stack"><thead><tr><th>Invoice</th><th>Vendor</th><th>Decision</th><th class="num">Pay</th><th>Reason</th></tr></thead><tbody>${res.map(r => `<tr><td>${r.v[0]}</td><td>${esc(r.v[2])}</td><td><span class="tag ${r.st === "pay" ? "ok" : r.st === "ex" ? "bad" : ""}">${r.st === "pay" ? "Pay" : r.st === "ex" ? "Exception" : "Not due"}</span></td><td class="num">${r.pay ? num(r.pay) : ""}</td><td>${esc(r.why)}</td></tr>`).join("")}</tbody></table></div>
    <div class="stats"><div><span>Items to pay</span><b>${payd.length}</b></div><div><span>Cash discount taken</span><b>${inr(totd)}</b></div><div><span>Total payment</span><b>${inr(tot)}</b></div></div>
    <p class="small">In F110 you can edit the proposal: block an item, change the house bank or method. Exceptions need fixing in master data or the invoice.</p>
    <div class="row"><button class="btn" data-act="appstep" data-s="1">Back to parameters</button><button class="btn pri" data-act="appstep" data-s="3">Schedule payment run</button></div></div>`;
  if (st.step === 3) body = `<div class="card"><h3>Payment documents (type KZ)</h3>${Object.entries(byV).map(([k, x], i) => `<h4>${1500000001 + i} · ${esc(x.n)}</h4>${jeTable([["D", k + " " + x.n, x.g, "25"], ["C", "200020 HDFC outgoing clearing", x.p, "50"], ...(x.d ? [["C", "820000 Cash discount received", x.d, "50"]] : [])])}`).join("") || "<p>No payments.</p>"}
    <div class="row"><button class="btn" data-act="appstep" data-s="2">Back</button><button class="btn pri" data-act="appstep" data-s="4">Create bank file</button></div></div>`;
  if (st.step === 4) { const f = ["H,NA01A," + run.replace(/-/g, "") + ",HDFC1,CUR01," + Object.keys(byV).length + "," + Math.round(tot), ...Object.entries(byV).map(([k, x]) => `D,${k},${x.n.toUpperCase()},NEFT,${Math.round(x.p)},INV-SETTLEMENT`)].join("\n");
    body = `<div class="card"><h3>Payment medium (simplified bulk-payment file)</h3><pre class="code">${esc(f)}</pre><div class="row"><button class="btn sm" data-act="copy" data-v="${esc(f)}">Copy</button></div><p class="small">Real files come from the Payment Medium Workbench (OBPM1) in the bank's format and go by host-to-host or Multi-Bank Connectivity. When the bank debits the account, the statement clears 200020.</p><div class="row"><button class="btn" data-act="appstep" data-s="1">New run</button></div></div>`; }
  return `${crumbs([["Practice", "practice"], ["Payment run (F110)"]])}<header class="ph"><h1>Automatic payment program</h1><p>Weekly run for Navya. SAP pays an item now if its due date (or the end of its discount period) falls before the next payment date.</p></header><div class="stepper">${stepsUI}</div>${body}`;
}

/* ---------- AGEING & DUNNING ---------- */
const OPEN = { D: [["1800000231", "C1001", "Sri Lakshmi Traders", "2026-06-20", 45, 2360000], ["1800000244", "C1001", "Sri Lakshmi Traders", "2026-08-28", 45, 1180000], ["1800000210", "C1003", "Hari Home Appliances", "2026-05-10", 30, 340000], ["1800000226", "C1003", "Hari Home Appliances", "2026-07-02", 30, 220000], ["1800000250", "C1002", "Deccan Electricals", "2026-09-12", 30, 680000], ["1800000238", "C1002", "Deccan Electricals", "2026-07-30", 30, 413000], ["1800000219", "C1003", "Hari Home Appliances", "2026-06-15", 30, 95000]],
  K: [["1900000150", "V2001", "Godavari Metals", "2026-09-05", 30, 590000], ["1900000141", "V2002", "Mumbai Circuits", "2026-07-20", 30, 472000], ["1900000133", "V2004", "Banjara Estates", "2026-09-01", 10, 162000], ["1900000120", "V2005", "Pune Precision Machines", "2026-06-10", 30, 2832000], ["1900000146", "V2003", "Rao & Associates", "2026-08-25", 30, 108000]] };
const LEVELS = [[60, 4, "Legal notice, deliveries blocked"], [45, 3, "Final notice with interest"], [21, 2, "Firm reminder"], [7, 1, "Friendly reminder"]];
function vAging() {
  const side = inp("ag_side", "D"), key = inp("ag_key", "2026-09-30");
  const B = ["Not due", "0–30", "31–60", "61–90", "Over 90"];
  const rows = OPEN[side].map(r => { const due = addDays(r[3], r[4]), od = days(due, key); const b = od <= 0 ? 0 : od <= 30 ? 1 : od <= 60 ? 2 : od <= 90 ? 3 : 4; return { r, due, od, b }; });
  const tot = B.map((_, i) => rows.filter(x => x.b === i).reduce((s, x) => s + x.r[5], 0)), all = tot.reduce((a, b) => a + b, 0);
  const pv = {}; rows.forEach(x => { const p = pv[x.r[1]] || (pv[x.r[1]] = { n: x.r[2], b: [0, 0, 0, 0, 0], mx: -999, od: 0 }); p.b[x.b] += x.r[5]; p.mx = Math.max(p.mx, x.od); if (x.od > 0) p.od += x.r[5]; });
  const sales = +inp("ag_sales", 6400000), dso = sales ? all / sales * 90 : 0;
  const dun = Object.entries(pv).map(([k, p]) => { const L = LEVELS.find(l => p.mx >= l[0]); return { k, ...p, lv: L ? L[1] : 0, tone: L ? L[2] : "No dunning" }; });
  const pick = inp("ag_cust", dun[0] && dun[0].k);
  const pc = dun.find(d => d.k === pick) || dun[0];
  const intr = pc && pc.lv >= 3 ? rows.filter(x => x.r[1] === pc.k && x.od > 0).reduce((s, x) => s + x.r[5] * 0.18 * x.od / 365, 0) : 0;
  return `${crumbs([["Practice", "practice"], ["Ageing & dunning"]])}<header class="ph"><h1>Ageing & dunning</h1><p>Like S_ALR_87012168 (customers) and S_ALR_87012078 (vendors), plus Navya's 4-level dunning procedure NA01 (FBMP).</p></header>
  <div class="card"><div class="hdr3">${field("ag_side", "Open items of", sel("ag_side", "D", [["D", "Customers (AR)"], ["K", "Vendors (AP)"]]))}${field("ag_key", "Key date", dateIn("ag_key", "2026-09-30"))}${side === "D" ? field("ag_sales", "Credit sales, last 90 days ₹", numIn("ag_sales", 6400000)) : ""}</div></div>
  <section class="blk"><h2>Ageing by bucket</h2><div class="bars">${B.map((b, i) => `<div class="hb"><span>${b}</span><div><i style="width:${pct(tot[i], all)}%" class="${i >= 3 ? "hot" : i ? "warm" : ""}"></i></div><b>${inr(tot[i])}</b></div>`).join("")}</div>
  <div class="stats"><div><span>Total open</span><b>${inr(all)}</b></div><div><span>Overdue</span><b>${inr(all - tot[0])}</b></div>${side === "D" ? `<div><span>DSO (90-day basis)</span><b>${Math.round(dso)} days</b></div>` : ""}</div>
  <div class="scroll"><table class="grid"><thead><tr><th>${side === "D" ? "Customer" : "Vendor"}</th>${B.map(b => `<th class="num">${b}</th>`).join("")}</tr></thead><tbody>${Object.entries(pv).map(([k, p]) => `<tr><td class="name">${k} ${esc(p.n)}</td>${p.b.map(v => `<td class="num">${v ? num(v) : ""}</td>`).join("")}</tr>`).join("")}</tbody></table></div></section>
  ${side === "D" ? `<section class="blk"><h2>Dunning run (F150)</h2><div class="scroll"><table class="grid stack"><thead><tr><th>Customer</th><th class="num">Overdue</th><th class="num">Max days</th><th>Level</th><th>Action</th></tr></thead><tbody>${dun.map(d => `<tr><td class="name">${d.k} ${esc(d.n)}</td><td class="num">${num(d.od)}</td><td class="num">${Math.max(0, d.mx)}</td><td><span class="tag ${d.lv >= 3 ? "bad" : d.lv ? "warn" : "ok"}">${d.lv || "–"}</span></td><td>${esc(d.tone)}</td></tr>`).join("")}</tbody></table></div>
  <div class="card letter">${field("ag_cust", "Preview letter for", sel("ag_cust", dun[0] && dun[0].k, dun.map(d => [d.k, d.k + " " + d.n])))}
  ${pc ? `<div class="paper"><p><b>Navya Appliances Pvt Ltd</b>, Hyderabad · ${fdate(key)}</p><p>To ${esc(pc.n)}</p><p><b>${pc.lv ? ["", "Payment reminder", "Second reminder", "Final notice", "Legal notice"][pc.lv] : "Account statement"}</b></p><p>${pc.lv === 0 ? "Thank you, your account has no overdue items." : `Our records show ${inr(pc.od)} overdue on your account, the oldest by ${pc.mx} days. ${pc.lv >= 3 ? `Interest at 18% a year of ${inr(intr)} applies as per our terms. ` : ""}${pc.lv === 4 ? "Further deliveries are on hold and the matter will be referred to our legal team unless settled within 7 days." : "Please arrange payment or contact us if anything is in dispute."}`}</p><p>Accounts Receivable team</p></div>` : ""}</div></section>` : ""}`;
}

/* ---------- CO ALLOCATION ---------- */
function vCO() {
  const meth = inp("c_meth", "assess"), basis = inp("c_basis", "hc");
  const SEND = [["410000 Salaries", 360000], ["4xxxxx AMC & support", 140000], ["4xxxxx Software subscriptions", 100000]];
  const REC = ["NA-MOULD", "NA-ASSY", "NA-ADMIN", "NA-SALES"];
  const DEFS = { hc: [40, 60, 20, 30], area: [12000, 18000, 5000, 3000], pct: [30, 40, 15, 15] };
  const f = REC.map((r, i) => +inp("c_" + basis + i, DEFS[basis][i]) || 0), ft = f.reduce((a, b) => a + b, 0) || 1;
  const total = SEND.reduce((s, x) => s + x[1], 0);
  const head = meth === "dist" ? SEND.map(s => `<th class="num">${esc(s[0])}</th>`).join("") : `<th class="num">940000 IT assessment</th>`;
  const body = REC.map((r, i) => { const sh = f[i] / ft; return `<tr><td class="name">${r} <small>${(sh * 100).toFixed(1)}%</small></td>${meth === "dist" ? SEND.map(s => `<td class="num">${num(s[1] * sh)}</td>`).join("") : `<td class="num">${num(total * sh)}</td>`}<td class="num"><b>${num(total * sh)}</b></td></tr>`; }).join("");
  return `${crumbs([["Practice", "practice"], ["Cost allocation"]])}<header class="ph"><h1>Distribution vs assessment</h1><p>Sender: IT services cost centre NA-IT with ${inr(total)} for April. Change the method and the tracing factors to see what receivers get.</p></header>
  <div class="two"><div class="card"><div class="hdr2">${field("c_meth", "Method", sel("c_meth", "assess", [["assess", "Assessment (KSU5)"], ["dist", "Distribution (KSV5)"]]))}${field("c_basis", "Tracing factor", sel("c_basis", "hc", [["hc", "Headcount (SKF)"], ["area", "Floor area sq ft (SKF)"], ["pct", "Fixed percentages"]]))}</div>
  <div class="hdr2">${REC.map((r, i) => field("c_" + basis + i, r, numIn("c_" + basis + i, DEFS[basis][i], 'min="0"'))).join("")}</div></div>
  <div class="card result"><p class="kicker">${meth === "dist" ? "Distribution keeps the original primary cost elements" : "Assessment uses one secondary cost element (category 42)"}</p><table class="grid"><tbody>${SEND.map(s => `<tr><td class="name">${esc(s[0])}</td><td class="num">${num(s[1])}</td></tr>`).join("")}<tr class="grand"><td>NA-IT before allocation</td><td class="num">${num(total)}</td></tr><tr><td class="name">NA-IT after allocation</td><td class="num">0</td></tr></tbody></table></div></div>
  <section class="blk"><h2>What receivers see</h2><div class="scroll"><table class="grid"><thead><tr><th>Receiver</th>${head}<th class="num">Total</th></tr></thead><tbody>${body}</tbody></table></div>
  <p class="small">${meth === "dist" ? "More detail on receivers, more line items, primary costs only." : "Fewer postings, detail lost; assessment can also move secondary costs. Choose distribution when receivers need to see cost types, assessment for general overhead."}</p></section>`;
}

/* ---------- FLOWS ---------- */
function vFlows() {
  const k = S.flow.k, F = FLOWS[k], i = Math.min(S.flow.i, F.s.length - 1);
  const T = {}; F.s.slice(0, i + 1).forEach(s => s[3].forEach(([sd, a, amt]) => { T[a] = T[a] || [0, 0]; T[a][sd === "D" ? 0 : 1] += amt; }));
  const s = F.s[i];
  return `${crumbs([["Practice", "practice"], ["P2P, O2C, R2R"]])}<header class="ph"><h1>End-to-end business processes</h1></header>
  <div class="tabs">${Object.entries(FLOWS).map(([kk, f]) => `<button aria-selected="${kk === k}" data-act="flow" data-k="${kk}">${esc(f.t)}</button>`).join("")}</div>
  <p>${esc(F.d)}</p>
  <div class="flow">${F.s.map((x, j) => `<button class="fs ${j === i ? "on" : ""} ${j < i ? "dn" : ""}" data-act="fstep" data-i="${j}"><i>${j + 1}</i><b>${esc(x[0])}</b><code>${esc(x[1])}</code></button>`).join("")}</div>
  <div class="two"><div class="card"><p class="kicker">Step ${i + 1} · ${esc(s[1])}</p><h2>${esc(s[0])}</h2><p>${esc(s[2])}</p>${s[3].length ? jeTable(s[3].map(([a, b, c]) => [a, b, c, ""])) : '<p class="small">No accounting document at this step.</p>'}
  <div class="row">${i > 0 ? `<button class="btn" data-act="fstep" data-i="${i - 1}">Previous</button>` : ""}${i < F.s.length - 1 ? `<button class="btn pri" data-act="fstep" data-i="${i + 1}">Next step</button>` : `<a class="btn pri" href="#sim">Post it yourself</a>`}</div></div>
  <div class="card"><h3>T-accounts so far</h3>${Object.keys(T).length ? `<div class="taccs">${Object.entries(T).map(([a, [d, c]]) => `<div class="tacc"><b>${esc(a)}</b><div><span class="dr">${d ? num(d) : ""}</span><span class="cr">${c ? num(c) : ""}</span></div><em>${d - c === 0 ? "Cleared (zero)" : inr(Math.abs(d - c)) + (d > c ? " Dr" : " Cr")}</em></div>`).join("")}</div>` : '<p class="small">Accounts appear as soon as a step posts.</p>'}</div></div>`;
}

/* ---------- PROJECT ---------- */
function vProject() {
  const done = PROJ.filter((_, i) => S.proj[i]).length;
  let ph = "";
  const items = PROJ.map((s, i) => {
    const h = s[0] !== ph ? `<h2 class="phase">${esc(s[0])}</h2>` : ""; ph = s[0];
    const act = s[5];
    const btn = act == null ? "" : typeof act === "string" ? `<a class="btn sm" href="#${act === "stmts" ? "sim" : act}" ${act === "stmts" ? 'data-act="gostmt"' : ""}>${act === "stmts" ? "Open statements" : "Open " + esc(TOOLS[act][0])}</a>` : `<button class="btn sm pri" data-act="projpost" data-i="${i}">${S.proj[i] ? "Posted ✓" : "Post in simulator"}</button>`;
    return `${h}<div class="pstep ${S.proj[i] ? "done" : ""}"><button class="pc" data-act="projck" data-i="${i}" aria-label="Mark step ${i + 1} done" aria-pressed="${!!S.proj[i]}"></button><div><b>${i + 1}. ${esc(s[1])}</b><code>${esc(s[2])}</code><p>${esc(s[3])}</p><p class="small">Expected: ${esc(s[4])}</p>${btn}</div></div>`;
  }).join("");
  return `${crumbs([["Practice", "practice"], ["End-to-end project"]])}<header class="ph"><h1>Navya Appliances: implementation to year-end</h1><p>The configuration steps describe what you'd do in a real system (do them on a training system if you have one). Transaction steps post into this app's simulator so you see the books build up.</p>${bar(pct(done, PROJ.length))}<p class="small">${done} of ${PROJ.length} steps</p>
  <div class="row"><button class="btn pri" data-act="projall">Post the whole April sample month</button><button class="btn" data-act="gostmt">See financial statements</button></div></header>${items}`;
}

function projRun(i) {
  const act = PROJ[i][5], arr = Array.isArray(act) ? act : [act];
  const res = arr.map(p => postPreset(p, "2026-04-" + pad(Math.min(28, 2 + i))));
  if (res.every(r => r.ok)) { S.proj[i] = true; return true; }
  return false;
}
function projWarn() { const h = view.querySelector(".ph"); if (h) h.insertAdjacentHTML("beforeend", '<p class="msg bad"><b>Posting period 01 2026 is not open.</b><br><span>The project posts in April 2026. Open periods 1–12 of fiscal year 2026 in the simulator\'s OB52 box, then try again.</span></p>'); }

/* ---------- REAL-WORLD PROJECTS ---------- */
const blk = b => b.h ? `<h3 class="mt">${esc(b.h)}</h3>` : b.p ? `<p>${esc(b.p)}</p>` : b.list ? `<ul class="kp">${b.list.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : b.kv ? `<div class="scroll"><table class="grid kv"><tbody>${b.kv.map(([k, v]) => `<tr><td class="name">${esc(k)}</td><td>${esc(v)}</td></tr>`).join("")}</tbody></table></div>` : b.tbl ? `<div class="scroll"><table class="grid stack"><thead><tr>${b.tbl.h.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${b.tbl.r.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' class="name"' : ""}>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : "";
function vCases() {
  return `${crumbs([["Practice", "practice"], ["Real-world projects"]])}<header class="ph"><h1>Two real-world projects</h1><p>Full end-to-end projects modelled on how FICO work really runs in Indian companies: an S/4HANA implementation and a support (AMS) engagement. The companies are fictional; the scope, steps, tickets and documents are the real thing.</p></header>
  <div class="cases">${CASES.map(c => { const d = c.tasks.filter((_, i) => S.caseDone[c.id + "-" + i]).length; return `<a class="case" href="#case-${c.id}"><span class="pn">${esc(c.co)}</span><b>${esc(c.t)}</b><span class="pd">${esc(c.sub)}</span>${bar(pct(d, c.tasks.length))}<span class="pm">${d} of ${c.tasks.length} practice deliverables done</span></a>`; }).join("")}</div>
  <section class="note"><h2>Putting these on your resume honestly</h2><p>Do the practice deliverables on a training system, then list them under a heading like "Projects (hands-on practice)". Describe what you configured and tested. Never present them as paid client projects: interviewers check, and an honest practice project you can explain in depth beats a claimed one you can't.</p></section>`;
}
function vCase(id) {
  const c = CASES.find(x => x.id === id); if (!c) return vNotFound();
  const tabs = [...c.tabs.map(t => t[0]), "Practice tasks", "Resume & interview"];
  const ti = Math.min(+(S.caseTab[id] || 0), tabs.length - 1);
  let body;
  if (ti < c.tabs.length) body = c.tabs[ti][1].map(blk).join("");
  else if (ti === c.tabs.length) body = `<p>Do these on a training system (an SAP IDES or sandbox client) and keep the deliverable. Ticking them tracks your progress here.</p>` + c.tasks.map((t, i) => { const k = c.id + "-" + i; return `<div class="pstep ${S.caseDone[k] ? "done" : ""}"><button class="pc" data-act="caseck" data-k="${k}" aria-label="Mark deliverable ${i + 1} done" aria-pressed="${!!S.caseDone[k]}"></button><div><b>${i + 1}. ${esc(t[1])}</b><span class="tag">${esc(t[0])}</span><p class="small">Deliverable: ${esc(t[2])}</p></div></div>`; }).join("");
  else body = `<h3>Resume bullets</h3><p class="small">Use these only for work you've actually done on a training system, and keep the words "practice project".</p><ul class="kp">${c.resume.map(r => `<li>${esc(r)}</li>`).join("")}</ul><div class="row"><button class="btn sm" data-act="copy" data-v="${esc(c.resume.map(r => "• " + r).join("\n"))}">Copy bullets</button></div><h3 class="mt">Interview stories</h3><div class="qa">${c.star.map(x => `<details class="card"><summary><b>${esc(x.q)}</b></summary><p>${esc(x.a)}</p></details>`).join("")}</div>`;
  return `${crumbs([["Practice", "practice"], ["Real-world projects", "cases"], [c.co]])}<header class="ph"><p class="kicker">${esc(c.co)}</p><h1>${esc(c.t)}</h1><p>${esc(c.sub)}</p></header>
  <div class="tabs" role="tablist">${tabs.map((t, i) => `<button role="tab" aria-selected="${i === ti}" data-act="casetab" data-id="${id}" data-i="${i}">${esc(t)}</button>`).join("")}</div><div class="casebody">${body}</div>`;
}

/* ---------- INTERVIEW ---------- */
function vInterview() {
  const fp = inp("iq_p", "all"), fl = inp("iq_l", "all"), q = String(inp("iq_q", "")).toLowerCase();
  const list = IQ.map((x, i) => ({ ...x, i })).filter(x => (fp === "all" || x.p == fp) && (fl === "all" || x.l === fl) && (!q || (x.q + x.a).toLowerCase().includes(q)));
  const conf = Object.keys(S.conf).length;
  return `<header class="ph"><h1>Interview question bank</h1><p>${IQ.length} questions with model answers. Read the answer, then say it in your own words. Mark the ones you can answer confidently.</p>${bar(pct(conf, IQ.length))}<p class="small">${conf} of ${IQ.length} marked confident</p></header>
  <div class="card"><div class="hdr3">${field("iq_p", "Part", sel("iq_p", "all", [["all", "All parts"], ...PARTS.map(p => [String(p.n), p.n + ". " + p.t])]))}${field("iq_l", "Level", sel("iq_l", "all", [["all", "All levels"], ["B", "Basic"], ["I", "Intermediate"], ["A", "Advanced"]]))}${field("iq_q", "Search", `<input id="iq_q" type="search" value="${esc(inp("iq_q", ""))}" data-in="iq_q" placeholder="e.g. OBYC, F110, splitting">`)}</div></div>
  <div class="row"><a class="btn pri" href="#mock">Start a mock interview</a><a class="btn" href="#scen">Real-time scenarios</a><a class="btn" href="#errors">Error doctor</a></div>
  <div class="qa">${list.map(x => `<details class="card"><summary><span class="lv lv${x.l}">${{ B: "Basic", I: "Intermediate", A: "Advanced" }[x.l]}</span><b>${esc(x.q)}</b><em>Part ${x.p}</em></summary><p>${esc(x.a)}</p><button class="btn sm ${S.conf[x.i] ? "" : "pri"}" data-act="conf" data-i="${x.i}">${S.conf[x.i] ? "Confident ✓" : "I can answer this"}</button></details>`).join("") || "<p>No questions match.</p>"}</div>`;
}
let mockTimer = null;
function vMock() {
  const m = S.mock;
  if (!m || m.i >= m.qs.length) {
    const fin = m && m.i >= m.qs.length;
    let sum = "";
    if (fin) {
      const sc = m.r.reduce((s, r) => s + r, 0), mx = m.qs.length * 2, weak = {};
      m.qs.forEach((qi, j) => { if (m.r[j] < 2) weak[IQ[qi].p] = (weak[IQ[qi].p] || 0) + 1; });
      sum = `<div class="card center"><p class="kicker">Last mock</p><div class="big">${pct(sc, mx)}%</div><p>${Object.keys(weak).length ? "Revise: " + Object.keys(weak).map(p => `<a href="#part-${p}">Part ${p}</a>`).join(", ") : "Every answer nailed. Try harder questions."}</p></div>`;
    }
    return `<header class="ph"><h1>Mock interview</h1><p>Answer out loud as if the interviewer is in front of you, then reveal the model answer and rate yourself honestly. Aim for under two minutes per answer.</p></header>${sum}
    <div class="card"><div class="hdr3">${field("mk_n", "Questions", sel("mk_n", 10, [["5", "5"], ["10", "10"], ["15", "15"]]))}${field("mk_p", "Focus", sel("mk_p", "all", [["all", "Mixed, all parts"], ...PARTS.map(p => [String(p.n), p.n + ". " + p.t])]))}${field("mk_l", "Difficulty", sel("mk_l", "all", [["all", "Mixed"], ["B", "Basic"], ["I", "Intermediate"], ["A", "Advanced"]]))}</div><button class="btn pri" data-act="mockstart">Start interview</button></div>
    ${S.mockHist.length ? `<section class="blk"><h2>History</h2><div class="bars">${S.mockHist.slice(-8).map(h => `<div class="hb"><span>${fdate(h.d)}</span><div><i style="width:${h.s}%"></i></div><b>${h.s}%</b></div>`).join("")}</div></section>` : ""}`;
  }
  const q = IQ[m.qs[m.i]];
  return `<header class="ph"><p class="kicker">Question ${m.i + 1} of ${m.qs.length} · Part ${q.p}</p><h1 class="mq">${esc(q.q)}</h1></header>${bar(pct(m.i, m.qs.length))}
  <div class="card"><div class="timer" id="timer">2:00</div>${m.show ? `<div class="model"><h3>Model answer</h3><p>${esc(q.a)}</p></div><p>How did you do?</p><div class="row"><button class="btn bad" data-act="rate" data-v="0">Missed it</button><button class="btn" data-act="rate" data-v="1">Partly</button><button class="btn pri" data-act="rate" data-v="2">Nailed it</button></div>` : `<button class="btn pri" data-act="reveal">Reveal model answer</button>`}</div>
  <button class="lnk" data-act="mockquit">End interview</button>`;
}
function startTimer() {
  clearInterval(mockTimer);
  const el = $("#timer"); if (!el || !S.mock) return;
  const t0 = S.mock.t0 || (S.mock.t0 = Date.now());
  const tick = () => { const left = 120 - Math.floor((Date.now() - t0) / 1000), e = $("#timer"); if (!e) return clearInterval(mockTimer); e.textContent = (left < 0 ? "+" : "") + Math.floor(Math.abs(left) / 60) + ":" + pad(Math.abs(left) % 60); e.classList.toggle("over", left < 0); };
  tick(); mockTimer = setInterval(tick, 1000);
}

/* ---------- SCENARIOS, ERRORS, RESUME ---------- */
const vScen = () => `<header class="ph"><h1>Real-time scenarios</h1><p>Support tickets as they arrive on a FICO desk. Think through your fix before opening the answer.</p></header><div class="qa">${SC.map(s => `<details class="card"><summary><b>${esc(s.t)}</b><em>${esc(s.s)}</em></summary><p>${esc(s.a)}</p></details>`).join("")}</div>`;
const vErrors = () => `<header class="ph"><h1>Error doctor</h1><p>Messages you'll see in your first month of support, what causes them and how to fix them.</p></header><div class="errs">${ED.map(e => `<div class="card err"><code>${esc(e.m)}</code><p><b>Cause.</b> ${esc(e.c)}</p><p><b>Fix.</b> ${esc(e.f)}</p></div>`).join("")}</div>`;
const vResume = () => `<header class="ph"><h1>Resume guide</h1><p>Recruiters scan a FICO resume for modules, project type, S/4HANA exposure and outcomes. Keep it to two pages and make every line true.</p></header>
  <div class="errs">${RES.sections.map(s => `<div class="card"><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join("")}</div>
  <section class="blk"><h2>Bullet patterns to adapt</h2><p class="small">Replace the bracketed placeholders with your own real numbers, or drop the bullet if it doesn't apply to you.</p><ul class="kp">${RES.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul></section>
  <section class="blk"><h2>Strong verbs</h2><div class="chips">${RES.verbs.map(v => `<span class="chip">${esc(v)}</span>`).join("")}</div></section>
  <a class="try" href="#cases"><span>Projects to put on your resume</span><b>Two real-world projects</b><em>An S/4HANA implementation and a support project, with resume lines and interview stories.</em></a>
  <section class="note"><h2>Red flags</h2><ul class="kp">${RES.flags.map(f => `<li>${esc(f)}</li>`).join("")}</ul></section>`;

/* ---------- T-CODES ---------- */
const TCM = {};
LES.forEach(l => (l.tc || []).forEach(([c, d]) => { if (!/^[A-Z0-9_./\- ]+$/i.test(c) || c.length > 24) return; const k = c.trim(); (TCM[k] = TCM[k] || { d, refs: [] }).refs.push(l.id); }));
const TCL = Object.entries(TCM).sort((a, b) => a[0].localeCompare(b[0]));
function vTcodes() {
  const q = String(inp("tc_q", "")).toLowerCase(), fp = inp("tc_p", "all");
  const list = TCL.filter(([c, v]) => (fp === "all" || v.refs.some(r => r.split("-")[0] === fp)) && (!q || (c + " " + v.d).toLowerCase().includes(q)));
  return `<header class="ph"><h1>T-code cheat sheet</h1><p>${TCL.length} T-codes from every lesson. Tap a code to open the lesson where it's explained.</p></header>
  <div class="card"><div class="hdr2">${field("tc_q", "Search code or meaning", `<input id="tc_q" type="search" value="${esc(inp("tc_q", ""))}" data-in="tc_q" placeholder="e.g. payment, OB52">`)}${field("tc_p", "Part", sel("tc_p", "all", [["all", "All parts"], ...PARTS.map(p => [String(p.n), p.n + ". " + p.t])]))}</div><a class="btn" href="#drill">Drill with flashcards</a></div>
  <div class="scroll"><table class="grid tct"><thead><tr><th>T-code</th><th>What it does</th><th>Lesson</th></tr></thead><tbody>${list.map(([c, v]) => `<tr><td class="name"><code>${esc(c)}</code></td><td>${esc(v.d)}</td><td><a href="#lesson-${v.refs[0]}">${esc(LID[v.refs[0]].t)}</a></td></tr>`).join("")}</tbody></table></div>`;
}
function vDrill() {
  const pool = TCL.filter(([c]) => /^[A-Z]/.test(c) && !/\s/.test(c));
  const st = S.drill && S.drill.o && S.drill.o.length === pool.length ? S.drill : (S.drill = { o: shuffle(pool.map((_, i) => i)), i: 0, f: false, k: 0, m: 0 });
  const [c, v] = pool[st.o[st.i % pool.length]];
  return `<header class="ph"><h1>T-code drill</h1><p>Read the description, say the T-code, flip to check. ${st.k} known · ${st.m} to revise.</p></header>
  <div class="flash ${st.f ? "f" : ""}" data-act="flip" role="button" tabindex="0" aria-label="Flip card"><div class="fd">${esc(v.d)}</div>${st.f ? `<div class="fc"><code>${esc(c)}</code><a href="#lesson-${v.refs[0]}">${esc(LID[v.refs[0]].t)}</a></div>` : `<p class="small">Tap to flip</p>`}</div>
  ${st.f ? `<div class="row c"><button class="btn bad" data-act="drill" data-v="0">Revise again</button><button class="btn pri" data-act="drill" data-v="1">I knew it</button></div>` : `<div class="row c"><button class="btn pri" data-act="flip">Flip</button></div>`}`;
}

function vTables() {
  const q = String(inp("tb_q", "")).toLowerCase();
  const list = TABLES.filter(t => !q || t.join(" ").toLowerCase().includes(q));
  return `<header class="ph"><h1>SAP tables reference</h1><p>${TABLES.length} tables a FICO consultant should know. In S/4HANA many old tables are compatibility views over ACDOCA, so old reports still work.</p></header>
  <div class="card">${field("tb_q", "Search table or meaning", `<input id="tb_q" type="search" value="${esc(inp("tb_q", ""))}" data-in="tb_q" placeholder="e.g. vendor, ACDOCA, bank">`)}</div>
  <div class="scroll"><table class="grid stack tct"><thead><tr><th>Table</th><th>What it holds</th><th>Area</th><th>In S/4HANA</th></tr></thead><tbody>${list.map(t => `<tr><td class="name"><code>${esc(t[0])}</code></td><td>${esc(t[1])}</td><td>${esc(t[2])}</td><td>${esc(t[3])}</td></tr>`).join("")}</tbody></table></div>`;
}

/* ---------- SEARCH ---------- */
function vSearch() {
  return `<header class="ph"><h1>Search</h1></header><div class="card">${field("sq", "Search lessons, T-codes and interview answers", `<input id="sq" type="search" value="${esc(inp("sq", ""))}" placeholder="e.g. GR/IR, dunning, ACDOCA, FBZP" autofocus>`)}</div><div id="sres">${searchRes(inp("sq", ""))}</div>`;
}
function searchRes(q) {
  q = String(q).trim().toLowerCase(); if (q.length < 2) return `<p class="small">Type at least two letters.</p>`;
  const hit = t => String(t || "").toLowerCase().includes(q);
  const L = LES.filter(l => hit(l.t) || l.b.some(hit) || hit(l.ex) || (l.tc || []).some(t => hit(t[0]) || hit(t[1])) || (l.k || []).some(hit) || hit(l.s4)).slice(0, 30);
  const T = TCL.filter(([c, v]) => hit(c) || hit(v.d)).slice(0, 20);
  const I = IQ.map((x, i) => ({ ...x, i })).filter(x => hit(x.q) || hit(x.a)).slice(0, 12);
  const TB = TABLES.filter(t => hit(t[0]) || hit(t[1])).slice(0, 10);
  return `${L.length ? `<h2>Lessons</h2><div class="res">${L.map(l => `<a href="#lesson-${l.id}"><b>${esc(l.t)}</b><span>Part ${l.p} · ${esc(PARTS.find(p => p.n === l.p).t)}</span></a>`).join("")}</div>` : ""}
  ${T.length ? `<h2>T-codes</h2><div class="res">${T.map(([c, v]) => `<a href="#lesson-${v.refs[0]}"><b><code>${esc(c)}</code> ${esc(v.d)}</b></a>`).join("")}</div>` : ""}
  ${I.length ? `<h2>Interview</h2><div class="res">${I.map(x => `<a href="#interview" data-act="iqgo" data-q="${esc(q)}"><b>${esc(x.q)}</b><span>Part ${x.p}</span></a>`).join("")}</div>` : ""}
  ${TB.length ? `<h2>SAP tables</h2><div class="res">${TB.map(t => `<a href="#tables"><b><code>${esc(t[0])}</code> ${esc(t[1])}</b><span>${esc(t[3])}</span></a>`).join("")}</div>` : ""}
  ${!L.length && !T.length && !I.length && !TB.length ? "<p>Nothing found. Try another word or a T-code.</p>" : ""}`;
}
const vNotFound = () => empty("Page not found", "That link doesn't match anything here.", "", "Go home");

/* ---------- ROUTER ---------- */
const ROUTES = { "": vHome, learn: vLearn, practice: vPractice, sim: vSim, gst: vGST, tds: vTDS, dep: vDep, brs: vBRS, app: vAPP, aging: vAging, co: vCO, flows: vFlows, project: vProject, cases: vCases, interview: vInterview, mock: vMock, scen: vScen, errors: vErrors, resume: vResume, tcodes: vTcodes, tables: vTables, drill: vDrill, search: vSearch };
let cur = "";
function route(keepScroll) {
  const h = decodeURIComponent(location.hash.slice(1));
  cur = h;
  let html;
  const m = h.match(/^(part|lesson|quiz|case)-(.+)$/);
  if (m) html = m[1] === "part" ? vPart(+m[2]) : m[1] === "lesson" ? vLesson(m[2]) : m[1] === "case" ? vCase(m[2]) : vQuiz(+m[2]);
  else html = (ROUTES[h] || vNotFound)();
  view.innerHTML = html;
  if (!keepScroll) window.scrollTo(0, 0);
  navState(h);
  if (h === "mock") startTimer(); else clearInterval(mockTimer);
  const sq = $("#sq"); if (sq && !keepScroll) sq.focus();
}
function navState(h) {
  const sec = !h ? "home" : /^(learn|part|lesson|quiz)/.test(h) ? "learn" : /^(interview|mock|scen|errors|resume|tables)/.test(h) ? "interview" : h === "search" ? "search" : /^(tcodes|drill)/.test(h) ? "tc" : "practice";
  document.querySelectorAll("[data-nav]").forEach(a => a.setAttribute("aria-current", a.dataset.nav === sec ? "page" : "false"));
  const sb = $("#sbparts"); if (sb) sb.innerHTML = PARTS.map(p => `<a href="#part-${p.n}" class="${h === "part-" + p.n || (h.startsWith("lesson-" + p.n + "-")) || h === "quiz-" + p.n ? "on" : ""}"><span>${p.n}. ${esc(p.t)}</span>${bar(pct(partDone(p.n), p.L.length), "thin")}</a>`).join("");
  const tp = $("#toppct"); if (tp) tp.textContent = pct(totalDone(), LES.length) + "%";
}
const rerender = () => route(true);

/* ---------- EVENTS ---------- */
view.addEventListener("click", e => {
  const t = e.target.closest("[data-act]"); if (!t) return;
  const a = t.dataset.act, d = t.dataset;
  const A = {
    copy: () => { navigator.clipboard && navigator.clipboard.writeText(d.v).then(() => { t.textContent = "Copied"; }, () => { t.textContent = "Select and copy"; }); },
    done: () => { const was = S.done[d.id]; if (was) delete S.done[d.id]; else { S.done[d.id] = Date.now(); touchStreak(); } save(); if (!was) { const i = LES.findIndex(l => l.id === d.id), nx = LES[i + 1]; location.hash = nx ? "lesson-" + nx.id : "quiz-" + LID[d.id].p; } else rerender(); },
    qans: () => { const st = S.qz[d.n]; st.ans[st.i] = +d.j; save(); rerender(); },
    qnext: () => { const st = S.qz[d.n], Q = QZ[d.n]; st.i++; if (st.i >= Q.length) { const sc = pct(st.ans.filter((x, i) => x === Q[i].a).length, Q.length); S.qbest[d.n] = Math.max(S.qbest[d.n] || 0, sc); touchStreak(); } save(); rerender(); },
    qreset: () => { S.qz[d.n] = { i: 0, ans: [] }; save(); rerender(); },
    simtab: () => { S.simTab = d.k; simMsg = null; save(); rerender(); },
    addline: () => { S.draft.lines.push({ pk: "40", acc: "", amt: "", cc: "" }); save(); rerender(); },
    delline: () => { if (S.draft.lines.length > 2) S.draft.lines.splice(+d.i, 1); save(); rerender(); },
    pre: () => { loadPreset(PRE, +d.i); simMsg = null; save(); rerender(); },
    mis: () => { loadPreset(MISTAKES, +d.i); simMsg = null; save(); rerender(); },
    simulate: () => { const v = validate(S.draft); simMsg = v.E.length ? v : { E: [["Check passed: no errors", "The document is balanced and every line is valid. Press Post."]] }; if (!v.E.length) simMsg.okcheck = true; rerender(); },
    post: () => { const r = postDoc(S.draft); simMsg = r; if (r.ok) S.draft = newDraft(); save(); rerender(); },
    clear: () => { S.draft = newDraft(); simMsg = null; save(); rerender(); },
    simreset: () => { if (t.dataset.sure) { S.docs = []; S.nr = {}; S.proj = {}; save(); simMsg = null; rerender(); } else { t.dataset.sure = 1; t.textContent = "Tap again to confirm reset"; } },
    rev: () => { reverse(+d.no); rerender(); },
    brs: () => { const st = S.brs, isB = d.id[0] === "b"; const msg = $("#brsmsg");
      if (!st.sel || st.sel[0] === d.id[0]) { st.sel = d.id; } else { const b = BOOK.find(x => x[0] === (isB ? d.id : st.sel)), s = BANK.find(x => x[0] === (isB ? st.sel : d.id)); if (b[3] === s[3]) { st.m.push([b[0], s[0]]); st.sel = null; } else { st.sel = null; save(); rerender(); const m2 = $("#brsmsg"); if (m2) m2.textContent = "Amounts differ (" + inr(b[3]) + " vs " + inr(s[3]) + "). Those don't match."; return; } }
      save(); rerender(); },
    brsreset: () => { S.brs = { m: [], sel: null }; save(); rerender(); },
    appstep: () => { S.app.step = +d.s; save(); rerender(); },
    appblk: () => { S.app.blk[d.id] = !S.app.blk[d.id]; save(); rerender(); },
    flow: () => { S.flow = { k: d.k, i: 0 }; save(); rerender(); },
    fstep: () => { S.flow.i = +d.i; save(); rerender(); },
    projck: () => { S.proj[d.i] = !S.proj[d.i]; save(); rerender(); },
    projpost: () => { const i = +d.i; if (S.proj[i]) return; const ok = projRun(i); save(); rerender(); if (!ok) projWarn(); },
    projall: () => { let ok = true; PROJ.forEach((s, i) => { if (!S.proj[i] && s[5] != null && typeof s[5] !== "string") ok = projRun(i) && ok; }); save(); if (!ok) { rerender(); projWarn(); return; } S.simTab = "bs"; location.hash = "sim"; },
    gostmt: () => { e.preventDefault(); S.simTab = "pl"; save(); location.hash = "sim"; if (cur === "sim") rerender(); },
    loadje: () => { const dr = jeToDraft(LID[d.id]); if (dr) { S.draft = dr; S.simTab = "post"; simMsg = null; save(); location.hash = "sim"; } },
    pracdone: () => { if (S.prac[d.id]) delete S.prac[d.id]; else { S.prac[d.id] = 1; touchStreak(); } save(); rerender(); },
    labdone: () => { if (S.lab[d.k]) delete S.lab[d.k]; else { S.lab[d.k] = 1; touchStreak(); } save(); rerender(); },
    casetab: () => { S.caseTab[d.id] = +d.i; save(); rerender(); },
    caseck: () => { if (S.caseDone[d.k]) delete S.caseDone[d.k]; else { S.caseDone[d.k] = 1; touchStreak(); } save(); rerender(); },
    conf: () => { if (S.conf[d.i]) delete S.conf[d.i]; else S.conf[d.i] = 1; save(); rerender(); },
    mockstart: () => { const n = +inp("mk_n", 10), p = inp("mk_p", "all"), l = inp("mk_l", "all"); let pool = IQ.map((_, i) => i).filter(i => (p === "all" || IQ[i].p == p) && (l === "all" || IQ[i].l === l)); if (!pool.length) pool = IQ.map((_, i) => i); S.mock = { qs: shuffle(pool).slice(0, n), i: 0, r: [], show: false, t0: Date.now() }; save(); rerender(); },
    reveal: () => { S.mock.show = true; save(); rerender(); },
    rate: () => { const m = S.mock; m.r[m.i] = +d.v; m.i++; m.show = false; m.t0 = Date.now(); if (m.i >= m.qs.length) { S.mockHist.push({ d: localDate(), s: pct(m.r.reduce((a, b) => a + b, 0), m.qs.length * 2) }); touchStreak(); } save(); rerender(); },
    mockquit: () => { S.mock = null; save(); rerender(); },
    flip: () => { S.drill.f = !S.drill.f; save(); rerender(); },
    drill: () => { const st = S.drill; +d.v ? st.k++ : st.m++; st.i++; st.f = false; save(); rerender(); },
    iqgo: () => { S.inp.iq_q = d.q; S.inp.iq_p = "all"; S.inp.iq_l = "all"; save(); }
  };
  if (A[a]) A[a]();
});
view.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches(".flash")) { e.preventDefault(); S.drill.f = !S.drill.f; save(); rerender(); } });
const onField = (e, isInput) => {
  const el = e.target;
  if (el.dataset.in) {
    S.inp[el.dataset.in] = el.value; save();
    if (isInput && el.type !== "search" && el.tagName === "INPUT" && el.type !== "date") { softUpdate(el); return; }
    if (isInput && el.type === "search") { softUpdate(el); return; }
    if (!isInput) { clearTimeout(st0); rerenderKeepFocus(el); }
    return;
  }
  if (el.id === "sq") { S.inp.sq = el.value; save(); const r = $("#sres"); if (r) r.innerHTML = searchRes(el.value); return; }
  if (el.dataset.l != null) { const ln = S.draft.lines[+el.dataset.l]; ln[el.dataset.f] = el.value; if (el.dataset.f === "pk") ln.acc = ""; save(); if (!isInput || el.dataset.f !== "amt") rerenderKeepFocus(el); else softUpdate(el); return; }
  if (el.dataset.d) { S.draft[el.dataset.d] = el.value; save(); if (!isInput || el.dataset.d === "date") rerenderKeepFocus(el); return; }
  if (el.dataset.o) { S.open[el.dataset.o] = +el.value; save(); if (!isInput) rerenderKeepFocus(el); return; }
};
let st0;
function softUpdate(el) { clearTimeout(st0); st0 = setTimeout(() => rerenderKeepFocus(el), 350); }
function rerenderKeepFocus(el) {
  const id = el.id, l = el.dataset.l, f = el.dataset.f, d = el.dataset.d, pos = el.selectionStart;
  rerender();
  let n = id ? document.getElementById(id) : l != null ? view.querySelector(`[data-l="${l}"][data-f="${f}"]`) : d ? view.querySelector(`[data-d="${d}"]`) : null;
  if (n && document.activeElement !== n) { n.focus({ preventScroll: true }); try { if (pos != null && n.setSelectionRange && n.type !== "number") n.setSelectionRange(pos, pos); } catch (x) {} }
}
view.addEventListener("input", e => onField(e, true));
view.addEventListener("change", e => onField(e, false));
addEventListener("hashchange", () => { simMsg = null; route(); });

/* ---------- boot ---------- */
const boot = d => { if (d && d.done && typeof d === "object") { S = Object.assign(clone(DEF), d); } route(); };
if (hot && hot.ready) hot.ready(boot); else boot(null);
}
