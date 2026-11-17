// Footer year
function updateYear() {
    const el = document.getElementById('current-year');
    if (el) el.textContent = new Date().getFullYear();
}

// i3status clock: "17/11 18:40"
function startClock() {
    const clocks = document.querySelectorAll('.clock');
    if (!clocks.length) return;
    const pad = n => String(n).padStart(2, '0');
    const tick = () => {
        const d = new Date();
        const text = `${pad(d.getDate())}/${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
        clocks.forEach(c => {
            c.textContent = text;
            c.setAttribute('datetime', d.toISOString());
        });
    };
    tick();
    setInterval(tick, 15000);
}

// Highlight the workspace matching the section on screen (home page only)
function setupActiveWorkspace() {
    const links = Array.from(document.querySelectorAll('.main-nav a[href^="#"]'));
    if (!links.length) return;
    const sections = links
        .map(link => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    const setActive = id => {
        links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
    };

    const update = () => {
        const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        if (nearBottom) return setActive(sections[sections.length - 1].id);
        const line = window.innerHeight * 0.35;
        let current = sections[0];
        for (const s of sections) {
            if (s.getBoundingClientRect().top <= line) current = s;
        }
        setActive(current.id);
    };

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => { update(); ticking = false; });
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
}

document.addEventListener('DOMContentLoaded', () => {
    updateYear();
    startClock();
    setupActiveWorkspace();
});
