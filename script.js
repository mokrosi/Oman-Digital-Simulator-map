// Define Oman bounds (to restrict view)
var omanBounds = [
  [16.0, 51.0], // Southwest
  [26.5, 60.5], // Northeast
];

// Initialize Map (Locked & Fixed)
var map = L.map("map", {
  center: [21.4735, 55.9754],
  zoom: 7,
  minZoom: 7,
  maxZoom: 7,
  maxBounds: omanBounds,
  maxBoundsViscosity: 1.0,
  dragging: false,
  scrollWheelZoom: false,
  doubleClickZoom: false,
  boxZoom: false,
  keyboard: false,
  zoomControl: false,
  touchZoom: false,
  fadeAnimation: true,
  zoomAnimation: true,
  markerZoomAnimation: true,
});

// Enhanced tile layer with smooth transitions
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
  className: 'map-tiles'
}).addTo(map);

// Custom Marker Icon with better visual
var customIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [36, 36],
  iconAnchor: [18, 36],
  popupAnchor: [0, -36],
  className: 'custom-marker-icon'
});

// Locations Data (Arabic content to display on hover)
var locations = [
  {
    title: "مدينة السلطان هيثم (مسقط)",
    subtitle: "أيقونة المدن الذكية والمستدامة",
    coords: [23.642, 58.188],
    desc: "تُعد أول مدينة ذكية ومستدامة متكاملة في عُمان؛ تعتمد على أنظمة تنقل ذكية، وإدارة ذكية للمياه والطاقة، وتوفر بيئة معيشية تعتمد بالكامل على تقنيات الجيل القادم والبيانات الضخمة.",
    descEn:
      "The first fully integrated smart and sustainable city in Oman, built around smart mobility, intelligent water and energy management, and data‑driven urban services.",
    image:
      "data:image/jpeg;base64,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",
  },
  {
    title: "المركز الوطني للبيانات والخدمات السحابية",
    subtitle: "العمود الفقري للحكومة الإلكترونية",
    coords: [23.590, 58.410],
    desc: "يستضيف السحابة الحكومية الموحدة التي تربط أكثر من 60 مؤسسة حكومية، مما يضمن أمن البيانات واستمرارية الخدمات الرقمية على مدار الساعة باستخدام تقنيات الحوسبة المتقدمة.",
    descEn:
      "Hosts the unified government cloud that connects over 60 public entities, ensuring secure, always‑on digital services powered by advanced computing.",
    image:
      "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "مختبرات الذكاء الاصطناعي (واحة المعرفة)",
    subtitle: "مركز ابتكار تقنيات المستقبل",
    coords: [23.160, 58.350],
    desc: "مختبرات متخصصة لتطوير تطبيقات الذكاء الاصطناعي في قطاعات النفط والغاز والخدمات اللوجستية، وتهدف إلى أتمتة العمليات المعقدة لزيادة الكفاءة الإنتاجية الوطنية.",
    descEn:
      "Specialised AI labs developing solutions for energy and logistics, automating complex operations to boost national productivity.",
    image:
      "https://images.pexels.com/photos/8438918/pexels-photo-8438918.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "منطقة الدقم الاقتصادية (مركز بيانات الأخضر)",
    subtitle: "تعدين البيانات والطاقة المتجددة",
    coords: [19.662, 57.708],
    desc: "تحتضن مراكز بيانات ضخمة تعتمد على الطاقة المتجددة (الهيدروجين الأخضر)، مما يربط بين التحول الرقمي والاستدامة البيئية لتكون مركزاً عالمياً لاستضافة البيانات.",
    descEn:
      "Home to large‑scale data centres powered by green hydrogen, linking digital transformation with environmental sustainability.",
    image:
      "https://images.pexels.com/photos/8853505/pexels-photo-8853505.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "المنصة الوطنية اللوجستية (عُمان الرقمية)",
    subtitle: "ذكاء التجارة الخارجية",
    coords: [24.489, 56.623],
    desc: "نظام إلكتروني موحد يربط الموانئ والمطارات والجمارك، ويستخدم الذكاء الاصطناعي للتنبؤ بحركة الشحنات وتحليل المخاطر، مما يسرع حركة التبادل التجاري.",
    descEn:
      "A unified digital platform connecting ports, airports, and customs, using AI to predict cargo flows and assess trade risks.",
    image:
      "https://images.pexels.com/photos/2226458/pexels-photo-2226458.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "منصة 'شفاء' (وزارة الصحة)",
    subtitle: "التحول الرقمي في القطاع الصحي",
    coords: [23.595, 58.400],
    desc: "سجل طبي وطني إلكتروني شامل يربط كافة المستشفيات الحكومية والخاصة، مما يسمح بتبادل بيانات المرضى رقمياً واستخدام التحليلات التنبؤية للأوبئة والأمراض.",
    descEn:
      "A national electronic health record platform that connects all hospitals, enabling secure data sharing and predictive analytics for public health.",
    image:
      "https://images.pexels.com/photos/1250655/pexels-photo-1250655.jpeg?auto=compress&cs=tinysrgb&w=800",
  },{
    title: "مشروع 'مرآة' (تنمية نفط عمان)",
    subtitle: "الذكاء الاصطناعي في الطاقة",
    coords: [18.361, 55.451],
    desc: "أحد أكبر المشاريع في حقول النفط التي تستخدم الطاقة الشمسية والبيانات الضخمة لتحسين عمليات استخراج النفط وتقليل الانبعاثات الكربونية.",
    descEn:
      "One of the world’s largest solar‑enhanced oil recovery projects, combining big data and renewables to cut emissions.",
    image:
      "https://images.pexels.com/photos/8853506/pexels-photo-8853506.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "شرطة عمان السلطانية (منصة الخدمات)",
    subtitle: "الريادة في الحكومة الإلكترونية",
    coords: [23.500, 58.020],
    desc: "تعد الأفضل في تقديم الخدمات الذاتية (تأشيرات، ملكية، رخص) عبر الربط البايومتري وأنظمة التعرف على الهوية الرقمية المتطورة.",
    descEn:
      "A leading e‑government platform offering fully digital services such as visas and licences, backed by biometric and digital ID systems.",
    image:
      "https://images.pexels.com/photos/6128157/pexels-photo-6128157.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "منطقة ريسوت الحرة (صلالة)",
    subtitle: "المنطقة اللوجستية الرقمية الجنوبية",
    coords: [16.932, 53.998],
    desc: "تعتمد نظام 'بيان' الجمركي الموحد الذي يقلص وقت التخليص الجمركي إلى ساعات قليلة عبر المعالجة الرقمية للبيانات.",
    descEn:
      "A southern logistics hub that uses the unified Bayan customs system to reduce clearance times to just a few hours.",
    image:
      "https://images.pexels.com/photos/2226457/pexels-photo-2226457.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    title: "مركز الدفاع الإلكتروني",
    subtitle: "الدرع الرقمي السيادي",
    coords: [23.385, 58.520],
    desc: "المسؤول عن حماية البنية التحتية المعلوماتية الوطنية ومراقبة التهديدات السيبرانية باستخدام أنظمة تحليل البيانات المتقدمة.",
    descEn:
      "The national cyber defence centre that safeguards critical infrastructure using advanced data analytics and real‑time monitoring.",
    image:
      "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

// Track current marker for animation
let currentMarker = null;

// Add markers with enhanced hover effects
locations.forEach(function (loc) {
  var marker = L.marker(loc.coords, { icon: customIcon }).addTo(map);
  
  // Store location data in marker
  marker.locationData = loc;
  
  // Smooth popup on hover
  marker.on("mouseover", function (e) {
    if (currentMarker !== this) {
      // Create elegant tooltip
      this.bindPopup(
        `<div style="text-align: center; padding: 4px 8px;">
          <strong style="color: #0b7285; font-size: 14px;">${loc.title}</strong>
        </div>`,
        {
          closeButton: false,
          className: 'custom-popup',
          offset: [0, -30]
        }
      ).openPopup();
    }
  });

  marker.on("mouseout", function () {
    if (currentMarker !== this) {
      this.closePopup();
    }
  });

  // Click to open panel with animation
  marker.on("click", function () {
    // Close any open popup first
    this.closePopup();
    currentMarker = this;
    // add pulse feedback to marker icon
    try {
      if (this._icon) {
        this._icon.classList.add('marker-pulse');
        // make marker reachable by keyboard and announceable
        this._icon.setAttribute('role', 'button');
        this._icon.setAttribute('tabindex', '0');
        // remove pulse after animation
        this._icon.addEventListener('animationend', function onEnd() {
          this.classList.remove('marker-pulse');
          this.removeEventListener('animationend', onEnd);
        });
      }
    } catch (e) {
      // ignore if DOM not ready
    }

    openPanel(loc);
  });

  // make marker keyboard accessible (Enter/Space to open)
  marker.on('add', function() {
    if (marker._icon) {
      marker._icon.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          marker.fire('click');
        }
      });
    }
  });
});

