/* =====================================================================
   NASHIB P | PORTFOLIO SCRIPT (vanilla JavaScript, no libraries)
   ---------------------------------------------------------------------
   PART A  YOUR DATA  <- edit this part to personalise the site
   PART B  HELPER FUNCTIONS
   PART C  FEATURES (navigation, theme, typing, skills, forms, ...)
   PART D  START-UP (runs everything when the page loads)
   ===================================================================== */

'use strict';

// Tells the CSS that JavaScript is working (reveal animations depend on it)
document.documentElement.classList.add('js');


/* =====================================================================
   PART A: YOUR DATA
   Everything marked sample: true is a PLACEHOLDER, not a real result.
   How to use:
     1. Replace the text with your real details.
     2. Set sample: false so the "SAMPLE" label disappears.
     3. Add a certificate / proof image: image: 'images/my-certificate.jpg'
     4. Add a link: link: 'https://...'
     5. Delete any item you don't need. Copy an item to add more.
   ===================================================================== */

// --- A1. Words shown by the typing animation in the hero ---
const typingPhrases = [
  'Aspiring Software Developer',
  'Curious Problem Solver',
  'Learning in Public'
];

// --- A1b. Resume file ---
// You don't have a resume PDF yet, so leave this empty. The Download Resume button
// will then show a friendly message. When ready, save the PDF as assets/Nashib-P-Resume.pdf
// and change the line below to: const resumeFile = 'assets/Nashib-P-Resume.pdf';
const resumeFile = '';

// --- A2. Achievement categories (id is used by the achievements below) ---
const achievementCategories = [
  { id: 'academic',   label: 'Academic',          icon: 'graduation' },
  { id: 'programming', label: 'Programming',      icon: 'code' },
  { id: 'project',    label: 'Projects',          icon: 'tool' },
  { id: 'event',      label: 'Technical Events',  icon: 'trophy' },
  { id: 'learning',   label: 'Learning',          icon: 'book' },
  { id: 'leadership', label: 'Leadership',        icon: 'users' }
];

// --- A3. Achievements ---
// Fields: title, description, date, category (an id from above), image, link, sample
const achievements = [
  // Academic
  { category: 'academic', sample: true, title: 'Good Semester Result [sample]',
    description: 'Placeholder: describe your semester result, e.g. "Secured X% / Y CGPA in Semester 1".',
    date: 'Semester 1 · 2026-27', image: '', link: '' },
  { category: 'academic', sample: true, title: 'Subject Topper / Department Recognition [sample]',
    description: 'Placeholder: mention any subject topper rank, academic award or department-level recognition you truly earned.',
    date: '2026-27', image: '', link: '' },

  // Programming
  { category: 'programming', sample: true, title: 'HackerRank Problem Solving [sample]',
    description: 'Placeholder: write how many problems or badges you earned on HackerRank, e.g. "Solved 25 problems in C".',
    date: '2026', image: '', link: 'https://www.hackerrank.com/' },
  { category: 'programming', sample: true, title: 'Beginner Programming Challenge [sample]',
    description: 'Placeholder: a coding challenge, competition or algorithm practice set you completed.',
    date: '2026', image: '', link: '' },

  // Projects
  { category: 'project', sample: true, title: 'Built My Personal Portfolio Website [sample]',
    description: 'Placeholder: you are looking at it. Describe what you learned about HTML, CSS and JavaScript while building it.',
    date: 'December 2026', image: '', link: '' },
  { category: 'project', sample: true, title: 'Calculator or Student Management Project [sample]',
    description: 'Placeholder: describe a mini project (JavaScript calculator, Python mini project, database app) once you finish it.',
    date: '2026-27', image: '', link: '' },

  // Technical events
  { category: 'event', sample: true, title: 'Hackathon / Coding Event Participation [sample]',
    description: 'Placeholder: name the event, your role and what you built or learned. Only add results you really achieved.',
    date: 'Add date', image: '', link: '' },
  { category: 'event', sample: true, title: 'Technical Workshop Attended [sample]',
    description: 'Placeholder: workshop name, organiser and one thing you learned.',
    date: 'Add date', image: '', link: '' },

  // Learning
  { category: 'learning', sample: true, title: 'Online Programming Course Completed [sample]',
    description: 'Placeholder: course name and platform, e.g. NPTEL, Coursera, freeCodeCamp, Great Learning.',
    date: 'Add date', image: '', link: '' },
  { category: 'learning', sample: true, title: 'Learned a New Language [sample]',
    description: 'Placeholder: e.g. "Learned Python basics and wrote 10 practice programs".',
    date: 'Add date', image: '', link: '' },

  // Leadership & community
  { category: 'leadership', sample: true, title: 'Volunteered at a College Tech Event [sample]',
    description: 'Placeholder: describe how you helped organise or support a technical event.',
    date: 'Add date', image: '', link: '' },
  { category: 'leadership', sample: true, title: 'Peer-Learning Session [sample]',
    description: 'Placeholder: a coding club activity or study session where you helped classmates learn.',
    date: 'Add date', image: '', link: '' }
];

