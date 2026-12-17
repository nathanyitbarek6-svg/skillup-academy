/* ==========================================================================
   SkillUp Academy | Shared layout
   Injects the header, hamburger drawer, modals, chat widget and footer into
   every page so they only live in ONE place. Load this BEFORE script.js.
   ========================================================================== */
(function () {
    const body = document.body;
    const page = body.dataset.page || '';
    const isHome = page === 'home';

    const NAV = [
        { href: 'index.html', key: 'nav_home', label: 'Home', page: 'home' },
        { href: 'about.html', key: 'nav_about', label: 'About Us', page: 'about' },
        { href: 'courses.html', key: 'nav_courses', label: 'Courses', page: 'courses' },
        { href: 'dashboard.html', key: 'nav_dashboard', label: 'Dashboard', page: 'dashboard' },
        { href: 'motivation.html', key: 'nav_motivation', label: 'Motivation', page: 'motivation' },
        { href: 'reviews.html', key: 'nav_reviews', label: 'Reviews', page: 'reviews' },
        { href: 'contact.html', key: 'nav_contact', label: 'Contact', page: 'contact', drawerOnly: true },
        { href: 'index.html#status', key: 'nav_matrix', label: 'Roadmap', page: '' }
    ];

    const LANGS = [
        ['en', 'English (EN)'], ['am', 'አማርኛ (AM)'], ['om', 'Afaan Oromoo (OM)'], ['ti', 'ትግርኛ (TI)'],
        ['so', 'Soomaali (SO)'], ['fr', 'Français (FR)'], ['ar', 'العربية (AR)'], ['es', 'Español (ES)'],
        ['sw', 'Kiswahili (SW)'], ['zh', '中文 (ZH)']
    ];

    const PROGRAMS = [
        ['Full-Stack Web Fundamentals', '3,500 ETB'],
        ['Mastering Figma & UI/UX', '3,000 ETB'],
        ['Digital Growth & Performance Ads', '2,500 ETB'],
        ['Python & Applied AI Bootcamp', '4,000 ETB'],
        ['Data Analytics & SQL Mastery', '3,200 ETB'],
        ['React & Modern Frontend Pro', '3,800 ETB']
    ];

    // Social media links: replace each URL with your academy's own profile page.
    const SOCIALS = [
        ['Instagram', 'fa-instagram', 'https://www.instagram.com/'],
        ['Facebook', 'fa-facebook-f', 'https://www.facebook.com/'],
        ['X (Twitter)', 'fa-x-twitter', 'https://x.com/'],
        ['LinkedIn', 'fa-linkedin-in', 'https://www.linkedin.com/'],
        ['YouTube', 'fa-youtube', 'https://www.youtube.com/']
    ];

    const socialLinks = SOCIALS.map(([name, icon, url]) =>
        `<a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${name}" title="${name}" class="w-7 h-7 rounded-lg border border-gold-500/30 flex items-center justify-center text-xs text-obsidian-900 dark:text-cream-100 hover:text-gold-500 hover:border-gold-500 transition-all"><i class="fa-brands ${icon}" aria-hidden="true"></i></a>`
    ).join('');

    const langOptions = LANGS.map(([v, l]) =>
        `<option value="${v}" class="bg-cream-100 dark:bg-obsidian-900 text-obsidian-900 dark:text-cream-100">${l}</option>`
    ).join('');

    const programOptions = PROGRAMS.map(([n, p]) => `<option value="${n}">${n} (${p})</option>`).join('');

    const desktopNav = NAV.filter(n => !n.drawerOnly).map(n =>
        `<a href="${n.href}" data-i18n="${n.key}" class="nav-single-line transition-colors ${n.page === page ? 'text-gold-500' : 'hover:text-gold-500'}"${n.page === page ? ' aria-current="page"' : ''}>${n.label}</a>`
    ).join('');

    const drawerNav = NAV.map(n =>
        `<a href="${n.href}" data-i18n="${n.key}" class="block px-3 py-2 rounded-lg text-xs transition-colors ${n.page === page ? 'bg-gold-500/10 font-bold text-gold-500' : 'font-semibold text-obsidian-800 dark:text-cream-200 hover:text-gold-500'}"${n.page === page ? ' aria-current="page"' : ''}>${n.label}</a>`
    ).join('');

    const panelToggle = (extra) => isHome ? `
        <button type="button" data-panel-toggle aria-label="Hide quick panel" aria-expanded="true" aria-controls="right-side-panel" title="Quick panel"
                class="${extra} p-2.5 rounded-xl bg-cream-200 dark:bg-obsidian-800 border border-gold-500/30 text-gold-500 hover:border-gold-500 transition-all">
            <i class="fa-solid fa-table-columns text-sm"></i>
        </button>` : '';

    const header = `
    <a href="#main" class="skip-link">Skip to main content</a>
    <div id="scroll-progress" aria-hidden="true"></div>
    <canvas id="particleCanvas" aria-hidden="true"></canvas>
    <div id="cursor-dot" aria-hidden="true"></div>
    <div id="cursor-ring" aria-hidden="true"></div>

    <div id="toast-banner" role="status" aria-live="polite" class="fixed top-24 end-5 z-[10005] hidden max-w-sm card-luxury px-5 py-4 rounded-2xl border-gold-500 shadow-2xl flex items-center gap-3">
        <i class="fa-solid fa-circle-check text-gold-500 text-lg"></i>
        <p id="toast-message" class="text-xs font-bold text-obsidian-900 dark:text-cream-100"></p>
    </div>

    <header class="fixed top-0 left-0 right-0 transition-all duration-300 bg-cream-100/95 dark:bg-obsidian-900/95 backdrop-blur-md border-b border-gold-500/20">
        <nav aria-label="Social media" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-1.5 flex justify-end gap-2 min-[1536px]:hidden">${socialLinks}</nav>
        <div class="max-w-7xl min-[1536px]:max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 h-[4.5rem] min-[1536px]:h-20 flex items-center justify-between gap-2 sm:gap-4">
            <div class="flex items-center gap-2 sm:gap-3 nav-single-line">
                <button id="mobile-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer"
                        class="p-2.5 rounded-xl bg-cream-200 dark:bg-obsidian-800 border border-gold-500/30 text-obsidian-900 dark:text-cream-100 hover:border-gold-500 transition-all">
                    <i id="hamburger-icon" class="fa-solid fa-bars text-base"></i>
                </button>
                <a href="index.html" class="flex items-center gap-2 sm:gap-3 group nav-single-line">
                    <div class="w-11 h-11 rounded-2xl bg-gradient-to-tr from-obsidian-950 via-gold-600 to-gold-400 p-0.5 shadow-lg group-hover:scale-105 transition-transform">
                        <div class="w-full h-full bg-cream-100 dark:bg-obsidian-900 rounded-[14px] flex items-center justify-center">
                            <span class="font-serif text-lg font-extrabold text-gold-500">XG</span>
                        </div>
                    </div>
                    <div class="flex flex-col">
                        <span class="font-serif text-base sm:text-lg font-black text-obsidian-900 dark:text-cream-100 tracking-wide">SkillUp<span class="text-gold-500"> Academy</span></span>
                        <span class="hidden sm:block text-xs text-gold-600 font-bold tracking-wider">XG-VISION Tech Campus</span>
                    </div>
                </a>
            </div>

            <nav aria-label="Primary Navigation" class="hidden xl:flex items-center gap-5 text-xs font-bold tracking-wide text-obsidian-900 dark:text-cream-200">
                ${desktopNav}
            </nav>

            <nav aria-label="Social media links" class="hidden min-[1536px]:flex items-center gap-1.5 shrink-0">${socialLinks}</nav>

            <div class="hidden md:flex items-center gap-2.5 nav-single-line">
                <div class="relative flex items-center bg-cream-200 dark:bg-obsidian-800 border border-gold-500/30 rounded-xl px-2.5 py-1.5 hover:border-gold-500 transition-all">
                    <i class="fa-solid fa-globe text-gold-500 text-xs me-1.5"></i>
                    <label for="lang-select" class="sr-only">Select Language</label>
                    <select id="lang-select" onchange="changeLanguage(this.value)" class="bg-transparent text-xs font-bold text-obsidian-900 dark:text-cream-100 focus:outline-none cursor-pointer">${langOptions}</select>
                </div>
                <button onclick="toggleTheme()" aria-label="Toggle dark mode" class="p-2.5 rounded-xl bg-cream-200 dark:bg-obsidian-800 border border-gold-500/30 text-gold-500 hover:border-gold-500 transition-all nav-single-line">
                    <i id="theme-icon" class="fa-solid fa-moon text-sm"></i>
                </button>
                <div id="header-auth-slot" class="flex items-center gap-2 nav-single-line">
                    <button onclick="openAuthModal('login')" data-i18n="btn_login" class="px-3.5 py-2 text-xs font-bold text-obsidian-900 dark:text-cream-200 hover:text-gold-500 transition-colors nav-single-line">Sign In</button>
                </div>
                <button onclick="openEnrollModal('Full-Stack Web Fundamentals')" data-i18n="btn_register" class="hidden lg:inline-flex btn-gold-shimmer px-4 py-2.5 rounded-xl text-xs font-extrabold shadow-md nav-single-line">Register Now</button>
                ${panelToggle('')}
            </div>

            <div class="flex md:hidden items-center gap-2 nav-single-line">
                <button onclick="toggleTheme()" aria-label="Toggle dark mode" class="p-2.5 rounded-xl bg-cream-200 dark:bg-obsidian-800 border border-gold-500/30 text-gold-500">
                    <i id="theme-icon-mobile" class="fa-solid fa-moon text-sm"></i>
                </button>
                ${panelToggle('')}
            </div>
        </div>
    </header>

    <div id="drawer-backdrop" aria-hidden="true" class="fixed inset-0 z-[10000] bg-obsidian-950/75 backdrop-blur-sm opacity-0 pointer-events-none transition-opacity duration-300"></div>

    <aside id="mobile-drawer" aria-label="Navigation menu" aria-hidden="true"
           class="fixed top-0 bottom-0 start-0 z-[10001] w-64 max-w-[85vw] flex flex-col justify-between px-5 py-6 overflow-y-auto bg-cream-100 dark:bg-obsidian-950 border-e border-gold-500/20 shadow-2xl -translate-x-full rtl:translate-x-full invisible transition-[transform,visibility] duration-300">
        <div>
            <div class="flex items-center justify-between pb-6">
                <a href="index.html" class="flex items-center gap-2.5">
                    <div class="w-9 h-9 rounded-lg bg-gradient-to-tr from-obsidian-950 via-gold-600 to-gold-400 p-0.5">
                        <div class="w-full h-full bg-cream-100 dark:bg-obsidian-900 rounded-[6px] flex items-center justify-center">
                            <span class="font-serif text-xs font-extrabold text-gold-500">XG</span>
                        </div>
                    </div>
                    <span class="font-serif text-sm font-black tracking-wide text-obsidian-900 dark:text-cream-100">SKILLUP ACADEMY</span>
                </a>
                <button id="drawer-close" type="button" onclick="closeMobileDrawer()" aria-label="Close navigation menu" class="w-9 h-9 rounded-lg text-obsidian-800 dark:text-cream-300 hover:text-gold-500 flex items-center justify-center transition-colors">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>

            <nav aria-label="Mobile Navigation" class="space-y-1.5">${drawerNav}</nav>

            <div class="mt-6 pt-4 border-t border-gold-500/15 flex items-center justify-between gap-2">
                <label for="lang-select-mobile" class="text-xs font-semibold text-gold-600 dark:text-gold-400">Language</label>
                <select id="lang-select-mobile" onchange="changeLanguage(this.value)" class="px-2.5 py-1.5 rounded-lg bg-cream-200 dark:bg-obsidian-900 border border-gold-500/25 text-xs font-bold text-obsidian-900 dark:text-cream-100 focus:outline-none">${langOptions}</select>
            </div>
            <div class="mt-3 flex items-center justify-between gap-2">
                <span id="rm-label" class="text-xs font-semibold text-gold-600 dark:text-gold-400">Reduce animations</span>
                <button type="button" id="reduce-motion-toggle" role="switch" aria-checked="false" aria-labelledby="rm-label" class="motion-switch"><span class="motion-switch-knob"></span></button>
            </div>
        </div>

        <div id="mobile-auth-slot" class="pt-4 border-t border-gold-500/15 flex flex-col gap-2 mt-6">
            <button onclick="closeMobileDrawer(); openAuthModal('login');" data-i18n="btn_login" class="w-full py-2.5 rounded-lg bg-cream-200 dark:bg-obsidian-900 border border-gold-500/25 font-bold text-xs text-obsidian-900 dark:text-cream-100 hover:border-gold-500 transition-all">Sign In</button>
            <button onclick="closeMobileDrawer(); openEnrollModal('Full-Stack Web Fundamentals');" data-i18n="btn_register" class="w-full btn-gold-shimmer py-2.5 rounded-lg text-xs font-black">Register Now</button>
        </div>
    </aside>`;

    const footer = isHome ? '' : `
    <footer class="bg-cream-200 dark:bg-obsidian-950 border-t border-gold-500/30 py-10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-obsidian-800 dark:text-cream-300">
            <span class="font-serif text-base font-black text-obsidian-900 dark:text-cream-100 whitespace-nowrap">SkillUp<span class="text-gold-500"> Academy</span></span>
            <p>© 2026 SkillUp Academy (XG-VISION Tech Campus). All rights reserved.</p>
            <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
                <a href="index.html" class="hover:text-gold-500 font-bold">Home</a>
                <a href="about.html" class="hover:text-gold-500 font-bold">About Us</a>
                <a href="courses.html" class="hover:text-gold-500 font-bold">Courses</a>
                <a href="dashboard.html" class="hover:text-gold-500 font-bold">Dashboard</a>
                <a href="motivation.html" class="hover:text-gold-500 font-bold">Motivation</a>
                <a href="reviews.html" class="hover:text-gold-500 font-bold">Reviews</a>
                <a href="contact.html" class="hover:text-gold-500 font-bold">Contact</a>
            </div>
            <div class="flex gap-2">${socialLinks}</div>
        </div>
    </footer>`;

    const videoEnrollBtn = page === 'dashboard' ? '' :
        `<button id="video-enroll-btn" type="button" class="w-full sm:w-auto btn-gold-shimmer px-6 py-2.5 rounded-xl text-xs">Enroll for Certificate</button>`;

    const modals = `
    <div id="video-modal" role="dialog" aria-modal="true" aria-labelledby="video-modal-title" class="fixed inset-0 z-[10003] flex items-center justify-center bg-obsidian-950/85 backdrop-blur-md hidden p-4">
        <div class="card-luxury w-full max-w-3xl p-6 sm:p-8 rounded-3xl border-gold-500 relative">
            <div class="flex items-center justify-between mb-4 gap-3">
                <div>
                    <span class="text-xs font-black tracking-widest text-gold-500">SkillUp Free Video Lab</span>
                    <h3 id="video-modal-title" class="font-serif text-xl sm:text-2xl font-black text-obsidian-900 dark:text-cream-100">Course Preview</h3>
                </div>
                <button onclick="closeVideoModal()" aria-label="Close video modal" class="w-9 h-9 shrink-0 rounded-xl bg-cream-200 dark:bg-obsidian-800 flex items-center justify-center text-obsidian-900 dark:text-cream-100 hover:text-gold-500"><i class="fa-solid fa-xmark text-lg"></i></button>
            </div>
            <div class="aspect-video w-full rounded-2xl overflow-hidden bg-obsidian-950 border border-gold-500/30">
                <iframe id="youtube-iframe" class="w-full h-full" src="" title="YouTube course video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>
            <div class="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <a id="youtube-external-link" href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" class="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors">
                    <i class="fa-brands fa-youtube text-base"></i><span>Open Full Course on YouTube</span>
                </a>
                ${videoEnrollBtn}
            </div>
        </div>
    </div>

    <div id="enroll-modal" role="dialog" aria-modal="true" aria-labelledby="enroll-modal-title" class="fixed inset-0 z-[10003] flex items-center justify-center bg-obsidian-950/80 backdrop-blur-md hidden p-4 overflow-y-auto">
        <div class="card-luxury w-full max-w-lg p-8 rounded-3xl border-gold-500 relative my-auto">
            <button onclick="closeEnrollModal()" aria-label="Close enrollment modal" class="absolute top-5 end-5 text-obsidian-800 dark:text-cream-300 hover:text-gold-500"><i class="fa-solid fa-xmark text-xl"></i></button>
            <h3 id="enroll-modal-title" class="font-serif text-2xl font-black text-obsidian-900 dark:text-cream-100 mb-1">Bootcamp Registration</h3>
            <p class="text-xs text-obsidian-800 dark:text-cream-300 mb-6">Send your registration request. The academy team will contact you with payment instructions to confirm your seat.</p>
            <form onsubmit="handleEnrollSubmit(event)" class="space-y-4">
                <div>
                    <label for="enroll-name" class="block text-xs font-bold text-gold-600 mb-1">Full Name</label>
                    <input id="enroll-name" type="text" required autocomplete="name" placeholder="e.g. Nathan Yitbarek" class="w-full px-4 py-3 rounded-xl bg-cream-100 dark:bg-obsidian-800 border border-gold-500/30 text-xs font-semibold focus:outline-none focus:border-gold-500">
                </div>
                <div>
                    <label for="enroll-phone" class="block text-xs font-bold text-gold-600 mb-1">Phone / Telegram Number</label>
                    <input id="enroll-phone" type="tel" required autocomplete="tel" placeholder="+251 9..." class="w-full px-4 py-3 rounded-xl bg-cream-100 dark:bg-obsidian-800 border border-gold-500/30 text-xs font-semibold focus:outline-none focus:border-gold-500">
                </div>
                <div>
                    <label for="modal-program-select" class="block text-xs font-bold text-gold-600 mb-1">Select Program</label>
                    <select id="modal-program-select" class="w-full px-4 py-3 rounded-xl bg-cream-100 dark:bg-obsidian-800 border border-gold-500/30 text-xs font-semibold focus:outline-none focus:border-gold-500">${programOptions}</select>
                </div>
                <fieldset>
                    <legend class="block text-xs font-bold text-gold-600 mb-2">Preferred Payment Method</legend>
                    <div class="grid grid-cols-3 gap-2.5">
                        <label class="p-3 rounded-xl border border-gold-500/30 bg-cream-100 dark:bg-obsidian-800 flex items-center gap-2 cursor-pointer hover:border-gold-500"><input type="radio" name="payment" value="Telebirr" checked class="accent-gold-500"><span class="text-xs font-bold">Telebirr</span></label>
                        <label class="p-3 rounded-xl border border-gold-500/30 bg-cream-100 dark:bg-obsidian-800 flex items-center gap-2 cursor-pointer hover:border-gold-500"><input type="radio" name="payment" value="CBE Birr" class="accent-gold-500"><span class="text-xs font-bold">CBE Birr</span></label>
                        <label class="p-3 rounded-xl border border-gold-500/30 bg-cream-100 dark:bg-obsidian-800 flex items-center gap-2 cursor-pointer hover:border-gold-500"><input type="radio" name="payment" value="Chapa" class="accent-gold-500"><span class="text-xs font-bold">Chapa</span></label>
                    </div>
                </fieldset>
                <button type="submit" class="w-full btn-gold-shimmer py-3.5 rounded-xl text-xs font-black mt-4 disabled:opacity-60">Send Registration Request</button>
            </form>
        </div>
    </div>

    <div id="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title" class="fixed inset-0 z-[10003] flex items-center justify-center bg-obsidian-950/80 backdrop-blur-md hidden p-4 overflow-y-auto">
        <div class="card-luxury w-full max-w-md p-8 rounded-3xl border-gold-500 relative my-auto">
            <button onclick="closeAuthModal()" aria-label="Close authentication modal" class="absolute top-5 end-5 text-obsidian-800 dark:text-cream-300 hover:text-gold-500"><i class="fa-solid fa-xmark text-xl"></i></button>
            <div class="flex gap-2 mb-6 mt-4 bg-cream-200 dark:bg-obsidian-800 p-1 rounded-2xl border border-gold-500/20">
                <button id="tab-login-btn" type="button" onclick="switchAuthTab('login')" class="flex-1 py-2 rounded-xl text-xs font-black bg-gold-500 text-obsidian-950 transition-all">Sign In</button>
                <button id="tab-signup-btn" type="button" onclick="switchAuthTab('signup')" class="flex-1 py-2 rounded-xl text-xs font-bold text-obsidian-800 dark:text-cream-200 transition-all">Create Account</button>
            </div>
            <div id="social-auth-box">
                <div class="grid grid-cols-2 gap-2.5">
                    <button type="button" onclick="openSocialAuth('Google')" class="py-2.5 rounded-xl bg-white text-[#1f1f1f] border border-gray-300 text-xs font-bold flex items-center justify-center gap-2 hover:shadow-md transition-all"><i class="fa-brands fa-google" style="color:#DB4437" aria-hidden="true"></i> Google</button>
                    <button type="button" onclick="openSocialAuth('Apple')" class="py-2.5 rounded-xl bg-black text-white border border-black text-xs font-bold flex items-center justify-center gap-2 hover:shadow-md transition-all"><i class="fa-brands fa-apple" aria-hidden="true"></i> Apple</button>
                </div>
                <div class="flex items-center gap-3 my-4 text-xs font-bold text-obsidian-800 dark:text-cream-300"><span class="flex-1 h-px bg-gold-500/30"></span>or use email<span class="flex-1 h-px bg-gold-500/30"></span></div>
            </div>
            <form id="social-form" onsubmit="handleSocialSubmit(event)" class="hidden space-y-4">
                <h3 id="social-title" class="font-serif text-xl font-black text-obsidian-900 dark:text-cream-100">Continue with Google</h3>
                <p class="text-xs text-obsidian-800 dark:text-cream-300 leading-relaxed">Demo sign-in: enter your name and email to create your student profile on this device. No password needed, and nothing is sent to Google or Apple.</p>
                <div>
                    <label for="social-name" class="block text-xs font-bold text-gold-600 mb-1">Full Name</label>
                    <input id="social-name" type="text" required autocomplete="name" placeholder="e.g. Nathan Yitbarek" class="w-full px-4 py-3 rounded-xl bg-cream-100 dark:bg-obsidian-800 border border-gold-500/30 text-xs font-semibold focus:outline-none focus:border-gold-500">
                </div>
                <div>
                    <label for="social-email" class="block text-xs font-bold text-gold-600 mb-1">Email Address</label>
                    <input id="social-email" type="email" required autocomplete="email" placeholder="you@gmail.com" class="w-full px-4 py-3 rounded-xl bg-cream-100 dark:bg-obsidian-800 border border-gold-500/30 text-xs font-semibold focus:outline-none focus:border-gold-500">
                </div>
                <button type="submit" class="w-full btn-gold-shimmer py-3.5 rounded-xl text-xs font-black">Continue</button>
                <button type="button" onclick="closeSocialAuth()" class="w-full text-xs font-bold text-obsidian-800 dark:text-cream-300 hover:text-gold-500">&larr; Back to sign in</button>
            </form>
            <h3 id="auth-modal-title" class="font-serif text-2xl font-black text-obsidian-900 dark:text-cream-100 mb-1">Welcome Back</h3>
            <p id="auth-modal-subtitle" class="text-xs text-obsidian-800 dark:text-cream-300 mb-6">Sign in with your SkillUp student account to access saved courses and certificates.</p>
            <form id="auth-form" onsubmit="handleAuthSubmit(event)" class="space-y-4">
                <div id="auth-name-group" class="hidden">
                    <label for="auth-name" class="block text-xs font-bold text-gold-600 mb-1">Full Name (Printed on Certificates)</label>
                    <input id="auth-name" type="text" autocomplete="name" placeholder="e.g. Nathan Yitbarek" class="w-full px-4 py-3 rounded-xl bg-cream-100 dark:bg-obsidian-800 border border-gold-500/30 text-xs font-semibold focus:outline-none focus:border-gold-500">
                </div>
                <div>
                    <label for="auth-email" class="block text-xs font-bold text-gold-600 mb-1">Email Address</label>
                    <input id="auth-email" type="email" required autocomplete="email" placeholder="student@skillup.et" class="w-full px-4 py-3 rounded-xl bg-cream-100 dark:bg-obsidian-800 border border-gold-500/30 text-xs font-semibold focus:outline-none focus:border-gold-500">
                </div>
                <div>
                    <label for="auth-password" class="block text-xs font-bold text-gold-600 mb-1">Password</label>
                    <div class="relative"><input id="auth-password" type="password" required minlength="6" autocomplete="current-password" placeholder="At least 6 characters" class="w-full pe-11 ps-4 py-3 rounded-xl bg-cream-100 dark:bg-obsidian-800 border border-gold-500/30 text-xs font-semibold focus:outline-none focus:border-gold-500"><button type="button" id="auth-pw-toggle" aria-label="Show password" aria-pressed="false" class="absolute top-1/2 -translate-y-1/2 end-2 w-8 h-8 flex items-center justify-center text-obsidian-800 dark:text-cream-300 hover:text-gold-500"><i class="fa-solid fa-eye" aria-hidden="true"></i></button></div>
                </div>
                <p id="auth-error-msg" role="alert" class="text-xs font-bold text-red-500 hidden"></p>
                <button id="auth-submit-btn" type="submit" class="w-full btn-gold-shimmer py-3.5 rounded-xl text-xs font-black">Sign In to Dashboard</button>
                <p class="text-xs text-obsidian-800 dark:text-cream-300 text-center leading-relaxed">Your account is stored on this device only. Don't reuse a password from another website.</p>
            </form>
        </div>
    </div>

    `;

    const chat = `
    <div class="sku-chat-root" id="skuChatRoot">
  <button
    type="button"
    class="sku-chat-fab"
    id="skuChatToggle"
    aria-label="Open SkillUp Assistant"
    aria-expanded="false"
    aria-controls="skuChatWindow"
  >
    <i class="fa-solid fa-comments" aria-hidden="true"></i>
    <span id="skuFabLabel">Ask SkillUp</span>
  </button>

  <section
    class="sku-chat-window"
    id="skuChatWindow"
    aria-label="SkillUp Academy Chat"
    hidden
  >
    <div class="sku-chat-header">
      <div class="sku-chat-brand">
        <span class="sku-avatar" aria-hidden="true">XG</span>
        <div>
          <strong id="skuChatTitle">SkillUp Assistant</strong>
          <span id="skuChatSubtitle">AI &amp; Real Person Support</span>
        </div>
      </div>

      <div class="sku-header-actions">
        <select id="skuBotLang" class="sku-lang-select" aria-label="Chatbot language">
          <option value="en">EN</option>
          <option value="am">አማርኛ</option>
          <option value="om">Oromoo</option>
        </select>
        <button type="button" class="sku-close-btn" id="skuChatClose" aria-label="Close chat">
          &times;
        </button>
      </div>
    </div>

    <div class="sku-mode-tabs">
      <button type="button" class="sku-tab-btn is-active" id="skuTabAi">AI Assistant</button>
      <button type="button" class="sku-tab-btn" id="skuTabHuman">Real Person Support</button>
    </div>

    <div class="sku-ai-panel" id="skuAiPanel">
      <div class="sku-messages" id="skuMessages" aria-live="polite"></div>
      <div class="sku-chips" id="skuChips"></div>
      <form class="sku-form" id="skuChatForm">
        <input
          type="text"
          id="skuChatInput"
          class="sku-input"
          placeholder="Ask about bootcamps, fees, Bole campus..."
          autocomplete="off"
        />
        <button type="submit" class="sku-send-btn" aria-label="Send message">
          <i class="fa-solid fa-paper-plane" aria-hidden="true"></i>
        </button>
      </form>
    </div>

    <div class="sku-human-panel" id="skuHumanPanel" hidden>
      <div class="sku-human-card" id="skuHumanContent"></div>
    </div>
  </section>
</div>`;

    body.insertAdjacentHTML('afterbegin', header);
    body.insertAdjacentHTML('beforeend', footer + modals + chat);

    // Skip-link target: the main content area of every page
    const mainEl = document.querySelector('main') || document.querySelector('.page-wrap');
    if (mainEl) { if (!mainEl.id) mainEl.id = 'main'; mainEl.setAttribute('tabindex', '-1'); }

    // One shared assistant on every page (chatbot.js finds its markup above)
    const chatScript = document.createElement('script');
    chatScript.src = 'chatbot.js';
    document.body.appendChild(chatScript);

    // Footers written directly in the HTML (home page)
    document.querySelectorAll('[data-social-links]').forEach(el => { el.innerHTML = socialLinks; });
})();
