(function () {
  'use strict';

  // 1. Mobile nav & dropdowns
  const mainNav = document.getElementById('mainNav');
  const burgerBtn = document.getElementById('burgerBtn');
  const drops = Array.from(document.querySelectorAll('.nav-drop'));

  if (burgerBtn && mainNav) {
    burgerBtn.addEventListener('click', () => {
      burgerBtn.setAttribute('aria-expanded', String(mainNav.classList.toggle('open')));
    });
  }
  drops.forEach(drop => {
    const btn = drop.querySelector('.nav-drop-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const open = drop.classList.toggle('open');
      drops.forEach(other => { if (other !== drop) other.classList.remove('open'); });
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', e => {
    drops.forEach(d => { if (!d.contains(e.target)) d.classList.remove('open'); });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (mainNav) mainNav.classList.remove('open');
      drops.forEach(d => d.classList.remove('open'));
    }
  });

  // 2. FAQ Accordion (delegated)
  document.addEventListener('click', e => {
    const btn = e.target.closest('.faq-btn');
    if (!btn) return;
    const item = btn.closest('.faq-item');
    if (!item) return;
    btn.setAttribute('aria-expanded', String(item.classList.toggle('open')));
  });

  // 3. Mobile Testimonials Carousel
  const track = document.getElementById('testimonialsTrack');
  const dotsWrap = document.getElementById('carouselDots');
  if (track && dotsWrap) {
    const cards = Array.from(track.querySelectorAll('.quote-card'));
    dotsWrap.innerHTML = cards.map((_, i) =>
      '<button type="button" class="carousel-dot ' + (i === 0 ? 'active' : '') + '" aria-label="Review ' + (i + 1) + '"></button>'
    ).join('');
    const dots = Array.from(dotsWrap.querySelectorAll('.carousel-dot'));
    function scrollToCard(idx) {
      const target = cards[Math.max(0, Math.min(cards.length - 1, idx))];
      if (target) track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: 'smooth' });
    }
    dots.forEach((d, i) => d.addEventListener('click', () => scrollToCard(i)));
    const prev = document.getElementById('carPrev');
    const next = document.getElementById('carNext');
    if (prev) prev.addEventListener('click', () => scrollToCard(Math.round(track.scrollLeft / (cards[0].offsetWidth + 14)) - 1));
    if (next) next.addEventListener('click', () => scrollToCard(Math.round(track.scrollLeft / (cards[0].offsetWidth + 14)) + 1));
    track.addEventListener('scroll', () => {
      const idx = Math.min(cards.length - 1, Math.round(track.scrollLeft / (cards[0].offsetWidth + 14)));
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    }, { passive: true });
  }

  // 4. Mobile City Pills Toggle
  const toggleCities = document.getElementById('toggleHomeCities');
  const homeCityPills = document.getElementById('homeCityPills');
  if (toggleCities && homeCityPills) {
    toggleCities.addEventListener('click', () => {
      const collapsed = homeCityPills.classList.toggle('is-collapsed');
      toggleCities.textContent = collapsed ? 'Show all 21 cities' : 'Show fewer cities';
    });
  }

  // 5. Dynamic Future Business-Day Booking Widget (NEVER offers past dates, HONEST demo preview!)
  const dayGrid = document.getElementById('dayGrid');
  if (dayGrid) {
    const holidays = new Set(['01-01', '07-04', '12-25']);
    const days = [];
    const cursor = new Date();
    // Always start tomorrow so past dates or late-night same-day slots are never offered
    cursor.setDate(cursor.getDate() + 1);
    while (days.length < 4) {
      const dow = cursor.getDay();
      const mmdd = String(cursor.getMonth() + 1).padStart(2, '0') + '-' + String(cursor.getDate()).padStart(2, '0');
      if (dow !== 0 && dow !== 6 && !holidays.has(mmdd)) {
        const weekday = cursor.toLocaleDateString('en-US', { weekday: 'short' });
        const monthDay = cursor.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        days.push({ label: weekday + ', ' + monthDay, html: weekday + '<br>' + monthDay });
      }
      cursor.setDate(cursor.getDate() + 1);
    }

    dayGrid.innerHTML = days.map((d, i) =>
      '<button type="button" class="pick-btn ' + (i === 0 ? 'selected' : '') + '" data-day="' + d.label + '">' + d.html + '</button>'
    ).join('');

    let chosenLang = 'English';
    let chosenDay = days[0].label;
    let chosenSlot = '9:00 AM';

    const langToggle = document.getElementById('langToggle');
    const slotGrid = document.getElementById('slotGrid');
    if (langToggle) {
      langToggle.addEventListener('click', e => {
        const b = e.target.closest('button');
        if (!b) return;
        chosenLang = b.dataset.lang;
        langToggle.querySelectorAll('button').forEach(x => x.classList.toggle('selected', x === b));
      });
    }
    dayGrid.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      chosenDay = b.dataset.day;
      dayGrid.querySelectorAll('button').forEach(x => x.classList.toggle('selected', x === b));
    });
    if (slotGrid) {
      slotGrid.addEventListener('click', e => {
        const b = e.target.closest('button');
        if (!b) return;
        chosenSlot = b.dataset.slot;
        slotGrid.querySelectorAll('button').forEach(x => x.classList.toggle('selected', x === b));
      });
    }

    const form = document.getElementById('demoBookingForm');
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const name = (document.getElementById('bkName')?.value || '').trim() || 'there';
        const email = (document.getElementById('bkEmail')?.value || '').trim();
        const need = document.getElementById('bkNeed')?.value || 'Discovery Call';
        const summary = document.getElementById('confirmSummary');
        const mailtoBtn = document.getElementById('mailtoFallbackBtn');
        if (summary) {
          summary.textContent =
            'Demo preview only — nothing has been transmitted yet. Your selected request: ' +
            chosenDay + ' at ' + chosenSlot + ' MT (' + chosenLang + ') for ' + need +
            (email ? ' (' + email + ')' : '') + '. In production, this embeds GoHighLevel directly.';
        }
        if (mailtoBtn) {
          const subject = encodeURIComponent('Discovery Call Request: ' + chosenDay + ' at ' + chosenSlot + ' MT');
          const body = encodeURIComponent(
            'Hi Halvorsen Tax & Bookkeeping,\n\nName: ' + name +
            '\nPreferred Language: ' + chosenLang +
            '\nRequested Slot: ' + chosenDay + ' at ' + chosenSlot + ' MT' +
            '\nMain Need: ' + need + '\n'
          );
          mailtoBtn.href = 'mailto:hello@halvorsentax.example?subject=' + subject + '&body=' + body;
        }
        const fw = document.getElementById('schedFormWrap');
        const sc = document.getElementById('schedConfirm');
        if (fw) fw.hidden = true;
        if (sc) sc.hidden = false;
      });
    }
    const resetBtn = document.getElementById('resetBookingBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        const fw = document.getElementById('schedFormWrap');
        const sc = document.getElementById('schedConfirm');
        if (sc) sc.hidden = true;
        if (fw) fw.hidden = false;
      });
    }
  }
})();
