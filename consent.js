(function () {
  var GTM_ID = 'GTM-WMHPFLQL';
  // Leave empty when GA4 tag is configured inside GTM (recommended to avoid double counting).
  // Or paste 'G-XXXXXXXXXX' here to load GA4 directly after consent.
  var GA_MEASUREMENT_ID = '';
  var STORAGE_KEY = 'dranikbank_cookie_consent_v1';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  // 1. GA4 Consent Mode v2 defaults MUST fire before GTM / GA4 load
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    wait_for_update: 500
  });
  gtag('js', new Date());

  // 2. Load Google Tag Manager (GTM-WMHPFLQL)
  if (GTM_ID && !window.__dbGtmLoaded) {
    window.__dbGtmLoaded = true;
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var gs = document.createElement('script');
    gs.async = true;
    gs.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(GTM_ID);
    document.head.appendChild(gs);
  }

  function loadGA() {
    if (!GA_MEASUREMENT_ID || window.__dbGaLoaded) return;
    window.__dbGaLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_MEASUREMENT_ID);
    document.head.appendChild(s);
    gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });
  }

  function applyConsent(choice) {
    var granted = choice === 'granted';
    gtag('consent', 'update', {
      analytics_storage: granted ? 'granted' : 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.dataLayer.push({
      event: 'consent_update',
      analytics_consent: granted ? 'granted' : 'denied'
    });
    if (granted) loadGA();
  }

  var I18N = {
    en: {
      title: 'Cookies & analytics',
      text: 'We use essential storage to remember your choice and optional Google Analytics (GA4) cookies to understand site traffic. No ads or tracking across other sites.',
      accept: 'Accept analytics',
      reject: 'Only essential',
      policy: 'Cookie Policy'
    },
    ru: {
      title: 'Cookie и аналитика',
      text: 'Мы используем техническое хранилище для сохранения выбора и необязательные cookie Google Analytics (GA4) для статистики посещений. Без рекламы и кросс-сайтового трекинга.',
      accept: 'Принять аналитику',
      reject: 'Только необходимые',
      policy: 'Политика cookie'
    },
    es: {
      title: 'Cookies y analítica',
      text: 'Usamos almacenamiento esencial para recordar tu elección y cookies opcionales de Google Analytics (GA4) para estadísticas. Sin publicidad ni rastreo externo.',
      accept: 'Aceptar analítica',
      reject: 'Solo esenciales',
      policy: 'Política de cookies'
    },
    be: {
      title: 'Cookie і аналітыка',
      text: 'Мы выкарыстоўваем тэхнічнае сховішча для захавання выбару і неабавязковыя cookie Google Analytics (GA4) для статыстыкі. Без рэкламы і трэкінгу.',
      accept: 'Прыняць аналітыку',
      reject: 'Толькі неабходныя',
      policy: 'Палітыка cookie'
    },
    uk: {
      title: 'Cookie та аналітика',
      text: 'Ми використовуємо технічне сховище для збереження вибору та необов’язкові cookie Google Analytics (GA4) для статистики. Без реклами та трекінгу.',
      accept: 'Прийняти аналітику',
      reject: 'Лише необхідні',
      policy: 'Політика cookie'
    }
  };

  function getLang() {
    var l = (document.documentElement.lang || 'en').toLowerCase().slice(0, 2);
    return I18N[l] ? l : 'en';
  }

  function removeBanner() {
    var old = document.getElementById('db-cookie-banner');
    if (old) old.remove();
  }

  function showBanner() {
    removeBanner();
    var t = I18N[getLang()];
    var el = document.createElement('div');
    el.id = 'db-cookie-banner';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', t.title);
    el.style.cssText = [
      'position:fixed', 'left:14px', 'right:14px', 'bottom:14px', 'z-index:9999',
      'max-width:680px', 'margin:0 auto', 'background:#161e24', 'color:#eef2f5',
      'border:1px solid rgba(255,255,255,0.12)', 'border-radius:16px',
      'padding:14px 16px', 'box-shadow:0 12px 32px rgba(0,0,0,0.45)',
      'font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Inter","Segoe UI",Roboto,sans-serif',
      'font-size:13px', 'line-height:1.45'
    ].join(';');

    el.innerHTML =
      '<div style="font-weight:700;margin-bottom:4px;color:#fff;">' + t.title + '</div>' +
      '<div style="color:#8a9ba8;margin-bottom:12px;">' + t.text +
      ' <a href="/cookies.html" style="color:#4ade80;text-decoration:underline;">' + t.policy + '</a>.</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<button type="button" id="db-ck-accept" style="background:#4ade80;color:#071b10;border:none;border-radius:10px;padding:8px 14px;font-weight:600;font-size:13px;cursor:pointer;">' + t.accept + '</button>' +
      '<button type="button" id="db-ck-reject" style="background:#1f2a32;color:#eef2f5;border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:8px 14px;font-weight:600;font-size:13px;cursor:pointer;">' + t.reject + '</button>' +
      '</div>';

    document.body.appendChild(el);
    document.getElementById('db-ck-accept').addEventListener('click', function () {
      try { localStorage.setItem(STORAGE_KEY, 'granted'); } catch (e) {}
      applyConsent('granted');
      removeBanner();
    });
    document.getElementById('db-ck-reject').addEventListener('click', function () {
      try { localStorage.setItem(STORAGE_KEY, 'denied'); } catch (e) {}
      applyConsent('denied');
      removeBanner();
    });
  }

  window.dranikbankOpenCookieSettings = showBanner;

  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
  if (saved === 'granted' || saved === 'denied') {
    applyConsent(saved);
  } else if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', showBanner);
  } else {
    showBanner();
  }
})();