// Open Side Panel with smooth animations
function openPanel(data) {
  const panel = document.getElementById("infoPanel");
  const overlay = document.getElementById("overlay");
  const mapContainer = document.getElementById('map');
  // save previously focused element to restore focus later
  openPanel._previouslyFocused = document.activeElement;
  
  // Add active class to overlay
  overlay.classList.add("active");
  
  // Set content immediately
  document.getElementById("locationTitle").innerText = data.title;

  // Set subtitle badge
  const subtitleEl = document.getElementById("locationSubtitle");
  if (data.subtitle) {
    subtitleEl.style.display = "inline-block";
    subtitleEl.innerText = data.subtitle;
  } else {
    subtitleEl.style.display = "none";
  }

  // Set descriptions
  document.getElementById("locationDescription").innerText = data.desc;

  var enEl = document.getElementById("locationDescriptionEn");
  if (data.descEn) {
    enEl.style.display = "block";
    enEl.innerText = data.descEn;
  } else {
    enEl.style.display = "none";
  }

  // Handle image with loading state
  var imgEl = document.getElementById("locationImage");
  var imgContainer = imgEl.parentElement;
  
  if (data.image) {
    imgContainer.style.display = "block";
    imgEl.classList.add("loading");
    imgEl.src = data.image;
    imgEl.alt = data.title;
    
    // Remove loading state when image loads
    imgEl.onload = function() {
      imgEl.classList.remove("loading");
    };
  } else {
    imgContainer.style.display = "none";
  }

  // Clear stats (can be populated with real data if available)
  document.getElementById("stat1").innerText = "-";
  document.getElementById("stat2").innerText = "-";

  // Open panel with delay for smooth animation
  requestAnimationFrame(() => {
    panel.classList.add("active");
  });
  
  // Prevent body scroll when panel is open (mobile)
  document.body.style.overflow = 'hidden';

  // set ARIA and manage focus
  panel.setAttribute('aria-hidden', 'false');
  mapContainer.setAttribute('aria-hidden', 'true');
  overlay.setAttribute('aria-hidden', 'false');
  // ensure map doesn't drift while panel is open
  mapContainer.style.transform = 'none';
  trapFocus(panel);
}

