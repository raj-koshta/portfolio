
/* ── MATRIX CANVAS ────────────────────────────────── */
(function () {
    var cv = document.getElementById('bgc');
    var ctx = cv.getContext('2d');
    function resize() { cv.width = window.innerWidth; cv.height = window.innerHeight; }
    resize();
    window.addEventListener('resize', resize);
    var chars = 'アイウエカキABCDE012345@#$%';
    var fs = 13; var cols; var drops;
    function init() { cols = Math.floor(cv.width / fs); drops = []; for (var i = 0; i < cols; i++) drops[i] = 1; }
    init();
    window.addEventListener('resize', init);
    function draw() {
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--matrix-fill').trim() || 'rgba(8,13,11,0.06)';
        ctx.fillRect(0, 0, cv.width, cv.height);
        ctx.fillStyle = '#00e87a';
        ctx.font = fs + 'px JetBrains Mono, monospace';
        for (var i = 0; i < drops.length; i++) {
            ctx.globalAlpha = Math.random() * 0.7 + 0.1;
            ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * fs, drops[i] * fs);
            ctx.globalAlpha = 1;
            if (drops[i] * fs > cv.height && Math.random() > 0.977) drops[i] = 0;
            drops[i]++;
        }
    }
    setInterval(draw, 50);
})();

/* ── CUSTOM CURSOR ────────────────────────────────── */
(function () {
    var cur = document.getElementById('cur');
    var ring = document.getElementById('cring');
    var mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', function (e) {
        mx = e.clientX; my = e.clientY;
        cur.style.left = mx + 'px';
        cur.style.top = my + 'px';
    });
    function animRing() {
        rx += (mx - rx) * 0.13;
        ry += (my - ry) * 0.13;
        ring.style.left = rx + 'px';
        ring.style.top = ry + 'px';
        requestAnimationFrame(animRing);
    }
    animRing();
    var hoverEls = document.querySelectorAll('a, button, .cert-card, .pcard, .skill-cat, .tag');
    hoverEls.forEach(function (el) {
        el.addEventListener('mouseenter', function () {
            cur.style.width = '16px'; cur.style.height = '16px';
            ring.style.width = '50px'; ring.style.height = '50px';
            ring.style.borderColor = 'var(--g)';
        });
        el.addEventListener('mouseleave', function () {
            cur.style.width = '8px'; cur.style.height = '8px';
            ring.style.width = '36px'; ring.style.height = '36px';
            ring.style.borderColor = 'var(--g-border)';
        });
    });
})();

/* ── TYPED ROLE ───────────────────────────────────── */
(function () {
    var roles = ['Junior Full Stack Developer', 'Full Stack Developer', 'Web Developer', 'React.js Developer', 'PHP / CodeIgniter Dev', 'Java EE Developer', 'UI/UX Developer', 'Technical Support Engineer'];
    var ri = 0, ci = 0, del = false;
    var el = document.getElementById('typed-role');
    function type() {
        var w = roles[ri];
        if (!del) { el.textContent = w.substring(0, ++ci); if (ci === w.length) { del = true; setTimeout(type, 1600); return; } }
        else { el.textContent = w.substring(0, --ci); if (ci === 0) { del = false; ri = (ri + 1) % roles.length; } }
        setTimeout(type, del ? 38 : 65);
    }
    setTimeout(type, 1400);
})();

/* ── COUNTERS ─────────────────────────────────────── */
(function () {
    function counter(id, target, suffix) {
        var n = 0, el = document.getElementById(id);
        var iv = setInterval(function () {
            n = Math.min(n + Math.ceil(target / 45), target);
            el.textContent = n + suffix;
            if (n >= target) clearInterval(iv);
        }, 32);
    }
    setTimeout(function () {
        counter('c1', 2, '+');
        counter('c2', 20, '+');
        counter('c3', 15, '+');
        counter('c4', 10, '+');
        counter('c5', 4, '+');
        counter('c6', 5, '+');
    }, 1200);
})();

/* ── SCROLL REVEAL ────────────────────────────────── */
(function () {
    var els = document.querySelectorAll('.rv');
    var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('in'); });
    }, { threshold: 0.08 });
    els.forEach(function (el) { obs.observe(el); });
})();