// --- A4. Projects ---
// Fields: title, description, tech (list), icon (name from the icons list), image (optional preview), github, demo, status
// Leave github / demo as '#' until the project is ready. The button then shows a friendly reminder.
const projects = [
  { title: 'Personal Portfolio Website', icon: 'globe', tech: ['HTML', 'CSS', 'JavaScript'],
    description: 'A responsive portfolio to showcase my skills, projects and achievements as I grow through my BCA.',
    image: '', github: '#', demo: '#', status: 'Idea / sample' },
  { title: 'Simple Calculator', icon: 'calculator', tech: ['HTML', 'CSS', 'JavaScript'],
    description: 'A calculator for basic arithmetic with a clean keypad. Great practice for events and functions.',
    image: '', github: '#', demo: '#', status: 'Idea / sample' },
  { title: 'Student Record Management System', icon: 'clipboard', tech: ['Python'],
    description: 'A console program to add, search, update and delete student records, practising lists, dictionaries and files.',
    image: '', github: '#', demo: '#', status: 'Idea / sample' },
  { title: 'To-Do List Application', icon: 'check-square', tech: ['HTML', 'CSS', 'JavaScript'],
    description: 'Add, complete and remove tasks, with tasks saved in the browser using localStorage.',
    image: '', github: '#', demo: '#', status: 'Idea / sample' },
  { title: 'Library Management System', icon: 'book', tech: ['Python', 'MySQL'],
    description: 'Track books, members and borrowing using a MySQL database connected to Python.',
    image: '', github: '#', demo: '#', status: 'Idea / sample' },
  { title: 'Number Guessing Game', icon: 'target', tech: ['Python'],
    description: 'The computer picks a number and the player guesses it, practising loops, conditions and random numbers.',
    image: '', github: '#', demo: '#', status: 'Idea / sample' },
  { title: 'Tic-Tac-Toe Game', icon: 'hash', tech: ['HTML', 'CSS', 'JavaScript'],
    description: 'A two-player browser game that checks for a winner or a draw, practising arrays and DOM updates.',
    image: '', github: '#', demo: '#', status: 'Idea / sample' }
];

// --- A5. Certificates ---
// Fields: title, issuer, date, image (certificate picture), link (verification URL), icon
const certificates = [
  { icon: 'code', title: 'Programming Certificate [sample]',        issuer: 'Issuing organisation', date: 'Add completion date', image: '', link: '' },
  { icon: 'terminal', title: 'Python Certification [sample]',           issuer: 'Issuing organisation', date: 'Add completion date', image: '', link: '' },
  { icon: 'globe', title: 'Web Development Certificate [sample]',    issuer: 'Issuing organisation', date: 'Add completion date', image: '', link: '' },
  { icon: 'database', title: 'Database / SQL Certificate [sample]',     issuer: 'Issuing organisation', date: 'Add completion date', image: '', link: '' },
  { icon: 'tool', title: 'Technical Workshop Certificate [sample]', issuer: 'Issuing organisation', date: 'Add completion date', image: '', link: '' },
  { icon: 'award', title: 'Online Course Completion [sample]',       issuer: 'NPTEL / Coursera / other', date: 'Add completion date', image: '', link: '' }
];

