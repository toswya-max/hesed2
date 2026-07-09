/* ================= i18n (RU / EN / RO) ================= */

let currentLang = DEFAULT_LANG;

function detectBrowserLang() {
  const browserLang = (navigator.language || navigator.userLanguage || "").slice(0, 2).toLowerCase();
  return SUPPORTED_LANGS.includes(browserLang) ? browserLang : DEFAULT_LANG;
}

function getInitialLang() {
  const params = new URLSearchParams(location.search);
  const fromUrl = params.get("lang");
  if (fromUrl && SUPPORTED_LANGS.includes(fromUrl)) return fromUrl;

  const saved = localStorage.getItem("siteLang");
  if (saved && SUPPORTED_LANGS.includes(saved)) return saved;

  return detectBrowserLang();
}

function t(key) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS[DEFAULT_LANG];
  return (dict && dict[key]) || (TRANSLATIONS[DEFAULT_LANG] && TRANSLATIONS[DEFAULT_LANG][key]) || key;
}

function applyLanguage(lang) {
  if (!SUPPORTED_LANGS.includes(lang)) lang = DEFAULT_LANG;
  currentLang = lang;
  localStorage.setItem("siteLang", lang);
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    el.innerHTML = t(el.getAttribute("data-i18n-html"));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
  });
  document.querySelectorAll("[data-i18n-alt]").forEach(el => {
    el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => {
    el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
  });

  const titleText = t("meta_title");
  if (titleText) document.title = titleText;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", t("meta_description"));

  document.querySelectorAll(".lang").forEach(btn => {
    btn.classList.toggle("lang--active", btn.getAttribute("data-lang") === lang);
  });

  renderNews();
  renderTeam();
}

function initLanguageSwitcher() {
  document.querySelectorAll(".lang").forEach(btn => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });
}

/* ================= News rendering ================= */

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str == null ? "" : String(str);
  return div.innerHTML;
}

function nl2br(str) {
  return str.replace(/\n/g, "<br>");
}

function formatNewsDate(dateStr) {
  const locales = { ru: "ru-RU", en: "en-US", ro: "ro-RO" };
  const d = new Date(dateStr + "T00:00:00");
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString(locales[currentLang] || "ru-RU", { day: "numeric", month: "long", year: "numeric" });
}

function renderNews() {
  const grid = document.getElementById("newsGrid");
  if (!grid || typeof NEWS_ITEMS === "undefined") return;

  const limitAttr = grid.getAttribute("data-limit");
  const limit = limitAttr ? parseInt(limitAttr, 10) : null;

  const items = [...NEWS_ITEMS].sort((a, b) => new Date(b.date) - new Date(a.date));
  const shown = limit ? items.slice(0, limit) : items;

  if (shown.length === 0) {
    grid.innerHTML = `<p class="news-empty">${escapeHtml(t("news_empty"))}</p>`;
    return;
  }

  grid.innerHTML = shown.map(item => {
    const title = (item.title && (item.title[currentLang] || item.title[DEFAULT_LANG])) || "";
    const excerpt = (item.excerpt && (item.excerpt[currentLang] || item.excerpt[DEFAULT_LANG])) || "";
    const body = (item.body && (item.body[currentLang] || item.body[DEFAULT_LANG])) || "";
    const dateLabel = formatNewsDate(item.date);
    const hasImage = !!item.image;
    const mediaStyle = hasImage ? ` style="background-image:url('${item.image.replace(/"/g, "&quot;")}')"` : "";

    return `
      <article class="news-card" data-id="${escapeHtml(item.id || "")}">
        <div class="news-card__media${hasImage ? "" : " news-card__media--placeholder"}"${mediaStyle}></div>
        <div class="news-card__body">
          <span class="news-card__date">${escapeHtml(dateLabel)}</span>
          <h3>${escapeHtml(title)}</h3>
          <p class="news-card__excerpt">${nl2br(escapeHtml(excerpt))}</p>
          <p class="news-card__full">${nl2br(escapeHtml(body))}</p>
          <button type="button" class="news-card__toggle">${escapeHtml(t("news_readMore"))}</button>
        </div>
      </article>`;
  }).join("");

  grid.querySelectorAll(".news-card__toggle").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".news-card");
      const expanded = card.classList.toggle("is-expanded");
      btn.textContent = expanded ? t("news_collapse") : t("news_readMore");
    });
  });
}

/* ================= Team rendering ================= */

function initials(name) {
  return String(name || "").trim().split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase();
}

