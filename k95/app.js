// Isha Mimani, k95-style edition. Person/career from ../data.js, work from portfolio.js.
(() => {
  const D = window.PORTFOLIO, W = window.WORK;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const post = (id, n) => `../assets/social/${id}-${n}.jpg`;
  const logo = (f) => `../assets/logos/${f}`;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = matchMedia("(hover: hover)").matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const pad = (n) => String(n).padStart(2, "0");
  const social = W.find((s) => s.id === "social").brands;

  document.querySelectorAll(".year").forEach((n) => (n.textContent = new Date().getFullYear()));
  $("#summary").textContent = D.person.summary;
  $("#total").textContent = social.length;

  /* ---------- 3D field of social posts ---------- */
  const stage = $("#stage"), field = $("#field"), home = $("#home"), tip = $("#tip"), dot = $("#dot");
  const tiles = [];
  social.forEach((b, bi) => {
    for (let n = 0; n < Math.min(4, b.posts); n++) {
      const t = document.createElement("button");
      t.type = "button"; t.className = "tile";
      t.setAttribute("aria-label", `${b.name}: open`);
      t.innerHTML = `<img src="${post(b.id, n)}" alt="" draggable="false" loading="${bi < 5 ? "eager" : "lazy"}">`;
      t.addEventListener("click", () => openCase(b, W[0]));
      t.addEventListener("pointerenter", () => { tip.textContent = `${b.name} · ${b.cat}`; tip.classList.add("show"); });
      t.addEventListener("pointerleave", () => tip.classList.remove("show"));
      field.appendChild(t);
      tiles.push({ node: t, brand: bi, k: tiles.length, s: [1, 0.82, 1.18, 0.92][tiles.length % 4] });
    }
  });
  const N = tiles.length;
  let SW = 0, SH = 0, R = 0;
  function layout() {
    SW = stage.clientWidth; SH = stage.clientHeight;
    R = clamp(SW * 0.42, 220, 640);
    const base = clamp(SW * 0.07, 60, 130);
    tiles.forEach((t) => { t.w = base * t.s; t.h = t.w * 1.25; t.node.style.width = t.w + "px"; t.node.style.height = t.h + "px"; });
  }
  let mode = 0, modeTarget = 0, auto = 0, mx = 0, my = 0, tmx = 0, tmy = 0, lastFront = -1;
  const PER = 10, RINGS = Math.ceil(N / PER);
  function positions(t, rot) {
    const j = Math.floor(t.k / PER), i = t.k % PER;
    const a1 = (i / PER) * Math.PI * 2 + j * 0.31 + rot;
    const y1 = (j - (RINGS - 1) / 2) * SH * 0.24;
    const a2 = t.k * 0.55 + rot;
    const y2 = (t.k - (N - 1) / 2) * SH * 0.021;
    const a = a1 + (a2 - a1) * mode;
    const r = R + (R * 0.92 - R) * mode;
    return { x: Math.sin(a) * r, y: y1 + (y2 - y1) * mode, z: Math.cos(a) * r - R * 0.35, a };
  }
  const progress = () => { const r = home.getBoundingClientRect(); return clamp(-r.top / Math.max(1, home.offsetHeight - innerHeight), 0, 1); };
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(64, now - last); last = now;
    if (home.getBoundingClientRect().bottom > 0) {
      const p = progress();
      if (!reduce) auto += dt * 0.00008;
      mode += (modeTarget - mode) * Math.min(1, dt * 0.004);
      mx += (tmx - mx) * 0.06; my += (tmy - my) * 0.06;
      const rot = auto + p * Math.PI * 1.6, push = p * R * 0.9;
      field.style.transform = `translateZ(${push}px) rotateX(${-6 + my * 6}deg) rotateY(${mx * 8}deg)`;
      let front = 0, frontZ = -1e9;
      tiles.forEach((t) => {
        const q = positions(t, rot);
        t.node.style.visibility = q.z + push > 760 ? "hidden" : "visible";
        t.node.style.transform = `translate3d(${q.x - t.w / 2}px, ${q.y - t.h / 2}px, ${q.z}px) rotateY(${Math.sin(q.a) * 22}deg)`;
        if (q.z > frontZ && Math.abs(q.x) < R * 0.6) { frontZ = q.z; front = t.brand; }
      });
      if (front !== lastFront) { lastFront = front; $("#count").textContent = front + 1; }
      $("#hint").style.opacity = p > 0.04 ? 0 : 1;
      $("#line").style.opacity = p > 0.12 ? 0 : 1;
    }
    requestAnimationFrame(frame);
  }
  addEventListener("resize", layout);
  layout();
  requestAnimationFrame(frame);
  stage.addEventListener("pointermove", (e) => { tmx = (e.clientX / innerWidth - 0.5) * 2; tmy = (e.clientY / innerHeight - 0.5) * 2; });
  addEventListener("pointermove", (e) => {
    dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    tip.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 16}px)`;
  }, { passive: true });
  document.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => {
    modeTarget = b.dataset.mode === "spiral" ? 1 : 0;
    document.querySelectorAll("[data-mode]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  }));
  const header = $("#header");
  const onScroll = () => header.classList.toggle("past-home", home.getBoundingClientRect().bottom < 120);
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("load", onScroll);
  onScroll();

  /* ---------- the five sections: sticker cards that tilt, flip and play ---------- */
  const art = (b) => b.logo
    ? `<span class="cover${b.logoPad ? " cover--pad" : ""}" style="--logo-bg:${b.logoBg || "#fff"}">${[].concat(b.logo).map((f) => `<img class="cover__logo" src="${logo(f)}" alt="${esc(b.name)} logo" loading="lazy">`).join("")}</span>`
    : `<span class="cover__type">${esc(b.name)}</span>`;
  const marked = (t) => esc(t).replace(/\*(.+?)\*/g, "<mark>$1</mark>");
  const igURL = (h) => `https://www.instagram.com/${h}/`;
  const igLinks = (b, cls) => (b.handles || []).length
    ? `<p class="${cls}">${b.handles.map((h) => `<a href="${igURL(h)}" target="_blank" rel="noopener">@${esc(h)}</a>`).join(" ")}</p>`
    : "";
  const viewsLabel = (b, n) => (b.views && b.views[n] ? `▶ ${b.views[n]} views` : "");

  function artHTML(b, slides) {
    const s = slides && b.posts
      ? `<div class="slides" aria-hidden="true"><div class="bars">${"<span><i></i></span>".repeat(b.posts)}</div>${Array.from({ length: b.posts }, () => "<img alt=\"\">").join("")}${b.views ? "<span class=\"views\"></span>" : ""}</div>
         <span class="peek" aria-hidden="true">${canHover ? "Hover for reels" : "Reels"}</span>`
      : "";
    return `${art(b)}${s}`;
  }

  function cardHTML(b, si, bi, sec) {
    const n = pad(bi + 1);
    const stamp = b.stamp ? `<span class="stamp">${esc(b.stamp)}</span>` : "";
    const pts = (b.points || []).map((s) => `<li>${esc(s)}</li>`).join("");
    return `<article class="card" data-sec="${si}" data-b="${bi}">
      <div class="card__in">
        <div class="card__face card__front">
          <button class="card__art" type="button" aria-label="${esc(b.name)}: open the work">${artHTML(b, sec.id === "social")}</button>
          ${stamp}
          <div class="card__meta">
            <span class="card__no">${n}</span>
            <div><h3 class="card__name">${esc(b.name)}</h3><p class="card__tag">${esc(b.tag || b.cat)}</p>${igLinks(b, "card__ig")}</div>
          </div>
          <button class="card__flip" type="button" aria-expanded="false">What I did <span aria-hidden="true">↻</span></button>
        </div>
        <div class="card__face card__back" inert>
          <p class="card__cat">${esc(b.cat)}</p>
          <h3 class="card__name">${esc(b.name)}</h3>
          <ul class="card__pts">${pts}</ul>
          <div class="card__acts">
            <button class="card__open" type="button">See the work ↗</button>
            <button class="card__flip" type="button" aria-expanded="true">Flip back <span aria-hidden="true">↺</span></button>
          </div>
        </div>
      </div>
    </article>`;
  }

  // the single pitch gets one wide sticker with the whole story on show
  function featureHTML(b, si, sec) {
    return `<article class="feat" data-sec="${si}" data-b="0">
      <button class="card__art feat__art" type="button" aria-label="${esc(b.name)}: open">${art(b)}</button>
      ${b.stamp ? `<span class="stamp">${esc(b.stamp)}</span>` : ""}
      <div class="feat__body">
        <p class="card__cat">${esc(b.cat)}</p>
        <h3 class="feat__name">${esc(b.name)}</h3>
        <p class="card__tag">${esc(b.tag)}</p>
        ${igLinks(b, "card__ig")}
        <p class="feat__text">${esc(b.text)}</p>
        <ul class="feat__pts">${(b.points || []).map((p, k) => `<li><span>${pad(k + 1)}</span>${esc(p)}</li>`).join("")}</ul>
        <button class="card__open" type="button">See the pitch ↗</button>
      </div>
    </article>`;
  }

  const host = $("#sections");
  W.forEach((sec, si) => {
    const el = document.createElement("section");
    el.className = "sec sec--" + sec.id + (si % 2 ? " light" : "");
    el.id = sec.id;
    el.setAttribute("aria-labelledby", sec.id + "-title");
    const short = { social: "Social", branding: "Branding", web: "Websites", pitch: "Pitches", forward: "Way forward" }[sec.id] || sec.title;
    const head = `<div class="sec__head">
        <p class="sec__num">${sec.num} / 05 · ${esc(short)}</p>
        <h2 class="sec__title" id="${sec.id}-title">${esc(sec.title)}</h2>
        <p class="sec__intro">${marked(sec.intro)}</p>
      </div>
      <div class="band" aria-label="What I did: ${esc(sec.services.join(", "))}"><div class="band__track" aria-hidden="true">${
        Array(4).fill(sec.services.map((s) => `<span>${esc(s)}</span><i>/</i>`).join("")).join("")}</div></div>`;
    const body = sec.id === "pitch"
      ? featureHTML(sec.brands[0], si, sec)
      : `<div class="cards${sec.brands.length === 3 ? " cards--3" : ""}">${sec.brands.map((b, bi) => cardHTML(b, si, bi, sec)).join("")}</div>`;
    el.innerHTML = head + body;
    host.appendChild(el);
  });

  host.querySelectorAll(".feat").forEach((f) => {
    const sec = W[+f.dataset.sec], b = sec.brands[0];
    f.querySelectorAll(".card__art, .card__open").forEach((x) => x.addEventListener("click", () => openCase(b, sec)));
  });
  host.querySelectorAll(".card").forEach((c) => {
    const sec = W[+c.dataset.sec], b = sec.brands[+c.dataset.b];
    const inner = c.querySelector(".card__in"), front = c.querySelector(".card__front"), back = c.querySelector(".card__back");
    const flip = (on) => {
      c.classList.toggle("is-flipped", on);
      front.inert = on; back.inert = !on;
      c.querySelectorAll(".card__flip").forEach((x) => x.setAttribute("aria-expanded", String(on)));
      (on ? back.querySelector(".card__open") : front.querySelector(".card__flip")).focus({ preventScroll: true });
    };
    c.querySelectorAll(".card__flip").forEach((x) => x.addEventListener("click", () => flip(!c.classList.contains("is-flipped"))));
    c.querySelector(".card__art").addEventListener("click", () => openCase(b, sec));
    c.querySelector(".card__open").addEventListener("click", () => openCase(b, sec));
    if (canHover && !reduce) {
      c.addEventListener("pointermove", (e) => {
        const r = inner.getBoundingClientRect();
        inner.style.setProperty("--tx", `${((e.clientY - r.top) / r.height - 0.5) * -4}deg`);
        inner.style.setProperty("--ty", `${((e.clientX - r.left) / r.width - 0.5) * 5}deg`);
      });
      c.addEventListener("pointerleave", () => { inner.style.setProperty("--tx", "0deg"); inner.style.setProperty("--ty", "0deg"); });
    }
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
      imgs.forEach((im, k) => im.classList.toggle("is-on", k === i));
      if (badge) badge.textContent = (i === 0 ? "Top reel · " : "") + viewsLabel(b, i);
      bars.forEach((s, k) => { s.className = k < i ? "done" : ""; });
      void bars[i].offsetWidth; bars[i].className = "run"; bars[i].style.setProperty("--dur", DUR + "ms");
    };
    const play = () => {
      if (timer || c.classList.contains("is-flipped")) return;
      imgs.forEach((im, k) => { if (!im.src) im.src = post(b.id, k); });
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
    detail.innerHTML = `<p class="caps">${pad(i + 1)} / ${pad(D.experience.length)} · ${esc(x.period)} · ${esc(x.place)}</p>
      <h3>${esc(x.role)}</h3><p class="caps">${esc(x.company)}</p>
      <ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`;
  }
  select(0);
  $("#education").innerHTML = D.education.map((e) => `<li>${esc(e.school)}<small>${esc(e.detail)} · ${esc(e.period)}</small></li>`).join("");
  $("#skills").innerHTML = D.skills.map((s) => `<li>${esc(s)}</li>`).join("");

  /* ---------- case study ---------- */
  const dlg = $("#case");
  function openCase(b, sec) {
    $("#caseMeta").textContent = `${sec.num} ${sec.title} · ${b.cat}`;
    $("#caseTitle").textContent = b.name;
    $("#caseBlurb").textContent = b.text;
    $("#caseWork").innerHTML = (b.points || sec.services).map((w) => `<li>${esc(w)}</li>`).join("");
    $("#caseWorkTitle").textContent = b.points ? "What I did" : "Services";
    const strip = $("#caseStrip");
    strip.hidden = !b.posts;
    strip.innerHTML = b.posts ? Array.from({ length: b.posts }, (_, n) => `<figure><img src="${post(b.id, n)}" alt="${esc(b.name)} reel ${n + 1}" loading="lazy">${b.views ? `<figcaption>${esc(viewsLabel(b, n))}</figcaption>` : ""}</figure>`).join("") : "";
    const links = $("#caseLinks");
    const items = (b.handles || []).map((h) => [igURL(h), `@${h} on Instagram ↗`]);
    if (b.url) items.unshift([b.url, `${b.url.replace(/^https?:\/\//, "").replace(/\/$/, "")} ↗`]);
    links.innerHTML = items.map(([u, t]) => `<a class="case__link roll" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join("");
    links.querySelectorAll(".roll").forEach(rollify);
    tip.classList.remove("show");
    dlg.showModal();
  }
  dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest("[data-close]")) dlg.close(); });

  /* ---------- letter roll ---------- */
  function rollify(a) {
    const text = a.textContent;
    a.setAttribute("aria-label", text);
    a.innerHTML = [...text].map((ch, i) => `<span class="ch" aria-hidden="true" style="--i:${i}" data-c="${esc(ch)}">${esc(ch)}</span>`).join("");
  }
  document.querySelectorAll(".roll").forEach(rollify);
})();
