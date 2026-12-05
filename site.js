/* Medición de clics: se envían a Google Analytics 4 y Meta Pixel solo si están configurados en la página. */
document.addEventListener('click', function (e) {
  var a = e.target.closest ? e.target.closest('a') : null;
  if (!a) return;
  var h = a.getAttribute('href') || '';
  var texto = (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 50);
  try {
    if (h.indexOf('wa.me') > -1) {
      if (window.gtag) {
        gtag('event', 'whatsapp_click', { page_path: location.pathname, link_text: texto });
        gtag('event', 'generate_lead', { method: 'whatsapp', page_path: location.pathname });
      }
      if (window.fbq) { fbq('track', 'Contact'); }
    } else if (h.indexOf('tel:') === 0) {
      if (window.gtag) { gtag('event', 'phone_click', { page_path: location.pathname }); }
      if (window.fbq) { fbq('track', 'Contact'); }
    } else if (h.indexOf('instagram.com') > -1 || h.indexOf('facebook.com') > -1) {
      if (window.gtag) { gtag('event', 'social_click', { link_url: h, page_path: location.pathname }); }
    }
  } catch (err) { /* nunca romper la página por la medición */ }
}, true);