function renderTeam() {
  const grid = document.getElementById("teamGrid");
  if (!grid || typeof TEAM_MEMBERS === "undefined") return;

  if (!TEAM_MEMBERS.length) {
    grid.innerHTML = `<p class="team-empty">${escapeHtml(t("team_empty"))}</p>`;
    return;
  }

  grid.innerHTML = TEAM_MEMBERS.map(person => {
    const phoneLine = person.phone
      ? `<div class="team-card__field"><a href="tel:${escapeHtml(person.phone.replace(/[^\d+]/g, ""))}">${escapeHtml(person.phone)}</a></div>`
      : "";
    const emailLine = person.email
      ? `<div class="team-card__field"><a href="mailto:${escapeHtml(person.email)}">${escapeHtml(person.email)}</a></div>`
      : "";
    const roomLine = person.room
      ? `<div class="team-card__field">${escapeHtml(t("team_room_label"))}: ${escapeHtml(person.room)}</div>`
      : "";
    const officeName = person.office ? t(`office${person.office}_name`) : "";
    const officeLine = officeName
      ? `<div class="team-card__field team-card__field--office">${escapeHtml(t("team_office_label"))}: ${escapeHtml(officeName)}</div>`
      : "";

    return `
      <article class="team-card">
        <div class="team-card__avatar">${escapeHtml(initials(person.name))}</div>
        <h3>${escapeHtml(person.name || "")}</h3>
        <span class="team-card__role">${escapeHtml(person.role || "")}</span>
        ${phoneLine}
        ${emailLine}
        ${roomLine}
        ${officeLine}
      </article>`;
  }).join("");
}

/* ================= Rest of the site ================= */

document.addEventListener('DOMContentLoaded', () => {

  currentLang = getInitialLang();
  initLanguageSwitcher();
  applyLanguage(currentLang); // also triggers the first renderNews()

  /* ---------- Mobile menu ---------- */
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');

  function closeMenu(){
    burger.classList.remove('is-open');
    mobileMenu.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }

  burger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('is-open');
    burger.classList.toggle('is-open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  /* ---------- Smooth scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const headerOffset = 90;
          const y = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
    });
  });

  /* ---------- Paid service "order" buttons: prefill the contact form ---------- */
  document.querySelectorAll('[data-service-key]').forEach(btn => {
    btn.addEventListener('click', () => {
      const messageField = document.querySelector('#contactForm [name="message"]');
      if (!messageField) return;
      const label = t(btn.getAttribute('data-service-key'));
      const prefix = t('paid_order_prefill').replace('{service}', label);
      if (!messageField.value.startsWith(prefix)) {
        messageField.value = prefix + messageField.value;
      }
      messageField.focus();
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Active nav link on scroll ---------- */
  const sections = ['about', 'services', 'projects', 'news', 'contacts']
    .map(id => document.getElementById(id))
    .filter(Boolean);
  const navLinks = document.querySelectorAll('.nav__link');

  function setActiveLink(){
    if (!sections.length) return; // страница без секций (например news.html) — не трогаем ссылки
    let currentId = null;
    const scrollPos = window.scrollY + 140;
    sections.forEach(section => {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
    });
  }

  /* ---------- Header shadow + back-to-top on scroll ---------- */
  const header = document.getElementById('header');
  const toTop = document.getElementById('toTop');

  function onScroll(){
    setActiveLink();
    if (window.scrollY > 40) {
      header.style.boxShadow = '0 8px 24px -16px rgba(22,48,79,.35)';
    } else {
      header.style.boxShadow = 'none';
    }
    toTop.classList.toggle('is-visible', window.scrollY > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Contact form ---------- */
  // Вставьте сюда URL вашего развёрнутого Google Apps Script (см. инструкцию в README-form.md).
  // Пока строка пустая, заявки только показывают сообщение на экране и никуда не отправляются.
  const FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbwsjyN5hFZlQddH3AT5jdFPZvEgtT4gd45w1GKO5p3GiqLnL74y7-xSHpYW1SaXaA87RA/exec';

  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  if (form) {
    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const message = form.message.value.trim();

      if (!name || !phone) {
        formNote.textContent = t('form_error_required');
        formNote.classList.remove('is-success');
        return;
      }

      const successMsg = t('form_success').replace('{name}', name).replace('{phone}', phone);

      if (!FORM_ENDPOINT) {
        formNote.textContent = successMsg;
        formNote.classList.add('is-success');
        form.reset();
        return;
      }

      submitBtn.disabled = true;
      formNote.textContent = t('form_sending');
      formNote.classList.remove('is-success');

      try {
        await fetch(FORM_ENDPOINT, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ name, phone, message })
        });

        formNote.textContent = successMsg;
        formNote.classList.add('is-success');
        form.reset();
      } catch (err) {
        formNote.textContent = t('form_error');
        formNote.classList.remove('is-success');
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
