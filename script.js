/* ===================================================================
   FRAME & CUT — script.js
   All site behavior: data-driven portfolio rendering, video modal,
   testimonial carousel, mobile nav, scroll reveals, contact form.
   No backend, no build step — open index.html and it works.
   =================================================================== */

/* =====================================================================
   1. PROJECT DATA
   --------------------------------------------------------------------
   ADD YOUR REAL PROJECTS HERE. Each object becomes one portfolio card —
   nothing else needs to change, the grid renders automatically.

   FIELDS:
   - title      : Project name shown on the card
   - category   : One of the values used in the filter pills below
                  (e.g. "YouTube", "Reels", "Cinematic", "Motion Graphics",
                  "Commercial"). Add a new category string here AND it
                  will automatically appear as a new filter pill.
   - client     : Optional client/channel name shown in the card meta row
   - duration   : Optional running time, shown as a timecode-style label
   - thumbnail  : Path or URL to a 16:9 thumbnail image
                  Replace "assets/thumbs/xxx.jpg" with your own image,
                  or any hosted image URL.
   - videoUrl   : EMBED URL of the video (not the normal share link).

   HOW TO GET EACH videoUrl FORMAT:

   YouTube:
     Take:    https://www.youtube.com/watch?v=VIDEO_ID
     Use:     https://www.youtube.com/embed/VIDEO_ID

   Vimeo:
     Take:    https://vimeo.com/VIDEO_ID
     Use:     https://player.vimeo.com/video/VIDEO_ID

   Google Drive (file must be shared as "Anyone with the link"):
     Take:    https://drive.google.com/file/d/FILE_ID/view?usp=sharing
     Use:     https://drive.google.com/file/d/FILE_ID/preview
   ===================================================================== */

const projects = [
  {
    title: "The Amazing Spiderman",
    category: "Amv & Transitions",
    client: "",
    duration: "00:27",
    thumbnail: "https://img.youtube.com/vi/PCvDYnHR2F0/maxresdefault.jpeg",
    videoUrl: "https://youtu.be/PCvDYnHR2F0?si=ghorGRhAH5qVBFrU"
     
  },
  {
    title: "Satoru Gojo",
    category: "Amv & Transitions",
    client: " ",
    duration: "00:15",
    thumbnail: "https://img.youtube.com/vi/CcJ4z8a2MzM/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=CcJ4z8a2MzM"
     
  },
  {
    title: "Five Ways To Lose A Client",
    category: "Reels",
    client: "@dailymarketingtips",
    duration: "00:42",
    thumbnail: "assets/thumbs/placeholder-3.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    title: "Solstice Watch — Launch Spot",
    category: "Gaming",
    client: "Solstice & Co.",
    duration: "00:30",
    thumbnail: "assets/thumbs/placeholder-4.jpg",
    videoUrl: "https://player.vimeo.com/video/76979871"
    
  },
  {
    title: "Megumi Fushiguro",
    category: "Reels",
    client: "@dark_marvel__",
    duration: "00:15",
    thumbnail: "https://www.instagram.com/reel/DTxSmKRj3rq/maxresdefault.jpg",
    embedType: "instagram",
    videoUrl: "https://www.instagram.com/reel/DTxSmKRj3rq/"
    
  },
  {
    title: "Satoru Gojo",
    category: "Amv & Transitions",
    client: "Northwind Coffee",
    duration: "08:23",
    thumbnail: "https://img.youtube.com/vi/udtNgQe0uyo/maxresdefault.jpg",
    videoUrl: "https://youtube.com/shorts/udtNgQe0uyo?si=NQ-D7d4bJoN-24GB"
  },
  {
    title: "Behind The Drop",
    category: "Reels",
    client: "@thread.label",
    duration: "00:38",
    thumbnail: "assets/thumbs/placeholder-7.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    title: "Coastline — Travel Short",
    category: "Cinematic",
    client: "Personal Project",
    duration: "03:51",
    thumbnail: "assets/thumbs/placeholder-8.jpg",
    videoUrl: "https://player.vimeo.com/video/76979871"
  },
  {
    title: "App Walkthrough Explainer",
    category: "Motion Graphics",
    client: "Flux Finance",
    duration: "01:32",
    thumbnail: "assets/thumbs/placeholder-9.jpg",
    videoUrl: "https://drive.google.com/file/d/FILE_ID/preview"
  }
];

