// Lets the calendar (built for Claude's db) run on your own Firebase instead, with no change to its logic.
// Calendar data lives in users/<your id>/cal_config, cal_days, cal_weeks, cal_uploads.
// Only your Google account can read or write there (Firestore rule).
(() => {
  const css = `#cs-wrap{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:24px;background:var(--bg,#FFFEFB);font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,system-ui,sans-serif;color:var(--fg,#2A2826)}
  #cs-wrap>div{max-width:340px;text-align:center}#cs-wrap h2{margin:0 0 8px;font-size:22px}#cs-wrap p{margin:0 0 18px;color:var(--muted,#7C756C);font-size:15px}
  #cs-wrap button{min-height:50px;width:100%;border:0;border-radius:14px;background:#0571D3;color:#fff;font-family:inherit;font-size:16px;font-weight:600;cursor:pointer}`;
  let wrap;
  function askSignIn(err) {
    if (!wrap) {
      const s = document.createElement("style"); s.textContent = css; document.head.appendChild(s);
      wrap = document.createElement("div"); wrap.id = "cs-wrap"; document.body.appendChild(wrap);
    }
    wrap.innerHTML = `<div><h2>Juliyan Calendar</h2><p>Sign in with your Google account to open your calendar.${err ? `<br><span style="color:#F3080F">${err}</span>` : ""}</p><button>Sign in with Google</button></div>`;
    wrap.querySelector("button").onclick = async () => {
      const p = new firebase.auth.GoogleAuthProvider();
      try { await firebase.auth().signInWithPopup(p); }
      catch (e) {
        if (/popup-blocked|operation-not-supported|popup-closed-by-browser/.test(e.code || "")) return firebase.auth().signInWithRedirect(p);
        if (e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") askSignIn(e.code || e.message);
      }
    };
  }
  // A write is saved on the device at once and sent to the cloud when there's internet;
  // don't leave "Saving..." spinning while offline.
  const soon = p => Promise.race([p, new Promise(r => setTimeout(r, navigator.onLine ? 8000 : 600))]);
  window.claude = {
    use: async () => {
      if (!window.FIREBASE_CONFIG || !window.firebase) return null;
      if (!firebase.apps.length) firebase.initializeApp(window.FIREBASE_CONFIG);
      const fs = firebase.firestore();
      try { fs.settings({ ignoreUndefinedProperties: true, merge: true }); } catch (e) {}
      fs.enablePersistence({ synchronizeTabs: true }).catch(() => {});
      firebase.auth().getRedirectResult().catch(e => askSignIn(e.code || e.message));
      const user = await new Promise(res => firebase.auth().onAuthStateChanged(u => { if (u) { if (wrap) wrap.remove(), wrap = null; res(u); } else askSignIn(); }));
      const base = fs.collection("users").doc(user.uid);
      const wrapDoc = ref => ({
        set: d => soon(ref.set(d)),
        delete: () => soon(ref.delete()),
        onSnapshot: (a, b) => ref.onSnapshot(a, b),
      });
      return {
        doc: path => { const [c, id] = path.split("/"); return wrapDoc(base.collection("cal_" + c).doc(id)); },
        collection: c => base.collection("cal_" + c),
      };
    },
  };
})();
