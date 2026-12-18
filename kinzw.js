/* =====================================================================
   KINZW QUALITY — Welcome screen + interactive contact & checkout panel
   Self-contained script. Edit only the CONFIG block.
   Add ?kz=off to any URL to disable it for testing.
   ===================================================================== */
(() => {
  "use strict";
  if (window.__KZ__) return; window.__KZ__ = true;
  if (location.search.indexOf("kz=off") > -1) return;

  const CONFIG = {
    storeUrl: "https://mrkinzw.github.io/60FPS_Both/",
    cssUrl: "./kinzw.css?v=5",
    brand1: "Kinzw",
    brand2: "Quality",
    tagline: "متجر الجودة · كل شي عندنا بأعلى مستوى",
    welcomeMs: 3000,
    oncePerSession: true,
    whatsapp: "966578028086",
    instagram: "kinzw_",
    tiktok: "2w98",
    product: {
      name: "اشتراك TikTok 60",
      desc: "اكتب اسمك أولًا ثم اختر الباقة لفتح صفحة الدفع وتجهيز رسالتك.",
      tag: "الباقات المتاحة",
      monthLabel: "باقة الشهر",
      monthSub: "دفع شهري",
      monthPrice: "9.99 ريال",
      monthPayUrl: "./checkout.html?plan=month",
      lifetimeLabel: "مدى الحياة",
      lifetimeSub: "مرة واحدة",
      lifetimePrice: "39.99 ريال",
      lifetimePayUrl: "./checkout.html?plan=lifetime"
    },
    status: ["جاري تجهيز المتجر", "نحمّل أفضل جودة", "اللمسات الأخيرة", "أهلاً بك في Kinzw Quality"]
  };

  const $ = (s, r) => (r || document).querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const wa = (msg) => "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg || "السلام عليكم، عندي استفسار");
  const local = "0" + CONFIG.whatsapp.replace(/^966/, "");

  const setFaviconAndTitle = () => {
    document.title = `${CONFIG.brand1} ${CONFIG.brand2}`;
    const svg = encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="M60 6l44 24v60L60 114 16 90V30z" fill="#0c0406" stroke="#ff2a45" stroke-width="6"/><path d="M44 34h11v21l23-21h14L68 58l25 28H78L55 61v25H44z" fill="#ff2a45"/><path d="M30 96h60" stroke="#ffb347" stroke-width="5" stroke-linecap="round"/></svg>`
    );
    let link = $('link[rel~="icon"]');
    if (!link) {
      link = el("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.type = "image/svg+xml";
    link.href = "data:image/svg+xml," + svg;
  };

  if (CONFIG.cssUrl && !$('link[data-kz-css]')) {
    const cssLink = el("link");
    cssLink.rel = "stylesheet";
    cssLink.setAttribute("data-kz-css", "1");
    cssLink.href = CONFIG.cssUrl;
    document.head.appendChild(cssLink);
  }

  if (!$('link[data-kz-font]')) {
    const l = el("link"); l.rel = "stylesheet"; l.setAttribute("data-kz-font", "1");
    l.href = "https://fonts.googleapis.com/css2?family=Cairo:wght@600;800;900&display=swap";
    document.head.appendChild(l);
  }

  const ICON = {
    wa: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l1.6-4.6A9 9 0 1 1 8 19.4L3 21z"/><path fill="#fff" stroke="none" d="M9 8.3c0 3.6 3.1 6.7 6.7 6.7l1.2-1.6-2.1-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2.1L9 8.3z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="#fff" stroke="none"/></svg>',
    tk: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M16.5 3c.3 2.3 1.7 3.9 4 4.1v3.1a7.2 7.2 0 0 1-4-1.3V15a6 6 0 1 1-6-6c.3 0 .7 0 1 .1v3.2a2.9 2.9 0 1 0 2 2.7V3h3z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>'
  };

  const mark = (id) => `
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="kzg1${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6b7e"/><stop offset=".55" stop-color="#ff2a45"/><stop offset="1" stop-color="#8a0015"/></linearGradient>
    <linearGradient id="kzg2${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1c9"/><stop offset="1" stop-color="#ffb347"/></linearGradient>
  </defs>
  <path d="M60 6l44 24v60L60 114 16 90V30z" fill="#0c0406" stroke="url(#kzg1${id})" stroke-width="4" stroke-linejoin="round"/>
  <path d="M60 16l35 19v50L60 104 25 85V35z" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="1.5"/>
  <path d="M44 34h11v21l23-21h14L68 58l25 28H78L55 61v25H44z" fill="url(#kzg1${id})"/>
  <path d="M30 96h60" stroke="url(#kzg2${id})" stroke-width="4" stroke-linecap="round"/>
</svg>`;

  const brandHTML = `<span class="k">${CONFIG.brand1}</span> <span class="q">${CONFIG.brand2}</span>`;

  const cleanLegacyPage = () => {
    document.querySelectorAll("body *").forEach((node) => {
      if (node.closest && node.closest(".kz-root, #kz-welcome")) return;
      if (node.children && node.children.length > 0) return;
      const txt = (node.textContent || "").trim();
      if (txt.includes("PRIVATE FOR Kinzw") || txt.includes("@UP_6")) {
        node.style.display = "none";
      }
    });
  };

  document.addEventListener("pointermove", (e) => {
    const t = e.target.closest && e.target.closest(".kz-card, .kz-btn");
    if (!t) return;
    const r = t.getBoundingClientRect();
    t.style.setProperty("--mx", (e.clientX - r.left) + "px");
    t.style.setProperty("--my", (e.clientY - r.top) + "px");
  }, { passive: true });

  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest(".kz-card, .kz-btn, .kz-fab");
    if (!t) return;
    const r = t.getBoundingClientRect(), s = Math.max(r.width, r.height) / 2;
    const d = el("span", "kz-rip");
    d.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
    t.appendChild(d); setTimeout(() => d.remove(), 650);
  });

  const welcome = () => {
    try { if (CONFIG.oncePerSession && sessionStorage.getItem("kz_w") === "1") return; sessionStorage.setItem("kz_w", "1"); } catch (e) {}
    const w = el("div"); w.id = "kz-welcome"; w.setAttribute("dir", "rtl");
    w.innerHTML = `
      <div class="kz-grid"></div>
      <div class="kz-inner">
        <div class="kz-logo">${mark("w")}</div>
        <h1 class="kz-title">${brandHTML}</h1>
        <p class="kz-sub">${CONFIG.tagline}</p>
        <div class="kz-progress">
          <div class="kz-num"><span id="kz-n">0</span><small>%</small></div>
          <div class="kz-bar"><div class="kz-fill" id="kz-f"></div></div>
          <div class="kz-status" id="kz-s">${CONFIG.status[0]}</div>
        </div>
      </div>`;
    for (let i = 0; i < 18; i++) {
      const b = el("i", "kz-ember"), s = 3 + Math.random() * 5;
      b.style.cssText = `left:${Math.random() * 100}%;width:${s}px;height:${s}px;animation-duration:${4 + Math.random() * 5}s;animation-delay:${Math.random() * 4}s`;
      w.appendChild(b);
    }
    document.body.appendChild(w);
    const prev = document.documentElement.style.overflow; document.documentElement.style.overflow = "hidden";

    const n = $("#kz-n", w), f = $("#kz-f", w), s = $("#kz-s", w), t0 = performance.now();
    let closed = false;
    const close = () => {
      if (closed) return; closed = true;
      w.classList.add("kz-done"); document.documentElement.style.overflow = prev;
      setTimeout(() => w.remove(), 900);
    };
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / CONFIG.welcomeMs);
      const v = Math.round(p * 100);
      n.textContent = v; f.style.width = v + "%";
      s.textContent = CONFIG.status[Math.min(CONFIG.status.length - 1, Math.floor(p * CONFIG.status.length))];
      if (p < 1) requestAnimationFrame(tick); else setTimeout(close, 350);
    };
    requestAnimationFrame(tick);
    setTimeout(close, CONFIG.welcomeMs + 2500);
    w.addEventListener("click", () => { if (parseInt(n.textContent, 10) > 60) close(); });
  };

  const contact = () => {
    if ($(".kz-root")) return;

    const root = el("div", "kz-root");
    root.innerHTML = `
      <button class="kz-fab" type="button" aria-expanded="false" aria-controls="kz-panel">${ICON.chat}<span>تواصل معنا</span></button>
      <div class="kz-panel" id="kz-panel" role="dialog" aria-label="تواصل مع ${CONFIG.brand1} ${CONFIG.brand2}">
        <div class="kz-head">
          ${mark("p")}
          <div><b>${brandHTML}</b><small>نرد عليك بأسرع وقت</small></div>
          <button class="kz-close" type="button" aria-label="إغلاق">×</button>
        </div>
        <div class="kz-product">
          <span class="tag">${CONFIG.product.tag}</span>
          <h4>${CONFIG.product.name}</h4>
          <p>${CONFIG.product.desc}</p>
          <input class="kz-name-input" id="kz-buyer-name" type="text" placeholder="اكتب اسمك هنا قبل الدفع..." autocomplete="name" />
          <div class="kz-plans">
            <a class="kz-btn" id="kz-pay-month" href="${CONFIG.product.monthPayUrl}" target="_blank" rel="noopener">
              <span>${CONFIG.product.monthLabel}</span>
              <small>${CONFIG.product.monthSub}</small>
              <strong>${CONFIG.product.monthPrice}</strong>
            </a>
            <a class="kz-btn kz-year" id="kz-pay-lifetime" href="${CONFIG.product.lifetimePayUrl}" target="_blank" rel="noopener">
              <span>${CONFIG.product.lifetimeLabel}</span>
              <small>${CONFIG.product.lifetimeSub}</small>
              <strong>${CONFIG.product.lifetimePrice}</strong>
            </a>
          </div>
          <div class="kz-note" id="kz-order-note"></div>
          <a class="kz-send-wa" id="kz-send-wa" href="${wa()}" target="_blank" rel="noopener">إرسال الاسم وتأكيد الطلب على واتساب</a>
        </div>
        <a class="kz-card wa" href="${wa()}" target="_blank" rel="noopener">
          <span class="kz-ico">${ICON.wa}</span>
          <span class="tx"><b>واتساب</b><small>${local}</small></span><span class="go">‹</span>
        </a>
        <a class="kz-card ig" href="https://instagram.com/${CONFIG.instagram}" target="_blank" rel="noopener">
          <span class="kz-ico">${ICON.ig}</span>
          <span class="tx"><b>انستقرام</b><small>@${CONFIG.instagram}</small></span><span class="go">‹</span>
        </a>
        <a class="kz-card tk" href="https://www.tiktok.com/@${CONFIG.tiktok}" target="_blank" rel="noopener">
          <span class="kz-ico">${ICON.tk}</span>
          <span class="tx"><b>تيك توك</b><small>@${CONFIG.tiktok}</small></span><span class="go">‹</span>
        </a>
      </div>`;
    document.body.appendChild(root);

    const fab = $(".kz-fab", root);
    const panel = $(".kz-panel", root);
    const nameInput = $("#kz-buyer-name", root);
    const noteEl = $("#kz-order-note", root);
    const sendWaBtn = $("#kz-send-wa", root);
    let lastPlan = { key: "month", label: CONFIG.product.monthLabel, price: CONFIG.product.monthPrice, url: CONFIG.product.monthPayUrl };

    const buildTargetUrl = (baseUrl, buyer) =>
      `${baseUrl}&name=${encodeURIComponent(buyer)}`;

    const buildMessage = (plan) => {
      const buyer = (nameInput.value || "").trim() || "غير مكتوب";
      return `طلب جديد - Kinzw Quality\nالاسم: ${buyer}\nالباقة: ${plan.label} (${plan.price})\nصفحة الدفع: ${CONFIG.storeUrl}checkout.html?plan=${plan.key}&name=${encodeURIComponent(buyer)}`;
    };

    const syncWaLink = () => {
      sendWaBtn.href = wa(buildMessage(lastPlan));
    };

    const handlePlanClick = (e, plan) => {
      const buyer = (nameInput.value || "").trim();
      if (!buyer) {
        e.preventDefault();
        nameInput.focus();
        noteEl.textContent = "اكتب اسمك أولًا ثم اضغط على الباقة للمتابعة للدفع.";
        return;
      }
      lastPlan = plan;
      e.currentTarget.href = buildTargetUrl(plan.url, buyer);
      const msg = buildMessage(plan);
      syncWaLink();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg).catch(() => {});
      }
      noteEl.textContent = "تم تجهيز اسمك لصفحة الدفع؛ أكمل الدفع ثم أرسل التأكيد على واتساب.";
    };

    $("#kz-pay-month", root).addEventListener("click", (e) => {
      handlePlanClick(e, { key: "month", label: CONFIG.product.monthLabel, price: CONFIG.product.monthPrice, url: CONFIG.product.monthPayUrl });
    });

    $("#kz-pay-lifetime", root).addEventListener("click", (e) => {
      handlePlanClick(e, { key: "lifetime", label: CONFIG.product.lifetimeLabel, price: CONFIG.product.lifetimePrice, url: CONFIG.product.lifetimePayUrl });
    });

    nameInput.addEventListener("input", syncWaLink);
    syncWaLink();

    const set = (on) => { panel.classList.toggle("on", on); fab.setAttribute("aria-expanded", String(on)); };
    fab.addEventListener("click", () => set(!panel.classList.contains("on")));
    $(".kz-close", root).addEventListener("click", () => set(false));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
    document.addEventListener("click", (e) => { if (!root.contains(e.target)) set(false); });
  };

  const init = () => {
    setFaviconAndTitle();
    cleanLegacyPage();
    try { welcome(); } catch (e) { console.warn("Kinzw welcome:", e); }
    try { contact(); } catch (e) { console.warn("Kinzw contact:", e); }
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init, { once: true }) : init();
})();