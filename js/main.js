/* =========================================================
   Portfolio — interactions & motion (vanilla JS, no deps)
   ========================================================= */
(function () {
  "use strict";

  const S = window.SITE || {};
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = () => window.innerWidth < 810;
  const page = document.body.dataset.page || "";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Icons ---------- */
  const ICON = {
    arrow: '<svg class="arrow" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3.5 10.5l7-7M4.5 3.5h6v6"/></svg>',
    arrowR: '<svg class="arrow arrow--right" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 7h10M8 3l4 4-4 4"/></svg>',
    arrowL: '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 7H2M6 3L2 7l4 4"/></svg>',
    logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/></svg>',
    check: '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="7" cy="7" r="6"/><path d="M4.5 7.2l1.7 1.7 3.4-3.6"/></svg>',
    tabTop: '<svg viewBox="0 0 260 48" preserveAspectRatio="none"><path d="M0 48V0h150c40 0 52 48 110 48z"/></svg>',
    tabBottom: '<svg viewBox="0 0 260 48" preserveAspectRatio="none"><path d="M260 0v48H110C70 48 58 0 0 0z"/></svg>'
  };
  window.ICON = ICON;

  /* =========================================================
     Header / mobile menu / footer (공통 레이아웃 주입)
     ========================================================= */
  const NAV = [
    ["home", "index.html", "Home"],
    ["about", "about.html", "About"],
    ["projects", "projects.html", "Projects"],
    ["article", "article.html", "Article"],
    ["contact", "contact.html", "Contact"]
  ];

  function renderChrome() {
    const active = page === "project" ? "projects" : page;
    const links = NAV.map(([k, href, label]) => `<a href="${href}" class="${k === active ? "is-active" : ""}">${label}</a>`).join("");
    const header = document.createElement("header");
    header.className = "header" + (page === "home" ? " header--fixed" : "");
    header.innerHTML = `
      <div class="container header__inner">
        <a href="index.html" class="logo">${ICON.logo}<span>${esc(S.brand || "Portfolio")}</span></a>
        <nav class="nav" aria-label="Main">${links}</nav>
        <a href="contact.html" class="btn btn--dark" data-roll>Lets talk</a>
        <button class="menu-btn" aria-label="메뉴 열기" aria-expanded="false"><span></span></button>
      </div>`;
    const mm = document.createElement("div");
    mm.className = "mobile-menu";
    mm.innerHTML = `<nav>${NAV.map(([k, href, label], i) => `<a class="m-link" style="transition-delay:${0.05 + i * 0.04}s" href="${href}">${label}</a>`).join("")}</nav>
      <a href="contact.html" class="btn btn--dark btn--block" data-roll data-arrow>Start a project</a>`;
    // header 를 .page 안에 넣어야 섹션(z-index:3)이 고정 헤더를 덮고 지나가는 효과가 납니다.
    const host = $(".page") || document.body;
    const sp = document.createElement("div");
    sp.className = "header-space";
    host.prepend(mm, header, sp);

    const btn = $(".menu-btn", header);
    btn.addEventListener("click", () => {
      const open = document.body.classList.toggle("menu-open");
      btn.setAttribute("aria-expanded", open);
    });
    $$("a", mm).forEach((a) => a.addEventListener("click", () => document.body.classList.remove("menu-open")));

    // Footer
    const social = (S.social || []).map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join("");
    const footer = document.createElement("footer");
    footer.className = "footer";
    footer.innerHTML = `
      <div class="container">
        <div class="footer__top">
          <div class="footer__about">
            <a href="index.html" class="logo">${ICON.logo}<span>${esc(S.brand || "Portfolio")}</span></a>
            <p>${esc(S.footerText || "")}</p>
          </div>
          <div class="footer__col"><h4>Pages</h4><ul>${NAV.map(([, h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}</ul></div>
          <div class="footer__col"><h4>Social</h4><ul>${social}</ul></div>
          <div class="footer__col footer__col--muted"><h4>Contact</h4><ul>
            <li><a href="mailto:${esc(S.email)}" style="color:rgba(255,255,255,.45)">${esc(S.email)}</a></li>
            <li><span>${esc(S.phone)}</span></li><li><span>${esc(S.location)}</span></li></ul></div>
        </div>
        <div class="footer__mark" aria-hidden="true"><span>${esc((S.brand || "Portfolio").toUpperCase())}</span></div>
        <div class="footer__bottom"><span>${esc(S.copyright || "")}</span><span>Designed in Figma</span></div>
      </div>`;
    const space = document.createElement("div");
    space.className = "footer-space";
    document.body.append(space, footer);

    const sizeSpace = () => { space.style.height = footer.offsetHeight + "px"; };
    sizeSpace();
    window.addEventListener("resize", sizeSpace);
    new IntersectionObserver((es) => es.forEach((e) => footer.classList.toggle("is-in", e.isIntersecting)), { threshold: 0.4 }).observe(isMobile() ? footer : space);
  }

  /* =========================================================
     Buttons — text roll
     ========================================================= */
  function initRoll(root = document) {
    $$("[data-roll]", root).forEach((el) => {
      if (el.dataset.rolled) return;
      el.dataset.rolled = 1;
      const t = el.textContent.trim();
      el.innerHTML = `<span class="roll"><span>${esc(t)}</span><span aria-hidden="true">${esc(t)}</span></span>${el.hasAttribute("data-arrow") ? ICON.arrow : ""}`;
    });
  }

  /* =========================================================
     Split text (word by word)
     ========================================================= */
  function initSplit() {
    $$("[data-split]").forEach((el) => {
      let i = 0;
      const walk = (node, target) => {
        node.childNodes.forEach((n) => {
          if (n.nodeType === 3) {
            n.textContent.split(/(\s+)/).forEach((part) => {
              if (!part) return;
              if (/^\s+$/.test(part)) { target.appendChild(document.createTextNode(" ")); return; }
              const w = document.createElement("span");
              w.className = "w";
              w.innerHTML = `<span style="--i:${i++}">${esc(part)}</span>`;
              target.appendChild(w);
            });
          } else if (n.nodeName === "BR") {
            target.appendChild(document.createElement("br"));
          } else if (n.nodeType === 1) {
            const clone = n.cloneNode(false);
            target.appendChild(clone);
            walk(n, clone);
          }
        });
      };
      const frag = document.createElement("div");
      walk(el, frag);
      el.innerHTML = frag.innerHTML;
      el.classList.add("split");
      if (el.getAttribute("aria-label") == null) el.setAttribute("aria-label", el.textContent);
    });
  }

  /* =========================================================
     Reveal on scroll + count up
     ========================================================= */
  function countUp(el) {
    const to = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    if (reduced) { el.textContent = to + suffix; return; }
    const dur = 1600;
    const t0 = performance.now();
    const tick = (now) => {
      const t = clamp((now - t0) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - t, 3))) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  let revealIO;
  function initReveal(root = document) {
    if (!revealIO) {
      revealIO = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          el.classList.add("is-in");
          if (el.dataset.count != null) countUp(el);
          $$("[data-count]", el).forEach(countUp);
          revealIO.unobserve(el);
        });
      }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    }
    $$("[data-reveal], .split:not([data-intro-split]), [data-count], .cta__lines", root).forEach((el) => {
      if (el.closest("[data-reveal]") && el.closest("[data-reveal]") !== el && el.dataset.count != null) return;
      revealIO.observe(el);
    });
  }

  /* =========================================================
     Logo marquee
     ========================================================= */
  function initMarquee() {
    const track = $(".marquee__track");
    if (!track) return;
    const items = (S.clients || []).map((c) => `<span class="marquee__item"><i></i>${esc(c)}</span>`).join("");
    track.innerHTML = `<div class="marquee__group">${items}</div><div class="marquee__group" aria-hidden="true">${items}</div>`;
  }

  /* =========================================================
     FAQ accordion
     ========================================================= */
  function initAccordion() {
    $$(".acc").forEach((acc) => {
      const q = $(".acc__q", acc);
      const a = $(".acc__a", acc);
      q.setAttribute("aria-expanded", "false");
      q.addEventListener("click", () => {
        const open = !acc.classList.contains("is-open");
        acc.classList.toggle("is-open", open);
        q.setAttribute("aria-expanded", open);
        a.style.height = open ? a.scrollHeight + "px" : "0px";
      });
    });
    window.addEventListener("resize", () => $$(".acc.is-open .acc__a").forEach((a) => (a.style.height = a.scrollHeight + "px")));
  }

  /* =========================================================
     Scroll-driven scenes (home)
     ========================================================= */
  const scenes = [];
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const vh = window.innerHeight;
      scenes.forEach((fn) => fn(vh));
    });
  }

  // Hero: sticky + fade/scale while Works section covers it
  function sceneHero() {
    const hero = $(".hero");
    const works = $(".works");
    if (!hero || !works) return;
    scenes.push((vh) => {
      if (isMobile()) { hero.style.opacity = ""; hero.style.transform = ""; return; }
      const p = clamp(1 - works.getBoundingClientRect().top / vh);
      hero.style.opacity = 1 - p * 0.75;
      hero.style.transform = `scale(${1 - p * 0.06})`;
    });
  }

  // Works: stacked sticky cards (enter scale-in, covered cards shrink)
  function sceneWorks() {
    const cards = $$(".work-card");
    if (!cards.length) return;
    scenes.push((vh) => {
      if (isMobile()) { cards.forEach((c) => (c.style.transform = "")); return; }
      const stick = 64;
      const enter = cards.map((c) => clamp((vh - c.getBoundingClientRect().top) / (vh - stick)));
      cards.forEach((c, i) => {
        const e = enter[i];
        const next = enter[i + 1] || 0;
        const s = e < 1 ? lerp(1.03, 1, e) : 1 - next * 0.05;
        c.style.transform = `scale(${s.toFixed(4)})`;
        const info = c.querySelector(".work-card__info");
        if (info) info.style.opacity = (1 - next * 0.25).toFixed(3);
      });
    });
  }

  // Showcase: scattered 3D cards converge into a 3x2 grid
  function sceneShowcase() {
    const sec = $(".showcase");
    if (!sec) return;
    const cards = $$(".showcase__card", sec);
    const w1 = $(".showcase__words .w1", sec);
    const w2 = $(".showcase__words .w2", sec);
    const cap = $(".showcase__caption", sec);
    // 시작 위치: x/y(뷰포트 %), z(px), 회전(deg)
    const START = [
      { x: -34, y: 38, z: 260, rx: 12, ry: 28, rz: -6 },
      { x: -4, y: 58, z: -260, rx: 18, ry: -8, rz: 3 },
      { x: 32, y: -30, z: -520, rx: -10, ry: -32, rz: 8 },
      { x: -44, y: -36, z: -180, rx: -8, ry: 36, rz: -10 },
      { x: 10, y: 62, z: 320, rx: 22, ry: 10, rz: 0 },
      { x: 44, y: 26, z: 120, rx: 8, ry: -38, rz: 10 }
    ];
    scenes.push((vh) => {
      if (isMobile()) {
        cards.forEach((c) => (c.style.transform = ""));
        [w1, w2, cap].forEach((el) => el && (el.style.cssText = ""));
        return;
      }
      const r = sec.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - vh));
      const t = easeInOut(clamp(p / 0.72));
      const k = 1 - t;
      const vw = window.innerWidth;
      cards.forEach((c, i) => {
        const s = START[i % START.length];
        c.style.transform = `translate3d(${(s.x * vw / 100) * k}px, ${(s.y * vh / 100) * k}px, ${s.z * k}px) rotateX(${s.rx * k}deg) rotateY(${s.ry * k}deg) rotateZ(${s.rz * k}deg)`;
      });
      const fade = 1 - clamp((t - 0.55) / 0.3);
      if (w1) { w1.style.opacity = fade; w1.style.transform = `translateX(${-p * 12}vw)`; }
      if (w2) { w2.style.opacity = fade; w2.style.transform = `translateX(${p * 12}vw)`; }
      if (cap) cap.style.opacity = clamp(p / 0.15) * fade;
    });
  }

  // Steps: sticky progress line
  function sceneSteps() {
    const sec = $(".steps");
    if (!sec) return;
    const track = $(".steps__track", sec);
    const fill = $(".steps__fill", sec);
    const steps = $$(".step", sec);
    const imgs = $$(".steps__imgs .media", sec);
    const dots = steps.map(() => {
      const d = document.createElement("span");
      d.className = "steps__dot";
      track.appendChild(d);
      return d;
    });
    let pos = [];
    const measure = () => {
      const tr = track.getBoundingClientRect();
      pos = imgs.map((m) => { const r = m.getBoundingClientRect(); return (r.left + r.width / 2 - tr.left) / tr.width; });
      dots.forEach((d, i) => (d.style.left = pos[i] * 100 + "%"));
    };
    measure();
    window.addEventListener("resize", measure);
    scenes.push((vh) => {
      if (isMobile()) return;
      const r = sec.getBoundingClientRect();
      const p = clamp((-r.top / (r.height - vh)) * 1.12);
      fill.style.width = p * 100 + "%";
      steps.forEach((s, i) => {
        const on = p >= pos[i] - 0.001;
        s.classList.toggle("is-on", on);
        dots[i].classList.toggle("is-on", on);
        imgs[i] && imgs[i].classList.toggle("is-on", on);
      });
    });
  }

  /* =========================================================
     HOME — works cards from data
     ========================================================= */
  function renderWorks() {
    const list = $(".work-list");
    if (!list) return;
    const items = (S.projects || []).filter((p) => p.featured);
    list.innerHTML = items.map((p) => `
      <article class="work-card${p.dark ? " work-card--dark" : ""}">
        <div class="work-card__info">
          <h3 class="work-card__title">${esc(p.title)}</h3>
          <p class="work-card__cat">${esc(p.category)}</p>
          <p class="work-card__desc">${esc(p.summary)}</p>
          <a href="project.html?slug=${encodeURIComponent(p.slug)}" class="link-arrow work-card__link roll-host"><span class="roll"><span>View project</span><span aria-hidden="true">View project</span></span>${ICON.arrow}</a>
        </div>
        <a href="project.html?slug=${encodeURIComponent(p.slug)}" class="media work-card__media" tabindex="-1"><img src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy"></a>
      </article>`).join("");
  }

  /* =========================================================
     PROJECTS page — filter + sort
     ========================================================= */
  function renderProjects() {
    const grid = $(".pj__grid");
    if (!grid) return;
    const all = S.projects || [];
    const cats = ["All projects", ...(S.categories || [])];
    const catWrap = $(".pj__cats-list");
    const count = (c) => (c === "All projects" ? all.length : all.filter((p) => p.category === c).length);
    catWrap.innerHTML = cats.map((c, i) => `<button class="cat${i === 0 ? " is-active" : ""}" data-cat="${esc(c)}"><span class="cat__label">${esc(c)}</span><small>${count(c)}</small></button>`).join("");
    let cat = "All projects";
    let sort = "latest";
    const draw = () => {
      let items = cat === "All projects" ? all.slice() : all.filter((p) => p.category === cat);
      if (sort === "latest") items.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
      if (sort === "oldest") items.sort((a, b) => (a.date || "").localeCompare(b.date || ""));
      if (sort === "az") items.sort((a, b) => a.title.localeCompare(b.title));
      $(".pj__count").textContent = `${items.length} projects`;
      grid.innerHTML = items.map((p, i) => `
        <a class="pcard is-entering" style="--d:${Math.min(i, 8) * 0.05}s" href="project.html?slug=${encodeURIComponent(p.slug)}">
          <div class="media"><img src="${esc(p.thumb || p.cover)}" alt="${esc(p.title)}" loading="lazy"></div>
          <h3>${esc(p.title)}</h3><p>${esc(p.category)}</p>
        </a>`).join("");
    };
    catWrap.addEventListener("click", (e) => {
      const b = e.target.closest(".cat");
      if (!b) return;
      $$(".cat", catWrap).forEach((x) => x.classList.toggle("is-active", x === b));
      cat = b.dataset.cat;
      draw();
    });
    const sortEl = $(".sort");
    $(".sort__btn", sortEl).addEventListener("click", (e) => { e.stopPropagation(); sortEl.classList.toggle("is-open"); });
    document.addEventListener("click", () => sortEl.classList.remove("is-open"));
    $$(".sort__menu button", sortEl).forEach((b) => b.addEventListener("click", () => {
      sort = b.dataset.sort;
      $(".sort__label", sortEl).textContent = b.textContent;
      $$(".sort__menu button", sortEl).forEach((x) => x.classList.toggle("is-active", x === b));
      draw();
    }));
    draw();
  }

  /* =========================================================
     ARTICLE page — tabs + load more
     ========================================================= */
  function renderArticles() {
    const grid = $(".ar-grid");
    if (!grid) return;
    const all = S.articles || [];
    const tabs = $(".tabs");
    tabs.innerHTML = ["전체", ...(S.articleTabs || [])].map((t, i) => `<button class="${i === 0 ? "is-active" : ""}" data-tab="${esc(t)}">${esc(t)}</button>`).join("");
    const PER = 6;
    let tab = "전체";
    let shown = PER;
    const more = $(".load-more");
    const draw = (from = 0) => {
      const items = tab === "전체" ? all : all.filter((a) => a.tag === tab);
      const html = items.slice(0, shown).map((a, i) => `
        <a class="acard pcard${i >= from ? " is-entering" : ""}" style="--d:${Math.max(0, i - from) * 0.06}s" href="${esc(a.link || "#")}">
          <div class="media"><img src="${esc(a.image)}" alt="" loading="lazy"></div>
          <div class="acard__meta"><span>${esc(a.tag)}</span><i></i><span>${esc(a.read)} min read</span></div>
          <h3>${esc(a.title)}</h3>
        </a>`).join("");
      grid.innerHTML = html;
      more.style.display = items.length > shown ? "" : "none";
    };
    tabs.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      $$("button", tabs).forEach((x) => x.classList.toggle("is-active", x === b));
      tab = b.dataset.tab;
      shown = PER;
      draw();
    });
    $(".btn", more).addEventListener("click", () => { const from = shown; shown += PER; draw(from); });
    draw();
  }

  /* =========================================================
     PROJECT detail page
     ========================================================= */
  function renderProject() {
    const root = $(".pd");
    if (!root) return;
    const all = S.projects || [];
    const slug = new URLSearchParams(location.search).get("slug");
    let idx = all.findIndex((p) => p.slug === slug);
    if (idx < 0) idx = 0;
    const p = all[idx];
    if (!p) return;
    document.title = `${p.title} — ${S.brand || "Portfolio"}`;
    const prev = all[(idx - 1 + all.length) % all.length];
    const next = all[(idx + 1) % all.length];
    const info = [["Client", p.client], ["Year", p.year], ["Services", p.services], ["Industry", p.industry], ["Website", p.website]]
      .filter(([, v]) => v).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
    const sec = (t, v) => (v ? `<div class="pd__sec" data-reveal><h3>${t}</h3><p>${esc(v)}</p></div>` : "");
    const gl = (p.gallery || []).length;
    // 3번째 이미지는 가로로 넓게, 마지막 이미지가 한 칸에 혼자 남으면 그것도 넓게
    const lastAlone = (gl + (gl > 2 ? 1 : 0)) % 2 === 1;
    const gal = (p.gallery || []).map((g, i) => `<div class="media${i === 2 || (lastAlone && i === gl - 1) ? " wide" : ""}" data-reveal style="--d:${(i % 2) * 0.08}s"><img src="${esc(g)}" alt="" loading="lazy"></div>`).join("");
    root.innerHTML = `
      <aside class="pd__aside">
        <a href="projects.html" class="back-link">${ICON.arrowL}<span>All Projects</span></a>
        <h1 class="h-2" data-split>${esc(p.title)}</h1>
        <p class="cat-name" data-reveal>${esc(p.category)}</p>
        <dl class="pd__info" data-reveal style="--d:.1s">${info}</dl>
      </aside>
      <div class="pd__main">
        <div class="media pd__cover" data-reveal="scale"><img src="${esc(p.cover)}" alt="${esc(p.title)}"></div>
        ${sec("Overview", p.overview)}${sec("The challenge", p.challenge)}${sec("Approach", p.approach)}
        ${gal ? `<div class="pd__gallery"><h3 data-reveal>Gallery</h3><div class="grid">${gal}</div></div>` : ""}
        <nav class="pd__nav">
          <a href="project.html?slug=${encodeURIComponent(prev.slug)}"><span class="circle">${ICON.arrowL}</span><span><small>Previous</small>${esc(prev.title)}</span></a>
          <a class="next" href="project.html?slug=${encodeURIComponent(next.slug)}"><span><small>Next</small>${esc(next.title)}</span><span class="circle">${ICON.arrowR}</span></a>
        </nav>
      </div>`;
  }

  /* =========================================================
     CONTACT form
     Formspree 등 폼 서비스 주소를 form 의 action 에 넣으면 그 주소로 전송,
     비워두면 메일 앱(mailto)으로 열립니다.
     ========================================================= */
  function initForm() {
    const form = $(".form");
    if (!form) return;
    const msg = $(".form__msg", form);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const action = form.getAttribute("action");
      if (action) {
        try {
          const res = await fetch(action, { method: "POST", body: data, headers: { Accept: "application/json" } });
          msg.textContent = res.ok ? "메시지가 전송되었습니다. 빠르게 회신드릴게요." : "전송에 실패했습니다. 이메일로 연락 부탁드립니다.";
          if (res.ok) form.reset();
        } catch (_) { msg.textContent = "전송에 실패했습니다. 이메일로 연락 부탁드립니다."; }
        return;
      }
      const body = [...data.entries()].map(([k, v]) => `${k}: ${v}`).join("\n");
      location.href = `mailto:${S.email}?subject=${encodeURIComponent("[Portfolio] " + (data.get("name") || "문의"))}&body=${encodeURIComponent(body)}`;
      msg.textContent = "메일 앱이 열립니다.";
    });
  }

  /* =========================================================
     CTA line drawing lengths
     ========================================================= */
  function initDraw() {
    $$(".cta__lines .draw").forEach((el) => {
      const len = el.getTotalLength ? el.getTotalLength() : 1000;
      el.style.setProperty("--len", Math.ceil(len));
    });
  }

  /* =========================================================
     Boot
     ========================================================= */
  renderChrome();
  renderWorks();
  renderProjects();
  renderArticles();
  renderProject();
  initMarquee();
  initRoll();
  initSplit();
  initAccordion();
  initForm();
  initDraw();
  initReveal();

  sceneHero();
  sceneWorks();
  sceneShowcase();
  sceneSteps();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  const start = () => requestAnimationFrame(() => {
    document.body.classList.add("is-loaded");
    $$("[data-intro-split]").forEach((el) => el.classList.add("is-in"));
  });
  if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 800))]).then(start);
  } else start();
})();