// --- A6. Workshops and activities timeline ---
const activities = [
  { icon: 'tool', type: 'College Workshop',    title: 'Workshop name [sample]',          date: 'Add date', text: 'Placeholder: what the workshop covered and what you learned.' },
  { icon: 'mic', type: 'Technical Seminar',   title: 'Seminar topic [sample]',          date: 'Add date', text: 'Placeholder: speaker, topic and your key takeaway.' },
  { icon: 'zap', type: 'Coding Bootcamp',     title: 'Bootcamp name [sample]',          date: 'Add date', text: 'Placeholder: duration, technologies practised and what you built.' },
  { icon: 'trophy', type: 'Hackathon',           title: 'Hackathon name [sample]',         date: 'Add date', text: 'Placeholder: your team, the problem statement and your contribution.' },
  { icon: 'building', type: 'Department Activity', title: 'Department event [sample]',       date: 'Add date', text: 'Placeholder: your role in a department programme.' },
  { icon: 'star', type: 'Tech Fest',           title: 'Tech fest name [sample]',         date: 'Add date', text: 'Placeholder: events you joined, volunteered for or won.' },
  { icon: 'heart', type: 'Volunteering',        title: 'Volunteer activity [sample]',     date: 'Add date', text: 'Placeholder: how you helped and what it taught you.' },
  { icon: 'users', type: 'Peer Learning',       title: 'Peer-learning session [sample]',  date: 'Add date', text: 'Placeholder: topic you explained or learned with classmates.' }
];

// --- A7. Skills (level is 0-100; these are only STARTING values. Edit them on the page!) ---
// Choose levels that honestly match where you are today.
const defaultSkills = [
  { group: 'Programming Languages', icon: 'code', items: [
    { name: 'C', level: 40 }, { name: 'Python', level: 40 }, { name: 'Java', level: 25 }, { name: 'JavaScript', level: 30 } ] },
  { group: 'Web Development', icon: 'globe', items: [
    { name: 'HTML', level: 55 }, { name: 'CSS', level: 45 }, { name: 'JavaScript (Web)', level: 30 } ] },
  { group: 'CS Fundamentals', icon: 'cpu', items: [
    { name: 'Data Structures & Algorithms', level: 20 }, { name: 'Object-Oriented Programming', level: 25 },
    { name: 'Database Management Systems', level: 20 }, { name: 'Computer Networks', level: 15 }, { name: 'Operating Systems', level: 15 } ] },
  { group: 'Tools & Platforms', icon: 'tool', items: [
    { name: 'Git & GitHub', level: 25 }, { name: 'VS Code', level: 50 }, { name: 'MySQL', level: 20 }, { name: 'Linux Basics', level: 15 } ] }
];


/* =====================================================================
   PART B: HELPER FUNCTIONS
   ===================================================================== */

// Shortcuts so we type less
const $  = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));


// ---------- Icons (small inline SVG drawings, so no emoji or image files are needed) ----------
// To use one: ico('code'). In index.html: <span class="ico" data-icon="code"></span>
const iconPaths = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/>',
  'arrow-right': '<path d="M5 12h14M12 5l7 7-7 7"/>',
  'arrow-up': '<path d="M12 19V5M5 12l7-7 7 7"/>',
  external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14L21 3"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  code: '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',
  terminal: '<path d="M4 17l6-6-6-6M12 19h8"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
  tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  award: '<circle cx="12" cy="8" r="7"/><path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  mic: '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/>',
  zap: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
  trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2z"/>',
  building: '<path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 10h.01M15 10h.01"/>',
  graduation: '<path d="M12 3L1 9l11 6 11-6-11-6z"/><path d="M5 11.5V16c0 1.5 3 3 7 3s7-1.5 7-3v-4.5M23 9v6"/>',
  star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
  heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
  compass: '<circle cx="12" cy="12" r="10"/><path d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z"/>',
  lightbulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  'check-square': '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
  refresh: '<path d="M1 4v6h6"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
  x: '<path d="M18 6L6 18M6 6l12 12"/>',
  calculator: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/>',
  clipboard: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M8 12h8M8 16h5"/>',
  hash: '<path d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18"/>'
};

// Brand logos (solid shapes, so they are drawn differently from the line icons above)
const brandIcons = {
  github: '<path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.7 18.3.5 12 .5z"/>',
  linkedin: '<path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>'
};

// Returns the SVG markup for an icon name
function ico(name) {
  if (brandIcons[name]) {
    return `<svg class="ico-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">${brandIcons[name]}</svg>`;
  }
  return `<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${iconPaths[name] || ''}</svg>`;
}