// Close Side Panel with smooth animations
function closePanel() {
  const panel = document.getElementById("infoPanel");
  const overlay = document.getElementById("overlay");
  const mapContainer = document.getElementById('map');
  panel.classList.remove("active");
  overlay.classList.remove("active");
  
  currentMarker = null;
  
  // Re-enable body scroll
  document.body.style.overflow = '';

  // restore ARIA and focus
  panel.setAttribute('aria-hidden', 'true');
  if (mapContainer) mapContainer.setAttribute('aria-hidden', 'false');
  overlay.setAttribute('aria-hidden', 'true');
  releaseFocus(panel);
  // restore map transform allowed by animation loop
  // (animate loop will continue to apply parallax)
}

// Focus trap utilities
function trapFocus(container) {
  const focusableSelectors = 'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])';
  const focusable = Array.from(container.querySelectorAll(focusableSelectors)).filter(el => !el.hasAttribute('disabled'));
  if (focusable.length) focusable[0].focus();

  function handleKey(e) {
    if (e.key !== 'Tab') return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  container.__trapHandler = handleKey;
  document.addEventListener('keydown', handleKey);
}

function releaseFocus(container) {
  if (container && container.__trapHandler) {
    document.removeEventListener('keydown', container.__trapHandler);
    container.__trapHandler = null;
  }
  // restore focus to previously focused element if still in DOM
  if (openPanel._previouslyFocused && typeof openPanel._previouslyFocused.focus === 'function') {
    try { openPanel._previouslyFocused.focus(); } catch(e){}
  }
}

// Close panel on escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && document.getElementById("infoPanel").classList.contains('active')) {
    closePanel();
  }
});

// Add custom CSS for popup
const style = document.createElement('style');
style.textContent = `
  .custom-popup .leaflet-popup-content-wrapper {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border-radius: 12px;
    padding: 8px 12px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    border: 1px solid rgba(255, 255, 255, 0.6);
  }
  
  .custom-popup .leaflet-popup-tip {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
  }
  
  .leaflet-popup-content {
    margin: 0;
  }
  
  .map-tiles {
    filter: brightness(1.02) contrast(1.05);
  }
`;
document.head.appendChild(style);

