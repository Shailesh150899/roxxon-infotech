
// (() => {
//   // Active nav link
//   const current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
//   document.querySelectorAll('[data-nav]').forEach(a => {
//     if ((a.getAttribute('data-nav') || '').toLowerCase() === current) a.classList.add('active');
//   });

//   // WhatsApp link (edit number/message here)
//   const phone = '918090452438'; // +91 8090452438 (no +)
//   const message = encodeURIComponent('Hi Roxxon Infotech! I would like a free consultation.');
//   const wa = `https://wa.me/${8291435866}?text=${CanIHelpyou}`;
//   document.querySelectorAll('[data-whatsapp-link]').forEach(a => a.setAttribute('href', wa));

//   // Image popup modal
//   const modalEl = document.getElementById('imageModal');
//   if (modalEl) {
//     const modal = new bootstrap.Modal(modalEl);
//     const img = document.getElementById('imageModalImg');
//     const title = document.getElementById('imageModalTitle');

//     document.addEventListener('click', (e) => {
//       const t = e.target.closest('[data-popup-image]');
//       if (!t) return;
//       const src = t.getAttribute('data-popup-image');
//       const txt = t.getAttribute('data-popup-title') || 'Preview';
//       if (img) img.src = src;
//       if (title) title.textContent = txt;
//       modal.show();
//     });
//   }

//   // Smooth scroll for same-page anchors
//   document.querySelectorAll('a[href^="#"]').forEach(a => {
//     a.addEventListener('click', (e) => {
//       const href = a.getAttribute('href');
//       if (!href || href.length < 2) return;
//       const target = document.querySelector(href);
//       if (!target) return;
//       e.preventDefault();
//       target.scrollIntoView({ behavior: 'smooth', block: 'start' });
//     });
//   });
// })();
(() => {
  // Active nav link
  const current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('[data-nav]').forEach(a => {
    if ((a.getAttribute('data-nav') || '').toLowerCase() === current) a.classList.add('active');
  });

  // WhatsApp link (edit number/message here)
  const phone = '918291435866'; // ✅ Your number (no +, with country code)
  const message = encodeURIComponent(
    "Hello Roxxon Infotech 👋\n\n" +
    "I am interested in your IT services.\n" +
    "Please share details about:\n" +
    "• Website Development\n" +
    "• Software / Web Application\n" +
    "• UI/UX & Maintenance\n\n" +
    "I would like a free consultation.\n\n" +
    "Thanks!"
  );

  const wa = `https://wa.me/${phone}?text=${message}`;
  document.querySelectorAll('[data-whatsapp-link]').forEach(a => a.setAttribute('href', wa));

  // Image popup modal
  const modalEl = document.getElementById('imageModal');
  if (modalEl) {
    const modal = new bootstrap.Modal(modalEl);
    const img = document.getElementById('imageModalImg');
    const title = document.getElementById('imageModalTitle');

    document.addEventListener('click', (e) => {
      const t = e.target.closest('[data-popup-image]');
      if (!t) return;
      const src = t.getAttribute('data-popup-image');
      const txt = t.getAttribute('data-popup-title') || 'Preview';
      if (img) img.src = src;
      if (title) title.textContent = txt;
      modal.show();
    });
  }

  // Smooth scroll for same-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href.length < 2) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();