// Fills every <span class="ico" data-icon="..."> found in index.html
function setupIcons() {
  $$('[data-icon]').forEach(el => { el.innerHTML = ico(el.dataset.icon); });
}

// Makes text safe before putting it into HTML (stops people injecting code)
function escapeHTML(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Browser storage can be blocked (private mode), so we wrap it in try/catch
function saveData(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
}
function loadData(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) { return fallback; }
}

// Shows a small message at the bottom of the screen
let toastTimer;
function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

// Returns the placeholder or the real image for a proof / certificate picture
function proofMarkup(image, altText, icon, label) {
  if (image) {
    return `<img src="${escapeHTML(image)}" alt="${escapeHTML(altText)}" loading="lazy">`;
  }
  return `<div class="proof-placeholder"><span class="p-icon" aria-hidden="true">${ico(icon)}</span><small>${label}</small></div>`;
}

// Is this a real link (not empty and not just "#")?
function hasRealLink(url) {
  return Boolean(url) && url !== '#';
}


/* =====================================================================
   PART C: FEATURES
   ===================================================================== */

/* ---------- C1. Responsive hamburger menu + smooth scrolling ---------- */
function setupNavigation() {
  const menu = $('#nav-menu');
  const toggle = $('#menu-toggle');
  const navbar = $('#navbar');

  function closeMenu() {
    menu.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  // Smooth scroll for every link that starts with "#"
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const id = link.getAttribute('href');
      if (id.length < 2) return;
      const target = $(id);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', id);   // updates the address bar without jumping
      closeMenu();
    });
  });

  // Close the menu with the Escape key or when the window becomes wide again
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 1040) closeMenu(); });

  // Add a border/shadow to the navbar after scrolling a little
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

/* ---------- C2. Highlight the nav link of the section you are viewing ---------- */
function setupActiveNav() {
  const links = $$('.nav-link');
  const sections = links.map(link => $(link.getAttribute('href'))).filter(Boolean);

  // A section counts as "current" when it crosses the middle of the screen
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach(section => observer.observe(section));
}

/* ---------- C3. Dark / light mode ---------- */
function setupTheme() {
  const root = document.documentElement;
  const button = $('#theme-toggle');
  const icon = $('#theme-icon');
  const meta = $('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    icon.innerHTML = ico(theme === 'dark' ? 'sun' : 'moon');
    button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0B132B' : '#FBF7F2');
  }

  applyTheme(loadData('portfolio-theme', 'dark'));

  button.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    saveData('portfolio-theme', next);
  });
}

/* ---------- C4. Typing animation in the hero ---------- */
function setupTyping() {
  const output = $('#typing-text');
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  // People who prefer reduced motion just see the first phrase
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    output.textContent = typingPhrases[0];
    return;
  }

  function tick() {
    const phrase = typingPhrases[phraseIndex];
    charIndex += deleting ? -1 : 1;
    output.textContent = phrase.slice(0, charIndex);

    let delay = deleting ? 40 : 85;
    if (!deleting && charIndex === phrase.length) {       // finished typing: pause
      deleting = true;
      delay = 1600;
    } else if (deleting && charIndex === 0) {             // finished deleting: next phrase
      deleting = false;
      phraseIndex = (phraseIndex + 1) % typingPhrases.length;
      delay = 400;
    }
    setTimeout(tick, delay);
  }
  tick();
}

/* ---------- C5. Scroll reveal animation ---------- */
let revealObserver;
function setupReveal() {
  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);   // animate only once
      }
    });
  }, { threshold: 0.12 });
  watchRevealItems();
}

// Call this after adding new .reveal elements (the cards created by JavaScript)
function watchRevealItems() {
  $$('.reveal:not(.visible)').forEach(el => revealObserver.observe(el));
}

// Give grid children a small staggered delay so they appear one after another
function staggerChildren(container) {
  Array.from(container.children).forEach((child, i) => {
    child.classList.add('reveal');
    child.style.setProperty('--delay', (i % 6) * 0.08 + 's');
  });
}