/* ── ACTIVE NAV + BACK TO TOP ─────────────────────── */
(function () {
    var secs = document.querySelectorAll('section[id]');
    var links = document.querySelectorAll('.nav-links a');
    var btt = document.getElementById('btt');
    window.addEventListener('scroll', function () {
        var cur = '';
        secs.forEach(function (s) { if (window.scrollY >= s.offsetTop - 90) cur = s.id; });
        links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + cur); });
        if (window.scrollY > 500) btt.classList.add('show');
        else btt.classList.remove('show');
    }, { passive: true });
})();

/* ── HAMBURGER MENU ───────────────────────────────── */
function toggleMenu() {
    document.getElementById('hamburger').classList.toggle('open');
    document.getElementById('mobile-menu').classList.toggle('open');
}
function closeMenu() {
    document.getElementById('hamburger').classList.remove('open');
    document.getElementById('mobile-menu').classList.remove('open');
}

/* ── LOAD MORE PROJECTS ───────────────────────────── */
function loadMore() {
    var btn = document.getElementById('load-more-btn');
    var txt = document.getElementById('lm-text');
    var mask = document.getElementById('proj-mask');
    var hidden = document.querySelectorAll('.pcard.hidden-proj');
    if (hidden.length === 0) return;

    txt.textContent = 'LOADING...';
    btn.style.opacity = '0.6';
    btn.disabled = true;

    setTimeout(function () {
        hidden.forEach(function (card, i) {
            setTimeout(function () {
                card.style.opacity = '0';
                card.style.transform = 'translateY(22px)';
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                card.classList.remove('hidden-proj');
                // trigger reflow then animate in
                void card.offsetHeight;
                card.style.opacity = '1';
                card.style.transform = 'none';
            }, i * 90);
        });

        // update counter
        document.getElementById('shown-count').textContent = '12';

        // fade out mask
        if (mask) { mask.style.opacity = '0'; setTimeout(function () { if (mask.parentNode) mask.parentNode.removeChild(mask); }, 400); }

        // update button
        setTimeout(function () {
            txt.textContent = 'ALL 12 PROJECTS SHOWN';
            btn.querySelector('.lm-icon').textContent = '✓';
            btn.style.opacity = '1';
            btn.classList.add('done');
        }, hidden.length * 90 + 200);

    }, 600);
}

/* ── LIGHTBOX ─────────────────────────────────────── */
function openLightbox(card) {
    var img = card.querySelector('img');
    if (!img) return; // no image attached yet
    document.getElementById('lightbox-img').src = img.src;
    document.getElementById('lightbox').classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeLightbox(e) {
    if (!e || e.target === document.getElementById('lightbox') || e.currentTarget.classList.contains('lightbox-close')) {
        document.getElementById('lightbox').classList.remove('open');
        document.body.style.overflow = '';
    }
}
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLightbox(); });

/* ── CONTACT FORM ─────────────────────────────────── */
function sendMsg(btn) {
    btn.textContent = 'SENDING...';
    btn.style.opacity = '0.65';
    btn.disabled = true;
    setTimeout(function () {
        btn.textContent = 'MESSAGE SENT ✓';
        btn.style.background = 'var(--bg2)';
        btn.style.color = 'var(--g)';
        btn.style.border = '1px solid var(--g-border)';
        btn.style.opacity = '1';
        setTimeout(function () {
            btn.textContent = 'SEND MESSAGE →';
            btn.disabled = false;
        }, 3200);
    }, 1500);
}

/* ── THEME TOGGLE ─────────────────────────────────── */
function toggleTheme() {
    var html = document.documentElement;
    if (html.classList.contains('light')) {
        html.classList.remove('light');
        localStorage.setItem('rk-theme', 'dark');
    } else {
        html.classList.add('light');
        localStorage.setItem('rk-theme', 'light');
    }
}
// Restore saved theme
(function () {
    var saved = localStorage.getItem('rk-theme');
    if (saved === 'light') document.documentElement.classList.add('light');
})();

/* ── ABOUT FLIP CARD KEYBOARD ─────────────────────── */
(function () {
    var card = document.getElementById('aboutFlipCard');
    if (card) {
        card.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.classList.toggle('flipped');
            }
        });
    }
})();