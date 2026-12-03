/* =========================================================
   Dhruvrajsinh Vansia — portfolio interactions
========================================================= */
(() => {
    "use strict";

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

    /* ---------- Starfield ---------- */
    function starfield() {
        const canvas = $("#starfield");
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        let width = 0, height = 0, stars = [], meteors = [];
        let pointerX = 0, pointerY = 0, scrollY = window.scrollY;
        let running = true;

        const palette = ["255,255,255", "200,225,255", "94,231,247", "190,180,255", "255,220,180"];

        function resize() {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const count = Math.min(420, Math.floor((width * height) / 4200));
            stars = Array.from({ length: count }, () => {
                const depth = Math.random();
                return {
                    x: Math.random() * width,
                    y: Math.random() * height,
                    r: depth * 1.3 + 0.2,
                    depth,
                    base: 0.25 + depth * 0.65,
                    phase: Math.random() * Math.PI * 2,
                    speed: 0.4 + Math.random() * 1.6,
                    color: palette[Math.random() < 0.8 ? 0 : 1 + Math.floor(Math.random() * 4)]
                };
            });
        }

        function spawnMeteor() {
            meteors.push({
                x: Math.random() * width * 0.8 + width * 0.2,
                y: Math.random() * height * 0.4,
                vx: -(6 + Math.random() * 5),
                vy: 2.5 + Math.random() * 2.5,
                life: 0,
                max: 50 + Math.random() * 30
            });
        }

        function draw(time) {
            ctx.clearRect(0, 0, width, height);
            const t = time / 1000;

            for (const s of stars) {
                const px = (pointerX * 14 * s.depth);
                const py = (pointerY * 14 * s.depth) - (scrollY * 0.06 * s.depth);
                let x = (s.x + px) % width; if (x < 0) x += width;
                let y = (s.y + py) % height; if (y < 0) y += height;
                const twinkle = reducedMotion ? 1 : 0.7 + 0.3 * Math.sin(t * s.speed + s.phase);
                ctx.globalAlpha = s.base * twinkle;
                ctx.fillStyle = `rgb(${s.color})`;
                ctx.beginPath();
                ctx.arc(x, y, s.r, 0, Math.PI * 2);
                ctx.fill();
                if (s.r > 1.25) {
                    ctx.globalAlpha = s.base * twinkle * 0.15;
                    ctx.beginPath();
                    ctx.arc(x, y, s.r * 3.5, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            ctx.globalAlpha = 1;
            meteors = meteors.filter((m) => m.life < m.max);
            for (const m of meteors) {
                m.life++;
                m.x += m.vx;
                m.y += m.vy;
                const fade = 1 - m.life / m.max;
                const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 12, m.y - m.vy * 12);
                grad.addColorStop(0, `rgba(220,245,255,${0.9 * fade})`);
                grad.addColorStop(1, "rgba(94,231,247,0)");
                ctx.strokeStyle = grad;
                ctx.lineWidth = 1.4;
                ctx.beginPath();
                ctx.moveTo(m.x, m.y);
                ctx.lineTo(m.x - m.vx * 12, m.y - m.vy * 12);
                ctx.stroke();
            }
            if (Math.random() < 0.0035) spawnMeteor();
        }

        function loop(time) {
            if (!running) return;
            draw(time);
            requestAnimationFrame(loop);
        }

        resize();
        window.addEventListener("resize", resize);

        if (reducedMotion) {
            draw(0);
            return;
        }

        window.addEventListener("pointermove", (e) => {
            pointerX = (e.clientX / width - 0.5) * -1;
            pointerY = (e.clientY / height - 0.5) * -1;
        }, { passive: true });
        window.addEventListener("scroll", () => { scrollY = window.scrollY; }, { passive: true });
        document.addEventListener("visibilitychange", () => {
            running = !document.hidden;
            if (running) requestAnimationFrame(loop);
        });
        requestAnimationFrame(loop);
    }

    /* ---------- Typed role line ---------- */
    function typedRoles() {
        const el = $("#typed-role");
        if (!el) return;
        const roles = [
            "Satellite avionics",
            "Embedded systems & firmware",
            "Sensor & payload electronics",
            "CubeSat power distribution",
            "RF link-budget analysis",
            "Computer vision for space"
        ];
        if (reducedMotion) { el.textContent = roles[0]; return; }

        let roleIndex = 0, charIndex = roles[0].length, deleting = true;
        function tick() {
            if (deleting) {
                charIndex--;
                if (charIndex <= 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
            } else {
                charIndex++;
            }
            el.textContent = roles[roleIndex].slice(0, Math.max(charIndex, 0));
            let delay = deleting ? 35 : 70;
            if (!deleting && charIndex === roles[roleIndex].length) { deleting = true; delay = 2200; }
            setTimeout(tick, delay);
        }
        setTimeout(tick, 2600);
    }

    /* ---------- Mission elapsed time & MSc progress ---------- */
    function missionClock() {
        const met = $("#met");
        const start = new Date("2025-10-01T00:00:00+02:00").getTime();
        const end = new Date("2027-09-30T23:59:59+02:00").getTime();
        const pad = (n, l = 2) => String(n).padStart(l, "0");

        function update() {
            const diff = Math.max(0, Date.now() - start);
            const s = Math.floor(diff / 1000);
            const d = Math.floor(s / 86400);
            if (met) met.textContent = `T+ ${pad(d, 3)}d ${pad(Math.floor(s / 3600) % 24)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
        }
        update();
        setInterval(update, 1000);

        const pct = Math.min(100, Math.max(0, ((Date.now() - start) / (end - start)) * 100));
        const bar = $("#msc-bar");
        const label = $("#msc-percent");
        if (label) label.textContent = `${pct.toFixed(0)}%`;
        if (bar) requestAnimationFrame(() => setTimeout(() => { bar.style.width = `${pct}%`; }, 400));
    }

    /* ---------- Navigation ---------- */
    function navigation() {
        const header = $(".site-header");
        const button = $(".menu-toggle");
        const links = $(".nav-links");
        const progress = $(".scroll-progress span");

        const setOpen = (open) => {
            button.classList.toggle("is-open", open);
            links.classList.toggle("is-open", open);
            button.setAttribute("aria-expanded", String(open));
            button.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
        };
        button.addEventListener("click", () => setOpen(!links.classList.contains("is-open")));
        $$("a", links).forEach((a) => a.addEventListener("click", () => setOpen(false)));
        document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });

        const onScroll = () => {
            header.classList.toggle("is-scrolled", window.scrollY > 20);
            const max = document.documentElement.scrollHeight - window.innerHeight;
            if (progress) progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });

        // Highlight the section in view
        const navMap = new Map($$("a[href^='#']", links).map((a) => [a.getAttribute("href").slice(1), a]));
        const spy = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                navMap.forEach((a) => a.classList.remove("is-active"));
                const link = navMap.get(entry.target.id);
                if (link && !link.classList.contains("nav-contact")) link.classList.add("is-active");
            });
        }, { rootMargin: "-45% 0px -50% 0px" });
        $$("main section[id]").forEach((s) => spy.observe(s));
    }

    /* ---------- Reveal on scroll + counters ---------- */
    function reveal() {
        const items = $$(".reveal");
        if (reducedMotion || !("IntersectionObserver" in window)) {
            items.forEach((el) => el.classList.add("is-visible"));
            return;
        }
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const siblings = el.parentElement ? $$(":scope > .reveal", el.parentElement) : [];
                const index = Math.max(0, siblings.indexOf(el));
                el.style.transitionDelay = `${Math.min(index, 6) * 70}ms`;
                el.classList.add("is-visible");
                observer.unobserve(el);
            });
        }, { threshold: 0.12 });
        items.forEach((el) => observer.observe(el));
    }

    function counters() {
        const nums = $$("[data-count]");
        if (reducedMotion) return;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const target = parseFloat(el.dataset.count);
                const decimals = parseInt(el.dataset.decimals || "0", 10);
                const startTime = performance.now();
                const duration = 1400;
                const step = (now) => {
                    const p = Math.min(1, (now - startTime) / duration);
                    const eased = 1 - Math.pow(1 - p, 3);
                    el.textContent = (target * eased).toFixed(decimals);
                    if (p < 1) requestAnimationFrame(step);
                };
                requestAnimationFrame(step);
                observer.unobserve(el);
            });
        }, { threshold: 0.6 });
        nums.forEach((el) => observer.observe(el));
    }

    /* ---------- Project filter + card glow ---------- */
    function projects() {
        const grid = $(".project-grid");
        const cards = $$(".project-card");
        const filters = $$(".filter");

        filters.forEach((btn) => {
            btn.addEventListener("click", () => {
                const value = btn.dataset.filter;
                filters.forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle("is-active", active);
                    b.setAttribute("aria-pressed", String(active));
                });
                grid.classList.toggle("is-filtered", value !== "all");
                cards.forEach((card) => {
                    const show = value === "all" || card.dataset.tags.split(" ").includes(value);
                    card.classList.toggle("is-hidden", !show);
                    if (show) card.classList.add("is-visible");
                });
            });
        });

        cards.forEach((card) => {
            card.addEventListener("pointermove", (e) => {
                const r = card.getBoundingClientRect();
                card.style.setProperty("--mx", `${e.clientX - r.left}px`);
                card.style.setProperty("--my", `${e.clientY - r.top}px`);
            });
        });
    }

    /* ---------- Copy email ---------- */
    function copyEmail() {
        $$("[data-copy]").forEach((btn) => {
            btn.addEventListener("click", async () => {
                try {
                    await navigator.clipboard.writeText(btn.dataset.copy);
                    btn.textContent = "Copied ✓";
                } catch {
                    btn.textContent = "Press Ctrl+C";
                }
                setTimeout(() => { btn.textContent = "Copy"; }, 1800);
            });
        });
    }

    const year = $("#current-year");
    if (year) year.textContent = new Date().getFullYear();

    starfield();
    typedRoles();
    missionClock();
    navigation();
    reveal();
    counters();
    projects();
    copyEmail();
})();
