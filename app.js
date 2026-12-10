const SITE_CONFIG = {
  brandName: 'Vibe Rental Services',
  hallAddress: 'Iwoye, Papa–Ilaro Expressway, Ogun State, Nigeria',
  hours: 'Monday – Sunday · 7:00 AM – 8:00 PM (Event Hours Flexible)',
  phoneDisplay: '+234 906 877 1239 (09068771239)',
  whatsappDigits: '2349068771239'
};

function makeVibeArt(type) {
  const scenes = {
    hero: `
      <defs>
        <linearGradient id="bgHero" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f3d3e"/>
          <stop offset="100%" stop-color="#1b5e60"/>
        </linearGradient>
      </defs>
      <rect width="800" height="520" fill="url(#bgHero)"/>
      <circle cx="670" cy="110" r="95" fill="#c6923a" opacity="0.22"/>
      <circle cx="130" cy="430" r="120" fill="#e7f4f8" opacity="0.12"/>
      <rect x="130" y="135" width="540" height="250" rx="22" fill="#faf8f4" stroke="#c6923a" stroke-width="4"/>
      <polygon points="110,145 400,65 690,145" fill="#c6923a"/>
      <rect x="180" y="190" width="120" height="145" rx="12" fill="#e7f4f8" stroke="#0f3d3e" stroke-width="3"/>
      <rect x="340" y="190" width="120" height="145" rx="12" fill="#f8efd9" stroke="#0f3d3e" stroke-width="3"/>
      <rect x="500" y="190" width="120" height="145" rx="12" fill="#e7f4f8" stroke="#0f3d3e" stroke-width="3"/>
      <text x="240" y="268" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="700" fill="#0f3d3e">COOLERS &amp; ICE</text>
      <text x="400" y="268" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="700" fill="#0f3d3e">EVENT HALL</text>
      <text x="560" y="268" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="700" fill="#0f3d3e">CATERING</text>
      <text x="400" y="455" text-anchor="middle" font-family="sans-serif" font-size="26" font-weight="800" fill="#f8efd9">VIBE RENTAL SERVICES · OGUN STATE</text>`,
    cooling: `
      <rect width="800" height="520" fill="#e7f4f8"/>
      <rect x="150" y="170" width="230" height="190" rx="20" fill="#0f3d3e" stroke="#162127" stroke-width="4"/>
      <rect x="140" y="145" width="250" height="34" rx="10" fill="#c6923a"/>
      <text x="265" y="275" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="800" fill="#ffffff">HEAVY COOLERS</text>
      <rect x="440" y="185" width="95" height="95" rx="14" fill="#ffffff" stroke="#4cc9f0" stroke-width="5"/>
      <rect x="555" y="185" width="95" height="95" rx="14" fill="#ffffff" stroke="#4cc9f0" stroke-width="5"/>
      <rect x="498" y="295" width="95" height="95" rx="14" fill="#ffffff" stroke="#4cc9f0" stroke-width="5"/>
      <text x="400" y="455" text-anchor="middle" font-family="sans-serif" font-size="26" font-weight="800" fill="#162127">Drink Coolers &amp; Bulk Ice Blocks</text>`,
    cookware: `
      <rect width="800" height="520" fill="#f8efd9"/>
      <rect x="145" y="215" width="220" height="125" rx="18" fill="#0f3d3e"/>
      <rect x="130" y="198" width="250" height="22" rx="8" fill="#c6923a"/>
      <rect x="435" y="215" width="220" height="125" rx="18" fill="#1b5e60"/>
      <rect x="420" y="198" width="250" height="22" rx="8" fill="#c6923a"/>
      <circle cx="400" cy="125" r="46" fill="#ffffff" stroke="#c6923a" stroke-width="6"/>
      <text x="400" y="455" text-anchor="middle" font-family="sans-serif" font-size="26" font-weight="800" fill="#162127">Food Warmers, Pots, Plates &amp; Spoons</text>`,
    catering: `
      <rect width="800" height="520" fill="#f2ede3"/>
      <ellipse cx="400" cy="295" rx="220" ry="70" fill="#0f3d3e"/>
      <path d="M210 285 A190 155 0 0 1 590 285 Z" fill="#c6923a"/>
      <circle cx="400" cy="122" r="20" fill="#0f3d3e"/>
      <text x="400" y="455" text-anchor="middle" font-family="sans-serif" font-size="26" font-weight="800" fill="#162127">Event Cooking &amp; Full Event Planning</text>`,
    hall: `
      <rect width="800" height="520" fill="#162127"/>
      <rect x="130" y="130" width="540" height="250" rx="20" fill="#faf8f4" stroke="#c6923a" stroke-width="6"/>
      <polygon points="110,140 400,60 690,140" fill="#0f3d3e" stroke="#c6923a" stroke-width="4"/>
      <rect x="345" y="255" width="110" height="125" rx="10" fill="#c6923a"/>
      <circle cx="240" cy="235" r="34" fill="#e7f4f8" stroke="#0f3d3e" stroke-width="4"/>
      <circle cx="560" cy="235" r="34" fill="#e7f4f8" stroke="#0f3d3e" stroke-width="4"/>
      <text x="400" y="455" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="800" fill="#f8efd9">Event Hall · Iwoye, Papa–Ilaro Expressway</text>`
  };
  const body = scenes[type] || scenes.hero;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="520" viewBox="0 0 800 520">${body}</svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function applyArtwork() {
  document.querySelectorAll('img[data-art]').forEach((img) => {
    img.src = makeVibeArt(img.dataset.art);
  });
}

function initBookingForm() {
  const form = document.getElementById('quoteForm');
  const feedback = document.getElementById('formFeedback');
  const eventDate = document.getElementById('eventDate');

  if (eventDate) eventDate.min = new Date().toISOString().split('T')[0];
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const clientName = form.clientName.value.trim();
    const clientPhone = form.clientPhone.value.trim();
    const eventType = form.eventType.value;
    const date = form.eventDate.value;
    const guestCount = form.guestCount.value.trim() || 'Not specified';
    const venue = form.venue.value.trim() || 'To be confirmed';
    const notes = form.notes.value.trim() || 'None';

    const selectedServices = Array.from(form.querySelectorAll('input[name="services"]:checked'))
      .map((el) => el.value);

    if (!clientName || !clientPhone || !eventType || !date) {
      if (feedback) feedback.textContent = 'Please complete all required (*) fields before sending.';
      return;
    }

    if (selectedServices.length === 0) {
      if (feedback) feedback.textContent = 'Please select at least one service or rental item.';
      return;
    }

    const digits = String(SITE_CONFIG.whatsappDigits || '').replace(/\D+/g, '');
    if (!digits) {
      if (feedback) feedback.textContent = 'WhatsApp contact is not configured.';
      return;
    }

    if (feedback) feedback.textContent = 'Opening WhatsApp with your event & rental request...';
    const message = [
      `Hello ${SITE_CONFIG.brandName}, I would like to book / request a quote:`,
      `• Name: ${clientName}`,
      `• Phone: ${clientPhone}`,
      `• Event Type: ${eventType}`,
      `• Event Date: ${date}`,
      `• Estimated Guests: ${guestCount}`,
      `• Location / Venue: ${venue}`,
      `• Needed Services: ${selectedServices.join(', ')}`,
      `• Extra Notes: ${notes}`
    ].join('\n');

    window.open(`https://wa.me/${digits}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
}

function initSite() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  document.querySelectorAll('[data-hall-address]').forEach((el) => {
    el.textContent = SITE_CONFIG.hallAddress;
  });
  document.querySelectorAll('[data-hours]').forEach((el) => {
    el.textContent = SITE_CONFIG.hours;
  });
  document.querySelectorAll('[data-phone]').forEach((el) => {
    el.textContent = SITE_CONFIG.phoneDisplay;
  });

  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.textContent = open ? '✕' : '☰';
    });
    document.addEventListener('click', (e) => {
      if (!mainNav.contains(e.target) && e.target !== navToggle) {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = '☰';
      }
    });
  }

  applyArtwork();
  initBookingForm();
}

document.addEventListener('DOMContentLoaded', initSite);
