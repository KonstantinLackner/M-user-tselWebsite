{
  const S = window.SITE;
  const R = S.riddles;
  const N = R.length;
  const KEY = "maeuseraetsel-progress";
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  // ---------- progress ----------
  let solved = 0;
  try { solved = Math.min(N, Math.max(0, parseInt(localStorage.getItem(KEY), 10) || 0)); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, String(solved)); } catch (e) {} };
  let active = Math.min(solved, N - 1);
  if (solved === N) active = N;          // N = finale view
  let justSolved = false;

  // ---------- answer matching ----------
  const ARTICLES = /^(a|an|the|my|your|der|die|das|ein|eine|einen|mein|meine)\s+/;
  const norm = s => String(s).toLowerCase()
    .replace(/ß/g, "ss").normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim()
    .replace(ARTICLES, "").replace(/\s+/g, "");
  const words = s => String(s).toLowerCase().replace(/ß/g, "ss").normalize("NFD")
    .replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]+/g, " ").trim().split(/\s+/);
  function isCorrect(input, answers) {
    const n = norm(input);
    if (!n) return false;
    return answers.some(a => {
      const an = norm(a);
      if (n === an) return true;
      // also accept the answer inside a short sentence, e.g. "it's a cheese"
      const w = words(input), aw = words(a).join(" ");
      return w.length <= 6 && (" " + w.join(" ") + " ").includes(" " + aw + " ");
    });
  }

  // ---------- static bits ----------
  document.title = S.title;
  $("site-title").textContent = S.title;
  $("tagline").textContent = S.tagline;

  const cheeseSVG = got => `<svg class="cheese${got ? " got" : ""}" viewBox="0 0 26 22" aria-hidden="true">
    <path class="body" d="M2 19 L2 10 L22 3 L24 19 Z"/><circle cx="9" cy="14" r="2.2"/><circle cx="17" cy="11" r="1.6"/><circle cx="18" cy="16" r="1.4"/></svg>`;
  const lockSVG = `<svg class="lock" viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="6" width="10" height="7" fill="#8a8a8a" stroke="#111" stroke-width="1.5"/><path d="M4 6V4a3 3 0 0 1 6 0v2" fill="none" stroke="#111" stroke-width="1.5"/></svg>`;
  const burstSVG = color => `<svg viewBox="0 0 200 130" aria-hidden="true"><polygon fill="${color}" stroke="#111" stroke-width="4" stroke-linejoin="round"
    points="100,4 116,34 150,10 146,44 196,40 160,64 192,92 146,88 152,124 114,100 96,126 82,98 42,120 52,86 6,88 40,62 8,34 56,42 52,8 84,32"/></svg>`;
  const pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- render ----------
  function renderTop() {
    $("chapter-list").innerHTML = R.map((_, i) => {
      const state = i < solved ? "solved" : i === solved ? "current" : "locked";
      const label = state === "locked" ? `Riddle ${i + 1}, locked` : state === "solved" ? `Riddle ${i + 1}, solved` : `Riddle ${i + 1}, current`;
      return `<li><button type="button" class="tile ${state}${i === active ? " active" : ""}" data-i="${i}"
        aria-label="${label}" ${state === "locked" ? "disabled" : ""}>${i + 1}${state === "locked" ? lockSVG : ""}</button></li>`;
    }).join("");
  }

  // ---------- crossing out lines (riddles with strikeLines: true) ----------
  const strikeKey = i => "maeuseraetsel-struck-" + i;
  const getStruck = i => { try { return JSON.parse(localStorage.getItem(strikeKey(i))) || []; } catch (e) { return []; } };
  const setStruck = (i, a) => { try { localStorage.setItem(strikeKey(i), JSON.stringify(a)); } catch (e) {} };
  function riddleText(r, i) {
    if (!r.strikeLines) return `<p class="riddle">${esc(r.question)}</p>`;
    const struck = getStruck(i);
    const lines = String(r.question).split("\n").map((l, j) => l.trim()
      ? `<span class="line${struck.includes(j) ? " struck" : ""}" data-line="${j}" role="button" tabindex="0" aria-pressed="${struck.includes(j)}">${esc(l)}</span>`
      : "<br>").join("");
    return `<p class="riddle strikeable">${lines}</p><p class="strike-tip">Tipp: Tippe auf eine Zeile, um sie durchzustreichen.</p>`;
  }
  function toggleLine(el) {
    const j = +el.dataset.line, a = getStruck(active), k = a.indexOf(j);
    if (k < 0) a.push(j); else a.splice(k, 1);
    setStruck(active, a);
    el.classList.toggle("struck", k < 0);
    el.setAttribute("aria-pressed", String(k < 0));
  }

  function riddleView(i) {
    const r = R[i];
    const panel = `<section class="panel">
      <div class="cap">Rätsel ${i + 1} von ${N}</div>
      ${riddleText(r, i)}
      <form class="answer" id="answer-form" autocomplete="off">
        <label class="sr" for="answer" hidden>Your answer</label>
        <input id="answer" name="answer" placeholder="Die KM antwortete..." aria-label="Your answer" autocapitalize="off" spellcheck="false">
        <button class="btn" type="submit">Prüfen</button>
      </form>
      <div class="feedback" id="feedback" role="status" aria-live="polite"></div>
      ${r.hint ? `<div class="row"><button type="button" class="btn yellow" id="hint-btn">Die KM fragte nach einem Tipp...</button></div><div id="hint-box"></div>` : ""}
    </section>`;
    if (i !== 0 || !S.mascotSays) return panel;
    // first riddle: the mouse with the speech bubble stands next to it
    return `<div class="first-riddle">${panel}
      <div class="mascot">
        <div class="bubble">${esc(S.mascotSays)}</div>
        <img src="assets/mascot.png" alt="Die Maus">
      </div>
    </div>`;
  }

  function comicHTML(r, i) {
    return `<figure class="comic" data-src="${esc(r.comic)}" tabindex="0" role="button" aria-label="Enlarge comic ${i + 1}">
      <img src="${esc(r.comic)}" alt="${esc(r.comicAlt || "Comic " + (i + 1))}" loading="lazy">
    </figure>`;
  }

  function revealView(i) {
    const r = R[i];
    const paras = String(r.story).split(/\n\s*\n/).map(p => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("");
    const next = i + 1 < N
      ? (i + 1 === solved ? `<button type="button" class="btn red" data-go="${i + 1}">Nächstes Rätsel →</button>`
                          : `<button type="button" class="btn" data-go="${i + 1}">Nächstes Kapitel →</button>`)
      : `<button type="button" class="btn red" data-go="${N}">Sie machte das Geschenk auf →</button>`;
    const prev = i > 0 ? `<button type="button" class="btn ghost" data-go="${i - 1}">← Back</button>` : "";
    const burst = justSolved
      ? `<div class="burst">${burstSVG(pick(["#ff3b3b", "#2f80ff", "#2bc46b"]))}<span>${esc(r.burst || (S.bursts && S.bursts.length ? S.bursts[i % S.bursts.length] : ""))}</span></div>` : "";
    return `<section class="panel">
      ${burst || `<div class="cap">Chapter ${i + 1} of ${N}</div>`}
      <div class="reveal">
        <div class="story">
          <h2>${esc(r.title)}</h2>
          ${paras}
          <div class="row">${prev}${next}</div>
        </div>
        ${comicHTML(r, i)}
      </div>
    </section>`;
  }

  function finaleView() {
    return `<section class="panel finale">
      <div class="burst">${burstSVG("#ffd23f")}<span>${solved}/${N}</span></div>
      ${S.finaleStory ? `<div class="finale-story">${esc(S.finaleStory)}</div>` : ""}
      <h2>${esc(S.finaleTitle)}</h2>
      ${S.finaleText ? `<p>${esc(S.finaleText)}</p>` : ""}
      ${S.finaleLink ? `<p><a class="btn red finale-link" href="${esc(S.finaleLink)}" target="_blank" rel="noopener">${esc(S.finaleLinkText || S.finaleLink)}</a></p>` : ""}
      <img src="assets/mascot.png" alt="">
      <div class="row" style="justify-content:center">
        <button type="button" class="btn" data-go="0">Nochmal lesen</button>
      </div>
    </section>`;
  }

  function render(focus) {
    renderTop();
    // the intro text only shows on the start page (riddle 1, not yet solved)
    $("tagline").hidden = !(active === 0 && solved === 0);
    const st = $("stage");
    st.innerHTML = active >= N ? finaleView() : active < solved ? revealView(active) : riddleView(active);
    justSolved = false;
    // comics that aren't there yet get a friendly placeholder
    st.querySelectorAll(".comic img").forEach(img => {
      const showMissing = () => {
        const f = img.parentElement;
        f.classList.add("missing"); f.removeAttribute("role"); f.removeAttribute("tabindex");
        f.innerHTML = `<div><b>Comic coming soon</b>Put the image at<br><code>${esc(f.dataset.src)}</code></div>`;
      };
      if (img.complete && img.naturalWidth === 0) showMissing(); else img.addEventListener("error", showMissing);
    });
    const input = $("answer");
    if (input && focus !== false) input.focus({ preventScroll: true });
  }

  function go(i) {
    active = i;
    render();
    $("stage").scrollIntoView({ block: "start" });
  }

  // ---------- events ----------
  document.addEventListener("click", e => {
    const line = e.target.closest(".line[data-line]");
    if (line) return toggleLine(line);
    const tile = e.target.closest(".tile");
    if (tile && !tile.disabled) return go(+tile.dataset.i);
    const g = e.target.closest("[data-go]");
    if (g) return go(+g.dataset.go);
    if (e.target.id === "hint-btn") {
      $("hint-box").innerHTML = `<div class="hint">${esc(R[active].hint)}</div>`;
      e.target.remove();
      return;
    }
    const comic = e.target.closest(".comic:not(.missing)");
    if (comic) openLightbox(comic);
  });
  document.addEventListener("keydown", e => {
    const comic = e.target.closest && e.target.closest(".comic:not(.missing)");
    if (comic && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openLightbox(comic); }
    const line = e.target.closest && e.target.closest(".line[data-line]");
    if (line && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toggleLine(line); }
  });

  document.addEventListener("submit", e => {
    if (e.target.id !== "answer-form") return;
    e.preventDefault();
    const input = $("answer"), fb = $("feedback");
    if (!input.value.trim()) { fb.textContent = "Netter Versuch!"; return; }
    if (isCorrect(input.value, R[active].answers)) {
      solved = Math.max(solved, active + 1);
      save();
      justSolved = true;
      render(false);
      $("stage").scrollIntoView({ block: "start" });
    } else {
      fb.textContent = pick(["\"hihihi,\" kicherte die NKM."]);
      const panel = input.closest(".panel");
      panel.classList.remove("shake"); void panel.offsetWidth; panel.classList.add("shake");
      input.select();
    }
  });

  function openLightbox(fig) {
    const lb = $("lightbox"), img = $("lb-img"), src = fig.querySelector("img");
    img.src = src.src; img.alt = src.alt;
    if (lb.showModal) lb.showModal();
  }
  $("lb-close").addEventListener("click", () => $("lightbox").close());
  $("lightbox").addEventListener("click", e => { if (e.target.id === "lightbox") e.target.close(); });

  $("reset-btn").addEventListener("click", () => { const d = $("confirm"); if (d.showModal) d.showModal(); });
  $("c-no").addEventListener("click", () => $("confirm").close());
  $("c-yes").addEventListener("click", () => {
    solved = 0; active = 0; save();
    R.forEach((_, i) => { try { localStorage.removeItem(strikeKey(i)); } catch (e) {} });
    $("confirm").close();
    render();
  });

  render(false);
}