/* =====================================================================
   2. TESTIMONIALS DATA
   Replace name, role, quote, and avatar with real client reviews.
   Avatars can be any image URL, or a path under assets/avatars/.
   ===================================================================== */
const testimonials = [
  {
    name: "Priya Nandakumar",
    role: "Founder, The Growth Stack",
    quote: "Turnaround was fast and the pacing made our talking-head episodes actually watchable end to end. Retention on the channel jumped within a month of switching editors.",
    avatar: "assets/avatars/placeholder-1.jpg",
    stars: 5
  },
  {
    name: "Marcus Webb",
    role: "Creative Director, Atlas Footwear",
    quote: "Handed over four hours of raw footage and got back a film that felt like it belonged in a cinema. Color grading alone was worth the project fee.",
    avatar: "assets/avatars/placeholder-2.jpg",
    stars: 5
  },
  {
    name: "Aisha Coram",
    role: "Social Lead, Thread Label",
    quote: "Our reels finally have a consistent style. Every cut lands on the beat and the captions never feel like an afterthought.",
    avatar: "assets/avatars/placeholder-3.jpg",
    stars: 5
  },
  {
    name: "Daniel Osei",
    role: "Founder, Northwind Coffee",
    quote: "Explained the editing choices clearly at every revision round, which made the back-and-forth painless. The final cut told our story better than our own script did.",
    avatar: "assets/avatars/placeholder-4.jpg",
    stars: 5
  }
];

/* =====================================================================
   3. SITE CONFIG — name, bio, handle, contact details
   
   ===================================================================== */
const SITE = {
  name: "Ishika",                 //  your name / brand
  instagramHandle: "dark_marvel__",          //  your IG handle (display)
  instagramUrl: "https://www.instagram.com/dark_marvel__?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==", // your IG profile URL
  email: "workforishi@gmail.com",       //  your contact email
};

/* =====================================================================
   4. RENDER: PORTFOLIO GRID + FILTER PILLS
   ===================================================================== */
const grid = document.getElementById("projectGrid");
const filterRow = document.getElementById("filterRow");

function buildCategoryList(items){
  const set = new Set(items.map(p => p.category));
  return ["All", ...Array.from(set)];
}

