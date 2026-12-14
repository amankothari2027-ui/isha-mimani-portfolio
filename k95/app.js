// Isha Mimani, k95-style edition. Person/career from ../data.js, work from portfolio.js.
(() => {
  const D = window.PORTFOLIO, W = window.WORK;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const photo = (id, n) => `../assets/brand/${id}-${n}.jpg`;
  const logo = (f) => `../assets/logos/${f}`;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = matchMedia("(hover: hover)").matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const social = W.find((s) => s.id === "social").brands;

  document.querySelectorAll(".year").forEach((n) => (n.textContent = new Date().getFullYear()));
  $("#summary").textContent = D.person.summary;

  /* ---------- 3D field of social posts ---------- */
  const stage = $("#stage"), field = $("#field"), home = $("#home"), tip = $("#tip"), title = $("#title");
  const tiles = [];
  social.forEach((b, bi) => {
    for (let n = 0; n < Math.min(3, b.photos.length); n++) {
      const t = document.createElement("button");
      t.type = "button"; t.className = "tile";
      t.setAttribute("aria-label", `${b.name}: open`);
      t.innerHTML = `<img src="${photo(b.id, n)}" alt="" draggable="false" loading="${bi < 5 ? "eager" : "lazy"}">`;
      t.addEventListener("click", () => openCase(b, W[0]));
      t.addEventListener("pointerenter", () => { tip.textContent = `${b.name} · ${b.cat}`; tip.classList.add("show"); });
      t.addEventListener("pointerleave", () => tip.classList.remove("show"));
      field.appendChild(t);
      tiles.push({ node: t, brand: bi, k: tiles.length, s: [1, 0.88, 1.12][tiles.length % 3] });
    }
  });
  const N = tiles.length;
  let SW = 0, SH = 0, R = 0, TW = 0, TH = 0;
  function layout() {
    SW = stage.clientWidth; SH = stage.clientHeight;
    R = clamp(SW * 0.42, 220, 640);
    TW = title.offsetWidth / 2; TH = title.offsetHeight / 2;
    const base = clamp(SW * 0.07, 60, 120);
    tiles.forEach((t) => { t.w = base * t.s; t.h = t.w * 1.25; t.node.style.width = t.w + "px"; t.node.style.height = t.h + "px"; });
  }
  let auto = 0, mx = 0, my = 0, tmx = 0, tmy = 0;
  const PER = 10, RINGS = Math.ceil(N / PER);
  function positions(t, rot) {
    const j = Math.floor(t.k / PER), i = t.k % PER;
    const a = (i / PER) * Math.PI * 2 + j * 0.31 + rot;
    return { x: Math.sin(a) * R, y: (j - (RINGS - 1) / 2) * SH * 0.26, z: Math.cos(a) * R - R * 0.35, a };
  }
  const progress = () => { const r = home.getBoundingClientRect(); return clamp(-r.top / Math.max(1, home.offsetHeight - innerHeight), 0, 1); };
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(64, now - last); last = now;
    if (home.getBoundingClientRect().bottom > 0) {
      const p = progress();
      if (!reduce) auto += dt * 0.00008;
      mx += (tmx - mx) * 0.06; my += (tmy - my) * 0.06;
      const rot = auto + p * Math.PI * 1.6, push = p * R * 0.9;
      field.style.transform = `translateZ(${push}px) rotateX(${-6 + my * 6}deg) rotateY(${mx * 8}deg)`;
      const open = clamp(p / 0.2, 0, 1); // the title leaves as you scroll, then photos may cross the centre
      title.style.opacity = 1 - open;
      tiles.forEach((t) => {
        const q = positions(t, rot), z = q.z + push, zoom = 1100 / Math.max(1, 1100 - z);
        // keep photos clear of the name: fade any that would touch it
        const gap = Math.max(Math.abs(q.x) * zoom - (t.w * zoom) / 2 - TW, Math.abs(q.y) * zoom - (t.h * zoom) / 2 - TH);
        const show = Math.max(open, clamp((gap - 10) / 50, 0, 1));
        t.node.style.visibility = z > 760 || show < 0.02 ? "hidden" : "visible";
        t.node.style.opacity = show;
        t.node.style.transform = `translate3d(${q.x - t.w / 2}px, ${q.y - t.h / 2}px, ${q.z}px) rotateY(${Math.sin(q.a) * 22}deg)`;
      });
    }
    requestAnimationFrame(frame);
  }
  addEventListener("resize", layout);
  layout();
  document.fonts?.ready.then(layout);
  requestAnimationFrame(frame);
  stage.addEventListener("pointermove", (e) => { tmx = (e.clientX / innerWidth - 0.5) * 2; tmy = (e.clientY / innerHeight - 0.5) * 2; });
  addEventListener("pointermove", (e) => {
    tip.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 16}px)`;
  }, { passive: true });
  const header = $("#header");
  const onScroll = () => header.classList.toggle("past-home", home.getBoundingClientRect().bottom < 120);
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("load", onScroll);
  onScroll();

  /* ---------- the four sections: cards that flip and play ---------- */
  const art = (b) => b.logo
    ? `<span class="cover" style="--logo-bg:${b.logoBg || "#fff"};--pad:${b.logoPad || 0}%">${[].concat(b.logo).map((f) => `<img class="cover__logo" src="${logo(f)}" alt="${esc(b.name)} logo" loading="lazy">`).join("")}</span>`
    : `<span class="cover__type">${esc(b.name)}</span>`;
  const igURL = (h) => `https://www.instagram.com/${h}/`;
  const igLinks = (b, cls) => (b.handles || []).length
    ? `<p class="${cls}">${b.handles.map((h) => `<a class="link" href="${igURL(h)}" target="_blank" rel="noopener">@${esc(h)}</a>`).join(" ")}</p>`
    : "";

  // "338K Views · Messika", or whichever half is known
  const caption = ([views, name] = []) => [views && `${views} Views`, name].filter(Boolean).join(" · ");
  function artHTML(b, slides) {
    const s = slides && b.photos
      ? `<div class="slides" aria-hidden="true"><div class="bars">${"<span><i></i></span>".repeat(b.photos.length)}</div>${b.photos.map(() => "<img alt=\"\">").join("")}<span class="views"></span></div>`
      : "";
    return `${art(b)}${s}`;
  }

  // website brands list their steps as the points
  const ptsHTML = (b) => (b.points ? b.points.map(esc) : b.steps.map(([t, x]) => `<b class="label">${esc(t)}:</b> ${esc(x)}`)).map((p) => `<li>${p}</li>`).join("");

  function cardHTML(b, si, bi, sec) {
    return `<article class="card" data-sec="${si}" data-b="${bi}">
      <div class="card__in">
        <div class="card__face card__front">
          <button class="card__art" type="button" aria-label="${esc(b.name)}: open the work">${artHTML(b, sec.id === "social")}</button>
          <h3 class="card__name h3">${esc(b.name)}</h3>
          <div class="card__foot">
            ${igLinks(b, "card__ig")}
            ${b.events ? `<button class="card__more" type="button">Events Managed <span aria-hidden="true">→</span></button>` : b.files ? `<button class="card__more" type="button">Collateral Folder <span aria-hidden="true">→</span></button>` : b.shots ? `<button class="card__more" type="button">Website And Strategy <span aria-hidden="true">→</span></button>` : ""}
            <button class="card__flip" type="button" aria-expanded="false">What I Did <span aria-hidden="true">↻</span></button>
          </div>
        </div>
        <div class="card__face card__back" inert>
          <h3 class="h3">${esc(b.name)}</h3>
          <ul class="card__pts">${ptsHTML(b)}</ul>
          <div class="card__acts">
            <button class="card__open btn" type="button">See The Work</button>
            <button class="card__flip" type="button" aria-expanded="true">Back <span aria-hidden="true">↺</span></button>
          </div>
        </div>
      </div>
    </article>`;
  }

  /* what a brand's pop-up holds: its story, then its collateral folder or its website */
  const bare = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const file = (f) => `../assets/collateral/${f}`;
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
      <div class="events__head"><h3 class="h3">Events Managed</h3><p>${esc(b.eventsText)}</p></div>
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
          <span class="h3">Brand Collateral Folder</span>
          <span>${esc(b.files.map((f) => f[1].replace(",", "")).join(", "))}.</span>
          <span class="btn">Open The Folder</span>
        </span>
      </button>
      <div id="caseFiles" hidden>${groups.map((g) => `${g ? `<h3 class="label">${esc(g)}</h3>` : ""}<ul>${b.files.map((f, n) => f[2] !== g ? "" : `<li><button type="button" data-n="${n}"><img src="${file(f[0])}" alt=""><span>${esc(f[1])}</span></button></li>`).join("")}</ul>`).join("")}</div>
    </div>`;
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
    const body = `<div class="cards${sec.brands.length === 3 ? " cards--3" : ""}">${sec.brands.map((b, bi) => cardHTML(b, si, bi, sec)).join("")}</div>`;
    el.innerHTML = head + body;
    host.appendChild(el);
  });

  host.querySelectorAll(".card").forEach((c) => {
    const sec = W[+c.dataset.sec], b = sec.brands[+c.dataset.b];
    const front = c.querySelector(".card__front"), back = c.querySelector(".card__back");
    const flip = (on) => {
      c.classList.toggle("is-flipped", on);
      front.inert = on; back.inert = !on;
      c.querySelectorAll(".card__flip").forEach((x) => x.setAttribute("aria-expanded", String(on)));
      (on ? back.querySelector(".card__open") : front.querySelector(".card__flip")).focus({ preventScroll: true });
    };
    c.querySelectorAll(".card__flip").forEach((x) => x.addEventListener("click", () => flip(!c.classList.contains("is-flipped"))));
    c.querySelector(".card__art").addEventListener("click", () => openCase(b, sec));
    c.querySelector(".card__open").addEventListener("click", () => openCase(b, sec));
    c.querySelector(".card__more")?.addEventListener("click", () => openCase(b, sec, true));
  });

  /* ---------- hover slideshows (stories-style) on the social logos ---------- */
  const DUR = 1400;
  host.querySelectorAll("#social .card").forEach((c) => {
    const b = social[+c.dataset.b], artEl = c.querySelector(".card__art");
    const imgs = [...c.querySelectorAll(".slides img")], bars = [...c.querySelectorAll(".bars span")], badge = c.querySelector(".views");
    if (!imgs.length) return;
    let timer = 0, i = 0;
    const show = (n) => {
      i = n % imgs.length;
      badge.textContent = caption(b.photos[i]);
      imgs.forEach((im, k) => im.classList.toggle("is-on", k === i));
      bars.forEach((s, k) => { s.className = k < i ? "done" : ""; });
      void bars[i].offsetWidth; bars[i].className = "run"; bars[i].style.setProperty("--dur", DUR + "ms");
    };
    const play = () => {
      if (timer || c.classList.contains("is-flipped")) return;
      imgs.forEach((im, k) => { if (!im.src) im.src = photo(b.id, k); });
      c.classList.add("is-playing");
      show(0);
      timer = setInterval(() => show(i + 1), reduce ? DUR * 2 : DUR);
    };
    const stop = () => { clearInterval(timer); timer = 0; c.classList.remove("is-playing"); bars.forEach((s) => (s.className = "")); };
    if (canHover) {
      artEl.addEventListener("pointerenter", play); artEl.addEventListener("pointerleave", stop);
      artEl.addEventListener("focus", play); artEl.addEventListener("blur", stop);
    } else {
      new IntersectionObserver(([e]) => (e.isIntersecting ? play() : stop()), { threshold: 0.75 }).observe(artEl);
    }
  });

  /* ---------- about + career ---------- */
  $("#stats").innerHTML = D.stats.map((s) => `<div><dt>${esc(s.value)}</dt><dd>${esc(s.label)}</dd></div>`).join("");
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
