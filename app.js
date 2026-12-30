/* ==========================================================================
   Vcar Towing — Interactive Logic (ES/EN, Quote Estimator, WhatsApp, DFW Map)
   ========================================================================== */

(function () {
  'use strict';

  const PHONE_WA = '12149847557';
  let currentLang = 'es';

  const I18N = {
    es: {
      skip: 'Saltar al contenido principal',
      'nav.buy': 'Qué Compramos',
      'nav.how': 'Cómo Funciona',
      'nav.quote': 'Cotizar',
      'nav.area': 'Cobertura DFW',
      'nav.faq': 'Preguntas',
      'cta.whatsapp': 'Escribir por WhatsApp',
      'hero.eyebrow': 'DALLAS – FORT WORTH, TEXAS',
      'hero.title1': '¡COMPRO',
      'hero.title2': 'CARROS',
      'hero.title3': 'PARA YONKE!',
      'hero.banner': 'PAGAMOS BIEN — EN EFECTIVO AL MOMENTO',
      'hero.subtitle': 'Mándanos fotos y te damos precio el mismo día. Vamos por tu carro chocado, que no corre, viejo o abandonado en todo el área de Dallas–Fort Worth, rápido y sin complicaciones.',
      'hero.ctaWa': 'Mandar Fotos por WhatsApp',
      'metric.1.title': 'Pago en Efectivo',
      'metric.1.sub': 'Al instante de recogerlo',
      'metric.2.title': 'Mismo Día',
      'metric.2.sub': 'Oferta y recogida ágil',
      'metric.3.title': 'Grúa Incluida',
      'metric.3.sub': 'Vamos a donde estés',
      'buy.kicker': 'COMPRA DIRECTA DE VEHÍCULOS',
      'buy.title': '¿QUÉ CARROS COMPRAMOS?',
      'buy.lead': 'No importa si lleva meses parado, tuvo un choque fuerte o ya no enciende. Evaluamos tu vehículo con trato justo y honesto.',
      'buy.item1.title': 'Carros chocados',
      'buy.item1.desc': 'Golpes frontales, laterales, volcados o declarados pérdida total.',
      'buy.item2.title': 'No corren',
      'buy.item2.desc': 'Motor desvielado, transmisión dañada, fallas eléctricas o sin batería.',
      'buy.item3.title': 'Sin título',
      'buy.item3.desc': 'Evaluamos compras sin título (dependiendo del caso) y con comprobación válida.',
      'buy.item4.title': 'Viejos o abandonados',
      'buy.item4.desc': 'Libera espacio en tu cochera, terreno o taller y cobra dinero hoy mismo.',
      'buy.item5.title': 'Pagamos en efectivo',
      'buy.item5.desc': 'Pago inmediato en billetes al momento de subir tu vehículo a la grúa.',
      'buy.item6.title': 'Servicio rápido y confiable',
      'buy.item6.desc': 'Comunicación clara por teléfono o WhatsApp, puntualidad y seriedad garantizada.',
      'buy.captionTitle': 'Subimos cualquier vehículo de forma segura',
      'buy.captionSub': 'Grúa de plataforma con winche para autos que no encienden o tienen ruedas bloqueadas.',
      'how.kicker': 'RÁPIDO Y SIN COMPLICACIONES',
      'how.title': '¡MÁNDANOS FOTOS Y TE DAMOS PRECIO EL MISMO DÍA!',
      'how.step1.title': 'Envíanos fotos del carro',
      'how.step1.desc': 'Toma fotos rápidas por fuera, el interior y cualquier daño visible. Mándalas por WhatsApp al 214-984-7557 o usa el cotizador de abajo.',
      'how.step2.title': 'Recibe tu oferta hoy mismo',
      'how.step2.desc': 'Revisamos año, marca, modelo, estado y título para darte una oferta en efectivo justa, directa y sin rodeos.',
      'how.step3.title': 'Vamos por él y te pagamos',
      'how.step3.desc': 'Si aceptas el precio, coordinamos la recogida a donde estés en DFW. Cargamos el vehículo y te entregamos el efectivo al momento.',
      'quote.kicker': 'COTIZACIÓN INMEDIATA',
      'quote.title': 'CALCULADORA RÁPIDA + WHATSAPP',
      'quote.intro': 'Completa los datos básicos de tu vehículo para ver un rango estimado orientativo y generar tu mensaje listo para enviar por WhatsApp.',
      'quote.year': 'Año',
      'quote.model': 'Marca y modelo',
      'quote.condition': 'Estado del vehículo',
      'quote.type': 'Tipo de vehículo',
      'quote.titleLabel': '¿Tienes el título?',
      'quote.city': 'Ciudad en DFW',
      'quote.notes': 'Detalles adicionales (opcional)',
      'quote.photos': 'Previsualizar fotos del carro (opcional)',
      'quote.photosHint': 'Toca para seleccionar fotos (se ven aquí; luego adjúntalas en WhatsApp)',
      'quote.estLabel': 'Rango estimado en efectivo*',
      'quote.estNote': '*Estimado orientativo de referencia. El precio final exacto se confirma el mismo día al revisar tus fotos y condiciones reales.',
      'quote.sendBtn': 'Enviar Cotización por WhatsApp',
      'quote.copyBtn': 'Copiar texto',
      'quote.directKicker': 'ATENCIÓN DIRECTA EN ESPAÑOL E INGLÉS',
      'quote.directSub': '¿Prefieres hablar directo? Llámanos o escríbenos por WhatsApp y cuéntanos qué carro tienes.',
      'cond.wrecked': 'Chocado / Golpeado',
      'cond.noRun': 'No corre / Motor o transmisión',
      'cond.old': 'Viejo o abandonado',
      'cond.running': 'Sí corre, pero quiero venderlo',
      'type.sedan': 'Sedán / Compacto',
      'type.suv': 'SUV / Crossover',
      'type.truck': 'Troca / Pickup o Van',
      'title.yes': 'Sí tengo título',
      'title.no': 'No tengo título (evaluar caso)',
      'pillar.1.title': 'VAMOS A DONDE ESTÉS',
      'pillar.1.sub': 'Rápido y sin complicaciones',
      'pillar.2.title': 'SERIEDAD Y CONFIANZA',
      'pillar.2.sub': 'Y mejores precios en efectivo',
      'pillar.3.title': 'TRATO JUSTO Y HONESTO',
      'pillar.3.sub': 'Sin cargos ocultos ni sorpresas',
      'area.kicker': 'COBERTURA METROPLEX',
      'area.title': 'ATENDEMOS TODO EL ÁREA DE DALLAS – FORT WORTH',
      'area.lead': 'Selecciona tu ciudad para consultar el tiempo aproximado de llegada de nuestra grúa y coordinar tu recogida hoy mismo.',
      'area.selected': 'Zona seleccionada',
      'area.etaLabel': 'Llegada aprox.',
      'faq.kicker': 'DUDAS FRECUENTES',
      'faq.title': 'PREGUNTAS ANTES DE VENDER',
      'faq.q1': '¿Compran carros sin título?',
      'faq.a1': 'Sí, podemos comprar vehículos sin título dependiendo del caso. Escríbenos por WhatsApp con el año, modelo, situación y una identificación vigente para confirmar si aplica.',
      'faq.q2': '¿Tiene costo la grúa para llevarse mi carro?',
      'faq.a2': 'Cuando nos vendes tu vehículo, nosotros pasamos con nuestra grúa de plataforma a recogerlo sin cobrarte extra. El precio acordado es lo que recibes en efectivo.',
      'faq.q3': '¿Cómo y cuándo realizan el pago?',
      'faq.a3': 'Pagamos en efectivo al momento exacto de recoger el carro en tu domicilio, taller o ubicación en Dallas–Fort Worth.',
      'faq.q4': '¿Qué fotos debo mandar para que me den precio más rápido?',
      'faq.a4': 'Con 3 a 4 fotos es suficiente: frente, costado, parte trasera o zona chocada, y si puedes una foto del interior o motor. Así te damos una oferta justa el mismo día.',
      'faq.q5': '¿En qué zonas de Texas atienden?',
      'faq.a5': 'Atendemos todo el metroplex de Dallas–Fort Worth: Dallas, Fort Worth, Irving, Grand Prairie, Arlington, Garland, Mesquite, Plano, Richardson, Carrollton y ciudades cercanas.',
      'final.kicker': 'PAGO EN EFECTIVO ¡AL MOMENTO!',
      'final.title': '¿Tienes un carro viejo, chocado o que no corre?',
      'final.sub': 'Escríbenos hoy mismo por WhatsApp, mándanos fotos y recibe tu oferta en efectivo en Dallas–Fort Worth.',
      'footer.desc': 'Compra de carros para yonke y servicio de remolque confiable en todo el área metropolitana de Dallas–Fort Worth, Texas.',
      'footer.nav': 'Secciones',
      'footer.contact': 'Contacto',
      'footer.wa': 'WhatsApp Directo',
      'footer.area': 'Dallas – Fort Worth, TX',
      'footer.rights': 'Todos los derechos reservados.',
      'footer.tagline': 'Servicio rápido y confiable • Pago en efectivo',
      'mob.call': 'Llamar',
      toastCopied: 'Mensaje copiado. Pégalo en WhatsApp para enviar tu solicitud.',
      toastOpening: 'Abriendo WhatsApp con tu cotización...',
      errorModel: 'Escribe al menos la marca y modelo de tu vehículo (ej. Honda Civic).',
      defaultWaMsg: 'Hola Vcar Towing, quiero vender un carro para yonke. Aquí le mando fotos para que me den precio hoy.'
    },
    en: {
      skip: 'Skip to main content',
      'nav.buy': 'What We Buy',
      'nav.how': 'How It Works',
      'nav.quote': 'Get Quote',
      'nav.area': 'DFW Coverage',
      'nav.faq': 'FAQ',
      'cta.whatsapp': 'Text on WhatsApp',
      'hero.eyebrow': 'DALLAS – FORT WORTH, TEXAS',
      'hero.title1': 'WE BUY',
      'hero.title2': 'JUNK CARS',
      'hero.title3': 'FOR CASH!',
      'hero.banner': 'TOP DOLLAR PAID — CASH ON THE SPOT',
      'hero.subtitle': 'Send us photos and get a same-day offer. We pick up wrecked, non-running, old, or abandoned vehicles anywhere in Dallas–Fort Worth — fast and hassle-free.',
      'hero.ctaWa': 'Send Photos on WhatsApp',
      'metric.1.title': 'Instant Cash',
      'metric.1.sub': 'Paid right at pickup',
      'metric.2.title': 'Same-Day Offers',
      'metric.2.sub': 'Fast quotes & dispatch',
      'metric.3.title': 'Towing Included',
      'metric.3.sub': 'We come to you',
      'buy.kicker': 'DIRECT VEHICLE BUYING',
      'buy.title': 'WHAT CARS DO WE BUY?',
      'buy.lead': 'Whether it has been parked for months, wrecked in an accident, or won’t start — we give you a fair, honest cash offer.',
      'buy.item1.title': 'Wrecked cars',
      'buy.item1.desc': 'Front-end, side impact, rollover, or total-loss vehicles.',
      'buy.item2.title': 'Non-running cars',
      'buy.item2.desc': 'Bad engine, blown transmission, electrical issues, or dead battery.',
      'buy.item3.title': 'No title',
      'buy.item3.desc': 'We review no-title purchases (case by case) with valid ownership verification.',
      'buy.item4.title': 'Old or abandoned',
      'buy.item4.desc': 'Clear out your driveway, yard, or shop and get cash in hand today.',
      'buy.item5.title': 'Cash paid on the spot',
      'buy.item5.desc': 'Immediate cash payment when we load your vehicle onto the flatbed.',
      'buy.item6.title': 'Fast & reliable service',
      'buy.item6.desc': 'Clear communication by phone or WhatsApp, on-time arrival, and professional towing.',
      'buy.captionTitle': 'Safe flatbed loading for any vehicle',
      'buy.captionSub': 'Heavy-duty winch flatbed ready for dead engines, flat tires, or locked wheels.',
      'how.kicker': 'FAST & HASSLE-FREE',
      'how.title': 'SEND PHOTOS & GET AN OFFER THE SAME DAY!',
      'how.step1.title': 'Send us quick photos',
      'how.step1.desc': 'Snap a few photos of the exterior, interior, and damage. Send them on WhatsApp to 214-984-7557 or build your quote below.',
      'how.step2.title': 'Get your same-day offer',
      'how.step2.desc': 'We review year, make, model, condition, and title status to make a fair cash offer with no runaround.',
      'how.step3.title': 'We tow it & pay you cash',
      'how.step3.desc': 'Accept the offer and we drive to your location in DFW, load the vehicle, and pay you cash on the spot.',
      'quote.kicker': 'INSTANT QUOTE',
      'quote.title': 'QUICK ESTIMATOR + WHATSAPP',
      'quote.intro': 'Enter your vehicle details to see a rough cash estimate and prepare your quote message ready to send on WhatsApp.',
      'quote.year': 'Year',
      'quote.model': 'Make & model',
      'quote.condition': 'Vehicle condition',
      'quote.type': 'Vehicle type',
      'quote.titleLabel': 'Do you have the title?',
      'quote.city': 'DFW City',
      'quote.notes': 'Extra details (optional)',
      'quote.photos': 'Preview vehicle photos (optional)',
      'quote.photosHint': 'Tap to select photos (previewed locally; attach them once WhatsApp opens)',
      'quote.estLabel': 'Estimated cash range*',
      'quote.estNote': '*Reference estimate only. Final exact cash offer is confirmed the same day after reviewing your photos.',
      'quote.sendBtn': 'Send Quote on WhatsApp',
      'quote.copyBtn': 'Copy message',
      'quote.directKicker': 'BILINGUAL SERVICE — ENGLISH & SPANISH',
      'quote.directSub': 'Prefer to talk directly? Call or message us on WhatsApp and tell us about your car.',
      'cond.wrecked': 'Wrecked / Accident damage',
      'cond.noRun': 'Non-running / Engine or transmission',
      'cond.old': 'Old or abandoned',
      'cond.running': 'Runs & drives, ready to sell',
      'type.sedan': 'Sedan / Compact',
      'type.suv': 'SUV / Crossover',
      'type.truck': 'Truck / Pickup or Van',
      'title.yes': 'Yes, I have the title',
      'title.no': 'No title (case by case)',
      'pillar.1.title': 'WE COME TO YOU',
      'pillar.1.sub': 'Fast and hassle-free pickup',
      'pillar.2.title': 'TRUSTED & RELIABLE',
      'pillar.2.sub': 'Top cash prices in DFW',
      'pillar.3.title': 'FAIR & HONEST DEAL',
      'pillar.3.sub': 'No hidden fees or surprises',
      'area.kicker': 'METROPLEX COVERAGE',
      'area.title': 'SERVING ALL OF DALLAS – FORT WORTH',
      'area.lead': 'Select your city to check approximate tow-truck arrival time and schedule your pickup today.',
      'area.selected': 'Selected area',
      'area.etaLabel': 'Est. arrival',
      'faq.kicker': 'COMMON QUESTIONS',
      'faq.title': 'BEFORE YOU SELL',
      'faq.q1': 'Do you buy cars without a title?',
      'faq.a1': 'Yes, depending on the case. Send us a WhatsApp message with the year, model, situation, and valid ID so we can confirm if it qualifies.',
      'faq.q2': 'Does towing cost extra?',
      'faq.a2': 'No. When you sell your vehicle to us, flatbed towing pickup is included with no extra charge deducted from the agreed price.',
      'faq.q3': 'How and when do you pay?',
      'faq.a3': 'We pay in cash on the spot right when we pick up your vehicle at your home, shop, or roadside location in DFW.',
      'faq.q4': 'What photos should I send for the fastest quote?',
      'faq.a4': '3 to 4 quick photos work best: front, side, rear or damaged area, and interior/engine if available. That lets us give you an exact offer the same day.',
      'faq.q5': 'Which cities in Texas do you serve?',
      'faq.a5': 'We cover the entire Dallas–Fort Worth metroplex: Dallas, Fort Worth, Irving, Grand Prairie, Arlington, Garland, Mesquite, Plano, Richardson, Carrollton, and nearby cities.',
      'final.kicker': 'CASH ON THE SPOT!',
      'final.title': 'Have an old, wrecked, or non-running car?',
      'final.sub': 'Message us on WhatsApp today, send a few photos, and get a same-day cash offer anywhere in Dallas–Fort Worth.',
      'footer.desc': 'Junk car buying and dependable flatbed towing serving the entire Dallas–Fort Worth, Texas metroplex.',
      'footer.nav': 'Sections',
      'footer.contact': 'Contact',
      'footer.wa': 'Direct WhatsApp',
      'footer.area': 'Dallas – Fort Worth, TX',
      'footer.rights': 'All rights reserved.',
      'footer.tagline': 'Fast & reliable service • Cash on the spot',
      'mob.call': 'Call',
      toastCopied: 'Message copied. Paste it in WhatsApp to send your quote request.',
      toastOpening: 'Opening WhatsApp with your quote...',
      errorModel: 'Please enter at least the make and model of your vehicle (e.g. Honda Civic).',
      defaultWaMsg: 'Hi Vcar Towing, I want to sell a junk car. I have photos ready for a same-day cash quote.'
    }
  };

  // Elements
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const langBtns = document.querySelectorAll('.lang-btn');
  const yearEl = document.getElementById('current-year');

  const quoteForm = document.getElementById('quote-form');
  const carYear = document.getElementById('car-year');
  const carModel = document.getElementById('car-model');
  const carCondition = document.getElementById('car-condition');
  const carType = document.getElementById('car-type');
  const carTitle = document.getElementById('car-title');
  const carCity = document.getElementById('car-city');
  const carNotes = document.getElementById('car-notes');
  const carPhotos = document.getElementById('car-photos');
  const photoPreviews = document.getElementById('photo-previews');
  const estimateRange = document.getElementById('estimate-range');
  const copyQuoteBtn = document.getElementById('copy-quote-btn');
  const formError = document.getElementById('form-error');
  const toastEl = document.getElementById('toast');

  const cityChips = document.querySelectorAll('.city-chip');
  const mapNodes = document.querySelectorAll('.map-node');
  const readoutCity = document.getElementById('readout-city');
  const readoutZone = document.getElementById('readout-zone');
  const readoutEta = document.getElementById('readout-eta');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Sticky Header Scroll State
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  // Mobile Menu Drawer
  function closeDrawer() {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.hidden = true;
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileDrawer.hidden = expanded;
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  // Toast helper
  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  // Update dynamic WhatsApp links for language
  function updateDefaultWaLinks() {
    const text = encodeURIComponent(I18N[currentLang].defaultWaMsg);
    const url = `https://wa.me/${PHONE_WA}?text=${text}`;
    document.querySelectorAll('.wa-dynamic-link').forEach((el) => {
      el.setAttribute('href', url);
    });
  }

  // Language switcher
  function setLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'es';
    document.documentElement.lang = currentLang;

    langBtns.forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // Placeholders
    if (carModel) {
      carModel.placeholder = currentLang === 'en' ? 'e.g. Honda Civic, Ford F-150...' : 'Ej. Honda Civic, Ford F-150...';
    }
    if (carNotes) {
      carNotes.placeholder = currentLang === 'en' ? 'e.g. missing keys, flat tire, parked in garage...' : 'Ej. le faltan llaves, llanta ponchada, está en cochera...';
    }

    // Refresh active city readout translation
    const activeChip = document.querySelector('.city-chip.active');
    if (activeChip) {
      updateCityReadout(activeChip);
    }

    updateDefaultWaLinks();
    updateEstimate();
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  // Estimate calculator (illustrative cash range matching Dallas scrap/junk car norms)
  function computeEstimate() {
    const yr = Math.min(2027, Math.max(1975, parseInt(carYear.value, 10) || 2010));
    const type = carType.value;
    const cond = carCondition.value;
    const hasTitle = carTitle.value === 'yes';

    let low = 250;
    let high = 550;

    if (type === 'suv') {
      low += 120;
      high += 280;
    } else if (type === 'truck') {
      low += 220;
      high += 480;
    }

    if (yr >= 2018) {
      low += 450;
      high += 1100;
    } else if (yr >= 2012) {
      low += 200;
      high += 520;
    } else if (yr >= 2005) {
      low += 70;
      high += 220;
    }

    if (cond === 'running') {
      low *= 1.35;
      high *= 1.65;
    } else if (cond === 'wrecked') {
      low *= 0.85;
      high *= 1.05;
    } else if (cond === 'old') {
      low *= 0.78;
      high *= 0.92;
    }

    if (!hasTitle) {
      low *= 0.72;
      high *= 0.78;
    }

    low = Math.max(180, Math.round(low / 10) * 10);
    high = Math.max(low + 150, Math.round(high / 10) * 10);
    return { low, high };
  }

  function updateEstimate() {
    if (!estimateRange) return;
    const { low, high } = computeEstimate();
    estimateRange.textContent = `$${low.toLocaleString('en-US')} – $${high.toLocaleString('en-US')} USD`;
  }

  [carYear, carCondition, carType, carTitle].forEach((el) => {
    if (el) {
      el.addEventListener('input', updateEstimate);
      el.addEventListener('change', updateEstimate);
    }
  });

  // Local photo preview thumbnails
  if (carPhotos && photoPreviews) {
    carPhotos.addEventListener('change', () => {
      photoPreviews.innerHTML = '';
      const files = Array.from(carPhotos.files || []).slice(0, 6);
      files.forEach((file) => {
        if (!file.type.startsWith('image/')) return;
        const url = URL.createObjectURL(file);
        const wrap = document.createElement('div');
        wrap.className = 'photo-thumb';
        const img = document.createElement('img');
        img.src = url;
        img.alt = file.name;
        img.onload = () => URL.revokeObjectURL(url);
        wrap.appendChild(img);
        photoPreviews.appendChild(wrap);
      });
    });
  }

  // Build formatted WhatsApp quote message
  function buildQuoteMessage() {
    const yr = carYear.value.trim() || '—';
    const model = carModel.value.trim();
    const condText = carCondition.options[carCondition.selectedIndex].text;
    const typeText = carType.options[carType.selectedIndex].text;
    const titleText = carTitle.options[carTitle.selectedIndex].text;
    const city = carCity.value;
    const notes = carNotes.value.trim();
    const photoCount = carPhotos && carPhotos.files ? carPhotos.files.length : 0;
    const est = estimateRange ? estimateRange.textContent : '';

    if (currentLang === 'en') {
      const lines = [
        'Hi Vcar Towing! I would like a cash quote for my vehicle:',
        `• Vehicle: ${yr} ${model}`,
        `• Type: ${typeText}`,
        `• Condition: ${condText}`,
        `• Title: ${titleText}`,
        `• Location: ${city}, TX`,
        `• Web estimate shown: ${est}`
      ];
      if (notes) lines.push(`• Details: ${notes}`);
      if (photoCount > 0) lines.push(`• I have ${photoCount} photo(s) ready to send.`);
      lines.push('Can you confirm an offer today?');
      return lines.join('\n');
    }

    const lines = [
      '¡Hola Vcar Towing! Quiero cotizar mi carro para yonke:',
      `• Vehículo: ${yr} ${model}`,
      `• Tipo: ${typeText}`,
      `• Estado: ${condText}`,
      `• Título: ${titleText}`,
      `• Ciudad: ${city}, TX`,
      `• Rango estimado en web: ${est}`
    ];
    if (notes) lines.push(`• Detalles: ${notes}`);
    if (photoCount > 0) lines.push(`• Tengo ${photoCount} foto(s) listas para mandarles aquí.`);
    lines.push('¿Me pueden confirmar oferta hoy mismo?');
    return lines.join('\n');
  }

  function validateQuote() {
    if (!carModel.value.trim()) {
      formError.textContent = I18N[currentLang].errorModel;
      formError.hidden = false;
      carModel.focus();
      return false;
    }
    formError.hidden = true;
    return true;
  }

  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateQuote()) return;
      const msg = buildQuoteMessage();
      const waUrl = `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(msg)}`;
      const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      showToast(I18N[currentLang].toastOpening);
      if (isIOS) {
        window.location.href = waUrl;
      } else {
        const win = window.open(waUrl, '_blank', 'noopener,noreferrer');
        if (!win || win.closed) {
          window.location.href = waUrl;
        }
      }
    });
  }

  if (copyQuoteBtn) {
    copyQuoteBtn.addEventListener('click', async () => {
      if (!validateQuote()) return;
      const msg = buildQuoteMessage();
      try {
        await navigator.clipboard.writeText(msg);
        showToast(I18N[currentLang].toastCopied);
      } catch {
        const temp = document.createElement('textarea');
        temp.value = msg;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        showToast(I18N[currentLang].toastCopied);
      }
    });
  }

  // DFW Coverage City Selection & Map Sync
  function updateCityReadout(chip) {
    const cityName = chip.dataset.city;
    const eta = currentLang === 'en' ? chip.dataset.etaEn : chip.dataset.etaEs;
    const zone = currentLang === 'en' ? chip.dataset.zoneEn : chip.dataset.zoneEs;

    cityChips.forEach((c) => c.classList.toggle('active', c === chip));
    mapNodes.forEach((n) => n.classList.toggle('active', n.dataset.mapCity === cityName));

    if (readoutCity) readoutCity.textContent = `${cityName}, TX`;
    if (readoutEta) readoutEta.textContent = eta;
    if (readoutZone) readoutZone.textContent = zone;

    if (carCity) {
      const match = Array.from(carCity.options).find((o) => o.value === cityName);
      if (match) carCity.value = cityName;
    }
  }

  cityChips.forEach((chip) => {
    chip.addEventListener('click', () => updateCityReadout(chip));
  });

  mapNodes.forEach((node) => {
    node.addEventListener('click', () => {
      const city = node.dataset.mapCity;
      const matchingChip = Array.from(cityChips).find((c) => c.dataset.city === city);
      if (matchingChip) updateCityReadout(matchingChip);
    });
  });

  // FAQ Accordion
  document.querySelectorAll('.acc-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);

      // Close others for clean focus
      document.querySelectorAll('.acc-trigger').forEach((other) => {
        if (other !== trigger) {
          other.setAttribute('aria-expanded', 'false');
          const otherPanel = document.getElementById(other.getAttribute('aria-controls'));
          if (otherPanel) otherPanel.classList.remove('open');
        }
      });

      trigger.setAttribute('aria-expanded', String(!isOpen));
      if (panel) panel.classList.toggle('open', !isOpen);
    });
  });

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  // Initial state
  updateEstimate();
  updateDefaultWaLinks();
})();
