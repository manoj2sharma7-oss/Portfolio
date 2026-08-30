/* ── DATA ── */
const skills = [
    { icon: '⚛️', name: 'React', pct: 90 },
    { icon: '🟨', name: 'JavaScript', pct: 92 },
    { icon: '🔷', name: 'TypeScript', pct: 82 },
    { icon: '🌐', name: 'HTML & CSS', pct: 95 },
    { icon: '🟢', name: 'Node.js', pct: 80 },
    { icon: '️', name: 'MongoDB', pct: 78 },
    { icon: '🐘', name: 'PostgreSQL', pct: 72 },
    { icon: '🐳', name: 'Docker', pct: 68 },
    { icon: '☁️', name: 'AWS', pct: 65 },
    { icon: '📦', name: 'Git & GitHub', pct: 90 },
    { icon: '🎨', name: 'Figma', pct: 70 },
];

// const projects = [
//     { thumb: 't1', image: 'ec.png', tags: ['React', 'Node.js', 'MongoDB'], title: 'E-Commerce Platform', desc: 'Full-stack shopping experience with real-time inventory, Stripe payments, and admin dashboard.', demo: '#', github: '#' },
//     { thumb: 't2', image: 'data.jpg', tags: ['Next.js', 'Tailwind', 'Prisma'], title: 'Analytics Dashboard', desc: 'Data visualization platform with interactive charts, custom reports, and team collaboration.', demo: '#', github: '#' },
//     { thumb: 't3', image: 'home-page.png', tags: ['React', 'Socket.io', 'Redis'], title: 'Real-Time Chat App', desc: 'WebSocket-powered messaging with rooms, file sharing, and end-to-end encryption.', demo: '#', github: '#' },
//     { thumb: 't4', image: 's-4.jpg', tags: ['Python', 'FastAPI', 'OpenAI'], title: 'AI Content Generator', desc: 'GPT-4 powered tool for generating, editing, and optimizing marketing content at scale.', demo: '#', github: '#' },
// ];

const experiences = [
    { icon: '🏢', date: '2023 – Present', role: 'Senior Frontend Developer', company: 'Tech Startup Inc. · Full-time', desc: 'Led the redesign of the core product UI, improving performance by 40% and user retention by 25%. Mentored a team of 3 junior devs.' },
    { icon: '💻', date: '2022 – 2023', role: 'Full-Stack Developer', company: 'Digital Agency Co. · Full-time', desc: 'Built and maintained 10+ client web applications using React, Node.js, and PostgreSQL. Collaborated closely with design and product teams.' },
    { icon: '🚀', date: '2021 – 2022', role: 'Junior Web Developer', company: 'Freelance · Contract', desc: 'Delivered responsive websites and small web apps for local businesses and startups. Handled full project lifecycle from scoping to deployment.' },
];

/* ── RENDER SKILLS ── */
const sg = document.getElementById('skillsGrid');
skills.forEach((s, i) => {
    const delay = i < 4 ? `reveal-delay-${i + 1}` : '';
    sg.innerHTML += `<div class="skill-card reveal ${delay}" style="--pct:${s.pct}%">
      <div class="skill-icon">${s.icon}</div>
      <div class="skill-name">${s.name}</div>
      <div class="skill-bar"><div class="skill-fill"></div></div>
      <div class="skill-pct">${s.pct}%</div>
    </div>`;
});

/* ── RENDER PROJECTS ── */
const pg = document.getElementById('projectsGrid');
projects.forEach((p, i) => {
    const delay = i < 3 ? `reveal-delay-${i + 1}` : '';
    pg.innerHTML += `<div class="project-card reveal ${delay}">
      <div class="project-thumb ${p.thumb}">
        ${p.image ? `<img src="${p.image}" alt="${p.title}" class="project-image" />` : p.emoji}
      </div>
      <div class="project-body">
        <div class="project-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        <div class="project-title">${p.title}</div>
        <p class="project-desc">${p.desc}</p>
        <div class="project-links">
          <a href="${p.demo}" class="project-link">Live Demo →</a>
          <a href="${p.github}" class="project-link">GitHub →</a>
        </div>
      </div>
    </div>`;
});

/* ── RENDER TIMELINE ── */
const tl = document.getElementById('timeline');
experiences.forEach((e, i) => {
    tl.innerHTML += `<div class="timeline-item reveal reveal-delay-${i + 1}">
      <div class="timeline-dot">${e.icon}</div>
      <div class="timeline-content">
        <div class="timeline-meta"><span class="timeline-date">${e.date}</span></div>
        <div class="timeline-role">${e.role}</div>
        <div class="timeline-company">${e.company}</div>
        <p class="timeline-desc">${e.desc}</p>
      </div>
    </div>`;
});

/* ── SCROLL REVEAL ── */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(el => {
        if (!el.isIntersecting) return;
        el.target.classList.add('visible');
        if (el.target.querySelector('.skill-fill')) el.target.classList.add('animated');
        observer.unobserve(el.target);
    });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ── COUNTER ANIMATION ── */
const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = +el.dataset.count;
        let current = 0;
        const step = target / 60;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) { el.textContent = target + '+'; clearInterval(timer); }
            else el.textContent = Math.floor(current) + '+';
        }, 25);
        counterObs.unobserve(el);
    });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(c => counterObs.observe(c));

/* ── THEME TOGGLE ── */
const themeBtn = document.getElementById('themeBtn');
let dark = true;
themeBtn.addEventListener('click', () => {
    dark = !dark;
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    themeBtn.textContent = dark ? '🌙' : '☀️';
});

/* ── HAMBURGER MENU ── */
const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');
let menuOpen = false;
menuBtn.addEventListener('click', () => {
    menuOpen = !menuOpen;
    menuBtn.classList.toggle('open', menuOpen);
    mobileNav.classList.toggle('open', menuOpen);
    menuBtn.setAttribute('aria-label', menuOpen ? 'Close menu' : 'Open menu');
});
function closeMenu() {
    menuOpen = false;
    menuBtn.classList.remove('open');
    mobileNav.classList.remove('open');
    menuBtn.setAttribute('aria-label', 'Open menu');
}
// Close on outside click
document.addEventListener('click', (e) => {
    if (menuOpen && !menuBtn.contains(e.target) && !mobileNav.contains(e.target)) closeMenu();
});

/* ── SCROLL TO TOP ── */
const scrollBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
    scrollBtn.classList.toggle('show', window.scrollY > 400);
});

/* ── CONTACT FORM — sends via mailto to manoj7sharma8@gmail.com ── */
function handleSubmit(e) {
    e.preventDefault();
    const fname = document.getElementById('fname').value.trim();
    const lname = document.getElementById('lname').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!fname || !email || !message) {
        alert('Please fill in First Name, Email, and Message.');
        return;
    }

    const to = 'manoj7sharma8@gmail.com';
    const sub = encodeURIComponent(subject || 'Portfolio Contact');
    const body = encodeURIComponent(
        `Name: ${fname} ${lname}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${to}?subject=${sub}&body=${body}`;

    // Show toast
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
}
