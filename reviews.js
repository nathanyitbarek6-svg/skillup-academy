/* SkillUp Academy | Reviews page: star ratings + featured-program grid with image sliders */
(function () {
    // 1) Stars: filled for the rating, faded for the rest
    document.querySelectorAll('.stars[data-rating]').forEach(box => {
        const r = parseInt(box.dataset.rating, 10) || 0;
        box.innerHTML = [1, 2, 3, 4, 5].map(i =>
            `<i class="fa-solid fa-star${i <= r ? '' : ' empty'}" aria-hidden="true"></i>`).join('');
    });

    // 2) Featured programs (images are free Unsplash photos; a gradient shows if one fails to load)
    const u = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=70`;
    const FEATURES = [
        { title: 'Full-Stack Web Fundamentals', badge: 'Best Seller', price: '3,500 ETB', tags: ['8 Weeks', 'HTML • CSS • JS'],
          text: 'Build real, responsive websites from scratch and publish a portfolio you can show to employers.',
          imgs: ['photo-1517694712202-14dd9538aa97', 'photo-1461749280684-dccba630e2f6', 'photo-1498050108023-c5249f4df085'] },
        { title: 'Mastering Figma & UI/UX', badge: 'Creative', price: '3,000 ETB', tags: ['6 Weeks', 'Design'],
          text: 'Learn user research, wireframes and polished prototypes in Figma with weekly mentor reviews.',
          imgs: ['photo-1561070791-2526d30994b8', 'photo-1581291518857-4e27b48ff24e', 'photo-1558655146-9f40138edfeb'] },
        { title: 'Digital Growth & Performance Ads', badge: 'New', price: '2,500 ETB', tags: ['5 Weeks', 'Marketing'],
          text: 'Plan campaigns, run social ads and read analytics to grow a business online.',
          imgs: ['photo-1460925895917-afdab827c52f', 'photo-1432888498266-38ffec3eaf0a', 'photo-1551288049-bebda4e38f71'] },
        { title: 'Python & Applied AI Bootcamp', badge: 'Popular', price: '4,000 ETB', tags: ['10 Weeks', 'Python • AI'],
          text: 'Go from Python basics to practical machine-learning projects that solve real problems.',
          imgs: ['photo-1555949963-ff9fe0c870eb', 'photo-1526374965328-7f61d4dc18c5', 'photo-1485827404703-89b55fcc595e'] },
        { title: 'Data Analytics & SQL Mastery', badge: 'In Demand', price: '3,200 ETB', tags: ['8 Weeks', 'SQL • Dashboards'],
          text: 'Query databases, clean data and build dashboards that turn numbers into decisions.',
          imgs: ['photo-1551288049-bebda4e38f71', 'photo-1543286386-713bdd548da4', 'photo-1504868584819-f8e8b4b6d7e3'] },
        { title: 'React & Modern Frontend Pro', badge: 'Advanced', price: '3,800 ETB', tags: ['8 Weeks', 'React'],
          text: 'Build fast, component-based apps with React and modern tooling used by professional teams.',
          imgs: ['photo-1633356122544-f134324a6cee', 'photo-1587620962725-abab7fe55159', 'photo-1542831371-29b0f74f9713'] }
    ];

    const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    const grid = document.getElementById('feature-grid');
    if (!grid) return;

    grid.innerHTML = FEATURES.map((f, i) => `
        <article class="feat-card card-luxury" data-slider data-index="${i}">
            <div class="feat-media" role="group" aria-roledescription="carousel" aria-label="${esc(f.title)} photos">
                <div class="feat-track">${f.imgs.map((id, n) =>
                    `<img src="${u(id)}" alt="${esc(f.title)} photo ${n + 1}" loading="lazy" onerror="this.style.visibility='hidden'">`).join('')}</div>
                <span class="feat-badge">${esc(f.badge)}</span>
                <span class="feat-price">${esc(f.price)}</span>
                <button type="button" class="feat-nav prev" aria-label="Previous image"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i></button>
                <button type="button" class="feat-nav next" aria-label="Next image"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>
                <div class="feat-dots">${f.imgs.map((_, n) => `<button type="button" aria-label="Show image ${n + 1}" class="${n ? '' : 'on'}"></button>`).join('')}</div>
            </div>
            <div class="p-6 flex flex-col gap-3 flex-1">
                <div class="feat-tags">${f.tags.map(t => `<span class="feat-tag">${esc(t)}</span>`).join('')}</div>
                <h3 class="font-serif text-lg font-black text-obsidian-900 dark:text-cream-100">${esc(f.title)}</h3>
                <p class="text-xs text-obsidian-800 dark:text-cream-300 leading-relaxed flex-1">${esc(f.text)}</p>
                <button type="button" class="feat-link self-start" data-enroll="${esc(f.title)}">Enroll Now <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>
            </div>
        </article>`).join('');

    // 3) Slider behaviour (buttons, dots, auto-play that pauses on hover/focus)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    grid.querySelectorAll('[data-slider]').forEach(card => {
        const track = card.querySelector('.feat-track');
        const dots = [...card.querySelectorAll('.feat-dots button')];
        const total = dots.length;
        const rtl = () => document.documentElement.dir === 'rtl';
        let cur = 0, paused = false;
        const go = n => {
            cur = (n + total) % total;
            track.style.transform = `translateX(${rtl() ? '' : '-'}${cur * 100}%)`;
            dots.forEach((d, k) => d.classList.toggle('on', k === cur));
        };
        card.querySelector('.prev').addEventListener('click', () => go(cur - 1));
        card.querySelector('.next').addEventListener('click', () => go(cur + 1));
        dots.forEach((d, k) => d.addEventListener('click', () => go(k)));
        ['mouseenter', 'focusin'].forEach(e => card.addEventListener(e, () => paused = true));
        ['mouseleave', 'focusout'].forEach(e => card.addEventListener(e, () => paused = false));
        if (!reduce) setInterval(() => { if (!paused && !document.hidden) go(cur + 1); }, 3800 + Number(card.dataset.index) * 400);
    });

    grid.addEventListener('click', e => {
        const b = e.target.closest('[data-enroll]');
        if (b && typeof openEnrollModal === 'function') openEnrollModal(b.dataset.enroll);
    });

    // 4) Statistics: count up once when the box scrolls into view
    const box = document.querySelector('.stats-box');
    if (box) {
        const run = () => {
            box.querySelectorAll('[data-count]').forEach(el => {
                const end = Number(el.dataset.count), t0 = performance.now(), dur = 1600;
                const fmt = n => n.toLocaleString('en-US');
                const tick = now => {
                    const p = Math.min(1, (now - t0) / dur);
                    el.textContent = fmt(Math.round(end * (1 - Math.pow(1 - p, 3))));
                    if (p < 1) requestAnimationFrame(tick);
                };
                if (reduce) el.textContent = fmt(end); else requestAnimationFrame(tick);
            });
            box.querySelectorAll('[data-width]').forEach(el => { el.style.width = el.dataset.width + '%'; });
        };
        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { run(); io.disconnect(); } }, { threshold: 0.35 });
            io.observe(box);
        } else run();
    }
})();
