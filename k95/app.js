// Isha Mimani, k95-style edition. Person/career from ../data.js, work from portfolio.js.
(() => {
  const D = window.PORTFOLIO, W = window.WORK;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const photo = (id, n) => `../assets/brand/${id}-${n}.jpg`;
  const logo = (f) => `../assets/logos/${f}`;
  const file = (f) => `../assets/collateral/${f}`;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const social = W.find((s) => s.id === "social").brands;

  document.querySelectorAll(".year").forEach((n) => (n.textContent = new Date().getFullYear()));
  $("#summary").textContent = D.person.summary;

  /* ---------- the globe: social posts and brand collateral tiled over a turning sphere ---------- */
  const stage = $("#stage"), globe = $("#globe"), home = $("#home"), tip = $("#tip");
  const HOME_SKIP = ["sobisco", "anytyme", "sisplay"]; // kept in the work grid, left out of the globe
  const branding = W.find((s) => s.id === "branding");
  // collateral that still reads when cropped to a full tile (no white-ground pieces)
  const HOME_FILES = ["hamoni-tote", "dearself-outer-box", "painkiller-coaster", "hamoni-takeaway-bag", "savage-not-sorry", "dearself-pouch", "painkiller-menu", "hamoni-pizza-box", "dearself-logo", "dearself-card-set", "dearself-cards"];
  const posts = [], extras = [];
  social.filter((b) => !HOME_SKIP.includes(b.id)).forEach((b) => {
    b.photos.forEach((_, n) => posts.push({ src: photo(b.id, n), b, sec: W[0] }));
  });
  HOME_FILES.forEach((name) => {
    const b = branding.brands.find((x) => (x.files || []).some((f) => f[0].startsWith(name + ".")));
    if (b) extras.push({ src: file(b.files.find((f) => f[0].startsWith(name + "."))[0]), b, sec: branding, doc: true });
  });
  // spread the collateral evenly between the posts
  const items = [], step = Math.round(posts.length / Math.max(1, extras.length));
  posts.forEach((p, i) => { items.push(p); if (extras.length && (i + 1) % step === 0) items.push(extras.shift()); });
  items.push(...extras);

  // bands of latitude; each band holds tiles in proportion to its circumference
  const BANDS = [-64, -42, -21, 0, 21, 42, 64], PER_EQ = 14;
  const slots = [];
  BANDS.forEach((lat, bi) => {
    const n = Math.max(5, Math.round(PER_EQ * Math.cos((lat * Math.PI) / 180)));
    for (let i = 0; i < n; i++) slots.push({ lat, lon: (360 / n) * i + bi * 11, n });
  });
  const tiles = slots.map((s, k) => {
    const it = items[k % items.length];
    const t = document.createElement("button");
    t.type = "button"; t.className = "tile";
    if (it.doc) t.style.background = it.b.logoBg || "#000"; // cut-outs sit on the brand colour, never white
    t.setAttribute("aria-label", `${it.b.name}: look closer`);
    t.innerHTML = `<img src="${it.src}" alt="" draggable="false" loading="${k < 30 ? "eager" : "lazy"}">`;
    t.addEventListener("pointerenter", () => { tip.textContent = `${it.b.name} · ${it.b.cat}`; tip.classList.add("show"); });
    t.addEventListener("pointerleave", () => tip.classList.remove("show"));
    t._it = it;
    // keyboard only: a mouse or touch press is resolved on pointerup, because the globe keeps turning under the pointer
    t.addEventListener("click", (e) => { if (e.detail === 0) focusOn(t, it); });
    globe.appendChild(t);
    return { node: t, ...s };
  });

  let R = 300;
  function layout() {
    const w = stage.clientWidth, h = stage.clientHeight;
    R = Math.round(clamp(Math.min(w * 0.3, h * 0.36), 140, 360));
    const bandH = R * ((21 * Math.PI) / 180) * 0.9;
    tiles.forEach((t) => {
      const tw = ((2 * Math.PI * R * Math.cos((t.lat * Math.PI) / 180)) / t.n) * 0.9;
      t.node.style.width = `${tw}px`; t.node.style.height = `${bandH}px`;
      t.node.style.margin = `${-bandH / 2}px 0 0 ${-tw / 2}px`;
      t.node.style.transform = `rotateY(${t.lon}deg) rotateX(${t.lat}deg) translateZ(${R}px)`;
    });
  }

  // slow spin that follows the cursor: right of centre turns it right, left turns it left, faster towards the edge; drag still works
  let spin = 0, tilt = -12, vx = 0.012, vy = 0, drag = null, dragged = false, focused = null, leanX = 0, leanY = 0;
  stage.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const r = stage.getBoundingClientRect();
    leanX = clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1);
    leanY = clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1);
  });
  stage.addEventListener("pointerleave", () => { leanX = 0; leanY = 0; });
  stage.addEventListener("pointerdown", (e) => {
    if (focused || e.target.closest("a, .focus")) return;
    drag = { x: e.clientX, y: e.clientY, tile: e.target.closest(".tile") }; dragged = false;
  });
  addEventListener("pointermove", (e) => {
    tip.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 16}px)`;
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) dragged = true;
    vx = dx * 0.006; vy = -dy * 0.006;
    spin += dx * 0.25; tilt = clamp(tilt - dy * 0.2, -40, 40);
    drag.x = e.clientX; drag.y = e.clientY;
  }, { passive: true });
  addEventListener("pointerup", () => {
    if (drag && !dragged && drag.tile) focusOn(drag.tile, drag.tile._it);
    drag = null; dragged = false;
  });
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(64, now - last); last = now;
    if (home.getBoundingClientRect().bottom > 0 && !focused) {
      if (!drag) {
        const want = reduce ? 0 : Math.abs(leanX) < 0.12 ? 0.012 : 0.012 * Math.sign(leanX) + leanX * 0.07;
        vx += (want - vx) * 0.04; vy *= 0.94;
        spin += vx * dt; tilt = clamp(tilt + vy * dt, -40, 40);
        tilt += (-12 + leanY * 16 - tilt) * 0.03;
      }
      globe.style.transform = `rotateX(${tilt}deg) rotateY(${spin}deg)`;
    }
    requestAnimationFrame(frame);
  }
  addEventListener("resize", layout);
  layout();
  requestAnimationFrame(frame);

  // click a tile: the globe pushes in and the picture comes forward, with a pill to open the work
  const focus = $("#focus"), focusImg = $("#focusImg");
  function focusOn(t, it) {
    focused = it;
    tip.classList.remove("show");
    const r = t.getBoundingClientRect();
    focusImg.src = it.src;
    $("#focusName").textContent = it.b.name;
    focus.hidden = false;
    const box = focusImg.getBoundingClientRect();
    const dx = r.left + r.width / 2 - (box.left + box.width / 2), dy = r.top + r.height / 2 - (box.top + box.height / 2);
    focusImg.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${r.width / box.width})` }, { transform: "none" }], { duration: reduce ? 0 : 650, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" });
    stage.classList.add("is-focused");
  }
  function unfocus() {
    if (!focused) return;
    focused = null; focus.hidden = true; stage.classList.remove("is-focused");
  }
  $("#focusClose").addEventListener("click", unfocus);
  $("#focusOpen").addEventListener("click", () => { const it = focused; unfocus(); openCase(it.b, it.sec, it.doc); });
  focus.addEventListener("click", (e) => { if (e.target === focus) unfocus(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") unfocus(); });

  const header = $("#header");
  const onScroll = () => header.classList.toggle("past-home", home.getBoundingClientRect().bottom < 120);
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("load", onScroll);
  onScroll();

  /* ---------- the work sections: numbered rows ---------- */
  const igURL = (h) => `https://www.instagram.com/${h}/`;
  const igLinks = (b, cls) => (b.handles || []).length
    ? `<p class="${cls}">${b.handles.map((h) => `<a class="link" href="${igURL(h)}" target="_blank" rel="noopener">@${esc(h)}</a>`).join(" ")}</p>`
    : "";

  // "338K Views · Messika", or whichever half is known
  const caption = ([views, name] = []) => [views && `${views} Views`, name].filter(Boolean).join(" · ");

  // website brands list their steps as the points
  const ptsHTML = (b) => (b.points ? b.points.map(esc) : b.steps.map(([t, x]) => `<b class="label">${esc(t)}:</b> ${esc(x)}`)).map((p) => `<li>${p}</li>`).join("");

  /* what a brand's pop-up holds: its story, then its collateral folder or its website */
  const bare = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const colsHTML = (a, b) => `<div class="case__cols"><div>${a}</div><div>${b}</div></div>`;

  function siteHTML(b) {
    return `<div class="site__shots">${b.shots.map(([f, cap], n) => `<button class="shot" type="button" data-n="${n}">
        ${n ? "" : `<span class="shot__bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(bare(b.url))}</span></span>`}
        <img src="../assets/web/${f}" alt="${esc(b.name)} website: ${esc(cap)}" width="1440" height="900">
      </button>`).join("")}</div>
      ${colsHTML(`<h3 class="label">The Challenge</h3><p>${esc(b.challenge)}</p>`, `<h3 class="label">The Strategy</h3><p>${esc(b.strategy)}</p>`)}
      <h3 class="label case__sub">How The Website Was Made</h3>
      <ol class="flow">${b.steps.map(([t, x], n) => `<li><span class="flow__n" aria-hidden="true">${n + 1}</span><h4 class="label">${esc(t)}</h4><p>${esc(x)}</p></li>`).join("")}</ol>`;
  }

  const eventsHTML = (b) => `<div class="case__events" id="caseEvents">
      <div class="events__head"><h3 class="label">Events Managed</h3><p>${esc(b.eventsText)}</p></div>
      <ul class="events">${b.events.map(([name, when, text]) => `<li><h4 class="label">${esc(name)}</h4><p class="events__when">${esc(when)}</p><p>${esc(text)}</p></li>`).join("")}</ul>
    </div>`;

  function folderHTML(b) {
    const sheets = b.files.length > 5 ? [0, 4, 1, 5] : [0, 1, 2, 3];
    const groups = [...new Set(b.files.map((f) => f[2]))];
    return `<div class="case__files">
      <button class="folder${b.cutouts ? " folder--cutouts" : ""}" type="button" aria-expanded="false" aria-controls="caseFiles">
        <span class="folder__art" aria-hidden="true">
          <span class="folder__back"></span>
          ${sheets.map((n, k) => `<span class="folder__sheet" style="--k:${k}"><img src="${file(b.files[n][0])}" alt=""></span>`).join("")}
          <span class="folder__front"><span class="h3">${esc(b.name)}</span><span>${b.files.length} Files</span></span>
        </span>
        <span class="folder__text">
          <span class="label">Brand Collateral Folder</span>
          <span>${esc(b.files.map((f) => f[1].replace(",", "")).join(", "))}.</span>
          <span class="btn">Open The Folder</span>
        </span>
      </button>
      <div id="caseFiles" hidden>${groups.map((g) => `${g ? `<h3 class="label">${esc(g)}</h3>` : ""}<ul>${b.files.map((f, n) => f[2] !== g ? "" : `<li><button type="button" data-n="${n}"><img src="${file(f[0])}" alt=""><span>${esc(f[1])}</span></button></li>`).join("")}</ul>`).join("")}</div>
    </div>`;
  }

  /* numbered rows, after the "How We Work" list on the Dark Portfolio reference: picture one side, 01. and the story the other */
  const pad2 = (n) => String(n + 1).padStart(2, "0");
  function mediaHTML(b, sec) {
    if (b.shots) {
      return `<span class="row__site"><span class="shot__bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(bare(b.url))}</span></span>
        <img src="../assets/web/${b.shots[0][0]}" alt="" loading="lazy"></span>`;
    }
    const lg = [].concat(b.logo || [])[0];
    const logoChip = lg ? `<span class="row__logo" style="--logo-bg:${b.logoBg || "#fff"}"><img src="${logo(lg)}" alt=""></span>` : "";
    if (sec.id === "social") {
      // every post with its views, in a strip that slides sideways as the page scrolls
      return `<span class="row__track">${b.photos.map((p, n) => `<span class="row__post"><img src="${photo(b.id, n)}" alt="" loading="lazy">${p[0] ? `<span class="row__views"><span><b>${esc(p[0])}</b> Views</span>${p[1] ? `<i>${esc(p[1])}</i>` : ""}</span>` : ""}</span>`).join("")}</span>${logoChip}`;
    }
    const pics = b.files ? b.files.slice(0, 3).map((f) => file(f[0])) : b.photos.slice(0, 3).map((_, n) => photo(b.id, n));
    const order = pics.length === 3 ? [pics[1], pics[0], pics[2]] : pics; // the first picture sits in the middle, on top
    const ks = pics.length === 3 ? [-1, 0, 1] : pics.length === 2 ? [-0.5, 0.5] : [0];
    return `${order.map((src, i) => `<img class="row__pic${b.files ? " row__pic--doc" : ""}" style="--k:${ks[i]}" src="${src}" alt="" loading="lazy">`).join("")}
      ${logoChip}`;
  }
  function rowHTML(b, si, bi, sec) {
    const story = b.text || b.challenge;
    const more = b.events ? "Events Managed" : b.files ? "Collateral Folder" : b.shots ? "Website And Strategy" : "";
    return `<article class="row" data-sec="${si}" data-b="${bi}">
      <button class="row__media${b.shots ? " row__media--web" : ""}" type="button" style="--panel:${b.files ? b.logoBg || "var(--deep)" : "var(--deep)"}" aria-label="${esc(b.name)}: open the work">${mediaHTML(b, sec)}</button>
      <div class="row__text">
        <p class="row__n" aria-hidden="true">${pad2(bi)}.</p>
        <h3 class="row__name h3">${esc(b.name)}</h3>
        <p class="row__cat label">${esc(b.cat)}</p>
        <p class="row__story">${esc(story)}</p>
        <div class="row__acts">
          <button class="btn row__open" type="button">See The Work →</button>
          ${b.events ? `<button class="link row__more" type="button">${more} →</button>` : ""}
          ${igLinks(b, "row__ig")}
          ${b.url ? `<a class="link row__ig" href="${esc(b.url)}" target="_blank" rel="noopener">${esc(bare(b.url))} ↗</a>` : ""}
        </div>
      </div>
    </article>`;
  }

  const host = $("#sections");
  W.forEach((sec, si) => {
    const el = document.createElement("section");
    el.className = "sec sec--" + sec.id + (si % 2 ? " light" : "");
    el.id = sec.id;
    el.setAttribute("aria-labelledby", sec.id + "-title");
    const head = `<div class="sec__head">
        <h2 class="title" id="${sec.id}-title">${esc(sec.title)}</h2>
        <p class="lead">${esc(sec.intro)}</p>
      </div>
      <ul class="sec__services" aria-label="Services">${sec.services.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
    const body = `<div class="rows">${sec.brands.map((b, bi) => rowHTML(b, si, bi, sec)).join("")}</div>`;
    el.innerHTML = head + body;
    host.appendChild(el);
  });

  // the social strips follow the page: as a row passes up the screen its posts slide from the first to the last
  const tracks = [...host.querySelectorAll(".row__track")];
  let trackTick = 0;
  const moveTracks = () => {
    trackTick = 0;
    tracks.forEach((t) => {
      const box = t.parentElement.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) return;
      const p = clamp((innerHeight - box.top) / (innerHeight + box.height), 0, 1);
      t.style.transform = `translateX(${-p * Math.max(0, t.scrollWidth - box.width)}px)`;
    });
  };
  const queueTracks = () => { if (!trackTick) trackTick = requestAnimationFrame(moveTracks); };
  addEventListener("scroll", queueTracks, { passive: true });
  addEventListener("resize", queueTracks);
  addEventListener("load", queueTracks);
  queueTracks();

  host.querySelectorAll(".row").forEach((r) => {
    const sec = W[+r.dataset.sec], b = sec.brands[+r.dataset.b];
    r.querySelector(".row__media").addEventListener("click", () => openCase(b, sec));
    r.querySelector(".row__open").addEventListener("click", () => openCase(b, sec));
    r.querySelector(".row__more")?.addEventListener("click", () => openCase(b, sec, true));
  });

  /* ---------- about + career ---------- */
  $("#stats").innerHTML = (window.STATS || D.stats).map((s) => `<div><dt>${esc(s.value)}</dt><dd>${esc(s.label)}</dd>${s.note ? `<p class="stats__note">${esc(s.note)}</p>` : ""}</div>`).join("");
  const list = $("#teamList"), detail = $("#teamDetail");
  D.experience.forEach((x, i) => {
    const li = document.createElement("li"), b = document.createElement("button");
    b.type = "button"; b.setAttribute("role", "tab"); b.id = "role-" + i;
    b.textContent = x.company.split(" (")[0];
    b.addEventListener("click", () => select(i));
    b.addEventListener("pointerenter", () => select(i));
    b.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      const n = (i + (e.key === "ArrowDown" ? 1 : -1) + D.experience.length) % D.experience.length;
      select(n); $("#role-" + n).focus();
    });
    li.appendChild(b); list.appendChild(li);
  });
  function select(i) {
    const x = D.experience[i];
    list.querySelectorAll("button").forEach((b, k) => { b.setAttribute("aria-selected", String(k === i)); b.tabIndex = k === i ? 0 : -1; });
    detail.setAttribute("aria-labelledby", "role-" + i);
    detail.innerHTML = `<h3 class="tagline">${esc(x.role)}</h3>
      <p class="label">${esc(x.company)}</p><p>${esc(x.period)}, ${esc(x.place)}</p>
      <ul class="pts">${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`;
  }
  select(0);
  $("#education").innerHTML = D.education.map((e) => `<li>${esc(e.school)}<small>${esc(e.detail)} · ${esc(e.period)}</small></li>`).join("");
  $("#skills").innerHTML = D.skills.map((s) => `<li>${esc(s)}</li>`).join("");

  /* ---------- case study ---------- */
  const dlg = $("#case");
  const body = $("#caseBody");
  function openFolder(on) {
    const f = body.querySelector(".folder");
    f.setAttribute("aria-expanded", String(on));
    f.querySelector(".btn").textContent = on ? "Close The Folder" : "Open The Folder";
    $("#caseFiles").hidden = !on;
    if (on) f.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
  }
  // direct = came from the card's own link, so go straight to its folder or events
  function openCase(b, sec, direct) {
    $("#caseMeta").textContent = `${sec.title} · ${b.cat}`;
    $("#caseTitle").textContent = b.name;
    $("#caseTag").textContent = b.tag || "";
    body.innerHTML = b.shots
      ? siteHTML(b)
      : colsHTML(`<p class="lead">${esc(b.text)}</p>`, `<h3 class="label">What I Did</h3><ul class="pts">${ptsHTML(b)}</ul>`) + (b.events ? eventsHTML(b) : "") + (b.files ? folderHTML(b) : "");
    body.onclick = (e) => {
      const folder = e.target.closest(".folder"), t = e.target.closest("[data-n]");
      if (folder) openFolder(folder.getAttribute("aria-expanded") !== "true");
      else if (t) openViewer(b.shots
        ? b.shots.map(([f, cap]) => ["../assets/web/" + f, `${b.name}, ${cap}`])
        : b.files.map((f) => [file(f[0]), `${f[2] || b.name}, ${f[1]}`]), +t.dataset.n);
    };
    const strip = $("#caseStrip");
    strip.hidden = !b.photos;
    strip.innerHTML = (b.photos || []).map((p, n) => `<figure><img src="${photo(b.id, n)}" alt="${esc(b.name)}${p[1] ? ": " + esc(p[1]) : ""}" loading="lazy"><figcaption>${esc(caption(p))}</figcaption></figure>`).join("");
    const links = $("#caseLinks");
    const items = (b.handles || []).map((h) => [igURL(h), `@${h} on Instagram ↗`]);
    if (b.url) items.unshift([b.url, `${bare(b.url)} ↗`]);
    links.innerHTML = items.map(([u, t]) => `<a class="roll" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join("");
    links.querySelectorAll(".roll").forEach(rollify);
    tip.classList.remove("show");
    dlg.showModal();
    dlg.scrollTop = 0;
    if (direct && b.files) openFolder(true);
    if (direct && b.events) $("#caseEvents").scrollIntoView({ block: "start" });
  }
  dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest("[data-close]")) dlg.close(); });

  /* ---------- full-size viewer ---------- */
  const viewer = $("#viewer");
  let set = [], at = 0;
  function showAt(n) {
    at = (n + set.length) % set.length;
    $("#viewerImg").src = set[at][0];
    $("#viewerImg").alt = $("#viewerCap").textContent = set[at][1];
  }
  function openViewer(items, n) {
    set = items;
    viewer.querySelector(".viewer__nav").hidden = items.length < 2;
    showAt(n);
    viewer.showModal();
  }
  viewer.addEventListener("click", (e) => {
    const s = e.target.closest("[data-step]");
    if (s) showAt(at + +s.dataset.step);
    else if (e.target === viewer || e.target.closest("[data-close]")) viewer.close();
  });
  viewer.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") showAt(at + 1);
    if (e.key === "ArrowLeft") showAt(at - 1);
  });

  /* ---------- letter roll ---------- */
  function rollify(a) {
    const text = a.textContent;
    a.setAttribute("aria-label", text);
    a.innerHTML = [...text].map((ch, i) => `<span class="ch" aria-hidden="true" style="--i:${i}" data-c="${esc(ch)}">${esc(ch)}</span>`).join("");
  }
  document.querySelectorAll(".roll").forEach(rollify);
})();