/* ---------- C6. Back-to-top button ---------- */
function setupBackToTop() {
  const button = $('#back-to-top');
  window.addEventListener('scroll', () => {
    button.classList.toggle('show', window.scrollY > 600);
  }, { passive: true });
  button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------- C7. Popup (modal) used for certificate / proof preview ---------- */
let lastFocused = null;
function openModal({ title, image, icon, label, caption, link }) {
  const modal = $('#modal');
  lastFocused = document.activeElement;
  $('#modal-title').textContent = title;
  $('#modal-media').innerHTML = proofMarkup(image, title + ' preview', icon, label);
  $('#modal-caption').textContent = caption;

  const linkButton = $('#modal-link');
  if (hasRealLink(link)) {
    linkButton.href = link;
    linkButton.hidden = false;
  } else {
    linkButton.hidden = true;
  }
  modal.hidden = false;
  document.body.style.overflow = 'hidden';   // stop the page scrolling behind the popup
  $('#modal-close').focus();
}

function closeModal() {
  $('#modal').hidden = true;
  document.body.style.overflow = '';
  if (lastFocused) lastFocused.focus();
}

function setupModal() {
  $('#modal-close').addEventListener('click', closeModal);
  // Clicking the dark background (outside the white box) closes it too
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#modal').hidden) closeModal(); });
}

/* ---------- C8. Skills: show, edit, remove, add ---------- */
const SKILLS_KEY = 'portfolio-skills-v1';
let skills = loadData(SKILLS_KEY, null) || JSON.parse(JSON.stringify(defaultSkills));  // copy so the defaults stay safe

function levelLabel(level) {
  if (level < 25) return 'Just starting';
  if (level < 50) return 'Learning';
  if (level < 75) return 'Comfortable';
  return 'Confident';
}

function renderSkills() {
  const container = $('#skills-container');
  container.innerHTML = '';
  let total = 0;

  skills.forEach((group, groupIndex) => {
    if (group.items.length === 0) return;      // hide empty groups
    total += group.items.length;

    const card = document.createElement('article');
    card.className = 'card skill-group reveal visible';
    card.innerHTML = `<h3><span class="g-icon" aria-hidden="true">${ico(group.icon)}</span>${escapeHTML(group.group)}</h3>` +
      group.items.map((skill, skillIndex) => `
        <div class="skill">
          <div class="skill-top">
            <span>${escapeHTML(skill.name)} <span class="skill-level">${levelLabel(skill.level)} · ${skill.level}%</span></span>
            <span class="skill-controls">
              <button class="mini-btn" type="button" data-action="down" data-g="${groupIndex}" data-s="${skillIndex}" aria-label="Lower ${escapeHTML(skill.name)} level">−</button>
              <button class="mini-btn" type="button" data-action="up" data-g="${groupIndex}" data-s="${skillIndex}" aria-label="Raise ${escapeHTML(skill.name)} level">+</button>
              <button class="mini-btn danger" type="button" data-action="remove" data-g="${groupIndex}" data-s="${skillIndex}" aria-label="Remove ${escapeHTML(skill.name)}">✕</button>
            </span>
          </div>
          <div class="skill-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${skill.level}" aria-label="${escapeHTML(skill.name)} level">
            <div class="skill-fill" data-level="${skill.level}"></div>
          </div>
        </div>`).join('');
    container.appendChild(card);
  });

  $('#skills-empty').hidden = total !== 0;

  // Fill the bars after a tiny delay so the width animation plays
  requestAnimationFrame(() => {
    $$('.skill-fill', container).forEach(bar => { bar.style.width = bar.dataset.level + '%'; });
  });
}

function setupSkills() {
  const container = $('#skills-container');
  const form = $('#skill-form');
  const groupSelect = $('#skill-group');
  const levelInput = $('#skill-level');
  const toggleButton = $('#skills-edit-toggle');

  function fillGroupSelect() {
    groupSelect.innerHTML = skills.map((g, i) => `<option value="${i}">${escapeHTML(g.group)}</option>`).join('');
  }

  // Edit mode on/off
  toggleButton.addEventListener('click', () => {
    const on = !container.classList.contains('editing');
    container.classList.toggle('editing', on);
    form.classList.toggle('open', on);
    toggleButton.setAttribute('aria-pressed', String(on));
    toggleButton.innerHTML = on ? ico('check') + ' Done editing' : ico('edit') + ' Edit skills';
  });

  // One listener handles all the − / + / x buttons (event delegation)
  container.addEventListener('click', event => {
    const button = event.target.closest('.mini-btn');
    if (!button) return;
    const group = skills[Number(button.dataset.g)];
    const skill = group.items[Number(button.dataset.s)];

    if (button.dataset.action === 'remove') {
      group.items.splice(Number(button.dataset.s), 1);
      showToast(skill.name + ' removed');
    } else {
      const change = button.dataset.action === 'up' ? 5 : -5;
      skill.level = Math.min(100, Math.max(0, skill.level + change));
    }
    saveData(SKILLS_KEY, skills);
    renderSkills();
  });

  // Add a new skill
  $('#skill-level-out').textContent = levelInput.value;
  levelInput.addEventListener('input', () => { $('#skill-level-out').textContent = levelInput.value; });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = $('#skill-name').value.trim();
    if (!name) return;
    skills[Number(groupSelect.value)].items.push({ name, level: Number(levelInput.value) });
    saveData(SKILLS_KEY, skills);
    renderSkills();
    form.reset();
    $('#skill-level-out').textContent = levelInput.value;
    showToast(name + ' added');
  });

  // Reset
  $('#skills-reset').addEventListener('click', () => {
    skills = JSON.parse(JSON.stringify(defaultSkills));
    saveData(SKILLS_KEY, skills);
    renderSkills();
    showToast('Skills reset to the default list');
  });

  fillGroupSelect();
  renderSkills();
}

