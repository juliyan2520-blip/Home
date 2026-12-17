// Home app: Home Grid + Notes (Fast Notepad replacement) + Constitution + links.
// Data lives in IndexedDB on the device. Backups: Your data page. Cloud sync plugs into SYNC below.
{
const LINKS = {
  // Old Claude calendar (stays running until you've checked the new one): https://claude.ai/artifact/G4wQQcy6rksTMkYQ7b3fxx
  // Online each app has its own address (/Home/, /JC/, /Calendar/) so the phone can install all three.
  calendar: location.hostname.endsWith("github.io") ? "/Calendar/" : "calendar/",
  reproom: "https://juliyan2520-blip.github.io/RepRoom/",
  // Books = the real Rep Room shelf (same data, Listen, pictures, recall), in books-only mode.
  books: location.hostname.endsWith("github.io") ? "/RepRoom/?books=1" : "https://juliyan2520-blip.github.io/RepRoom/?books=1",
};
const COLORS = ["", "#FFD6D6", "#FFE3C2", "#FFF2A8", "#E6F5B5", "#C9F0CF", "#BFEDE6", "#C7E9FB", "#CFE0FF", "#DCD3FF", "#EFD3FA", "#FFD3EA", "#E5DED3"];
const STRIP = ["", "#E5484D", "#F08C2E", "#E0B400", "#8BBF2A", "#2FA84F", "#16A394", "#1A9BD7", "#0571D3", "#6A55E0", "#B04FD6", "#E2539B", "#9C8B73"];
const JOBS = [["P2","Idea"],["P3","Title"],["P4","Thumbnail"],["P5","Script"],["P6","Intro"],["P9","Edit"],["P10","Upload"],["P0","Core rules"]];
// Which app this page is: the Home app, JC (the constitution on its own, in /jc/), or (2026-12-17) Notes (/notes/)
// and Video ideas (/ideas/): the HQ Notes and Video ideas tiles as their own phone apps. All of them share one
// device storage + one cloud, so a note written in one shows up in the others.
const APP = document.documentElement.dataset.app || "home";
// Notes and Video ideas open straight on their folder; "home" in those apps means that folder.
const START = { notes: "mynotes", ideas: "ideas" }[APP];
// The Video ideas app only shows these folders (search, Starred and Recycle Bin too).
const IDEA_FOLDERS = ["ideas", "other"];
const HQ_URL = location.hostname.endsWith("github.io") ? "/Home/" : "../";
// Where the shared files are: "" online (each app has its own copy), "../" for jc/ on the laptop.
const BASE = document.documentElement.dataset.base ?? (APP === "home" ? "" : "../");
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// Grow a textarea to fit its text WITHOUT the page jumping (2026-12-13 his bug: typing made the screen
// bounce up and down). The old fit set height "auto" first: the box collapsed, the page got shorter, the
// browser pulled the scroll up, then the box grew back. New: browsers with CSS field-sizing grow it
// themselves (see app.css); otherwise the page is held at its height while we measure and the scroll is put back.
const FIELD_SIZING = !!(window.CSS && CSS.supports && CSS.supports("field-sizing", "content"));
function fitArea(t, extra = 0) {
  if (FIELD_SIZING) return;
  const y = window.scrollY, root = document.documentElement, keep = root.style.minHeight;
  root.style.minHeight = root.scrollHeight + "px";
  t.style.height = "auto";
  t.style.height = t.scrollHeight + extra + "px";
  root.style.minHeight = keep;
  if (window.scrollY !== y) window.scrollTo(0, y);
}
const I = {
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z"/></svg>',
  starO:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z"/></svg>',
  dots:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>',
  grip:'<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg>',
  folder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/></svg>',
  trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
  copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
  move:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M10 13h6M13 10l3 3-3 3"/></svg>',
  undo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14l-5-5 5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg>',
  edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
  cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h6a3 3 0 0 1 2 1 3 3 0 0 1 2-1h6v15h-6a2 2 0 0 0-2 2 2 2 0 0 0-2-2H4z"/><path d="M12 5v16"/></svg>',
  note:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h11l3 3v13H5z"/><path d="M9 10h6M9 14h6M9 18h3"/></svg>',
  video:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/></svg>',
  bulb:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/></svg>',
  scroll:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h11a2 2 0 0 1 2 2v2h-4"/><path d="M16 7v12a2 2 0 0 1-4 0v-1H4v1a2 2 0 0 0 2 2h8"/><path d="M7 3a2 2 0 0 0-2 2v13"/><path d="M9 8h4M9 12h4"/></svg>',
  shelf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16M6 20V5h3v15M11 20V8h3v12M16 20l-1-11 3-.5 2 11"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  target:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
};

// ---------------- storage (IndexedDB) ----------------
let DB;
const idb = () => new Promise((res, rej) => {
  const r = indexedDB.open("home-app", 1);
  r.onupgradeneeded = () => { const d = r.result; for (const s of ["notes", "folders", "meta"]) d.createObjectStore(s, { keyPath: "id" }); };
  r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
});
const tx = (store, mode, fn) => new Promise((res, rej) => {
  const t = DB.transaction(store, mode); const s = t.objectStore(store); const out = fn(s);
  t.oncomplete = () => res(out && out.result !== undefined ? out.result : out); t.onerror = () => rej(t.error);
});
const all = store => new Promise((res, rej) => { const r = DB.transaction(store).objectStore(store).getAll(); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const put = (store, obj) => tx(store, "readwrite", s => { s.put(obj); });
const del = (store, id) => tx(store, "readwrite", s => { s.delete(id); });

const S = { notes: [], folders: [], meta: {}, folder: "mynotes", q: "", job: null };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const saveNote = n => { n.updated = Date.now(); SYNC.push("notes", n); return put("notes", n); };
const saveFolder = f => { f.updated = Date.now(); SYNC.push("folders", f); return put("folders", f); };
// In the Video ideas app, "all notes" means only the idea folders.
const mine = n => APP !== "ideas" || IDEA_FOLDERS.includes(n.folder);
const live = () => S.notes.filter(n => !n.deleted && mine(n));
const inFolder = id => live().filter(n => n.folder === id).sort((a, b) => a.order - b.order);
// Fallback names for before the folders have come down from the cloud (a fresh phone opening Video ideas first).
const folderName = id => (S.folders.find(f => f.id === id) || {}).name || { ideas: "Video ideas", other: "Other channels' ideas" }[id] || "My Notes";

// ---------------- cloud sync (Firebase: Google sign-in + Firestore users/<uid>/notes|folders) ----------------
// Every device keeps its own full copy (IndexedDB). The cloud copy is merged in note by note: the newer
// `updated` wins, nothing is ever removed except notes you "Delete forever" (sent as a {gone:true} marker).
const SYNC = {
  on: false, user: null, state: "off", err: "", first: {}, unsub: [],
  init() {
    if (!window.FIREBASE_CONFIG) { this.state = "off"; return; }
    if (!window.firebase) { this.state = "noload"; return; }
    try {
      firebase.initializeApp(window.FIREBASE_CONFIG);
      this.auth = firebase.auth(); this.fs = firebase.firestore();
      this.fs.enablePersistence({ synchronizeTabs: true }).catch(() => {});
      this.state = "out";
      this.auth.getRedirectResult().catch(e => this.fail(e));
      this.auth.onAuthStateChanged(u => {
        this.user = u; this.on = !!u; this.state = u ? "in" : "out";
        this.unsub.forEach(f => f()); this.unsub = []; this.first = {};
        if (u) for (const s of ["folders", "notes"]) this.unsub.push(this.col(s).onSnapshot(snap => this.merge(s, snap), e => this.fail(e)));
        CAL.stop(); if (u && APP === "home") CAL.start();
        refresh();
      });
    } catch (e) { this.fail(e); }
  },
  fail(e) { this.err = (e && (e.code || e.message)) || String(e); console.warn("sync", e); if (location.hash === "#data") render(); },
  col(s) { return this.fs.collection("users").doc(this.user.uid).collection(s); },
  async signIn() {
    const p = new firebase.auth.GoogleAuthProvider();
    try { await this.auth.signInWithPopup(p); }
    catch (e) {
      if (/popup-blocked|operation-not-supported|popup-closed-by-browser/.test(e.code || "")) return this.auth.signInWithRedirect(p);
      if (e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") { this.fail(e); toast("Sign-in failed: " + (e.code || e.message)); }
    }
  },
  signOut() { return this.auth.signOut(); },
  push(store, obj) {
    if (!this.on) return;
    const o = JSON.parse(JSON.stringify(obj));
    if (o.gone) o.updated = Date.now();
    this.col(store).doc(o.id).set(o).catch(e => this.fail(e));
  },
  async merge(store, snap) {
    const key = store === "notes" ? "notes" : "folders";
    let changed = false;
    for (const ch of snap.docChanges()) {
      if (ch.type === "removed") continue;
      const r = ch.doc.data(); r.id = ch.doc.id;
      const cur = S[key].find(x => x.id === r.id);
      if (r.gone) {
        if (cur && (cur.updated || 0) <= (r.updated || 0)) { S[key] = S[key].filter(x => x !== cur); await del(store, r.id); changed = true; }
        continue;
      }
      if (!cur) { S[key].push(r); await put(store, r); changed = true; }
      else if ((r.updated || 0) > (cur.updated || 0)) { Object.assign(cur, r); await put(store, cur); changed = true; }
    }
    if (!this.first[store]) {
      // First look at the cloud on this device: send up everything the cloud is missing or has older.
      this.first[store] = true;
      const remote = new Map(snap.docs.map(d => [d.id, d.data()]));
      let up = 0;
      for (const l of S[key]) { const r = remote.get(l.id); if (!r || (!r.gone && (l.updated || 0) > (r.updated || 0))) { this.push(store, l); up++; } }
      if (up && store === "notes") toast(`Uploading ${up} notes to your cloud`);
    }
    if (changed) refresh();
  },
};
// ---------------- live calendar line on the HQ Calendar tile ----------------
// Reads the SAME calendar the Calendar app edits (users/<uid>/cal_config + cal_days), live: change a block
// in the Calendar app and this line updates. Same rule as the Calendar app: a day's own blocks, else its day type's.
const CAL = {
  cfg: null, day: null, key: "", subs: [], timer: 0,
  ymd(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; },
  start() {
    this.subs.push(SYNC.fs.doc(`users/${SYNC.user.uid}/cal_config/main`).onSnapshot(d => { this.cfg = d.exists ? d.data() : null; this.draw(); }, () => {}));
    this.watchDay();
    this.timer = setInterval(() => { this.watchDay(); this.draw(); }, 30000);
  },
  watchDay() {
    const k = this.ymd(new Date()); if (k === this.key) return;
    if (this.daySub) this.daySub();
    this.key = k; this.day = null;
    this.daySub = SYNC.fs.doc(`users/${SYNC.user.uid}/cal_days/${k}`).onSnapshot(d => { this.day = d.exists ? d.data() : null; this.draw(); }, () => {});
  },
  stop() { this.subs.forEach(f => f()); this.subs = []; if (this.daySub) this.daySub(); this.daySub = null; this.key = ""; clearInterval(this.timer); this.cfg = this.day = null; },
  line() {
    if (!this.cfg) return "";
    const min = t => { const [h, m] = String(t).split(":").map(Number); return h * 60 + (m || 0); };
    let blocks = this.day && this.day.blocks;
    if (!blocks) {
      const id = (this.day && this.day.dayType) || (this.cfg.week || [])[(new Date().getDay() + 6) % 7];
      blocks = ((this.cfg.dayTypes || []).find(t => t.id === id) || {}).blocks || [];
    }
    const n = new Date(), now = n.getHours() * 60 + n.getMinutes();
    const bs = [...blocks].sort((a, b) => min(a.start) - min(b.start));
    const cur = bs.filter(b => min(b.start) <= now && now < min(b.end)).pop();
    const next = bs.find(b => min(b.start) > now);
    if (cur) return `Now: ${cur.title} · until ${cur.end}` + (next ? ` · then ${next.title}` : "");
    if (next) return `Next: ${next.title} at ${next.start}`;
    return bs.length ? "Nothing left today" : "";
  },
  draw() { const el = document.getElementById("calnow"); if (el) el.textContent = this.line() || "Day · priorities · stats"; },
};
// Re-draw after a cloud change, but never under your fingers while you're typing a note.
// (#books is skipped too: re-rendering would reload the Rep Room frame and lose his place)
function refresh() { if (!/^#(note|build)\//.test(location.hash) && location.hash !== "#books") render(); }

async function load() {
  DB = await idb();
  S.notes = await all("notes"); S.folders = await all("folders");
  for (const m of await all("meta")) S.meta[m.id] = m.v;
  if (!S.folders.length) {
    let seed = null;
    try { const r = await fetch(BASE + "seed.json", { cache: "no-store" }); if (r.ok) seed = await r.json(); } catch (e) {}
    const folders = seed ? seed.folders : [{ id: "mynotes", name: "My Notes", order: 0 }];
    for (const f of folders) await put("folders", { ...f, updated: 0 });   // updated 0: the cloud copy always wins over a fresh default
    if (seed) for (const n of seed.notes) await put("notes", n);
    await put("meta", { id: "seeded", v: seed ? seed.made : 0 });
    S.notes = await all("notes"); S.folders = await all("folders");
  }
  try { if (navigator.storage && navigator.storage.persist) S.persist = await navigator.storage.persist(); } catch (e) {}
}

// ---------------- ui helpers ----------------
const app = $("app");
let toastT;
function toast(msg) { const t = $("toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 1800); }
function closeAll() { $("shade").classList.remove("on"); $("drawer").classList.remove("on"); $("sheet").classList.remove("on"); }
$("shade").onclick = closeAll;
function sheet(html) { $("sheet").innerHTML = '<div class="grab"></div>' + html; $("sheet").classList.add("on"); $("shade").classList.add("on"); }
function dialog({ title, text = "", input = null, ok = "OK", danger = false }) {
  return new Promise(res => {
    const d = document.createElement("div"); d.className = "dlg";
    d.innerHTML = `<div><h2 style="font-size:19px">${esc(title)}</h2>${text ? `<p class="muted">${esc(text)}</p>` : ""}${input !== null ? `<input value="${esc(input)}">` : ""}<div class="btns"><button class="btn" data-x>Cancel</button><button class="btn ${danger ? "red" : "pri"}" data-ok>${esc(ok)}</button></div></div>`;
    document.body.appendChild(d);
    const inp = d.querySelector("input"); if (inp) { inp.focus(); inp.select(); }
    const done = v => { d.remove(); res(v); };
    d.querySelector("[data-x]").onclick = () => done(null);
    d.querySelector("[data-ok]").onclick = () => done(inp ? inp.value.trim() : true);
    d.onclick = e => { if (e.target === d) done(null); };
    if (inp) inp.onkeydown = e => { if (e.key === "Enter") done(inp.value.trim()); };
  });
}
const go = h => { location.hash = h; };

// ---------------- views ----------------
function viewHome() {
  const d = new Date();
  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const last = live().sort((a, b) => b.updated - a.updated)[0];
  const n = k => inFolder(k).length;
  app.innerHTML = `
    <span class="hand">${days[d.getDay()]}, ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}</span>
    <h1>Hey Juliyan</h1>
    <div class="grid">
      <a class="tile wide ic-niche" href="#niche">${I.target}<span><b>My niche</b><small>What I do · what goes inside · who I am on camera</small></span></a>
      <a class="tile ic-make" href="#folder/make">${I.video}<span><b>Making a video</b><small>Idea · title · thumbnail · edit</small></span></a>
      <a class="tile ic-ideas" href="#folder/ideas">${I.bulb}<span><b>Video ideas</b><small>${n("ideas")} ideas · newest first</small></span></a>
      <a class="tile ic-notes" href="#folder/mynotes">${I.note}<span><b>Notes</b><small>${live().length} notes · ${S.folders.length} folders</small></span></a>
      <a class="tile ic-books" href="#books">${I.shelf}<span><b>Books</b><small>Read · listen · Rep Room shelf</small></span></a>
    </div>
    <div class="minor">
      <a href="${LINKS.calendar}">${I.cal}<span>Calendar</span></a>
      <a href="#const">${I.scroll}<span>Constitution</span></a>
      <a href="#data">${I.shield}<span>Your data</span></a>
    </div>`;
}

function rowHTML(n, showFolder) {
  const ci = COLORS.indexOf(n.color);
  const plain = s => s.replace(/^\[\[fig:.*$|^:::.*$/gm, "").replace(/^(#{1,4}|>|\s*[-*•])\s+/gm, "").replace(/\*\*|==/g, "");
  const prev = (n.folder === "books" ? `${(n.body.match(/^## /gm) || []).length} chapters · ` + plain(n.body.replace(/^#{1,2} .*$/gm, "")) : n.body || "").replace(/\s+/g, " ").trim().slice(0, 160);
  return `<div class="row${n.done ? " done" : ""}" data-id="${n.id}" style="${n.color ? `background:${n.color};border-color:transparent` : ""}">
    <div class="strip" style="background:${ci > 0 ? STRIP[ci] : "transparent"}"></div>
    <div class="main"><div class="t">${n.star ? `<i class="star" style="width:16px;height:16px;display:inline-flex">${I.star}</i>` : ""}<span>${esc(n.title || "Untitled")}</span></div>
    <div class="p">${esc(prev)}</div>${showFolder ? `<div class="f">${esc(folderName(n.folder))}</div>` : ""}${planCount(n) ? `<div class="f">Script ${planCount(n)} of ${PLAN.length}</div>` : ""}</div>
    ${showFolder || S.folder === "_bin" || S.folder === "_star" ? "" : `<div class="handle" aria-label="Drag to move">${I.grip}</div>`}
  </div>`;
}

function viewFolder(id) {
  S.folder = id;
  const special = { _star: "Starred", _bin: "Recycle Bin" };
  const title = special[id] || folderName(id);
  let notes;
  if (S.q) {
    const q = S.q.toLowerCase();
    notes = live().filter(n => (n.title + "\n" + n.body + "\n" + Object.values(n.plan || {}).join("\n")).toLowerCase().includes(q));
  } else if (id === "_star") notes = live().filter(n => n.star);
  else if (id === "_bin") notes = S.notes.filter(n => n.deleted && mine(n)).sort((a, b) => b.updated - a.updated);
  else notes = inFolder(id);
  const ph = APP === "ideas" ? "Search ideas" : "Search all notes";
  app.innerHTML = `
    <div class="bar"><button class="icon" id="dr" aria-label="Folders">${I.menu}</button><h2>${esc(title)}</h2><span style="width:44px"></span></div>
    ${START ? "" : `<a class="homefab" href="#home" aria-label="Home">${I.home}</a>`}
    <input class="search" id="q" type="search" placeholder="${ph}" value="${esc(S.q)}" aria-label="${ph}">
    ${id === "make" && !S.q ? `<div class="jobs"><p class="hand">I'm making the...</p><div>${JOBS.map(([t, l]) => `<button data-job="${t}">${l}</button>`).join("")}</div></div>` : ""}
    ${id === "_bin" && notes.length ? `<p class="muted">Tap a note to restore it or delete it forever.</p>` : ""}
    <div class="list" id="list">${notes.map(n => rowHTML(n, !!S.q)).join("") || `<p class="empty">${S.q ? "Nothing found." : id === "_bin" ? "Recycle Bin is empty." : "No notes yet. Tap + to write one."}</p>`}</div>
    ${id === "_bin" ? "" : `<button class="fab" id="fab" aria-label="New note">${I.plus}</button>`}`;
  $("dr").onclick = openDrawer;
  const q = $("q");
  q.oninput = () => { S.q = q.value; const pos = q.selectionStart; viewFolder(id); const nq = $("q"); nq.focus(); nq.setSelectionRange(pos, pos); };
  if ($("fab")) $("fab").onclick = async () => {
    const fid = id.startsWith("_") ? (START || "mynotes") : id;
    for (const n of inFolder(fid)) { n.order += 1; await saveNote(n); }
    const n = { id: uid(), folder: fid, title: "", body: "", color: "", star: id === "_star", done: false, order: 0, updated: Date.now(), deleted: false };
    S.notes.push(n); await saveNote(n); go("note/" + n.id);
  };
  app.querySelectorAll("[data-job]").forEach(b => b.onclick = () => { const n = live().find(x => x.folder === "make" && x.tag === b.dataset.job); if (n) go("note/" + n.id); });
  bindRows(id);
}

function bindRows(fid) {
  const list = $("list");
  list.querySelectorAll(".row").forEach(row => {
    const n = S.notes.find(x => x.id === row.dataset.id);
    const handle = row.querySelector(".handle");
    let t = null, sx = 0, sy = 0, long = false;
    const main = row.querySelector(".main");
    main.addEventListener("pointerdown", e => {
      long = false; sx = e.clientX; sy = e.clientY;
      t = setTimeout(() => { long = true; navigator.vibrate && navigator.vibrate(15); fid === "_bin" ? binMenu(n) : noteMenu(n); }, 480);
    });
    main.addEventListener("pointermove", e => { if (t && (Math.abs(e.clientX - sx) > 8 || Math.abs(e.clientY - sy) > 8)) { clearTimeout(t); t = null; } });
    main.addEventListener("pointerup", () => { clearTimeout(t); t = null; });
    main.addEventListener("pointercancel", () => { clearTimeout(t); t = null; });
    main.addEventListener("contextmenu", e => e.preventDefault());
    main.addEventListener("click", () => { if (long) return; fid === "_bin" ? binMenu(n) : go("note/" + n.id); });
    if (handle) handle.addEventListener("pointerdown", e => startDrag(e, row, fid));
  });
}

function startDrag(e, row, fid) {
  e.preventDefault();
  // The dragged row itself never leaves the DOM (that would drop the pointer); its neighbours hop over it instead.
  const list = $("list"); row.classList.add("dragging");
  const mid = r => { const b = r.getBoundingClientRect(); return b.top + b.height / 2; };
  const move = ev => {
    const y = ev.clientY;
    let p = row.previousElementSibling, n = row.nextElementSibling;
    while (p && y < mid(p)) { list.insertBefore(p, row.nextElementSibling); p = row.previousElementSibling; }
    while (n && y > mid(n)) { list.insertBefore(n, row); n = row.nextElementSibling; }
    if (y < 70) window.scrollBy(0, -12); else if (y > innerHeight - 70) window.scrollBy(0, 12);
  };
  const up = async () => {
    row.classList.remove("dragging");
    window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up);
    const ids = [...list.querySelectorAll(".row")].map(r => r.dataset.id);
    for (let i = 0; i < ids.length; i++) { const n = S.notes.find(x => x.id === ids[i]); if (n.order !== i) { n.order = i; await saveNote(n); } }
  };
  window.addEventListener("pointermove", move); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
}

function noteMenu(n) {
  sheet(`<h3>${esc(n.title || "Untitled")}</h3>
    <button class="opt" data-a="star">${n.star ? I.star : I.starO}${n.star ? "Remove star" : "Star"}</button>
    <button class="opt" data-a="done">${I.check}${n.done ? "Not completed" : "Completed"}</button>
    <button class="opt" data-a="copy">${I.copy}Copy</button>
    <button class="opt" data-a="move">${I.move}Move to folder</button>
    <p class="muted" style="margin:8px 10px 0">Colour</p>
    <div class="sw">${COLORS.map((c, i) => `<button data-c="${i}" class="${n.color === c ? "on" : ""}" style="background:${c || "#fff"}" aria-label="${i ? "Colour " + i : "Reset colour"}">${i ? "" : "✕"}</button>`).join("")}</div>
    <button class="opt red" data-a="del">${I.trash}Delete</button>`);
  const sh = $("sheet");
  sh.querySelectorAll("[data-c]").forEach(b => b.onclick = async () => { n.color = COLORS[+b.dataset.c]; await saveNote(n); closeAll(); render(); });
  sh.querySelectorAll("[data-a]").forEach(b => b.onclick = async () => {
    const a = b.dataset.a;
    if (a === "star") { n.star = !n.star; await saveNote(n); }
    if (a === "done") { n.done = !n.done; await saveNote(n); }
    if (a === "copy") { try { await navigator.clipboard.writeText((n.title ? n.title + "\n\n" : "") + n.body); toast("Copied"); } catch (e) { toast("Couldn't copy"); } }
    if (a === "del") { n.deleted = true; await saveNote(n); toast("Moved to Recycle Bin"); }
    if (a === "move") { return moveMenu(n); }
    closeAll(); render();
  });
}
function moveMenu(n) {
  sheet(`<h3>Move "${esc(n.title || "Untitled")}" to</h3>` + S.folders.sort((a, b) => a.order - b.order).map(f => `<button class="opt" data-f="${f.id}">${I.folder}${esc(f.name)}${f.id === n.folder ? " (here)" : ""}</button>`).join(""));
  $("sheet").querySelectorAll("[data-f]").forEach(b => b.onclick = async () => {
    if (b.dataset.f !== n.folder) { n.folder = b.dataset.f; n.order = -1; await saveNote(n); toast("Moved to " + folderName(n.folder)); }
    closeAll(); render();
  });
}
function binMenu(n) {
  sheet(`<h3>${esc(n.title || "Untitled")}</h3><button class="opt" data-a="res">${I.undo}Restore to ${esc(folderName(n.folder))}</button><button class="opt red" data-a="kill">${I.trash}Delete forever</button>`);
  $("sheet").querySelectorAll("[data-a]").forEach(b => b.onclick = async () => {
    closeAll();
    if (b.dataset.a === "res") { n.deleted = false; await saveNote(n); toast("Restored"); }
    else if (await dialog({ title: "Delete forever?", text: `"${n.title || "Untitled"}" will be gone and can't be brought back.`, ok: "Delete forever", danger: true })) {
      S.notes = S.notes.filter(x => x !== n); await del("notes", n.id); SYNC.push("notes", { id: n.id, gone: true });
    }
    render();
  });
}

function openDrawer() {
  const cnt = id => inFolder(id).length;
  const fs = S.folders.sort((a, b) => a.order - b.order).filter(f => APP !== "ideas" || IDEA_FOLDERS.includes(f.id));
  // Notes / Video ideas apps: no HQ home screen here, so the bottom of the drawer is Your data (sign-in, backups) + a link to HQ.
  const foot = START
    ? `<button class="dl" data-h="data">${I.shield}<span>Your data</span></button><a class="dl" href="${HQ_URL}">${I.home}<span>Open Juliyan HQ</span></a>`
    : `<button class="dl" data-h="home">${I.home}<span>Home</span></button>`;
  $("drawer").innerHTML = `<h2>${APP === "ideas" ? "Video ideas" : "Folders"}</h2>
    ${fs.map(f => `<button class="dl${S.folder === f.id && !S.q ? " on" : ""}" data-f="${f.id}">${I.folder}<span>${esc(f.name)}</span><span class="n">${cnt(f.id)}</span></button>`).join("")}
    ${APP === "ideas" ? "" : `<button class="dl" id="nf">${I.plus}<span>New folder</span></button>`}
    <div class="sep"></div>
    <button class="dl${S.folder === "_star" ? " on" : ""}" data-f="_star">${I.starO}<span>Starred</span><span class="n">${live().filter(n => n.star).length}</span></button>
    <button class="dl${S.folder === "_bin" ? " on" : ""}" data-f="_bin">${I.trash}<span>Recycle Bin</span><span class="n">${S.notes.filter(n => n.deleted && mine(n)).length}</span></button>
    <div class="sep"></div>
    ${foot}
    <p class="muted" style="padding:10px 12px">Hold a folder to rename${APP === "ideas" ? " it" : " or delete it"}.</p>`;
  $("drawer").classList.add("on"); $("shade").classList.add("on");
  $("drawer").querySelectorAll("[data-f]").forEach(b => {
    let t, long = false;
    b.onpointerdown = () => { long = false; if (!b.dataset.f.startsWith("_")) t = setTimeout(() => { long = true; folderMenu(b.dataset.f); }, 480); };
    b.onpointerup = b.onpointercancel = b.onpointerleave = () => clearTimeout(t);
    b.oncontextmenu = e => e.preventDefault();
    b.onclick = () => { if (long) return; S.q = ""; closeAll(); go("folder/" + b.dataset.f); };
  });
  $("drawer").querySelector("[data-h]").onclick = e => { closeAll(); go(e.currentTarget.dataset.h); };
  if ($("nf")) $("nf").onclick = async () => {
    const name = await dialog({ title: "New folder", input: "", ok: "Create" });
    if (!name) return;
    const f = { id: uid(), name, order: S.folders.length }; S.folders.push(f); await saveFolder(f); closeAll(); go("folder/" + f.id);
  };
}
async function folderMenu(id) {
  const f = S.folders.find(x => x.id === id);
  closeAll();
  sheet(`<h3>${esc(f.name)}</h3><button class="opt" data-a="ren">${I.edit}Rename</button>${id === "mynotes" || APP === "ideas" ? "" : `<button class="opt red" data-a="del">${I.trash}Delete folder</button>`}`);
  $("sheet").querySelectorAll("[data-a]").forEach(b => b.onclick = async () => {
    closeAll();
    if (b.dataset.a === "ren") { const name = await dialog({ title: "Rename folder", input: f.name, ok: "Save" }); if (name) { f.name = name; await saveFolder(f); } }
    else if (await dialog({ title: `Delete "${f.name}"?`, text: "Its notes move to My Notes. Nothing is lost.", ok: "Delete folder", danger: true })) {
      for (const n of S.notes.filter(n => n.folder === id)) { n.folder = "mynotes"; n.order = 999 + n.order; await saveNote(n); }
      S.folders = S.folders.filter(x => x !== f); await del("folders", id); SYNC.push("folders", { id, gone: true });
      if (S.folder === id) return go("folder/mynotes");
    }
    render();
  });
}

// ---------------- formatted text (books): same markup and pictures as Rep Room ----------------
function inline(s) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[\s(“"])\*(?!\s)([^*]+?)\*(?=[\s).,:;!?”"]|$)/g, "$1<em>$2</em>")
    .replace(/==([^=]+)==/g, "<mark>$1</mark>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");
}
const CALLOUT = { purple: "Your purple note", blue: "Your blue note", key: "Key for you", book: "From the book" };
function md(src, lineMode) {
  const L = src.split("\n"), out = []; let i = 0, ch = 0;
  const isList = s => /^\s*([-*•]|\d+\.)\s+/.test(s);
  while (i < L.length) {
    const l = L[i]; let m;
    if (!l.trim()) { i++; continue; }
    if ((m = l.match(/^:::\s*(\w+)/))) {
      const kind = m[1], inner = []; i++;
      while (i < L.length && !/^:::\s*$/.test(L[i])) { inner.push(L[i]); i++; }
      i++;
      out.push(`<div class="callout ${kind}"><span class="ctag">${CALLOUT[kind] || kind}</span>${md(inner.join("\n"), true)}</div>`);
      continue;
    }
    if ((m = l.match(/^\[\[fig:([\w-]+)\]\]\s*$/))) { const f = window.FIGS && FIGS[m[1]]; if (f) out.push(f()); i++; continue; }
    if ((m = l.match(/^# (.*)/))) { out.push(`<p class="part">${inline(m[1])}</p>`); i++; continue; }
    if ((m = l.match(/^## (.*)/))) { out.push(`<h2 id="ch${ch++}">${inline(m[1])}</h2>`); i++; continue; }
    if ((m = l.match(/^#{3,}\s+(.*)/))) { out.push(`<h3>${inline(m[1])}</h3>`); i++; continue; }
    if (/^\s*(---|\*\*\*)\s*$/.test(l)) { out.push("<hr>"); i++; continue; }
    if (l.startsWith(">")) { const q = []; while (i < L.length && L[i].startsWith(">")) { q.push(L[i].replace(/^>\s?/, "")); i++; } out.push(`<blockquote>${inline(q.join(" "))}</blockquote>`); continue; }
    if (isList(l)) {
      const ordered = /^\s*\d+\./.test(l), items = [];
      while (i < L.length && isList(L[i])) { let it = L[i].replace(/^\s*([-*•]|\d+\.)\s+/, ""); i++; while (i < L.length && /^\s{2,}\S/.test(L[i]) && !isList(L[i])) { it += " " + L[i].trim(); i++; } items.push(it); }
      out.push(`<${ordered ? "ol" : "ul"}>${items.map(x => `<li>${inline(x)}</li>`).join("")}</${ordered ? "ol" : "ul"}>`);
      continue;
    }
    const p = []; while (i < L.length && L[i].trim() && !/^(#{1,4}\s|>|:::|\[\[fig:)/.test(L[i]) && !isList(L[i])) { p.push(L[i].trim()); i++; if (lineMode) break; }
    out.push(`<p>${inline(p.join(" "))}</p>`);
  }
  return out.join("");
}
function viewBook(n) {
  const chapters = [...n.body.matchAll(/^## (.*)$/gm)].map(m => m[1]);
  app.innerHTML = `
    <div class="bar"><a class="icon" href="#folder/books" aria-label="Back">${I.back}</a><h2 style="font-size:15px;font-weight:600">Books</h2>
      <button class="icon" id="ed" aria-label="Edit">${I.edit}</button></div>
    <h1 class="bk-title">${esc(n.title)}</h1>
    ${chapters.length > 1 ? `<details class="toc"><summary>${chapters.length} chapters</summary>${chapters.map((c, k) => `<button data-ch="${k}">${inline(c)}</button>`).join("")}</details>` : ""}
    <div class="prose">${md(n.body)}</div>`;
  $("ed").onclick = () => { S.editBook = n.id; viewNote(n.id); };
  app.querySelectorAll("[data-ch]").forEach(b => b.onclick = () => { const h = $("ch" + b.dataset.ch); if (h) window.scrollTo({ top: h.getBoundingClientRect().top + scrollY - 12 }); });
}

function viewNote(id) {
  const n = S.notes.find(x => x.id === id);
  if (!n) return go(APP === "jc" ? "const" : "home");
  S.folder = n.folder;
  if (n.folder === "books" && S.editBook !== n.id && !n.deleted) return viewBook(n);
  const back = n.deleted ? "#folder/_bin" : n.folder === "const" ? constBack(n) : APP === "jc" ? "#const" : n.id === NICHE_ID ? "#niche" : n.folder === "books" ? `#note/${n.id}` : `#folder/${n.folder}`;
  app.innerHTML = `
    <div class="bar"><a class="icon" href="${back}" id="bk" aria-label="Back">${I.back}</a><h2 style="font-size:15px;font-weight:600">${esc(folderName(n.folder))}</h2>
      <button class="icon" id="st" aria-label="Star" style="color:${n.star ? "#E0A100" : "inherit"}">${n.star ? I.star : I.starO}</button><button class="icon" id="mn" aria-label="More">${I.dots}</button></div>
    <div class="ed-wrap" style="${n.color ? `background:${n.color};border-color:transparent` : ""}">
      <input class="ed-title" id="et" placeholder="Title" value="${esc(n.title)}">
      <textarea class="ed-body" id="eb" placeholder="Write here...">${esc(n.body)}</textarea>
    </div>
    <div class="saved" id="sv">Saved</div>
    ${n.folder === "ideas" ? `<button class="btn pri docbtn" id="sb">${I.video}<span>${planCount(n) ? `Script builder · ${planCount(n)} of ${PLAN.length} done` : "Build the script"}</span></button>` : ""}
    ${n.folder === "books" ? `<p class="muted" style="margin-top:14px"># part · ## chapter · ### section · &gt; quote · - list · **bold** · *italic* · ==highlight== · [[fig:name]] picture</p>` : ""}`;
  if ($("sb")) $("sb").onclick = () => go("build/" + n.id);
  if (n.folder === "books" && !n.deleted) $("bk").onclick = e => { e.preventDefault(); clearTimeout(tm); if (n.title !== et.value || n.body !== eb.value) { n.title = et.value; n.body = eb.value; saveNote(n); } S.editBook = null; viewBook(n); window.scrollTo(0, 0); };
  const et = $("et"), eb = $("eb"), sv = $("sv");
  const fit = () => fitArea(eb);
  fit();
  let tm;
  const changed = () => { sv.textContent = "Saving..."; clearTimeout(tm); tm = setTimeout(async () => { n.title = et.value; n.body = eb.value; await saveNote(n); sv.textContent = "Saved"; }, 400); };
  et.oninput = changed; eb.oninput = () => { fit(); changed(); };
  $("st").onclick = async () => { n.star = !n.star; await saveNote(n); viewNote(id); };
  $("mn").onclick = () => noteMenu(n);
  if (!n.title && !n.body) et.focus();
}

// ---------------- script builder: a lighter version of his Notion video template ----------------
// Same order as Notion (title, thumbnail, concept, Act I/II/III, shot list).
// 2026-12-12 his feedback: the Act I/II/III boxes split the script apart, he couldn't tell his words from
// the template's, and he couldn't read it in one go. Now: the script is ONE sheet (no act boxes), his words
// are big and dark, template text is small grey (guides only show while a part is empty), and a Read tab
// shows just his script top to bottom.
// [section, key, label, guide, tag]: tag = the act + timing, shown faint on the right of the label.
const PLAN = [
  ["pack", "titles", "Title options", "One per line. Which one would you click?", ""],
  ["pack", "thumb", "Thumbnail", "At 1/10th size on a phone, would you stop scrolling? Is the curiosity big enough? What's the information gap?", ""],
  ["pack", "concept", "Concept", "What the video is really about. Inspiration, research, the creative vision.", ""],
  ["script", "hook", "Confirm the click", "Prove they clicked the right video. Give some instant value.", "Act I · 0-7 s"],
  ["script", "why", "Establish the video + me", "The journey and why you're the one showing it. Keep it tight.", "Act I · 7-45 s"],
  ["script", "rehook", "Re-hook + open loop", "Unexpected stat, claim or tease. Opens a new question.", "Act I · 45-90 s"],
  ["script", "body", "The points", "Problem → solution → next point. A midpoint shift halfway. Build up before the payoff.", "Act II · 60%"],
  ["script", "payoff", "Payoff", "The best point goes last: the most surprising, personal or counterintuitive.", "Act III"],
  ["script", "cta", "Call to action", "Lead into another video (ideally a longer one) or the Discord.", "Act III"],
  ["shots", "shots", "Shot list", "One shot per line.", ""],
];
const SECTIONS = { pack: "Packaging", script: "Script", shots: "Filming" };
const RULES = [
  ["Problem → Solution Rhythm", "The viewer should never feel done."],
  ["One Honest Promise", "The video does one thing. Simple idea being delivered. Not a bunch of unrelated topics."],
  ["You Are the Proof", "You did this. Your results, your experience, your mistakes."],
  ["Earn Every 15 Seconds", "You never fully have their attention. Every 15-20 seconds something has to happen: new info, a cut, a b-roll moment, a line that surprises them."],
  ["The Unanswered Question Engine", "At every point, the viewer should have at least one open question. Create questions with your words, your visuals, your structure."],
  ["1 Cinematic Moment + Song (optional)", "At least one sequence per video where you let b-roll and music do the work. No talking. Lets the video breathe and feel more produced and personal than a basic tutorial."],
  ["One Thing They Didn't Expect", "1 moment that surprises them: a brutal take, a personal story, a fact that flips what they thought they knew."],
  ["My Vibe", "Fresh, clean aesthetic. Authentic, personal. Practical, honest, simple. 75% value (how to be attractive), 25% personality (personal experiences, cinematic stuff, humor)."],
];
const planCount = n => PLAN.filter(p => n.plan && (n.plan[p[1]] || "").trim()).length;
// The script parts in order, only the ones he has written.
const scriptParts = n => PLAN.filter(p => p[0] === "script" && (n.plan[p[1]] || "").trim());
const scriptWords = n => scriptParts(n).reduce((w, p) => w + n.plan[p[1]].trim().split(/\s+/).length, 0);
let buildMode = localStorage.getItem("buildMode") || "write";
function viewBuild(id) {
  const n = S.notes.find(x => x.id === id);
  if (!n) return go("folder/ideas");
  n.plan = n.plan || {};
  const tabs = `<div class="bmode" role="tablist">
      <button role="tab" data-m="write" aria-selected="${buildMode === "write"}">Write</button>
      <button role="tab" data-m="read" aria-selected="${buildMode === "read"}">Read the script</button></div>`;
  app.innerHTML = `
    <div class="bar"><a class="icon" href="#note/${n.id}" aria-label="Back">${I.back}</a><h2 style="font-size:15px;font-weight:600">Script builder</h2><span class="muted" id="pc" style="padding-right:8px"></span></div>
    <h1 class="bk-title" style="font-size:22px">${esc(n.title || "Untitled idea")}</h1>
    ${tabs}
    <div id="bbody"></div>`;
  app.querySelectorAll(".bmode button").forEach(b => b.onclick = () => {
    buildMode = b.dataset.m; localStorage.setItem("buildMode", buildMode);
    app.querySelectorAll(".bmode button").forEach(x => x.setAttribute("aria-selected", x === b));
    draw();
  });
  const pc = $("pc");
  const count = () => { pc.textContent = `${planCount(n)} of ${PLAN.length}`; };
  count();
  const draw = () => (buildMode === "read" ? drawRead : drawWrite)();

  // Write: three sheets (Packaging / Script / Filming). Inside a sheet the parts run on with a thin line
  // between them. The label row is template text (small, grey); the textarea under it is only his words.
  function drawWrite() {
    let html = "";
    for (const sec of Object.keys(SECTIONS)) {
      html += `<p class="pg">${SECTIONS[sec]}</p><div class="sheet-w">`;
      for (const [s, key, label, hint, tag] of PLAN.filter(p => p[0] === sec)) {
        html += `<label class="bp"><span class="bl"><span>${esc(label)}</span>${tag ? `<i>${esc(tag)}</i>` : ""}</span>
          <textarea data-k="${key}" rows="1" placeholder="${esc(hint)}">${esc(n.plan[key] || "")}</textarea></label>`;
      }
      html += `</div>`;
      if (sec === "pack") html += `<details class="rules"><summary>Script writing rules</summary>${RULES.map(([t, d], k) => `<p><b>${k + 1}. ${esc(t)}</b><br>${esc(d)}</p>`).join("")}</details>`;
    }
    $("bbody").innerHTML = html + `<div class="saved" id="sv">Saved</div>`;
    const sv = $("sv");
    const fit = t => fitArea(t, 2);
    let tm;
    $("bbody").querySelectorAll("textarea[data-k]").forEach(t => {
      fit(t);
      t.oninput = () => { fit(t); n.plan[t.dataset.k] = t.value; sv.textContent = "Saving..."; clearTimeout(tm); tm = setTimeout(async () => { await saveNote(n); sv.textContent = "Saved"; count(); }, 400); };
    });
  }

  // Read: only his script, hook to call to action, as one piece. Each part keeps a tiny grey name
  // so he knows where he is; empty parts are skipped. Words + rough talking time (about 150 words a minute).
  function drawRead() {
    const parts = scriptParts(n);
    if (!parts.length) { $("bbody").innerHTML = `<div class="empty">No script yet.<br>Write it in the Write tab and it shows up here as one piece.</div>`; return; }
    const w = scriptWords(n), min = Math.max(1, Math.round(w / 150));
    const missing = PLAN.filter(p => p[0] === "script" && !(n.plan[p[1]] || "").trim()).map(p => p[2]);
    $("bbody").innerHTML = `
      <div class="rmeta"><span>${w} words · about ${min} min talking</span><button class="btn line" id="cp">Copy</button></div>
      <article class="rscript">${parts.map(([, key, label]) =>
        `<section><span class="rl">${esc(label)}</span>${n.plan[key].trim().split(/\n\s*\n/).map(p => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("")}</section>`).join("")}</article>
      ${missing.length ? `<p class="muted" style="margin-top:12px">Not written yet: ${missing.map(esc).join(", ")}</p>` : ""}`;
    $("cp").onclick = async () => {
      try { await navigator.clipboard.writeText(parts.map(p => n.plan[p[1]].trim()).join("\n\n")); toast("Script copied"); } catch (e) { toast("Couldn't copy"); }
    };
  }
  draw();
}

// Constitution text: section titles bold and a bit bigger, sitting right on their text;
// half a line between paragraphs, a full line before each new section.
function constHTML(t) {
  const paras = t.replace(/\r/g, "").split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
  let out = "", label = "";
  for (const p of paras) {
    const lines = p.split("\n").map(s => s.trim()).filter(Boolean);
    const short = s => s.length < 60 && !/[.!?:;,"”]$/.test(s);
    if (lines.length === 1 && /^\d+\.\s/.test(lines[0]) && short(lines[0])) { label = lines[0]; continue; }   // "1. Health" on its own line
    // a heading is "Section 2. ..." or a short Title Case line ("Core Beliefs"), never a sentence like "I am truthful..."
    const titleCase = s => !/^I\s/.test(s) && s.split(/\s+/).filter(w => !/^(of|and|the|a|an|in|to|for|on|with|or)$/i.test(w)).every(w => /^[A-Z0-9"“(]/.test(w));
    if (lines.length === 1 && short(lines[0]) && (/^Section\s+\d+/i.test(lines[0]) || titleCase(lines[0]))) { out += `<h4 class="csec">${esc(lines[0])}</h4>`; label = ""; continue; }
    if (!label && lines.length > 1 && /^\d+\.\s/.test(lines[0]) && short(lines[0])) label = lines.shift();
    out += `<p class="cp">${label ? `<b class="clabel">${esc(label)}</b><br>` : ""}${lines.map(esc).join("<br>")}</p>`;
    label = "";
  }
  return `<div class="ctext">${out}</div>`;
}

// Constitution: layout C (mission on top, parts fold open) with a button to read it as one document (layout A).
// The const folder holds three separate things: the Constitution (preamble + articles),
// the Personal Mission Statement and TJP. #const is a menu of the three; each opens on its own.
function constParts() {
  const parts = inFolder("const");
  const find = re => parts.find(p => re.test(p.title));
  const pms = find(/mission statement/i), tjp = find(/^tjp|philosophy/i);
  const cons = parts.filter(p => p !== pms && p !== tjp);   // preamble, articles and anything else
  return { parts, pms, tjp, cons };
}
const constBack = n => { const { pms, tjp } = constParts(); return n === pms ? "#const/pms" : n === tjp ? "#const/tjp" : "#const/c"; };
function viewConst(which) {
  const { parts, pms, tjp, cons } = constParts();
  const backHome = APP === "jc" ? `<span style="width:8px"></span>` : `<a class="icon" href="#home" aria-label="Home">${I.back}</a>`;
  const backMenu = `<a class="icon" href="#const" aria-label="Back">${I.back}</a>`;
  if (which === "pms" || which === "tjp") {
    const p = which === "pms" ? pms : tjp;
    if (!p) return go("const");
    app.innerHTML = `
      <div class="bar">${backMenu}<h2>${esc(which === "pms" ? "Personal Mission Statement" : "The Juliyan Philosophy")}</h2><button class="icon" id="ce" aria-label="Edit">${I.edit}</button></div>
      <div class="const"><h3 style="margin-top:4px">${esc(p.title)}</h3>${constHTML(p.body)}</div>`;
    $("ce").onclick = () => go("note/" + p.id);
    return;
  }
  if (which === "c") {
    const doc = !!S.constDoc;
    const full = p => `<h3>${esc(p.title)}</h3>${constHTML(p.body)}`;
    const fold = p => `<details class="fold"><summary>${esc(p.title)}</summary>${constHTML(p.body)}</details>`;
    const body = doc ? cons.map(full).join("") : cons.map(fold).join("");
    app.innerHTML = `
      <div class="bar">${backMenu}<h2>Constitution</h2><button class="icon" id="ce" aria-label="Edit">${I.edit}</button></div>
      <div class="const">${body || `<p class="empty">No articles yet. Tap the pencil to write them.</p>`}</div>
      <button class="btn line docbtn" id="dt">${doc ? "Back to the short view" : "Read as one document"}</button>`;
    $("dt").onclick = () => { S.constDoc = !doc; viewConst("c"); window.scrollTo(0, 0); };
    $("ce").onclick = () => {
      sheet(`<h3>Edit a part</h3>` + cons.map(p => `<button class="opt" data-n="${p.id}">${I.edit}${esc(p.title)}</button>`).join("")
        + (APP === "jc" ? "" : `<button class="opt" data-f>${I.folder}All parts · add a new one</button>`));
      $("sheet").querySelectorAll("[data-n]").forEach(b => b.onclick = () => { closeAll(); go("note/" + b.dataset.n); });
      const f = $("sheet").querySelector("[data-f]"); if (f) f.onclick = () => { closeAll(); go("folder/const"); };
    };
    return;
  }
  // the menu
  const arts = cons.filter(p => /^article/i.test(p.title)).length;
  // preview = the first real sentence (skips a short heading line like "Core Beliefs")
  const first = p => p ? esc(p.body.trim().split(/\n+/).filter((l, k, a) => !(k === 0 && a.length > 1 && l.trim().length < 40 && !/[.!?]$/.test(l.trim()))).join(" ").replace(/\s+/g, " ").slice(0, 90)) : "Not written yet";
  const item = (h, title, sub) => `<a class="tile wide slim" href="${h}" style="height:auto;min-height:88px">${I.scroll}<span><b>${esc(title)}</b><small style="white-space:normal">${sub}</small></span></a>`;
  app.innerHTML = `
    <div class="bar">${backHome}<h2>Juliyan Constitution</h2><span style="width:44px"></span></div>
    <div class="grid" style="margin-top:8px">
      ${item("#const/c", "Constitution", `Preamble · ${arts} article${arts === 1 ? "" : "s"}`)}
      ${item("#const/pms", "Personal Mission Statement", first(pms))}
      ${item("#const/tjp", "TJP · The Juliyan Philosophy", first(tjp))}
    </div>`;
}
// My niche: one page that says what the channel is. It's a normal note (id "niche", in Making a video),
// so it syncs and can be edited with the pencil. First time only, it starts from the text below.
// updated:1 = older than any real copy, so a cloud version he has edited always wins over this default.
const NICHE_ID = "niche";
const NICHE_TEXT = `I do physical self-improvement on camera, and I put what I'm into at the time inside it.

## What I do
- Me doing something on camera, not teaching it. "I tried..."
- Physical self-improvement: face, body, food, looks, health. That's what I know best.

## What goes inside
- Whatever I'm most excited about right now. Right now: books like The 7 Habits of Highly Effective People and biographies of successful people.
- It changes with me. When I'm into something new, the new thing goes in.

## Who I am on camera
- **Humor and authenticity.** These are the main things.
- Deeper personal reasoning. (optional)
- Passionate and excited about what I'm making, and you can see it on camera.

## The formula
> What I know most × what I'm most excited about right now.

## Why
Viewers aren't stupid. They can tell a video made only for views from one the creator actually cares about. The packaging follows what works; the content is me.`;
async function viewNiche() {
  let n = S.notes.find(x => x.id === NICHE_ID);
  if (!n) {
    n = { id: NICHE_ID, folder: "make", title: "My niche", body: NICHE_TEXT, order: -1, created: Date.now(), updated: 1 };
    S.notes.push(n); await put("notes", n); SYNC.push("notes", n);
  }
  if (n.deleted) { n.deleted = false; await saveNote(n); }
  app.innerHTML = `
    <div class="bar"><a class="icon" href="#home" aria-label="Home">${I.back}</a><h2>My niche</h2><button class="icon" id="ne" aria-label="Edit">${I.edit}</button></div>
    <div class="prose niche">${md(n.body)}</div>`;
  $("ne").onclick = () => go("note/" + NICHE_ID);
}
function viewBooks() {
  app.innerHTML = `
    <div class="bar"><a class="icon" href="#home" aria-label="Home">${I.back}</a><h2>Books</h2></div>
    <iframe class="booksframe" id="bf" src="${LINKS.books}" title="Books" allow="autoplay"></iframe>`;
  const f = $("bf");
  const fit = () => { const top = $("app").querySelector(".bar").getBoundingClientRect().bottom + 4; f.style.top = top + "px"; f.style.height = (innerHeight - top) + "px"; };
  fit(); window.onresize = () => { if (location.hash === "#books") fit(); };
}
function download(name, text, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
function viewData() {
  const n = S.notes.filter(x => !x.deleted).length, bin = S.notes.filter(x => x.deleted).length;   // the whole notebook, in every app
  const lastB = S.meta.lastBackup ? new Date(S.meta.lastBackup).toLocaleString() : "never";
  app.innerHTML = `
    <div class="bar"><a class="icon" href="#home" aria-label="Home">${I.back}</a><h2>Your data</h2></div>
    <div class="chk"><i>✓</i><span><b>This device</b><br><span class="muted">${n} notes, ${S.folders.length} folders, ${bin} in Recycle Bin. Works with no internet.${S.persist ? " Protected from browser cleanup." : ""}</span></span></div>
    <div class="chk"><i class="${SYNC.on ? "" : "no"}">${SYNC.on ? "✓" : "–"}</i><span><b>Cloud sync</b><br><span class="muted">${
      SYNC.on ? `On. Signed in as ${esc(SYNC.user.email)}. Every change goes to your private cloud and to your other devices.`
      : SYNC.state === "out" ? "Off. Sign in with Google and your notes are kept in your private cloud, so a lost phone loses nothing."
      : SYNC.state === "noload" ? "Can't reach the cloud right now (no internet?). Your notes are safe on this device."
      : "Not set up on this copy of the app. Your notes live only on this device, so download a backup."}</span>${SYNC.err ? `<br><span class="muted" style="color:var(--red)">Last problem: ${esc(SYNC.err)}</span>` : ""}</span></div>
    ${SYNC.state === "out" ? `<button class="btn pri" id="si" style="width:100%;min-height:50px;margin:4px 0 8px">Sign in with Google</button>` : ""}
    <div class="chk"><i class="${S.meta.lastBackup ? "" : "no"}">${S.meta.lastBackup ? "✓" : "–"}</i><span><b>Backup file</b><br><span class="muted">Last download: ${esc(lastB)}</span></span></div>
    <div class="stack">
      <button class="btn pri" id="bk">Download backup (.json)</button>
      <button class="btn line" id="tx">Download all notes as text (.txt)</button>
      <button class="btn line" id="rs">Restore from a backup file</button>
    </div>
    <p class="muted" style="margin-top:18px">Restoring adds back any note missing here and keeps the newer copy of each note. It never deletes anything.</p>
    ${SYNC.on ? `<button class="btn" id="so" style="width:100%;margin-top:8px;color:var(--soft)">Sign out</button>` : ""}`;
  const stamp = async () => { S.meta.lastBackup = Date.now(); await put("meta", { id: "lastBackup", v: S.meta.lastBackup }); viewData(); };
  const day = new Date().toLocaleDateString("en-CA");
  $("bk").onclick = async () => { download(`home-notes-backup-${day}.json`, JSON.stringify({ version: 1, made: Date.now(), folders: S.folders, notes: S.notes }, null, 1), "application/json"); await stamp(); };
  $("tx").onclick = async () => {
    const fs = S.folders.sort((a, b) => a.order - b.order);
    const txt = fs.map(f => `######## ${f.name} ########\n\n` + S.notes.filter(n => !n.deleted && n.folder === f.id).sort((a, b) => a.order - b.order).map(n => `=== ${n.title || "Untitled"}${n.star ? " ★" : ""} ===\n${n.body}`).join("\n\n")).join("\n\n\n");
    download(`home-notes-${day}.txt`, txt, "text/plain"); await stamp();
  };
  $("rs").onclick = () => $("file").click();
  if ($("si")) $("si").onclick = () => SYNC.signIn();
  if ($("so")) $("so").onclick = async () => { if (await dialog({ title: "Sign out?", text: "Your notes stay on this device. Sign in again to keep syncing.", ok: "Sign out" })) SYNC.signOut(); };
}
$("file").onchange = async e => {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    let add = 0, upd = 0;
    for (const fo of d.folders || []) if (!S.folders.find(x => x.id === fo.id)) { S.folders.push(fo); await saveFolder(fo); }
    for (const n of d.notes || []) {
      const cur = S.notes.find(x => x.id === n.id);
      if (!cur) { S.notes.push(n); await put("notes", n); SYNC.push("notes", n); add++; }
      else if ((n.updated || 0) > (cur.updated || 0)) { Object.assign(cur, n); await put("notes", cur); SYNC.push("notes", cur); upd++; }
    }
    toast(`Restored: ${add} added, ${upd} updated`); render();
  } catch (err) { toast("That file isn't a Home backup"); }
};

// ---------------- router ----------------
function render() {
  const h = location.hash.slice(1) || "home";
  const [v, arg] = h.split("/");
  window.scrollTo(0, 0);
  if (APP === "jc") return v === "note" ? viewNote(arg) : viewConst(v === "const" ? arg : undefined);
  if (START && (v === "home" || v === "niche" || v === "books")) return viewFolder(START);   // no home grid in the Notes / Video ideas apps
  if (v === "folder") viewFolder(arg || START || "mynotes");
  else if (v === "build") viewBuild(arg);
  else if (v === "note") viewNote(arg);
  else if (v === "const") viewConst(arg);
  else if (v === "niche") viewNiche();
  else if (v === "books") viewBooks();
  else if (v === "data") viewData();
  else viewHome();
}
window.addEventListener("hashchange", () => { closeAll(); S.editBook = null; if (!location.hash.startsWith("#folder")) S.q = ""; render(); });

load().then(() => { SYNC.init(); render(); }).catch(err => { app.innerHTML = `<p class="empty">Couldn't open storage: ${esc(err.message)}</p>`; });
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register(BASE + "sw.js").catch(() => {});
}