function renderFilters(){
  const cats = buildCategoryList(projects);
  filterRow.innerHTML = cats.map((cat, i) =>
    `<button class="filter-btn${i === 0 ? " active" : ""}" data-filter="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
  ).join("");
}

function escapeHtml(str){
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function projectCardHTML(project, index){
  return `
    <article class="project-card reveal" data-category="${escapeHtml(project.category)}" data-index="${index}" tabindex="0" role="button" aria-label="Play ${escapeHtml(project.title)}">
      <div class="project-thumb">
        <img src="${project.thumbnail}" alt="${escapeHtml(project.title)} thumbnail" loading="lazy"
             onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27640%27 height=%27360%27%3E%3Crect width=%27100%25%27 height=%27100%25%27 fill=%27%2314161a%27/%3E%3Ctext x=%2750%25%27 y=%2750%25%27 fill=%27%235f5d57%27 font-family=%27monospace%27 font-size=%2718%27 text-anchor=%27middle%27 dominant-baseline=%27middle%27%3ENO THUMB%3C/text%3E%3C/svg%3E'">
        <div class="scrim"></div>
        <button class="play-btn" aria-hidden="true" tabindex="-1">
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        </button>
        <div class="mini-scrub"><span></span></div>
      </div>
      <div class="project-info">
        <span class="project-cat">${escapeHtml(project.category)}</span>
        <h3>${escapeHtml(project.title)}</h3>
        <div class="project-meta">
          <span class="tc">${escapeHtml(project.client || "")}</span>
          <span class="tc">${escapeHtml(project.duration || "")}</span>
        </div>
      </div>
    </article>
  `;
}

function renderGrid(filter = "All"){
  const list = filter === "All" ? projects : projects.filter(p => p.category === filter);
  grid.innerHTML = list.map((p) => projectCardHTML(p, projects.indexOf(p))).join("");
  // re-observe new cards for the reveal animation
  document.querySelectorAll(".project-card").forEach(card => revealObserver.observe(card));
  attachCardListeners();
}

function attachCardListeners(){
  document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", () => openModal(Number(card.dataset.index)));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " "){
        e.preventDefault();
        openModal(Number(card.dataset.index));
      }
    });
  });
}



filterRow.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  filterRow.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderGrid(btn.dataset.filter);
});

/* =====================================================================
   5. VIDEO MODAL
   ===================================================================== */
const modalOverlay = document.getElementById("modalOverlay");
const modalIframeWrap = document.getElementById("modalVideoWrap");
const modalTitle = document.getElementById("modalTitle");
const modalClient = document.getElementById("modalClient");
const modalClose = document.getElementById("modalClose");
let lastFocusedEl = null;

function openModal(index){
  const project = projects[index];
  if (!project) return;

  if (project.youtubeUrl) {
    window.open(project.youtubeUrl, "_blank");
    return;
  }

  if (project.videoUrl) {
    window.open(project.videoUrl, "_blank");
    return;
  }
}

function closeModal(){
  modalOverlay.classList.remove("open");
  document.body.style.overflow = "";
  modalIframeWrap.innerHTML = ""; // stop playback
  if (lastFocusedEl) lastFocusedEl.focus();
}

modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalOverlay.classList.contains("open")) closeModal();
});

/* =====================================================================
   6. TESTIMONIAL CAROUSEL
   ===================================================================== */
const tTrack = document.getElementById("carouselTrack");
const tDots = document.getElementById("carouselDots");
let tIndex = 0;
let tAutoplay;

function renderTestimonials(){
  tTrack.innerHTML = testimonials.map(t => `
    <div class="t-slide">
      <div class="t-card">
        <div class="t-quote-mark">&ldquo;</div>
        <p class="t-text">${escapeHtml(t.quote)}</p>
        <div class="t-person">
          <img src="${t.avatar}" alt="${escapeHtml(t.name)}"
               onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2746%27 height=%2746%27%3E%3Crect width=%27100%25%27 height=%27100%25%27 fill=%27%231b1e23%27/%3E%3C/svg%3E'">
          <div class="who">
            <div class="name">${escapeHtml(t.name)}</div>
            <div class="role">${escapeHtml(t.role)}</div>
          </div>
        </div>
        <div class="t-stars">${"★".repeat(t.stars || 5)}</div>
      </div>
    </div>
  `).join("");

  tDots.innerHTML = testimonials.map((_, i) =>
    `<button class="car-dot${i === 0 ? " active" : ""}" aria-label="Show testimonial ${i + 1}" data-i="${i}"></button>`
  ).join("");
}

function goToSlide(i){
  tIndex = (i + testimonials.length) % testimonials.length;
  tTrack.style.transform = `translateX(-${tIndex * 100}%)`;
  tDots.querySelectorAll(".car-dot").forEach((d, di) => d.classList.toggle("active", di === tIndex));
}

function startAutoplay(){
  clearInterval(tAutoplay);
  tAutoplay = setInterval(() => goToSlide(tIndex + 1), 6000);
}

renderTestimonials();
goToSlide(0);
startAutoplay();

document.getElementById("carPrev").addEventListener("click", () => { goToSlide(tIndex - 1); startAutoplay(); });
document.getElementById("carNext").addEventListener("click", () => { goToSlide(tIndex + 1); startAutoplay(); });
tDots.addEventListener("click", (e) => {
  const dot = e.target.closest(".car-dot");
  if (!dot) return;
  goToSlide(Number(dot.dataset.i));
  startAutoplay();
});

// swipe support
let touchStartX = null;
tTrack.addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
tTrack.addEventListener("touchend", (e) => {
  if (touchStartX === null) return;
  const diff = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(diff) > 40){
    goToSlide(tIndex + (diff < 0 ? 1 : -1));
    startAutoplay();
  }
  touchStartX = null;
});

/* =====================================================================
   7. SITE CONFIG INJECTION (name / handle / email / links)
   ===================================================================== */
document.querySelectorAll("[data-site-name]").forEach(el => el.textContent = SITE.name);
document.querySelectorAll("[data-ig-handle]").forEach(el => el.textContent = SITE.instagramHandle);
document.querySelectorAll("[data-ig-url]").forEach(el => el.setAttribute("href", SITE.instagramUrl));
document.querySelectorAll("[data-email]").forEach(el => {
  el.textContent = el.textContent.includes("@") ? SITE.email : el.textContent;
  if (el.tagName === "A") el.setAttribute("href", `mailto:${SITE.email}`);
});
document.querySelectorAll("[data-email-text]").forEach(el => el.textContent = SITE.email);
document.title = `${SITE.name} — Video Editor Portfolio`;
const currentYearEl = document.getElementById("currentYear");
if (currentYearEl) currentYearEl.textContent = new Date().getFullYear();

/* =====================================================================
   8. NAV: scroll state, mobile menu, smooth-close on link click
   ===================================================================== */
const header = document.getElementById("siteHeader");
const navToggle = document.getElementById("navToggle");
const mobileNav = document.getElementById("mobileNav");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 12);
  toTopBtn.classList.toggle("show", window.scrollY > 600);
}, { passive: true });

navToggle.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  navToggle.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.style.overflow = isOpen ? "hidden" : "";
});

mobileNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  });
});

/* =====================================================================
   9. SCROLL REVEAL ANIMATIONS
   ===================================================================== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.setProperty("--i", i % 8);
  revealObserver.observe(el);
});

renderFilters();
renderGrid();

// Skill bars fill once visible
document.querySelectorAll(".skill-cell").forEach(cell => revealObserver.observe(cell));

/* =====================================================================
   10. BACK TO TOP
   ===================================================================== */
const toTopBtn = document.getElementById("toTop");
toTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* =====================================================================
   11. CONTACT FORM (no backend — front-end only validation + success state)
   
   ===================================================================== */
/*const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!contactForm.checkValidity()){
    contactForm.reportValidity();
    return;
  }

  // ---- REPLACE THIS BLOCK with a real submission (Formspree / Netlify
  // Forms / EmailJS / your own API) when you're ready to receive messages.
  const data = Object.fromEntries(new FormData(contactForm).entries());
  console.log("Contact form submission (wire this up to your backend):", data);

  formSuccess.classList.add("show");
  contactForm.reset();
  setTimeout(() => formSuccess.classList.remove("show"), 6000);
});*/

/* =====================================================================
   12. HERO SCRUBBER — generate the waveform-like bars once on load
   ===================================================================== */
const scrubberTrack = document.getElementById("scrubberTrack");
if (scrubberTrack){
  let bars = "";
  const barCount = 90;
  for (let i = 0; i < barCount; i++){
    const h = 8 + Math.round(Math.abs(Math.sin(i * 0.35)) * 28 + Math.random() * 10);
    bars += `<div class="bar" style="height:${h}px"></div>`;
  }
  scrubberTrack.insertAdjacentHTML("afterbegin", bars);
}

/* =====================================================================
   12b. LIVE TIMECODE — purely decorative HH:MM:SS:FF ticker in the hero
   ===================================================================== */
const tcLiveEl = document.querySelector(".tc-live");
if (tcLiveEl){
  let frame = 14;
  const fps = 24;
  setInterval(() => {
    frame++;
    let f = frame % fps;
    let totalSeconds = Math.floor(frame / fps);
    let s = totalSeconds % 60;
    let m = Math.floor(totalSeconds / 60) % 60;
    let hh = Math.floor(totalSeconds / 3600);
    const pad = (n) => String(n).padStart(2, "0");
    tcLiveEl.textContent = `${pad(hh)}:${pad(m)}:${pad(s)}:${pad(f)}`;
  }, 1000 / fps);
}

/* =====================================================================
   13. SMOOTH ANCHOR SCROLL OFFSET (account for fixed header)
   ===================================================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", (e) => {
    const id = anchor.getAttribute("href");
    if (id.length <= 1) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const offset = 76;
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - offset,
      behavior: "smooth"
    });
  });
});