/* ---------- C9. Achievements: stats, filter buttons, cards ---------- */
function setupAchievements() {
  const stats = $('#achievement-stats');
  const filters = $('#achievement-filters');
  const grid = $('#achievement-grid');
  let activeFilter = 'all';

  // Count per category
  stats.innerHTML = achievementCategories.map(cat => {
    const count = achievements.filter(a => a.category === cat.id).length;
    return `<div class="stat"><span class="s-icon" aria-hidden="true">${ico(cat.icon)}</span><span class="s-num">${count}</span><span class="s-label">${cat.label}</span></div>`;
  }).join('');

  // Filter buttons
  filters.innerHTML = `<button class="filter-btn active" type="button" data-filter="all" aria-pressed="true">All</button>` +
    achievementCategories.map(cat =>
      `<button class="filter-btn" type="button" data-filter="${cat.id}" aria-pressed="false">${ico(cat.icon)} ${cat.label}</button>`).join('');

  function draw() {
    const list = achievements.filter(a => activeFilter === 'all' || a.category === activeFilter);
    grid.innerHTML = list.map(a => {
      const cat = achievementCategories.find(c => c.id === a.category);
      const index = achievements.indexOf(a);
      return `
        <article class="card achievement-card">
          <button class="proof" type="button" data-index="${index}" aria-label="Preview proof for ${escapeHTML(a.title)}">
            ${proofMarkup(a.image, 'Proof for ' + a.title, 'file', 'Certificate / proof image placeholder')}
          </button>
          <div class="achievement-body">
            <div class="achievement-meta">
              <span class="cat-badge">${ico(cat.icon)} ${cat.label}</span>
              <span class="date-badge">${escapeHTML(a.date)}</span>
            </div>
            <h3>${escapeHTML(a.title)}</h3>
            <p>${escapeHTML(a.description)}</p>
            <div class="achievement-actions">
              ${a.sample ? '<span class="sample-pill">SAMPLE</span>' : ''}
              ${hasRealLink(a.link) ? `<a class="btn btn-outline btn-sm" href="${escapeHTML(a.link)}" target="_blank" rel="noopener noreferrer">View link ${ico('external')}</a>` : ''}
            </div>
          </div>
        </article>`;
    }).join('');
  }

  filters.addEventListener('click', event => {
    const button = event.target.closest('.filter-btn');
    if (!button) return;
    activeFilter = button.dataset.filter;
    $$('.filter-btn', filters).forEach(b => {
      b.classList.toggle('active', b === button);
      b.setAttribute('aria-pressed', String(b === button));
    });
    draw();
  });

  // Click a proof picture to open the preview popup
  grid.addEventListener('click', event => {
    const proof = event.target.closest('.proof');
    if (!proof) return;
    const a = achievements[Number(proof.dataset.index)];
    openModal({
      title: a.title, image: a.image, icon: 'file', label: 'Certificate / proof image placeholder',
      caption: a.image ? a.description : 'No proof image yet. Add one with image: "images/your-file.jpg" in js/script.js.',
      link: a.link
    });
  });

  draw();
}

