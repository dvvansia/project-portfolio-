/*
  Ground track for the intro figure.

  A circular 550 km sun-synchronous orbit, propagated with two-body motion
  plus J2 nodal precession (one revolution of the node per year) and Earth
  rotation from GMST. Good enough to draw a realistic track; not for
  pass prediction of any real spacecraft.
*/
(() => {
    "use strict";

    const DEG = Math.PI / 180;
    const MU = 398600.4418;          // km^3/s^2
    const RE = 6378.137;             // km
    const ALT = 550;                 // km
    const A = RE + ALT;
    const N = Math.sqrt(MU / (A * A * A));      // rad/s
    const PERIOD = (2 * Math.PI) / N;           // s
    const INC = 97.59 * DEG;                    // sun-synchronous at 550 km
    const RAAN_RATE = (2 * Math.PI) / (365.2422 * 86400);
    const EPOCH = Date.UTC(2025, 9, 1, 0, 0, 0) / 1000;
    const RAAN0 = 200 * DEG;
    const U0 = 0;

    const BREMEN = { lat: 53.08 * DEG, lon: 8.80 * DEG };
    const PASS_KM = 2000;

    const svgNS = "http://www.w3.org/2000/svg";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function gmst(unixSeconds) {
        const jd = unixSeconds / 86400 + 2440587.5;
        const deg = 280.46061837 + 360.98564736629 * (jd - 2451545.0);
        return ((deg % 360) + 360) % 360 * DEG;
    }

    function subPoint(unixSeconds) {
        const dt = unixSeconds - EPOCH;
        const u = U0 + N * dt;
        const raan = RAAN0 + RAAN_RATE * dt;
        const x = Math.cos(raan) * Math.cos(u) - Math.sin(raan) * Math.sin(u) * Math.cos(INC);
        const y = Math.sin(raan) * Math.cos(u) + Math.cos(raan) * Math.sin(u) * Math.cos(INC);
        const z = Math.sin(u) * Math.sin(INC);
        const lat = Math.asin(z);
        let lon = Math.atan2(y, x) - gmst(unixSeconds);
        lon = Math.atan2(Math.sin(lon), Math.cos(lon));
        return { lat, lon };
    }

    function distanceKm(a, b) {
        const h = Math.sin((b.lat - a.lat) / 2) ** 2 +
            Math.cos(a.lat) * Math.cos(b.lat) * Math.sin((b.lon - a.lon) / 2) ** 2;
        return 2 * RE * Math.asin(Math.min(1, Math.sqrt(h)));
    }

    const toX = (lon) => lon / DEG + 180;
    const toY = (lat) => 90 - lat / DEG;

    function trackPaths(from, to, step) {
        const segments = [];
        let current = [];
        let lastLon = null;
        for (let t = from; t <= to; t += step) {
            const p = subPoint(t);
            const lonDeg = p.lon / DEG;
            if (lastLon !== null && Math.abs(lonDeg - lastLon) > 180) {
                segments.push(current);
                current = [];
            }
            current.push(`${toX(p.lon).toFixed(2)} ${toY(p.lat).toFixed(2)}`);
            lastLon = lonDeg;
        }
        segments.push(current);
        return segments.filter((s) => s.length > 1).map((s) => "M" + s.join("L"));
    }

    function fillGroup(group, paths) {
        group.replaceChildren(...paths.map((d) => {
            const path = document.createElementNS(svgNS, "path");
            path.setAttribute("d", d);
            return path;
        }));
    }

    function drawGraticule() {
        const g = document.getElementById("graticule");
        if (!g) return;
        const add = (tag, attrs, text) => {
            const el = document.createElementNS(svgNS, tag);
            Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
            if (text) el.textContent = text;
            g.appendChild(el);
            return el;
        };
        for (let lon = -180; lon <= 180; lon += 30) {
            add("line", { x1: lon + 180, x2: lon + 180, y1: 15, y2: 165 });
            if (lon % 60 === 0) {
                const label = lon === 0 ? "0°" : `${Math.abs(lon)}°${lon < 0 ? "W" : "E"}`;
                add("text", { x: lon + 180, y: 171.5, "text-anchor": "middle" }, label);
            }
        }
        for (let lat = -60; lat <= 60; lat += 30) {
            const line = add("line", { x1: 0, x2: 360, y1: 90 - lat, y2: 90 - lat });
            if (lat === 0) line.setAttribute("class", "equator");
            const label = lat === 0 ? "0°" : `${Math.abs(lat)}°${lat < 0 ? "S" : "N"}`;
            add("text", { x: -2.5, y: 90 - lat + 1.5, "text-anchor": "end" }, label);
        }
    }

    function formatLatLon(p) {
        const lat = p.lat / DEG;
        const lon = p.lon / DEG;
        return `${Math.abs(lat).toFixed(1)}° ${lat >= 0 ? "N" : "S"}, ${Math.abs(lon).toFixed(1)}° ${lon >= 0 ? "E" : "W"}`;
    }

    function nextPass(now) {
        if (distanceKm(subPoint(now), BREMEN) < PASS_KM) return 0;
        for (let t = now + 20; t < now + 2 * 86400; t += 20) {
            if (distanceKm(subPoint(t), BREMEN) < PASS_KM) return t - now;
        }
        return null;
    }

    function formatWait(seconds) {
        if (seconds === null) return "not in the next two days";
        if (seconds === 0) return "overhead now";
        const h = Math.floor(seconds / 3600);
        const m = Math.round((seconds % 3600) / 60);
        return h > 0 ? `in ${h} h ${m} min` : `in ${m} min`;
    }

    function render(animate) {
        const now = Date.now() / 1000;
        fillGroup(document.getElementById("track-past"), trackPaths(now - PERIOD, now, 30));

        const next = document.getElementById("track-next");
        fillGroup(next, trackPaths(now, now + PERIOD, 30));

        if (animate && !reducedMotion) {
            next.querySelectorAll("path").forEach((path, i, all) => {
                const len = path.getTotalLength();
                path.style.strokeDasharray = `${len}`;
                path.style.strokeDashoffset = `${len}`;
                path.style.animationDelay = `${(i / all.length) * 1.2}s`;
            });
            next.classList.add("is-drawing");
        }

        const p = subPoint(now);
        const sat = document.getElementById("sat");
        sat.setAttribute("cx", toX(p.lon).toFixed(2));
        sat.setAttribute("cy", toY(p.lat).toFixed(2));

        document.getElementById("subpoint").textContent = formatLatLon(p);
        document.getElementById("next-pass").textContent = formatWait(nextPass(now));
    }

    if (document.getElementById("track")) {
        drawGraticule();
        render(true);
        // Redraw quietly once a minute so the marker and readout stay current.
        setInterval(() => {
            document.getElementById("track-next").classList.remove("is-drawing");
            render(false);
        }, 60000);
    }

    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
})();
