// Book figures, copied from Rep Room by make_figs.py. Don't edit here.
window.FIGS = (() => {
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* ---------- figures: small SVG diagrams used inside notes via [[fig:name]] ---------- */
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" font-family="-apple-system,Segoe UI,Roboto,system-ui,sans-serif" font-style="${o.hand ? "italic" : "normal"}" font-weight="${o.w || 700}" font-size="${o.f || 13}" fill="${o.c || "var(--ink)"}">${esc(s)}</text>`;
const figWrap = (vb, svg, cap, label) => `<figure class="viz"><svg viewBox="${vb}" role="img" aria-label="${esc(label || cap)}">${svg}</svg>${cap ? `<figcaption class="cap">${esc(cap)}</figcaption>` : ""}</figure>`;
const box = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 12}" fill="${o.fill || "var(--paper)"}" stroke="${o.stroke || "var(--ink)"}" stroke-width="${o.sw ?? 2}"/>`;
const arrow = (x1, y1, x2, y2, c = "var(--muted)") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.5" marker-end="url(#fa)"/>`;
const ARROWDEF = `<defs><marker id="fa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--muted)"/></marker></defs>`;
const FIG = {
  persuasion(){
    const c = [[128,96,"var(--blue)","Ethos","credibility"],[232,96,"var(--orange)","Logos","logic, data"],[180,178,"var(--pink)","Pathos","emotion"]];
    return figWrap("0 0 360 286", c.map(([x,y,col]) => `<circle cx="${x}" cy="${y}" r="74" fill="${col}" fill-opacity=".16" stroke="${col}" stroke-width="2.5"/>`).join("")
      + c.map(([x,y,col,a,b],k) => T(x + (k===0?-24:k===1?24:0), y + (k===2?26:-8), a, {f:15, w:800, c:col}) + T(x + (k===0?-24:k===1?24:0), y + (k===2?44:10), b, {f:12, w:600, c:"var(--muted)"})).join("")
      + T(180, 126, "persuades", {f:12, w:800}) + T(180, 274, "logic alone doesn't persuade", {hand:true, f:13, c:"var(--muted)"}),
      "", "Ethos, logos and pathos overlap; persuasion sits where all three meet.");
  },
  beats(){
    const pts = [["Curiosity",10,"var(--violet)"],["Surprise",22,"var(--orange)"],["Humour",34,"var(--pink)"],["Suspense",46,"var(--blue)"],["Relief",56,"var(--ink)"]];
    const x = s => 24 + s * 5.2;
    return figWrap("0 0 360 150", `<line x1="24" y1="76" x2="336" y2="76" stroke="var(--line)" stroke-width="6" stroke-linecap="round"/>`
      + pts.map(([n,s,col],k) => `<line x1="${x(s)}" y1="76" x2="${x(s)}" y2="${k%2?100:52}" stroke="${col}" stroke-width="2"/><circle cx="${x(s)}" cy="76" r="7" fill="${col}"/>` + T(x(s), k%2?118:42, n, {f:12, w:800, c:col})).join("")
      + T(24, 140, "0:00", {a:"start", f:11, c:"var(--muted)"}) + T(336, 140, "1:00", {a:"end", f:11, c:"var(--muted)"}) + T(180, 140, "a small emotion every ~10 seconds", {hand:true, f:12, c:"var(--muted)"}),
      "", "A one-minute stretch of video with a small emotional beat about every ten seconds.");
  },
  story(){
    return figWrap("0 0 360 236", ARROWDEF + box(10, 14, 150, 74, {stroke:"var(--red)"}) + T(85, 42, "Villain", {f:16, w:800, c:"var(--red)"}) + T(85, 62, "blackpill, myths, salt", {f:11, w:600, c:"var(--muted)"})
      + box(200, 14, 150, 74, {stroke:"var(--blue)"}) + T(275, 42, "Hero", {f:16, w:800, c:"var(--blue)"}) + T(275, 62, "your idea, your method", {f:11, w:600, c:"var(--muted)"})
      + box(95, 150, 170, 74, {stroke:"var(--ink)"}) + T(180, 178, "Townspeople", {f:16, w:800}) + T(180, 198, "your viewers", {f:11, w:600, c:"var(--muted)"})
      + arrow(110, 92, 150, 144) + T(104, 128, "threatens", {hand:true, f:12, c:"var(--red)", a:"end"})
      + arrow(250, 92, 210, 144) + T(256, 128, "saves", {hand:true, f:12, c:"var(--blue)", a:"start"}),
      "", "The villain threatens your viewers; the hero (your idea) saves them.");
  },
  eager(){
    const fig = (cx, lean, open, col) => { const hx = cx + lean, sh = [hx, 78];
      return `<circle cx="${hx}" cy="54" r="15" fill="none" stroke="${col}" stroke-width="3"/><line x1="${hx}" y1="69" x2="${cx}" y2="132" stroke="${col}" stroke-width="3"/>
        <line x1="${cx}" y1="132" x2="${cx-16}" y2="172" stroke="${col}" stroke-width="3"/><line x1="${cx}" y1="132" x2="${cx+16}" y2="172" stroke="${col}" stroke-width="3"/>
        <line x1="${sh[0]}" y1="${sh[1]}" x2="${sh[0]-(open?40:10)}" y2="${open?62:118}" stroke="${col}" stroke-width="3"/><line x1="${sh[0]}" y1="${sh[1]}" x2="${sh[0]+(open?40:10)}" y2="${open?62:118}" stroke="${col}" stroke-width="3"/>`; };
    return figWrap("0 0 360 214", fig(95, 12, true, "var(--blue)") + fig(265, -12, false, "var(--muted)")
      + T(95, 200, "Eager: leaning in", {f:12, w:800, c:"var(--blue)"}) + T(265, 200, "Reserved: leaning back", {f:12, w:800, c:"var(--muted)"}),
      "", "Two stick figures: eager leans forward with open arms; reserved leans back with arms down.");
  },
  cow(){
    const row = (y, purple, label, note) => Array.from({length:7}, (_,k) => `<rect x="${118 + k*33}" y="${y}" width="26" height="20" rx="7" fill="${purple === "all" || purple === k ? "var(--violet)" : "var(--line)"}" fill-opacity="${purple === "all" ? .45 : 1}"/>`).join("")
      + T(10, y + 11, label, {a:"start", f:12, w:800}) + T(10, y + 26, note, {a:"start", f:11, w:600, c:"var(--muted)"});
    return figWrap("0 0 360 150", row(14, -1, "Normal cows", "you don't notice") + row(62, 3, "One purple cow", "you can't look away") + row(110, "all", "All purple", "boring again"),
      "", "Seven cows per row: all normal, one purple standing out, then all purple so none stands out.");
  },
  rule3(){
    const kids = [70, 180, 290];
    return figWrap("0 0 360 192", box(130, 10, 100, 40, {fill:"var(--ink)"}) + T(180, 35, "The idea", {f:14, w:800, c:"var(--bg)"})
      + kids.map((x,k) => `<line x1="180" y1="50" x2="${x}" y2="84" stroke="var(--muted)" stroke-width="2"/>` + box(x-48, 84, 96, 36, {stroke:"var(--orange)"}) + T(x, 107, "Point " + (k+1), {f:13, w:800, c:"var(--orange)"})
        + [-30, 0, 30].map(d => `<line x1="${x}" y1="120" x2="${x+d}" y2="150" stroke="var(--line)" stroke-width="2"/><circle cx="${x+d}" cy="158" r="9" fill="var(--sunk)" stroke="var(--muted)" stroke-width="1.5"/>`).join("")).join("")
      + T(180, 182, "and each of those can split into 3 again", {hand:true, f:12, c:"var(--muted)"}),
      "", "One idea splits into three points, and each point splits into three again.");
  },
  "message-map"(){
    const msgs = [["Key message 1","Salt worldwide"],["Key message 2","Processed food"],["Key message 3","What instead"]];
    const sup = ["a. WHO limit vs world average","b. What salt does to your body","c. A personal example"];
    return figWrap("0 0 360 344", box(40, 8, 280, 58, {fill:"var(--ink)"}) + T(180, 30, "HEADLINE · under 140 characters", {f:10, w:800, c:"var(--orange)"}) + T(180, 52, "Eat whole foods", {f:17, w:800, c:"var(--bg)"})
      + msgs.map(([a,b],k) => { const x = 8 + k*119; return `<line x1="180" y1="66" x2="${x+53}" y2="88" stroke="var(--muted)" stroke-width="2"/>` + box(x, 88, 106, 58, {stroke:"var(--blue)"}) + T(x+53, 108, a, {f:10, w:800, c:"var(--blue)"}) + T(x+53, 128, b, {f:11.5, w:800}); }).join("")
      + `<line x1="61" y1="146" x2="61" y2="${196+2*48}" stroke="var(--line)" stroke-width="2"/>`
      + sup.map((s,k) => `<line x1="61" y1="${196+k*48}" x2="80" y2="${196+k*48}" stroke="var(--line)" stroke-width="2"/>` + box(80, 176+k*48, 272, 40, {stroke:"var(--line)", sw:1.5, fill:"var(--sunk)"}) + T(92, 201+k*48, s, {a:"start", f:12, w:600})).join("")
      + T(240, 166, "each message gets 3 supports", {hand:true, f:12, c:"var(--muted)"}),
      "The template, filled in with your \"eat whole foods\" example. Only message 1's supports are shown.", "Message map: headline on top, three key messages under it, three supporting points under each message.");
  },
  "jobs-map"(){
    const st = [["Connecting the dots","Dropped out, took a calligraphy class: it shaped the Mac's fonts."],["Love and loss","Fired from Apple, then NeXT, Pixar and meeting his wife."],["Death","A cancer diagnosis: live each day like it's your last."]];
    const wrap = (s, n) => { const w = s.split(" "), out = [""]; for (const x of w){ if ((out[out.length-1] + " " + x).trim().length > n) out.push(x); else out[out.length-1] = (out[out.length-1] + " " + x).trim(); } return out; };
    return figWrap("0 0 360 322", box(60, 8, 240, 54, {fill:"var(--ink)"}) + T(180, 28, "HEADLINE", {f:10, w:800, c:"var(--orange)"}) + T(180, 50, "Do what you love", {f:17, w:800, c:"var(--bg)"})
      + st.map(([t,d],k) => { const y = 80 + k*72; return `<line x1="40" y1="62" x2="40" y2="${y+31}" stroke="var(--line)" stroke-width="2"/>` + box(40, y, 312, 62, {stroke:"var(--blue)"}) + `<circle cx="40" cy="${y+31}" r="13" fill="var(--blue)"/>` + T(40, y+36, String(k+1), {f:12, w:800, c:"#fff"})
        + T(62, y+21, "Story " + (k+1) + ": " + t, {a:"start", f:13, w:800}) + wrap(d, 44).map((l,j) => T(62, y+38+j*13, l, {a:"start", f:11, w:600, c:"var(--muted)"})).join(""); }).join("")
      + T(180, 312, "close: \"Stay hungry. Stay foolish.\"", {hand:true, f:13, c:"var(--pink)"}),
      "My own version, built from the speech's structure. The book shows Gallo's original map.", "Steve Jobs's 2005 Stanford speech as a message map: headline Do what you love, three stories, closing line.");
  },
  choice(){
    const clutter = Array.from({length:14}, (_,k) => `<rect x="${24 + (k*37)%120}" y="${40 + ((k*53)%70)}" width="${14 + (k%3)*8}" height="${10 + (k%4)*5}" rx="3" fill="${["var(--orange)","var(--pink)","var(--blue)","var(--violet)"][k%4]}" fill-opacity=".8" transform="rotate(${(k*23)%40-20} ${30 + (k*37)%120} ${45 + ((k*53)%70)})"/>`).join("");
    return figWrap("0 0 360 196", box(10, 20, 164, 128, {stroke:"var(--red)"}) + clutter + T(92, 170, "Cool, fast, cluttered", {f:12, w:800, c:"var(--red)"}) + T(92, 188, "\"wait, what did he say?\"", {hand:true, f:11, c:"var(--muted)"})
      + box(186, 20, 164, 128, {stroke:"var(--blue)"}) + `<circle cx="268" cy="84" r="34" fill="var(--blue)" fill-opacity=".85"/>` + T(268, 90, "1 idea", {f:13, w:800, c:"#fff"}) + T(268, 170, "Simple, understood", {f:12, w:800, c:"var(--blue)"}) + T(268, 188, "\"got it\"", {hand:true, f:11, c:"var(--muted)"}),
      "", "Left: a cluttered, fast visual the viewer can't follow. Right: one simple visual he understands.");
  },
  pse(){
    const bars = [["Heard it",10,"var(--muted)"],["Heard it + saw a picture",65,"var(--blue)"]];
    return figWrap("0 0 360 168", T(10, 18, "Remembered 3 days later", {a:"start", f:12, w:800, c:"var(--muted)"})
      + bars.map(([l,v,c],k) => { const y = 34 + k*58; return T(10, y+14, l, {a:"start", f:13, w:800}) + `<rect x="10" y="${y+22}" width="300" height="20" rx="6" fill="var(--sunk)"/><rect x="10" y="${y+22}" width="${300*v/100}" height="20" rx="6" fill="${c}"/>` + T(318, y+38, v + "%", {a:"start", f:14, w:800, c}); }).join(""),
      "Numbers as cited in the book, from John Medina's Brain Rules.", "Bar chart: about 10% remembered when only heard, about 65% when a picture is added.");
  },
  alone(){
    return figWrap("0 0 360 230", `<rect x="20" y="10" width="320" height="180" rx="14" fill="var(--bg)" stroke="var(--ink)" stroke-width="2.5"/>`
      + T(180, 128, "200", {f:84, w:800, c:"var(--ink)"}) + `<circle cx="314" cy="32" r="6" fill="var(--red)"/>` + T(306, 37, "silence · 1s", {a:"end", f:11, w:700, c:"var(--muted)"})
      + T(180, 218, "one number, plain background, a second of silence", {hand:true, f:12, c:"var(--muted)"}),
      "", "A video frame with only a big number 200 on a plain background.");
  },
  ted9(){
    const cols = [["Emotional","var(--pink)",["1 Passion","2 Stories","3 Conversation"]],["Novel","var(--orange)",["4 Something new","5 Wow moment","6 Humour"]],["Memorable","var(--blue)",["7 18 minutes","8 Senses","9 Be yourself"]]];
    return figWrap("0 0 360 176", cols.map(([h,col,items],k) => { const x = 4 + k*119;
      return box(x, 8, 113, 138, {stroke:col}) + T(x+56, 32, h, {f:13, w:800, c:col}) + `<line x1="${x+14}" y1="42" x2="${x+99}" y2="42" stroke="${col}" stroke-width="1.5"/>` + items.map((s,j) => T(x+56, 70 + j*28, s, {f:11.5, w:700})).join(""); }).join("")
      + T(180, 168, "the whole book in 9 words", {hand:true, f:12, c:"var(--muted)"}),
      "", "Talk Like TED's 9 chapters in 3 groups: Emotional (passion, stories, conversation), Novel (something new, wow moment, humour), Memorable (18 minutes, senses, be yourself).");
  },
  coreprogress(){
    return figWrap("0 0 360 232", `<circle cx="180" cy="116" r="106" fill="var(--orange)" fill-opacity=".12" stroke="var(--orange)" stroke-width="2.5" stroke-dasharray="7 6"/><circle cx="180" cy="116" r="56" fill="var(--ink)"/>`
      + T(180, 112, "Core", {f:17, w:800, c:"var(--bg)"}) + T(180, 130, "never changes", {f:10.5, w:700, c:"var(--orange)"})
      + T(180, 38, "Progress", {f:14, w:800, c:"var(--orange)"}) + T(180, 54, "everything else changes", {f:10.5, w:700, c:"var(--muted)"})
      + T(180, 190, "formats · editing", {f:10.5, w:700, c:"var(--muted)"}) + T(180, 204, "thumbnails · your set", {f:10.5, w:700, c:"var(--muted)"}),
      "", "A fixed core circle (never changes) inside a dashed ring of progress (everything else changes).");
  },
  iceberg(){
    return figWrap("0 0 360 250", `<rect x="0" y="92" width="360" height="158" fill="var(--blue)" fill-opacity=".08"/><line x1="0" y1="92" x2="360" y2="92" stroke="var(--blue)" stroke-width="2"/>`
      + `<polygon points="180,18 136,92 226,92" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>`
      + `<polygon points="136,92 64,170 104,236 266,236 304,168 226,92" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>`
      + T(236, 40, "Personality Ethic", {a:"start", f:12.5, w:800, c:"var(--orange)"}) + T(236, 56, "image, techniques,", {a:"start", f:10.5, w:600, c:"var(--muted)"}) + T(236, 70, "positive attitude", {a:"start", f:10.5, w:600, c:"var(--muted)"})
      + T(124, 52, "secondary", {a:"end", hand:true, f:12, c:"var(--orange)"})
      + T(184, 148, "Character Ethic", {f:15, w:800, c:"var(--blue)"}) + T(184, 168, "integrity, humility,", {f:11, w:600, c:"var(--muted)"}) + T(184, 183, "courage, patience,", {f:11, w:600, c:"var(--muted)"}) + T(184, 198, "hard work", {f:11, w:600, c:"var(--muted)"})
      + T(40, 226, "primary", {a:"start", hand:true, f:13, c:"var(--blue)"}),
      "What people see is the tip. What holds it up is underneath.", "Iceberg: the small visible tip is the Personality Ethic (secondary), the big part under water is the Character Ethic (primary).");
  },
  wrongmap(){
    const rows = [["Try harder","you get lost faster",false],["Think positive","still lost, just happier",false],["Fix the map","now you arrive",true]];
    return figWrap("0 0 360 228", ARROWDEF + T(180, 20, "Your map says Detroit. You want Chicago.", {f:12.5, w:800})
      + rows.map(([a,b,ok],k) => { const y = 38 + k*58, col = ok ? "var(--blue)" : "var(--red)";
        return box(10, y, 128, 44, {stroke: ok ? "var(--blue)" : "var(--ink)", fill: ok ? "var(--blue)" : "var(--paper)"}) + T(74, y+27, a, {f:13, w:800, c: ok ? "#fff" : "var(--ink)"})
          + arrow(144, y+22, 176, y+22) + T(184, y+27, (ok ? "✓ " : "✗ ") + b, {a:"start", f:12.5, w:800, c:col}); }).join("")
      + T(180, 216, "behaviour and attitude only help on the right map", {hand:true, f:12, c:"var(--muted)"}),
      "", "Three fixes for being lost: trying harder and thinking positive fail; fixing the map works.");
  },
  oldyoung(){
    return `<figure class="viz"><img src="img/oldyoung.jpg" alt="Ambiguous drawing: a young woman looking away, or an old woman in profile" loading="lazy">
      <figcaption class="cap">"My Wife and My Mother-in-Law", W. E. Hill, 1915 (public domain). The book uses a redrawn version.</figcaption>
      <details><summary>Show me both</summary><p><b>Young woman:</b> turned away from you. You see her ear, the line of her jaw and a black necklace.</p><p><b>Old woman:</b> in profile, looking down. Her big nose is the young woman's jaw, her eye is the young woman's ear, and her mouth is the necklace. Her chin is tucked into the fur coat.</p></details></figure>`;
  },
  popcorn(){
    const bar = (y, l, v, col, vt) => T(10, y, l, {a:"start", f:13, w:800}) + `<rect x="10" y="${y+8}" width="280" height="20" rx="6" fill="var(--paper)"/><rect x="10" y="${y+8}" width="${280*v/40}" height="20" rx="6" fill="${col}"/>` + T(298, y+24, vt, {a:"start", f:14, w:800, c:col});
    const food = [[38,"🥓🍳","breakfast"],[128,"🍔🍟","lunch"],[212,"🥩","dinner"],[320,"🍿","1 bag"]];
    return figWrap("0 0 360 232", T(10, 16, "Saturated fat", {a:"start", f:12, w:800, c:"var(--muted)"}) + bar(40, "Daily limit (US advice)", 20, "var(--muted)", "20 g") + bar(92, "One medium movie popcorn", 37, "var(--red)", "37 g")
      + food.map(([x,e,l]) => T(x, 176, e, {f:26}) + T(x, 200, l, {f:11, w:700, c:"var(--muted)"})).join("") + T(83, 172, "+", {f:18, w:800}) + T(172, 172, "+", {f:18, w:800}) + T(266, 174, "<", {f:24, w:800, c:"var(--red)"})
      + T(180, 222, "same fact, but this version made the news", {hand:true, f:12, c:"var(--muted)"}),
      "", "Bars: daily limit 20 g, one movie popcorn 37 g. Below: breakfast plus lunch plus dinner of junk food is less than one bag of popcorn.");
  },
  success(){
    const t = [["S","Simple","find the core"],["U","Unexpected","open a gap"],["C","Concrete","see it, touch it"],["C","Credible","make them believe"],["E","Emotional","make them feel"],["S","Stories","make them act"]];
    const cols = ["var(--blue)","var(--orange)","var(--pink)","var(--violet)","var(--red)","var(--ink)"];
    return figWrap("0 0 360 202", t.map(([l,w,d],k) => { const x = 6 + (k%3)*118, y = 6 + Math.floor(k/3)*84, col = cols[k];
      return box(x, y, 110, 74, {stroke:col}) + T(x+18, y+31, l, {f:22, w:800, c:col}) + T(x+34, y+29, w, {a:"start", f:11.5, w:800}) + T(x+55, y+58, d, {f:10.5, w:600, c:"var(--muted)"}); }).join("")
      + T(180, 192, "SUCCESs: the 6 principles", {hand:true, f:12, c:"var(--muted)"}),
      "", "Six tiles: Simple, Unexpected, Concrete, Credible, Emotional, Stories.");
  },
  tappers(){
    const bar = (y, l, v, col, vt) => T(10, y, l, {a:"start", f:13, w:800}) + `<rect x="10" y="${y+8}" width="280" height="20" rx="6" fill="var(--paper)"/><rect x="10" y="${y+8}" width="${Math.max(5, 280*v/100)}" height="20" rx="6" fill="${col}"/>` + T(298, y+24, vt, {a:"start", f:14, w:800, c:col});
    return figWrap("0 0 360 152", T(10, 16, "Songs the listener guessed", {a:"start", f:12, w:800, c:"var(--muted)"}) + bar(40, "What tappers predicted", 50, "var(--muted)", "1 in 2") + bar(92, "What actually happened", 2.5, "var(--red)", "1 in 40")
      + T(180, 142, "the tapper hears the song, the listener hears knocking", {hand:true, f:11.5, c:"var(--muted)"}),
      "Elizabeth Newton, Stanford, 1990: 120 songs, 3 guessed.", "Bars: tappers predicted half the songs would be guessed; only 1 in 40 were.");
  },
  fivewhys(){
    const steps = ["Buy Talk Like TED","Learn the info","Speak better","Better on camera","More views","Become a great YouTuber","I love making videos"];
    return figWrap("0 0 360 330", steps.map((s,k) => { const x = 8 + k*18, y = 6 + k*40, last = k === steps.length - 1;
      return (k ? T(x + 211, y + 19, "why?", {a:"start", hand:true, f:11, c:"var(--orange)"}) : "") + box(x, y, 206, 28, {r:8, stroke: last ? "var(--ink)" : "var(--line)", fill: last ? "var(--ink)" : "var(--paper)", sw:1.5}) + T(x + 103, y + 19, s, {f:12, w:800, c: last ? "var(--bg)" : "var(--ink)"}); }).join("")
      + T(250, 26, "short-term", {a:"start", hand:true, f:12, c:"var(--muted)"}) + T(250, 290, "the real reason", {a:"start", hand:true, f:12, c:"var(--ink)"})
      + box(8, 296, 150, 28, {r:8, stroke:"var(--red)", sw:1.5}) + T(83, 315, "Minecraft video", {f:12, w:800}) + T(168, 315, "→ dopamine. Skip it.", {a:"start", f:12, w:800, c:"var(--red)"}),
      "", "A staircase of whys from buying Talk Like TED down to 'I love making videos'; the Minecraft video dead-ends at dopamine.");
  },
  spotlight(){
    const bar = (y, l, v, col, vt) => T(10, y, l, {a:"start", f:13, w:800}) + `<rect x="10" y="${y+8}" width="280" height="20" rx="6" fill="var(--paper)"/><rect x="10" y="${y+8}" width="${280*v/100}" height="20" rx="6" fill="${col}"/>` + T(298, y+24, vt, {a:"start", f:14, w:800, c:col});
    return figWrap("0 0 360 136", T(10, 16, "People who noticed the embarrassing T-shirt", {a:"start", f:12, w:800, c:"var(--muted)"}) + bar(40, "What the wearer guessed", 50, "var(--muted)", "~half") + bar(92, "Who actually noticed", 23, "var(--blue)", "~¼"),
      "Gilovich and colleagues, 2000. Rounded.", "Bars: the wearer guessed about half the room noticed; about a quarter actually did.");
  },
  rewards(){
    const rows = [["No reward",16.7,"var(--blue)"],["Surprise reward",18.1,"var(--blue)"],["Expected a reward",8.6,"var(--red)"]];
    return figWrap("0 0 360 202", T(10, 16, "Free time kids spent drawing, 1–2 weeks later", {a:"start", f:12, w:800, c:"var(--muted)"})
      + rows.map(([l,v,col],k) => { const y = 40 + k*50; return T(10, y, l, {a:"start", f:13, w:800}) + `<rect x="10" y="${y+8}" width="280" height="20" rx="6" fill="var(--paper)"/><rect x="10" y="${y+8}" width="${280*v/20}" height="20" rx="6" fill="${col}"/>` + T(298, y+24, Math.round(v) + "%", {a:"start", f:14, w:800, c:col}); }).join("")
      + T(180, 192, "promised a reward → drew half as much later", {hand:true, f:12, c:"var(--red)"}),
      "Lepper, Greene and Nisbett, 1973.", "Bars: kids with no reward or a surprise reward kept drawing about 17-18% of free time; kids who expected a reward drew about 9%.");
  },
  rest(){
    return figWrap("0 0 360 120", `<rect x="10" y="30" width="226" height="34" rx="8" fill="var(--blue)"/><rect x="242" y="30" width="74" height="34" rx="8" fill="var(--orange)"/>`
      + T(123, 52, "Work · 52 min", {f:13, w:800, c:"#fff"}) + T(279, 52, "Rest · 17", {f:12, w:800, c:"#fff"}) + T(334, 52, "↻", {f:20, w:800, c:"var(--muted)"})
      + T(10, 18, "One cycle", {a:"start", f:12, w:800, c:"var(--muted)"}) + T(180, 94, "a real break: walk, push-ups, one song", {hand:true, f:12, c:"var(--muted)"}),
      "", "One cycle: 52 minutes of work, then 17 minutes of rest, repeated.");
  },
  algorithm(){
    const s = [["Question","every requirement"],["Delete","any step you can (add back ≥10%)"],["Simplify","only what survived"],["Speed up","only after 1–3"],["Automate","last"]];
    return figWrap("0 0 360 262", s.map(([a,b],k) => { const y = 8 + k*48, col = k === 1 ? "var(--red)" : "var(--blue)";
      return (k ? `<line x1="26" y1="${y-14}" x2="26" y2="${y+2}" stroke="var(--line)" stroke-width="3"/>` : "") + `<circle cx="26" cy="${y+16}" r="16" fill="${col}"/>` + T(26, y+21, String(k+1), {f:14, w:800, c:"#fff"})
        + T(52, y+14, a, {a:"start", f:14, w:800}) + T(52, y+30, b, {a:"start", f:11.5, w:600, c:"var(--muted)"}); }).join("")
      + T(350, 254, "in this order, every time", {a:"end", hand:true, f:12, c:"var(--orange)"}),
      "", "Five numbered steps: question, delete, simplify, speed up, automate.");
  },
  funnel(){
    const st = [["Video","free, gets to know you"],["Longer video","starts to trust you"],["Discord","joins, engages"],["Cheap product","first purchase"],["Coaching","the expensive one"]];
    return figWrap("0 0 360 246", st.map(([a,b],k) => { const w = 300 - k*44, x = 180 - w/2, y = 6 + k*44, col = ["var(--blue)","var(--blue)","var(--violet)","var(--orange)","var(--orange)"][k];
      return `<rect x="${x}" y="${y}" width="${w}" height="36" rx="9" fill="${col}" fill-opacity="${.2 + k*.15}" stroke="${col}" stroke-width="2"/>` + T(180, y+16, a, {f:13, w:800}) + T(180, y+30, b, {f:10, w:600, c:"var(--muted)"}); }).join("")
      + T(180, 240, "fewer people at each step, more trust", {hand:true, f:12, c:"var(--muted)"}),
      "", "Funnel: video, longer video, Discord, cheap product, coaching. Fewer people at each step, more trust.");
  },
  territory(){
    const road = (dx, col, dash) => `<path d="M${dx+20} 128 C ${dx+50} 108, ${dx+46} 82, ${dx+80} 76 S ${dx+120} 50, ${dx+132} 40" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round" ${dash ? 'stroke-dasharray="8 7"' : ""}/>`;
    return figWrap("0 0 360 196", ARROWDEF + box(8, 22, 150, 120, {stroke:"var(--orange)"}) + `<path d="M28 44 C 60 52, 70 96, 104 100 S 130 124, 142 128" fill="none" stroke="var(--orange)" stroke-width="4" stroke-linecap="round" stroke-dasharray="8 7"/>` + `<path d="M28 128 C 52 108, 50 84, 84 78 S 124 52, 136 42" fill="none" stroke="var(--blue)" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/>`
      + box(202, 22, 150, 120, {stroke:"var(--blue)"}) + road(202, "var(--blue)", false)
      + T(83, 16, "Map = paradigm", {f:12.5, w:800, c:"var(--orange)"}) + T(277, 16, "Territory = principles", {f:12.5, w:800, c:"var(--blue)"})
      + arrow(162, 82, 196, 82) + T(83, 162, "can be wrong", {f:11, w:700, c:"var(--muted)"}) + T(277, 162, "always true", {f:11, w:700, c:"var(--muted)"})
      + T(180, 188, "the closer they match, the better the map works", {hand:true, f:12, c:"var(--muted)"}),
      "", "Two boxes: your map (a paradigm, can be wrong) next to the territory (principles, always true). The closer the map matches, the better it works.");
  },
  rocket(){
    return figWrap("0 0 360 196", `<line x1="24" y1="20" x2="24" y2="150" stroke="var(--line)" stroke-width="2"/><line x1="24" y1="150" x2="346" y2="150" stroke="var(--line)" stroke-width="2"/>`
      + `<path d="M24 146 L40 26 L66 128 Q 120 140 346 142" fill="var(--orange)" fill-opacity=".14" stroke="var(--orange)" stroke-width="3" stroke-linejoin="round"/>`
      + T(54, 40, "lift-off", {a:"start", f:12.5, w:800, c:"var(--orange)"}) + T(342, 132, "🚀", {a:"end", f:18})
      + T(196, 126, "the next half a million miles", {f:11.5, w:700, c:"var(--muted)"})
      + T(30, 14, "effort ↑", {a:"start", f:11, w:700, c:"var(--muted)"}) + T(346, 168, "time →", {a:"end", f:11, w:700, c:"var(--muted)"})
      + T(180, 188, "break the habit's pull once, then it carries you", {hand:true, f:12, c:"var(--muted)"}),
      "", "Effort over time for a rocket: a huge spike at lift-off, then very little for the rest of the trip.");
  },
  ksd(){
    const c = [[126,96,"var(--blue)","Knowledge","what to do"],[234,96,"var(--orange)","Skill","how to do"],[180,180,"var(--pink)","Desire","want to do"]];
    return figWrap("0 0 360 290", c.map(([x,y,col]) => `<circle cx="${x}" cy="${y}" r="74" fill="${col}" fill-opacity=".16" stroke="${col}" stroke-width="2.5"/>`).join("")
      + c.map(([x,y,col,a,b],k) => T(x + (k===0?-26:k===1?26:0), y + (k===2?28:-8), a, {f:14, w:800, c:col}) + T(x + (k===0?-26:k===1?26:0), y + (k===2?46:10), b, {f:11.5, w:600, c:"var(--muted)"})).join("")
      + T(180, 130, "Habit", {f:14, w:800}) + T(180, 280, "miss one and the habit doesn't form", {hand:true, f:12.5, c:"var(--muted)"}),
      "", "Three overlapping circles: knowledge (what to do), skill (how to do), desire (want to do). A habit sits where all three meet.");
  },
  maturity(){
    const st = [["Dependence","\"you\"","var(--muted)"],["Independence","\"I\"","var(--blue)"],["Interdependence","\"we\"","var(--orange)"]];
    return figWrap("0 0 360 262", ARROWDEF + st.map(([a,b,col],k) => { const x = 2 + k*122, y = 112 - k*44;
        return box(x, y, 112, 54, {stroke:col, fill: k === 2 ? "var(--orange)" : "var(--paper)"}) + T(x+56, y+24, a, {f:k === 2 ? 10.5 : 12, w:800, c: k === 2 ? "#fff" : col}) + T(x+56, y+42, b, {f:12, w:700, c: k === 2 ? "#fff" : "var(--muted)"}); }).join("")
      + arrow(70, 106, 120, 84) + arrow(192, 62, 242, 40)
      + `<rect x="6" y="186" width="168" height="30" rx="8" fill="var(--blue)" fill-opacity=".14"/><rect x="186" y="186" width="168" height="30" rx="8" fill="var(--orange)" fill-opacity=".16"/>`
      + T(90, 206, "Habits 1-3 · Private victory", {f:11.5, w:800, c:"var(--blue)"}) + T(270, 206, "Habits 4-6 · Public victory", {f:11.5, w:800, c:"var(--orange)"})
      + `<rect x="6" y="224" width="348" height="30" rx="8" fill="var(--sunk)" stroke="var(--line)"/>` + T(180, 244, "Habit 7 · Sharpen the saw: renews all of them", {f:11.5, w:800}),
      "", "Three steps up: dependence (you), independence (I), interdependence (we). Habits 1-3 are the private victory, 4-6 the public victory, habit 7 renews all.");
  },
  goose(){
    const egg = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="17" fill="var(--orange)" stroke="var(--ink)" stroke-width="1.5"/>`;
    return figWrap("0 0 360 226", box(8, 8, 164, 150, {stroke:"var(--orange)"}) + box(188, 8, 164, 150, {stroke:"var(--blue)"})
      + T(90, 32, "P · Production", {f:13, w:800, c:"var(--orange)"}) + T(90, 50, "the golden eggs", {f:11, w:600, c:"var(--muted)"}) + egg(62, 86) + egg(90, 86) + egg(118, 86)
      + T(90, 130, "views, subs, money", {f:11.5, w:700}) + T(90, 146, "this month", {f:11, w:600, c:"var(--muted)"})
      + T(270, 32, "PC · Capability", {f:13, w:800, c:"var(--blue)"}) + T(270, 50, "the goose", {f:11, w:600, c:"var(--muted)"})
      + T(270, 82, "viewer trust", {f:11.5, w:700}) + T(270, 100, "your health", {f:11.5, w:700}) + T(270, 118, "your skills", {f:11.5, w:700}) + T(270, 136, "your crew", {f:11.5, w:700})
      + T(90, 180, "only eggs → goose dies", {f:11.5, w:800, c:"var(--red)"}) + T(270, 180, "only goose → no eggs", {f:11.5, w:800, c:"var(--red)"})
      + T(180, 214, "keep both alive: that's the P/PC balance", {hand:true, f:12.5, c:"var(--muted)"}),
      "", "Two boxes: P, the golden eggs (views, subs, money this month) and PC, the goose (viewer trust, health, skills, crew). Only eggs kills the goose, only goose gives no eggs.");
  },
  seedoget(){
    const n = [[180,52,"See","paradigm","var(--blue)"],[294,196,"Do","behaviour","var(--orange)"],[66,196,"Get","results","var(--pink)"]];
    return figWrap("0 0 360 274", ARROWDEF + n.map(([x,y,a,b,col]) => `<circle cx="${x}" cy="${y}" r="42" fill="${col}" fill-opacity=".14" stroke="${col}" stroke-width="2.5"/>` + T(x, y+2, a, {f:17, w:800, c:col}) + T(x, y+20, b, {f:11, w:600, c:"var(--muted)"})).join("")
      + arrow(214, 80, 262, 156) + arrow(250, 204, 112, 204) + arrow(90, 160, 144, 82)
      + T(180, 264, "change how you see, and the doing and getting follow", {hand:true, f:12, c:"var(--muted)"}),
      "", "A cycle of three: See (paradigm) leads to Do (behaviour) leads to Get (results), which feeds back into how you see.");
  },
  freedom(){
    const gifts = ["Self-awareness","Imagination","Conscience","Independent will"];
    return figWrap("0 0 360 302", ARROWDEF + box(100, 6, 160, 40, {stroke:"var(--ink)"}) + T(180, 31, "Stimulus", {f:14, w:800})
      + arrow(180, 48, 180, 70) + box(20, 74, 320, 150, {stroke:"var(--blue)", fill:"var(--blue)"}) + `<rect x="20" y="74" width="320" height="150" rx="12" fill="var(--bg)" fill-opacity=".86"/>`
      + T(180, 100, "Freedom to choose", {f:15, w:800, c:"var(--blue)"}) + T(180, 118, "the space in between", {f:11, w:600, c:"var(--muted)"})
      + gifts.map((g,k) => { const x = 34 + (k%2)*150, y = 132 + Math.floor(k/2)*42; return box(x, y, 142, 32, {r:9, stroke:"var(--blue)", sw:1.5}) + T(x+71, y+21, g, {f:12, w:800}); }).join("")
      + arrow(180, 226, 180, 248) + box(100, 252, 160, 40, {stroke:"var(--orange)", fill:"var(--orange)"}) + T(180, 277, "Response", {f:14, w:800, c:"#fff"}),
      "", "Stimulus at the top, response at the bottom. In between: the freedom to choose, with four gifts: self-awareness, imagination, conscience, independent will.");
  },
  circles(){
    const pair = (cx, inner, col, title, note) => `<circle cx="${cx}" cy="110" r="76" fill="var(--sunk)" stroke="var(--muted)" stroke-width="2"/><circle cx="${cx}" cy="110" r="${inner}" fill="${col}" fill-opacity=".22" stroke="${col}" stroke-width="2.5"/>`
      + T(cx, 52, "Concern", {f:11.5, w:800, c:"var(--muted)"}) + T(cx, inner > 30 ? 115 : 110 + inner + 16, "Influence", {f:12, w:800, c:col})
      + T(cx, 210, title, {f:13, w:800, c:col}) + T(cx, 228, note, {f:11, w:600, c:"var(--muted)"});
    const grow = [[-1,-1],[1,-1],[-1,1],[1,1]].map(([dx,dy]) => `<line x1="${90 + dx*37}" y1="${110 + dy*37}" x2="${90 + dx*49}" y2="${110 + dy*49}" stroke="var(--blue)" stroke-width="2.5" marker-end="url(#fa)"/>`).join("");
    return figWrap("0 0 360 256", ARROWDEF + pair(90, 50, "var(--blue)", "Proactive", "focus inside → it grows") + grow + pair(270, 20, "var(--red)", "Reactive", "focus outside → it shrinks")
      + T(180, 252, "your energy goes where your attention goes", {hand:true, f:12, c:"var(--muted)"}),
      "", "Two pairs of circles. Proactive: a big Circle of Influence inside the Circle of Concern, growing. Reactive: a tiny Circle of Influence, shrinking.");
  },
  twice(){
    const house = (x, col, dash) => `<g fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round" ${dash ? 'stroke-dasharray="6 5"' : ""}><polygon points="${x},70 ${x+50},32 ${x+100},70"/><rect x="${x+10}" y="70" width="80" height="58"/><rect x="${x+40}" y="94" width="20" height="34"/><rect x="${x+18}" y="80" width="16" height="14"/><rect x="${x+66}" y="80" width="16" height="14"/></g>`;
    return figWrap("0 0 360 228", ARROWDEF + box(8, 10, 150, 140, {stroke:"var(--blue)", fill:"var(--blue)"}) + `<rect x="8" y="10" width="150" height="140" rx="12" fill="var(--bg)" fill-opacity=".88"/>` + house(33, "var(--blue)", true)
      + box(202, 10, 150, 140, {stroke:"var(--ink)"}) + house(227, "var(--ink)", false) + arrow(164, 80, 196, 80)
      + T(83, 172, "1st: mental", {f:13, w:800, c:"var(--blue)"}) + T(277, 172, "2nd: physical", {f:13, w:800})
      + T(83, 190, "blueprint · script", {f:11, w:600, c:"var(--muted)"}) + T(277, 190, "house · edit", {f:11, w:600, c:"var(--muted)"})
      + T(180, 218, "measure twice, cut once", {hand:true, f:12, c:"var(--muted)"}),
      "", "A dashed blueprint house (first creation, mental) and a built house (second creation, physical).");
  },
  center(){
    const s = [[180,34,"Security","how stable you feel","var(--blue)"],[300,128,"Guidance","your direction","var(--orange)"],[180,222,"Power","your capacity to act","var(--pink)"],[60,128,"Wisdom","your perspective","var(--violet)"]];
    return figWrap("0 0 360 262", s.map(([x,y]) => `<line x1="180" y1="128" x2="${x}" y2="${y}" stroke="var(--line)" stroke-width="2.5"/>`).join("")
      + `<circle cx="180" cy="128" r="50" fill="var(--ink)"/>` + T(180, 124, "Principles", {f:13.5, w:800, c:"var(--bg)"}) + T(180, 142, "at the center", {f:10.5, w:700, c:"var(--orange)"})
      + s.map(([x,y,a,b,col]) => box(x-56, y-24, 112, 48, {stroke:col}) + T(x, y-3, a, {f:13, w:800, c:col}) + T(x, y+14, b, {f:10, w:600, c:"var(--muted)"})).join(""),
      "", "Principles at the center, connected to four things they give you: security, guidance, wisdom and power.");
  },
  program(){
    const st = [["Habit 1","You're the","programmer","var(--blue)"],["Habit 2","Write the","program","var(--violet)"],["Habit 3","Run the","program","var(--orange)"]];
    return figWrap("0 0 360 136", ARROWDEF + st.map(([h,a,b,col],k) => { const x = 4 + k*124;
        return box(x, 26, 104, 70, {stroke:col, fill: k === 2 ? col : "var(--paper)"}) + T(x+52, 16, h, {f:11.5, w:800, c:col})
          + T(x+52, 56, a, {f:12, w:700, c: k === 2 ? "#fff" : "var(--ink)"}) + T(x+52, 74, b, {f:13, w:800, c: k === 2 ? "#fff" : "var(--ink)"}); }).join("")
      + arrow(110, 61, 126, 61) + arrow(234, 61, 250, 61)
      + T(180, 126, "habit 3 = live it, every day", {hand:true, f:12, c:"var(--muted)"}),
      "", "Three steps: Habit 1, you're the programmer. Habit 2, write the program. Habit 3, run the program.");
  },
  matrix(){
    const q = [[0,0,"I","Crises","var(--red)",["video due tomorrow","render crashed","exam tomorrow"]],
               [1,0,"II","Growth","var(--blue)",["plan the week","learn AI editing","friends, gym, sleep"]],
               [0,1,"III","Interruptions","var(--orange)",["most notifications","other people's asks","most messages"]],
               [1,1,"IV","Time wasters","var(--muted)",["endless scrolling","random videos","busy work"]]];
    return figWrap("0 0 360 318", T(111, 16, "Urgent", {f:12.5, w:800, c:"var(--muted)"}) + T(277, 16, "Not urgent", {f:12.5, w:800, c:"var(--muted)"})
      + `<g transform="rotate(-90 12 90)">${T(12, 94, "Important", {f:12, w:800, c:"var(--muted)"})}</g><g transform="rotate(-90 12 222)">${T(12, 226, "Not important", {f:12, w:800, c:"var(--muted)"})}</g>`
      + q.map(([cx,cy,n,t,col,ex]) => { const x = 30 + cx*166, y = 26 + cy*132, two = n === "II";
        return box(x, y, 160, 124, {stroke:col, sw: two ? 3 : 2, fill: two ? "var(--blue)" : "var(--paper)"}) + (two ? `<rect x="${x}" y="${y}" width="160" height="124" rx="12" fill="var(--bg)" fill-opacity=".8"/>` : "")
          + T(x+12, y+26, n, {a:"start", f:18, w:800, c:col}) + T(x+(n.length > 2 ? 46 : n.length > 1 ? 38 : 28), y+25, t, {a:"start", f:11.5, w:800, c:col})
          + ex.map((e,i) => T(x+14, y+54 + i*20, "· " + e, {a:"start", f:11, w:600})).join(""); }).join("")
      + T(277, 312, "effective people live in II", {hand:true, f:12.5, c:"var(--blue)"}),
      "", "Time management matrix. I: urgent and important (crises). II: important, not urgent (prevention and growth). III: urgent, not important (interruptions). IV: neither (time wasters).");
  },
  delegate(){
    const side = (x, col, title, lines) => box(x, 30, 166, 128, {stroke:col}) + T(x+83, 20, title, {f:13, w:800, c:col})
      + lines.map((l,i) => T(x+83, 60 + i*28, l, {f: i ? 11.5 : 12, w: i ? 700 : 800, c: i ? "var(--ink)" : col})).join("");
    return figWrap("0 0 360 196", side(4, "var(--red)", "Gofer", ["\"do this, then that\"", "you pick the method", "you check every step", "you own the result"])
      + side(190, "var(--blue)", "Stewardship", ["\"here's the goal\"", "they pick the method", "they report back", "they own the result"])
      + T(180, 186, "trust is the highest form of motivation", {hand:true, f:12.5, c:"var(--muted)"}),
      "", "Gofer delegation: you give instructions, pick the method, check every step and own the result. Stewardship: you give the goal, they pick the method, report back and own the result.");
  },
  bank(){
    const list = (x, col, items) => items.map((s,i) => T(x, 58 + i*26, s, {f:11.5, w:700, c:col})).join("");
    return figWrap("0 0 360 228", T(68, 22, "Deposits", {f:13, w:800, c:"var(--blue)"}) + T(180, 22, "Trust", {f:13, w:800}) + T(298, 22, "Withdrawals", {f:13, w:800, c:"var(--red)"})
      + list(68, "var(--blue)", ["+ kindness","+ honesty","+ keeping promises"]) + list(298, "var(--red)", ["− disrespect","− cutting you off","− broken trust"])
      + box(140, 32, 80, 104, {stroke:"var(--ink)"}) + `<rect x="146" y="70" width="68" height="60" rx="7" fill="var(--blue)" fill-opacity=".35"/>` + T(180, 52, "balance", {f:10.5, w:700, c:"var(--muted)"})
      + T(180, 164, "High balance → easy, instant communication", {f:11.5, w:800, c:"var(--blue)"})
      + T(180, 186, "Overdrawn → you weigh every word", {f:11.5, w:800, c:"var(--red)"})
      + T(180, 216, "every interaction is a deposit or a withdrawal", {hand:true, f:12, c:"var(--muted)"}),
      "", "Emotional Bank Account: deposits (kindness, honesty, keeping promises) build trust, withdrawals (disrespect, cutting you off, broken trust) drain it. High balance = easy communication, overdrawn = tension.");
  },
  winwin(){
    const c = [["Win-Win","me ✓","you ✓","var(--blue)",true],["Win-Lose","me ✓","you ✗","var(--orange)"],["Lose-Win","me ✗","you ✓","var(--orange)"],
               ["Lose-Lose","me ✗","you ✗","var(--red)"],["Win","me ✓","you: don't care","var(--muted)"],["Win-Win or","No Deal","both ✓ or walk","var(--blue)",true]];
    return figWrap("0 0 360 236", c.map(([t,a,b,col,good],k) => { const x = 2 + (k%3)*120, y = 6 + Math.floor(k/3)*102;
        return box(x, y, 116, 92, {stroke:col, sw: good ? 3 : 2, fill: k === 0 ? "var(--blue)" : "var(--paper)"})
          + T(x+58, y+28, t, {f:12.5, w:800, c: k === 0 ? "#fff" : col}) + T(x+58, y+52, a, {f: k === 5 ? 12.5 : 12, w:800, c: k === 0 ? "#fff" : k === 5 ? col : "var(--ink)"})
          + T(x+58, y+74, b, {f:11, w:700, c: k === 0 ? "#fff" : "var(--muted)"}); }).join("")
      + T(180, 228, "in life, think win-win. games are win-lose.", {hand:true, f:12.5, c:"var(--muted)"}),
      "", "Six paradigms: Win-Win (both win), Win-Lose, Lose-Win, Lose-Lose, Win (only my win matters), and Win-Win or No Deal (both win or we walk away).");
  },
};


return FIG;
})();