/* ---------- C10. Project cards (with hover tilt) ---------- */
function setupProjects() {
  const grid = $('#project-grid');

  grid.innerHTML = projects.map((p, i) => `
    <article class="card project-card">
      <div class="project-preview">
        ${p.image ? `<img src="${escapeHTML(p.image)}" alt="Preview of ${escapeHTML(p.title)}" loading="lazy">`
                  : `<span class="p-emoji" role="img" aria-label="${escapeHTML(p.title)} preview placeholder">${ico(p.icon)}</span>
                     <span class="p-note">preview placeholder</span>`}
      </div>
      <div class="project-body">
        <span class="tag tag-soft status-pill">${escapeHTML(p.status || 'Project')}</span>
        <h3>${escapeHTML(p.title)}</h3>
        <p>${escapeHTML(p.description)}</p>
        <div class="tech-list">${p.tech.map(t => `<span class="tech">${escapeHTML(t)}</span>`).join('')}</div>
        <div class="project-links">
          <a class="btn btn-outline btn-sm" href="${escapeHTML(p.github)}" target="_blank" rel="noopener noreferrer" data-kind="GitHub repository" data-i="${i}">${ico('github')} GitHub</a>
          <a class="btn btn-primary btn-sm" href="${escapeHTML(p.demo)}" target="_blank" rel="noopener noreferrer" data-kind="Live demo" data-i="${i}">Live Demo ${ico('external')}</a>
        </div>
      </div>
    </article>`).join('');

  staggerChildren(grid);

  // Links that are still "#" show a reminder instead of doing nothing
  grid.addEventListener('click', event => {
    const link = event.target.closest('.project-links a');
    if (link && !hasRealLink(link.getAttribute('href'))) {
      event.preventDefault();
      showToast(link.dataset.kind + ' link not added yet. Add it in js/script.js.');
    }
  });

  // 3D tilt + moving glow, but only for mouse users and when motion is allowed
  const canTilt = window.matchMedia('(hover: hover)').matches &&
                  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canTilt) return;

  $$('.project-card', grid).forEach(card => {
    card.addEventListener('mousemove', event => {
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;    // 0 to 1
      const y = (event.clientY - box.top) / box.height;    // 0 to 1
      card.style.setProperty('--ry', ((x - 0.5) * 8) + 'deg');
      card.style.setProperty('--rx', ((0.5 - y) * 8) + 'deg');
      card.style.setProperty('--mx', (x * 100) + '%');
      card.style.setProperty('--my', Math.min(y * 170, 170) + 'px');
    });
    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
}

/* ---------- C11. Certificates ---------- */
function setupCertificates() {
  const grid = $('#certificate-grid');

  grid.innerHTML = certificates.map((c, i) => `
    <article class="card cert-card">
      <div class="cert-thumb">
        ${c.image ? `<img src="${escapeHTML(c.image)}" alt="${escapeHTML(c.title)} certificate" loading="lazy">`
                  : `<div><span class="c-icon" aria-hidden="true">${ico(c.icon)}</span><small>Certificate image placeholder</small></div>`}
      </div>
      <div class="cert-body">
        <h3>${escapeHTML(c.title)}</h3>
        <p class="issuer">${escapeHTML(c.issuer)}</p>
        <p class="date">${escapeHTML(c.date)}</p>
        <button class="btn btn-primary btn-sm" type="button" data-i="${i}">View Certificate</button>
      </div>
    </article>`).join('');

  staggerChildren(grid);

  grid.addEventListener('click', event => {
    const button = event.target.closest('button[data-i]');
    if (!button) return;
    const c = certificates[Number(button.dataset.i)];
    openModal({
      title: c.title, image: c.image, icon: c.icon, label: 'Certificate image placeholder',
      caption: c.issuer + ' · ' + c.date,
      link: c.link
    });
  });
}

/* ---------- C12. Activities timeline ---------- */
function setupActivities() {
  const list = $('#activity-timeline');
  list.innerHTML = activities.map(a => `
    <li class="timeline-item">
      <span class="timeline-dot" aria-hidden="true"></span>
      <div class="card timeline-card">
        <div class="row">
          <span class="icon" aria-hidden="true">${ico(a.icon)}</span>
          <span class="tag">${escapeHTML(a.type)}</span>
          <span class="sample-pill">SAMPLE</span>
        </div>
        <h4>${escapeHTML(a.title)}</h4>
        <p class="meta">${escapeHTML(a.date)}</p>
        <p>${escapeHTML(a.text)}</p>
      </div>
    </li>`).join('');
  staggerChildren(list);
}

/* ---------- C13. Contact form validation ---------- */
function setupContactForm() {
  const form = $('#contact-form');
  const status = $('#form-status');

  // Each rule returns an error message, or "" when the value is fine
  const rules = {
    name(value) {
      if (value.length < 2) return 'Please enter your name (at least 2 characters).';
      return '';
    },
    email(value) {
      const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;      // something@something.xx
      if (!value) return 'Please enter your email address.';
      if (!pattern.test(value)) return 'That email address does not look right.';
      return '';
    },
    subject(value) {
      if (value.length < 3) return 'Please add a short subject (at least 3 characters).';
      return '';
    },
    message(value) {
      if (value.length < 10) return 'Your message should be at least 10 characters.';
      return '';
    }
  };

  // Checks a single field and shows or clears its error
  function validateField(name) {
    const input = form.elements[name];
    const message = rules[name](input.value.trim());
    $('#cf-' + name + '-error').textContent = message;
    input.closest('.field').classList.toggle('invalid', Boolean(message));
    input.setAttribute('aria-invalid', String(Boolean(message)));
    return message === '';
  }

  // Re-check a field as soon as the user leaves it, then while typing
  Object.keys(rules).forEach(name => {
    const input = form.elements[name];
    input.addEventListener('blur', () => validateField(name));
    input.addEventListener('input', () => {
      if (input.closest('.field').classList.contains('invalid')) validateField(name);
    });
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    status.textContent = '';

    // Check every field (don't stop at the first error)
    const results = Object.keys(rules).map(validateField);
    if (results.includes(false)) {
      const firstBad = Object.keys(rules).find(name => form.elements[name].getAttribute('aria-invalid') === 'true');
      form.elements[firstBad].focus();
      return;
    }

    // No server here, so open the visitor's email app with the message prepared.
    // EDIT: change the address below to your real email (must match the one in index.html)
    const myEmail = 'nashibbinu@gmail.com';
    const body = 'Name: ' + form.elements.name.value.trim() +
                 '\nEmail: ' + form.elements.email.value.trim() +
                 '\n\n' + form.elements.message.value.trim();
    const mailto = 'mailto:' + myEmail +
                   '?subject=' + encodeURIComponent(form.elements.subject.value.trim()) +
                   '&body=' + encodeURIComponent(body);

    status.textContent = 'Looks good! Opening your email app...';
    window.location.href = mailto;
    form.reset();
    Object.keys(rules).forEach(name => form.elements[name].removeAttribute('aria-invalid'));
  });
}

/* ---------- C13b. Resume button + profile photo ---------- */
function setupResumeAndPhoto() {
  // Resume: only download when a file has been set in resumeFile (Part A)
  const resumeBtn = $('#resume-btn');
  if (resumeFile) {
    resumeBtn.setAttribute('href', resumeFile);
  } else {
    resumeBtn.addEventListener('click', event => {
      event.preventDefault();
      showToast('Resume not added yet. Save your PDF in assets/ and set resumeFile in js/script.js.');
    });
  }

  // Photo: show images/profile.jpg if the file exists, otherwise keep the placeholder
  const photo = $('#profile-photo');
  const test = new Image();
  test.onload = () => {
    photo.src = photo.dataset.photo;
    photo.alt = 'Profile photo of Nashib P';
  };
  test.src = photo.dataset.photo;
}

/* ---------- C14. Footer year ---------- */
function setupFooterYear() {
  $('#year').textContent = new Date().getFullYear();
}


/* =====================================================================
   PART D: START-UP
   Order matters a little: reveal first, then the pieces that create cards.
   ===================================================================== */
setupIcons();
setupTheme();
setupNavigation();
setupActiveNav();
setupTyping();
setupReveal();
setupModal();
setupSkills();
setupAchievements();
setupProjects();
setupCertificates();
setupActivities();
setupContactForm();
setupResumeAndPhoto();
setupBackToTop();
setupFooterYear();
watchRevealItems();   // start watching the .reveal cards that were just created