// Smooth scroll for panel
const panel = document.getElementById("infoPanel");
panel.addEventListener('scroll', function() {
  const header = panel.querySelector('.panel-header');
  if (panel.scrollTop > 20) {
    header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
  } else {
    header.style.boxShadow = 'none';
  }
});

// Add subtle parallax effect to map on mouse move
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', function(e) {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
});

// Smooth animation loop
function animate() {
  const mapContainer = document.getElementById('map');
  if (mapContainer && !document.getElementById("infoPanel").classList.contains('active')) {
    const x = mouseX * 3;
    const y = mouseY * 3;
    mapContainer.style.transform = `translate(${x}px, ${y}px)`;
  }
  requestAnimationFrame(animate);
}

animate();

console.log('🇴🇲 Oman Digital Simulator Loaded Successfully');

// --- Oman highlights slider (Economy, Business, Digital Transformation) ---
document.addEventListener('DOMContentLoaded', function() {
  const sliderTrack = document.querySelector('.om-slider-track');
  const dotsContainer = document.querySelector('.om-slider-dots');
  const prevBtn = document.querySelector('.om-prev');
  const nextBtn = document.querySelector('.om-next');
  const captionEl = document.getElementById('omSliderCaption');

  if (!sliderTrack) return;

  // Select representative slides from existing locations (fallbacks included)
  const slidesData = [
    locations[0],
    locations[1] || locations[2],
    locations[3] || locations[2],
    locations[4] || locations[1]
  ].filter(Boolean).map(s => ({
    title: s.title,
    subtitle: s.subtitle || '',
    image: s.image
  }));

  let current = 0;
  let autoplayTimer = null;

  function buildSlides() {
    slidesData.forEach((sd, idx) => {
      const slide = document.createElement('div');
      slide.className = 'om-slide';
      slide.setAttribute('role','group');
      slide.setAttribute('aria-roledescription','slide');
      slide.setAttribute('aria-label', `${idx+1} of ${slidesData.length}`);

      const img = document.createElement('img');
      img.src = sd.image;
      img.alt = sd.title;

      const info = document.createElement('div');
      info.className = 'om-slide-info';
      const h = document.createElement('h4'); h.className = 'om-slide-title'; h.textContent = sd.title;
      const p = document.createElement('p'); p.className = 'om-slide-sub'; p.textContent = sd.subtitle;
      info.appendChild(h);
      info.appendChild(p);

      slide.appendChild(img);
      slide.appendChild(info);
      sliderTrack.appendChild(slide);

      // dot
      const dot = document.createElement('button');
      dot.setAttribute('aria-label', `Go to slide ${idx+1}`);
      dot.addEventListener('click', () => goTo(idx));
      dotsContainer.appendChild(dot);
    });
  }

  function update() {
    const slides = sliderTrack.querySelectorAll('.om-slide');
    const dots = dotsContainer.querySelectorAll('button');
    slides.forEach((s,i)=> s.classList.toggle('active', i===current));
    dots.forEach((d,i)=> d.classList.toggle('active', i===current));
    // update live caption for screen readers
    const sd = slidesData[current];
    if (captionEl) captionEl.textContent = sd ? `${sd.title} — ${sd.subtitle}` : '';
  }

  function next() { current = (current + 1) % slidesData.length; update(); }
  function prev() { current = (current - 1 + slidesData.length) % slidesData.length; update(); }
  function goTo(i) { current = i; update(); resetAutoplay(); }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(next, 4200);
  }
  function stopAutoplay() { if (autoplayTimer) { clearInterval(autoplayTimer); autoplayTimer = null; } }
  function resetAutoplay() { stopAutoplay(); startAutoplay(); }

  buildSlides();
  update();
  startAutoplay();

  // Controls
  if (nextBtn) nextBtn.addEventListener('click', () => { next(); resetAutoplay(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prev(); resetAutoplay(); });

  // Pause on hover/focus
  const sliderEl = document.querySelector('#omSlider');
  if (sliderEl) {
    sliderEl.addEventListener('mouseenter', stopAutoplay);
    sliderEl.addEventListener('mouseleave', startAutoplay);
    sliderEl.addEventListener('focusin', stopAutoplay);
    sliderEl.addEventListener('focusout', startAutoplay);
  }

  // keyboard navigation
  document.addEventListener('keydown', function(e){
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    if (e.key === 'ArrowLeft') { prev(); resetAutoplay(); }
    if (e.key === 'ArrowRight') { next(); resetAutoplay(); }
  });

});
