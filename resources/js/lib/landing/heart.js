export function startHeart(viz, cv, spot, nodesRefs, rev, lights) {
    if (!viz || !cv || !spot || !cv.getContext) return;

    const REST_BPM = 60,
        PEAK_BPM = 110;
    const DENS = 1.6;
    const PSIZE = 0.27;
    const C = {
        ink: '#334155',
        organic: '#4F6D8F',
        organicLight: '#A3B6CB',
        accent: getComputedStyle(viz).getPropertyValue('--acc').trim(),
        flow: '#E24B4A',
        grid: '#94A3B8',
        thread: '#94A3B8',
    };
    const TAU = Math.PI * 2,
        SPLIT = 32,
        CX = 34,
        CY = 42,
        WX = 24,
        WY = 26;
    const INTRO = 1000,
        STAGGER = 450,
        FLIGHT = INTRO - STAGGER;
    // Continuous at the cycle boundary, with a slower release than attack.
    const pulse = (phase, peak, end) =>
        smoother(
            phase < peak ? phase / peak : clamp01((end - phase) / (end - peak)),
        );
    const smoother = (x) => x * x * x * (x * (x * 6 - 15) + 10);
    const easeIO = (x) =>
        x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    const clamp01 = (x) => Math.max(0, Math.min(1, x));

    // Muestreo de paths SVG (M, L, C, Z absolutos) sin tocar el DOM.
    const sampler = (d) => {
        const tk = d.match(/[MLCZ]|-?\d*\.?\d+/g);
        let i = 0,
            cmd = '',
            cur = [0, 0],
            st = [0, 0];
        const segs = [];
        const num = () => parseFloat(tk[i++]);
        while (i < tk.length) {
            const s = tk[i];
            if (/[MLCZ]/.test(s)) {
                cmd = s;
                i++;
                if (cmd === 'Z') {
                    if (cur[0] !== st[0] || cur[1] !== st[1])
                        segs.push([cur, st]);
                    cur = st;
                }
                continue;
            }
            if (cmd === 'M') {
                cur = [num(), num()];
                st = cur;
                cmd = 'L';
            } else if (cmd === 'L') {
                const p = [num(), num()];
                segs.push([cur, p]);
                cur = p;
            } else if (cmd === 'C') {
                const a = [num(), num()],
                    b = [num(), num()],
                    p = [num(), num()];
                segs.push([cur, a, b, p]);
                cur = p;
            } else i++;
        }
        const pts = [];
        segs.forEach((g, si) => {
            const n = g.length === 2 ? 10 : 48;
            for (let k = si === 0 ? 0 : 1; k <= n; k++) {
                const u = k / n,
                    v = 1 - u;
                if (g.length === 2)
                    pts.push([
                        g[0][0] + (g[1][0] - g[0][0]) * u,
                        g[0][1] + (g[1][1] - g[0][1]) * u,
                    ]);
                else
                    pts.push([
                        v * v * v * g[0][0] +
                            3 * v * v * u * g[1][0] +
                            3 * v * u * u * g[2][0] +
                            u * u * u * g[3][0],
                        v * v * v * g[0][1] +
                            3 * v * v * u * g[1][1] +
                            3 * v * u * u * g[2][1] +
                            u * u * u * g[3][1],
                    ]);
            }
        });
        const cum = [0];
        for (let k = 1; k < pts.length; k++)
            cum.push(
                cum[k - 1] +
                    Math.hypot(
                        pts[k][0] - pts[k - 1][0],
                        pts[k][1] - pts[k - 1][1],
                    ),
            );
        const L = cum[cum.length - 1];
        const at = (s) => {
            s = Math.max(0, Math.min(L, s));
            let lo = 0,
                hi = cum.length - 1;
            while (lo < hi) {
                const m = (lo + hi) >> 1;
                if (cum[m] < s) lo = m + 1;
                else hi = m;
            }
            const k = Math.max(1, lo),
                seg = cum[k] - cum[k - 1] || 1,
                f = (s - cum[k - 1]) / seg;
            return {
                x: pts[k - 1][0] + (pts[k][0] - pts[k - 1][0]) * f,
                y: pts[k - 1][1] + (pts[k][1] - pts[k - 1][1]) * f,
            };
        };
        return { L, at, p2: new Path2D(d) };
    };

    const SHAPES = [
        { d: 'M18 26 L18 6 L23 6 L23 25 Z', k: 'vein' },
        { d: 'M17 44 L15 52 L19.5 52 L21 46 Z', k: 'vein' },
        { d: 'M30 10 L29 3 L32 3 L33 9 Z', k: 'artery' },
        { d: 'M34.5 8 L34.5 2 L37 2 L37 8 Z', k: 'artery' },
        { d: 'M39 8.5 L40 3 L42.5 3.5 L41.5 10 Z', k: 'artery' },
        {
            d: 'M27 27 C26 18 27 10 34 8 C40 6 44 10 43 17 L43 24 L39 24 L39 17 C39 13 37 11 34 12 C31 13 31 19 32 27 Z',
            k: 'artery',
        },
        {
            d: 'M19 24 C13 28 12 38 17 45 C22 52 34 56 45 58 C49 58 51 54 50 49 C49 40 47 31 42 25 C38 22 33 23 30 25 C27 23 22 22 19 24 Z',
            k: 'body',
            body: true,
        },
        {
            d: 'M30 28 C31 22 34 18 38 17 L47 15 L48 18.5 L39 21 C37 22 35 25 35 29 Z',
            k: 'artery',
        },
    ];
    const CORONARIES = [
        'M33 29 C36 37 40 46 44 55',
        'M36.5 37 C40 38 43 40 46.5 41',
        'M39 44 C42 45 45 47 48 48',
        'M38 41 C36 44 35 47 35.5 51',
        'M41.5 50 C43.5 52 46 53 48 53',
    ];
    const FLOWS = [
        {
            d: 'M29.5 27 C29 18 30 10.5 34 10 C38 9.5 41 11 41 17 L41 24',
            k: 'artery',
            n: 9,
        },
        {
            d: 'M32.5 28.5 C33 22 35 19.5 38.5 19 L47.5 16.8',
            k: 'artery',
            n: 7,
        },
    ].concat(CORONARIES.map((d, i) => ({ d, k: 'body', n: i === 0 ? 6 : 3 })));

    // Engranajes con módulo común: encajan diente con diente.
    const MOD = 1.1;
    const GEARS = [{ x: 21, y: 36, n: 10, holes: 5 }];
    [
        [7, 55, 4],
        [6, -60, 3],
    ].forEach(([n, deg, holes]) => {
        const g0 = GEARS[0],
            phi = (deg * Math.PI) / 180,
            dist = (MOD * (g0.n + n)) / 2;
        GEARS.push({
            x: g0.x + Math.cos(phi) * dist,
            y: g0.y + Math.sin(phi) * dist,
            n,
            phi,
            holes,
        });
    });
    GEARS.forEach((g) => {
        g.r = (MOD * g.n) / 2;
    });

    // ---------- Partículas ----------
    const lineStep = 1 / DENS,
        areaStep = 1 / Math.sqrt(DENS);
    const zScale = PSIZE * Math.min(1, 1 / DENS ** 0.4);
    const oc = document.createElement('canvas').getContext('2d');
    const inPath = (p2, x, y) => oc.isPointInPath(p2, x, y);
    const shapes = SHAPES.map((s) => {
        const sp = sampler(s.d);
        let x0 = 99,
            x1 = 0,
            y0 = 99,
            y1 = 0;
        for (let j = 0; j < 60; j++) {
            const q = sp.at((sp.L * j) / 60);
            x0 = Math.min(x0, q.x);
            x1 = Math.max(x1, q.x);
            y0 = Math.min(y0, q.y);
            y1 = Math.max(y1, q.y);
        }
        return Object.assign({}, s, {
            sp,
            p2: sp.p2,
            gx: (x0 + x1) / 2,
            gy: (y0 + y1) / 2,
        });
    });
    const body = shapes.find((s) => s.body);
    const topAt = (x, y) => {
        for (let i = shapes.length - 1; i >= 0; i--)
            if (inPath(shapes[i].p2, x, y)) return shapes[i];
        return null;
    };
    const inGear = (x, y, pad) =>
        GEARS.some(
            (g) => Math.hypot(x - g.x, y - g.y) < g.r + 0.9 + (pad ?? 1.7),
        );
    const P = [];
    const add = (o) =>
        P.push(
            Object.assign(
                { alpha: 1, wob: 0, rigid: false, ph: Math.random() * TAU },
                o,
                {
                    z: o.z * zScale,
                    d:
                        (Math.hypot(o.x - 32, o.y - 33) / 34) * STAGGER * 0.6 +
                        Math.random() * STAGGER * 0.4,
                    sa: Math.random() * TAU,
                    cv: (Math.random() - 0.5) * 0.24,
                },
            ),
        );

    shapes.forEach((s, i) => {
        const n = Math.round(s.sp.L / (0.7 * lineStep));
        for (let j = 0; j < n; j++) {
            const q = s.sp.at((s.sp.L * j) / n);
            if (shapes.slice(i + 1).some((o) => inPath(o.p2, q.x, q.y)))
                continue;
            const right = q.x >= SPLIT;
            add({
                x: q.x,
                y: q.y,
                kind: s.k,
                gx: s.gx,
                gy: s.gy,
                right,
                color: right ? 'organic' : 'ink',
                outline: true,
                z: 0.48,
                wob: right ? 0.035 : 0,
                rigid: !right,
            });
        }
    });
    for (let c = -60; c < 40; c += 1.6 * areaStep) {
        for (let s = 0; s < 80; s += 0.72 * areaStep) {
            const x = 8 + s * 0.7071,
                y = x - c;
            if (x >= SPLIT - 0.4 || y < 1 || y > 62) continue;
            if (topAt(x, y) !== body || inGear(x, y, 0.55)) continue;
            add({
                x,
                y,
                kind: 'body',
                gx: 0,
                gy: 0,
                right: false,
                color: 'ink',
                z: 0.55,
                alpha: 0.8,
                rigid: true,
            });
        }
    }
    let ring = 0;
    for (let y = 1.5; y < 53; y += 1.7 * areaStep, ring++) {
        for (let x = 13; x < SPLIT - 0.3; x += 0.55 * areaStep) {
            const s = topAt(x, y);
            if (!s || s.body) continue;
            const flange = ring % 3 === 0;
            if (s === shapes[0] && !flange) continue;
            add({
                x,
                y,
                kind: s.k,
                gx: s.gx,
                gy: s.gy,
                right: false,
                color: 'ink',
                z: flange ? 0.62 : 0.42,
                alpha: flange ? 1 : 0.7,
                rigid: true,
            });
        }
    }
    {
        const L = body.sp.L,
            n = Math.floor(L / 3.1);
        for (let j = 0; j < n; j++) {
            const s = (L * j) / n,
                q = body.sp.at(s),
                q2 = body.sp.at(Math.min(L, s + 0.3));
            let nx = -(q2.y - q.y),
                ny = q2.x - q.x;
            const nl = Math.hypot(nx, ny) || 1;
            nx /= nl;
            ny /= nl;
            let x = q.x + nx * 1.3,
                y = q.y + ny * 1.3;
            if (topAt(x, y) !== body) {
                x = q.x - nx * 1.3;
                y = q.y - ny * 1.3;
            }
            if (x >= SPLIT - 1.2 || topAt(x, y) !== body || inGear(x, y, 0.6))
                continue;
            add({
                x,
                y,
                kind: 'body',
                gx: 0,
                gy: 0,
                right: false,
                color: 'ink',
                z: 0.95,
                rigid: true,
            });
        }
        for (let y = 26; y < 54; y += 3.1) {
            const x = SPLIT - 1.3;
            if (topAt(x, y) === body && !inGear(x, y, 0.6))
                add({
                    x,
                    y,
                    kind: 'body',
                    gx: 0,
                    gy: 0,
                    right: false,
                    color: 'ink',
                    z: 0.95,
                    rigid: true,
                });
        }
    }
    GEARS.forEach((g, gi) => {
        const pts = [],
            root = g.r - 0.85,
            tip = g.r + 0.85,
            poly = [];
        for (let i = 0; i <= 900; i++) {
            const a = (i / 900) * TAU;
            let u = ((((a * g.n) / TAU) % 1) + 1) % 1;
            if (u > 0.5) u -= 1;
            const au = Math.abs(u);
            const r =
                au < 0.14
                    ? tip
                    : au < 0.28
                      ? tip + ((root - tip) * (au - 0.14)) / 0.14
                      : root;
            poly.push([r * Math.cos(a), r * Math.sin(a)]);
        }
        let acc = 0,
            next = 0;
        const step = 0.5 * areaStep;
        for (let i = 1; i < poly.length; i++) {
            const ax = poly[i - 1][0],
                ay = poly[i - 1][1],
                bx = poly[i][0],
                by = poly[i][1];
            const seg = Math.hypot(bx - ax, by - ay);
            while (next <= acc + seg) {
                const f = (next - acc) / seg,
                    x = ax + (bx - ax) * f,
                    y = ay + (by - ay) * f;
                pts.push([Math.hypot(x, y), Math.atan2(y, x), 0.62]);
                next += step;
            }
            acc += seg;
        }
        const circle = (r, sp, z) => {
            const n = Math.max(6, Math.round((TAU * r) / sp));
            for (let j = 0; j < n; j++) pts.push([r, (j / n) * TAU, z]);
        };
        circle(root - 1.0, 0.6 * areaStep, 0.5);
        circle(g.r * 0.24, 0.5, 0.6);
        pts.push([0, 0, 0.9]);
        for (let h = 0; h < g.holes; h++) {
            const ha = (h / g.holes) * TAU + 0.3,
                hr = (root - 1.0 + g.r * 0.24) / 2,
                rad = Math.min(0.95, g.r * 0.17);
            const hx0 = Math.cos(ha) * hr,
                hy0 = Math.sin(ha) * hr,
                n = Math.max(6, Math.round((TAU * rad) / 0.5));
            for (let j = 0; j < n; j++) {
                const x = hx0 + Math.cos((j / n) * TAU) * rad,
                    y = hy0 + Math.sin((j / n) * TAU) * rad;
                pts.push([Math.hypot(x, y), Math.atan2(y, x), 0.45]);
            }
        }
        pts.forEach(([rr, aa, z]) =>
            add({
                x: g.x + Math.cos(aa) * rr,
                y: g.y + Math.sin(aa) * rr,
                gear: gi,
                rr,
                aa,
                kind: 'body',
                gx: 0,
                gy: 0,
                right: false,
                color: 'ink',
                z,
                rigid: true,
            }),
        );
    });
    {
        const AX = 47,
            AY = 56,
            nf = Math.round(10 * Math.sqrt(DENS)),
            per = Math.round(110 * DENS);
        for (let i = 0; i < nf; i++) {
            const f = 0.2 + (0.72 * i) / (nf - 1),
                rot = (1 - f) * 0.4,
                cr = Math.cos(rot),
                sr = Math.sin(rot);
            for (let j = 0; j < per; j++) {
                const q = body.sp.at((body.sp.L * j) / per),
                    dx = (q.x - AX) * f,
                    dy = (q.y - AY) * f;
                const x = AX + dx * cr - dy * sr,
                    y = AY + dx * sr + dy * cr;
                if (x <= SPLIT + 0.4 || topAt(x, y) !== body) continue;
                add({
                    x,
                    y,
                    kind: 'body',
                    gx: 0,
                    gy: 0,
                    right: true,
                    color: 'organicLight',
                    z: 0.42,
                    alpha: 0.9,
                    wob: 0.28,
                });
            }
        }
    }
    for (
        let n = 0, guard = 0;
        n < Math.round(150 * DENS) && guard < 40000;
        guard++
    ) {
        const x = SPLIT + 0.4 + Math.random() * 19,
            y = 2 + Math.random() * 57,
            s = topAt(x, y);
        if (!s) continue;
        add({
            x,
            y,
            kind: s.k,
            gx: s.gx,
            gy: s.gy,
            right: true,
            color: 'organicLight',
            z: 0.32 + Math.random() * 0.25,
            alpha: 0.6,
            wob: 0.35,
        });
        n++;
    }
    CORONARIES.forEach((d) => {
        const sp = sampler(d),
            m = Math.round(sp.L / (0.75 * lineStep));
        for (let j = 0; j <= m; j++) {
            const q = sp.at((sp.L * j) / m);
            if (q.x > SPLIT)
                add({
                    x: q.x,
                    y: q.y,
                    kind: 'body',
                    gx: 0,
                    gy: 0,
                    right: true,
                    color: j === m ? 'accent' : 'organic',
                    z: j === m ? 0.95 : 0.55,
                    wob: 0.15,
                    node: j === m,
                });
        }
    });
    const flows = FLOWS.map((f) => {
        const sp = sampler(f.d),
            pts = [];
        for (let j = 0; j <= 120; j++) {
            const q = sp.at((sp.L * j) / 120);
            pts.push([q.x, q.y]);
        }
        const s = f.k === 'artery' ? topAt(pts[60][0], pts[60][1]) : null;
        return {
            pts,
            kind: f.k,
            gx: s ? s.gx : 0,
            gy: s ? s.gy : 0,
            speed: 0.00011 * (32 / sp.L),
            tracers: Array.from(
                { length: f.n },
                (_, i) => i / f.n + Math.random() * 0.04,
            ),
        };
    });
    const transferPath = sampler(
        'M27 26 L29.5 25 C29 18 30 10.5 34 10 C38 9.5 41 11 41 17 L41 24',
    );

    // ---------- Escena: hilos hacia los nodos + corazón ----------
    const ctx = cv.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const reduce = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
    ).matches;
    let bpm = REST_BPM,
        cycles = 0;
    const ANCH_L = [
        [19.5, 24.8],
        [13.2, 31.5],
        [13, 39.5],
        [17.5, 46],
    ];
    const ANCH_R = [
        [43.2, 16],
        [46.3, 30],
        [49.4, 42],
        [49.6, 52],
    ];
    let W = 1,
        H = 1,
        hx = 0,
        hy = 0,
        hs = 1,
        threads = [];

    const layout = () => {
        const vr = viz.getBoundingClientRect();
        W = Math.max(1, vr.width);
        H = Math.max(1, vr.height);
        cv.width = Math.round(W * dpr);
        cv.height = Math.round(H * dpr);
        const sr = spot.getBoundingClientRect();
        hs = Math.max(1, Math.min(sr.width, sr.height || sr.width));
        hx = sr.left - vr.left + (sr.width - hs) / 2;
        hy = sr.top - vr.top + ((sr.height || hs) - hs) / 2;
        threads = [];
        const nodes = nodesRefs
            .map((el, i) => {
                if (!el) return null;
                const r = el.getBoundingClientRect();
                return {
                    i,
                    x0: r.left - vr.left,
                    x1: r.right - vr.left,
                    cy: r.top - vr.top + r.height / 2,
                };
            })
            .filter(Boolean);
        const left = nodes
            .filter((n) => n.x1 < hx + 4)
            .sort((a, b) => a.cy - b.cy);
        const right = nodes
            .filter((n) => n.x0 > hx + hs - 4)
            .sort((a, b) => a.cy - b.cy);
        if (left.length !== 4 || right.length !== 4) return;
        const mk = (n, a, side) => {
            const ax = hx + (a[0] * hs) / 64,
                ay = hy + (a[1] * hs) / 64;
            const ex = side < 0 ? n.x1 : n.x0,
                ey = n.cy,
                dx = Math.abs(ex - ax) * 0.5;
            const c1 = [ax + side * dx, ay],
                c2 = [ex - side * dx, ey];
            const pts = [],
                cum = [0];
            for (let k = 0; k <= 64; k++) {
                const u = k / 64,
                    v = 1 - u;
                pts.push([
                    v * v * v * ax +
                        3 * v * v * u * c1[0] +
                        3 * v * u * u * c2[0] +
                        u * u * u * ex,
                    v * v * v * ay +
                        3 * v * v * u * c1[1] +
                        3 * v * u * u * c2[1] +
                        u * u * u * ey,
                ]);
                if (k)
                    cum.push(
                        cum[k - 1] +
                            Math.hypot(
                                pts[k][0] - pts[k - 1][0],
                                pts[k][1] - pts[k - 1][1],
                            ),
                    );
            }
            threads.push({
                node: n.i,
                pts,
                cum,
                L: cum[64],
                order: threads.length,
            });
        };
        left.forEach((n, k) => mk(n, ANCH_L[k], -1));
        right.forEach((n, k) => mk(n, ANCH_R[k], 1));
    };
    const thAt = (th, u) => {
        const s = Math.max(0, Math.min(1, u)) * th.L;
        let lo = 0,
            hi = 64;
        while (lo < hi) {
            const m = (lo + hi) >> 1;
            if (th.cum[m] < s) lo = m + 1;
            else hi = m;
        }
        const k = Math.max(1, lo),
            seg = th.cum[k] - th.cum[k - 1] || 1,
            f = (s - th.cum[k - 1]) / seg;
        return [
            th.pts[k - 1][0] + (th.pts[k][0] - th.pts[k - 1][0]) * f,
            th.pts[k - 1][1] + (th.pts[k][1] - th.pts[k - 1][1]) * f,
        ];
    };

    let minR = 0.1;
    const buckets = new Map();
    const dot = (color, alpha, x, y, r) => {
        const q = Math.round(alpha * 12);
        if (q <= 0) return;
        const key = color + '|' + q;
        let b = buckets.get(key);
        if (!b) {
            b = { color, alpha: q / 12, list: [] };
            buckets.set(key, b);
        }
        b.list.push(x, y, r);
    };
    const flush = () => {
        buckets.forEach((b) => {
            const l = b.list;
            if (!l.length) return;
            ctx.globalAlpha = b.alpha;
            ctx.fillStyle = b.color;
            ctx.beginPath();
            for (let i = 0; i < l.length; i += 3) {
                ctx.moveTo(l[i] + l[i + 2], l[i + 1]);
                ctx.arc(l[i], l[i + 1], l[i + 2], 0, TAU);
            }
            ctx.fill();
            l.length = 0;
        });
        ctx.globalAlpha = 1;
    };

    const drawBlueprint = (bp) => {
        ctx.save();
        ctx.beginPath();
        ctx.rect(SPLIT, 0, 32, 64);
        ctx.clip();
        ctx.globalAlpha = 0.22 * bp;
        ctx.strokeStyle = C.grid;
        ctx.lineWidth = Math.max(minR * 0.8, 0.08);
        ctx.beginPath();
        for (let x = SPLIT; x <= 64; x += 4) {
            ctx.moveTo(x, 0);
            ctx.lineTo(x, 64 * bp);
        }
        for (let y = 0; y <= 64; y += 4) {
            ctx.moveTo(SPLIT, y);
            ctx.lineTo(SPLIT + 32 * bp, y);
        }
        ctx.stroke();
        ctx.restore();
        const done = clamp01((bp - 0.85) / 0.15);
        ctx.lineCap = 'round';
        ctx.strokeStyle = C.organic;
        ctx.lineWidth = Math.max(minR, 0.2);
        ctx.globalAlpha = 0.75 * bp;
        ctx.beginPath();
        ctx.moveTo(57, 3);
        ctx.lineTo(57, 3 + 55 * bp);
        ctx.moveTo(55.8, 3);
        ctx.lineTo(58.2, 3);
        ctx.moveTo(33, 62);
        ctx.lineTo(33 + 17.5 * bp, 62);
        ctx.moveTo(33, 60.8);
        ctx.lineTo(33, 63.2);
        ctx.moveTo(52, 15);
        ctx.lineTo(52, 15 + 9 * bp);
        ctx.moveTo(51, 15);
        ctx.lineTo(53, 15);
        ctx.moveTo(44, 40);
        ctx.lineTo(44 + 9 * bp, 40 - 5 * bp);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(44, 40, 0.9, 0, TAU);
        ctx.stroke();
        if (done > 0) {
            ctx.globalAlpha = 0.75 * done;
            ctx.beginPath();
            ctx.moveTo(55.8, 58);
            ctx.lineTo(58.2, 58);
            ctx.moveTo(50.5, 60.8);
            ctx.lineTo(50.5, 63.2);
            ctx.moveTo(51, 24);
            ctx.lineTo(53, 24);
            ctx.stroke();
        }
        ctx.setLineDash([0.8, 0.8]);
        ctx.globalAlpha = 0.45 * bp;
        ctx.beginPath();
        ctx.moveTo(42.5, 2.5);
        ctx.lineTo(42.5 + 15 * bp, 2.5);
        ctx.moveTo(46, 58.5);
        ctx.lineTo(46 + 12 * bp, 58.5);
        ctx.moveTo(50.5, 51);
        ctx.lineTo(50.5, 51 + 12 * bp);
        ctx.moveTo(SPLIT, 0);
        ctx.lineTo(SPLIT, 64 * bp);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(42, 17, 8.5, -1.35, -1.35 + 1.1 * bp);
        ctx.stroke();
        ctx.setLineDash([]);
        if (hs >= 200) {
            ctx.globalAlpha = bp * 0.9;
            ctx.fillStyle = C.organic;
            ctx.font = '1.9px "JetBrains Mono", ui-monospace, monospace';
            ctx.fillText(Math.round(bpm) + ' bpm', 37.4, 60.6);
            ctx.fillText('h 1:1', 53.3, 33.4);
            ctx.fillText('Ø 9', 52.8, 13.6);
        }
        ctx.globalAlpha = 1;
    };

    let start = null,
        last = 0,
        lastBeat = -1;
    let bits = [],
        packets = [],
        rings = [],
        revealed = false,
        lastOn = '',
        raf = 0,
        visible = true,
        alive = true;
    const activeUntil = [0, 0, 0, 0, 0, 0, 0, 0];

    const events = new AbortController();
    const energy = nodesRefs.map(() => 0);
    let hover = -1,
        charge = 0;
    nodesRefs.forEach((el, i) => {
        for (const type of ['pointerenter', 'pointerleave', 'pointercancel']) {
            el.addEventListener(
                type,
                () => {
                    hover = type === 'pointerenter' ? i : -1;
                    if (reduce) requestAnimationFrame(frame);
                },
                { signal: events.signal },
            );
        }
    });
    const frame = (t) => {
        if (!alive || !visible || document.hidden) return;
        if (!reduce) raf = requestAnimationFrame(frame);
        if (start === null) start = reduce ? t - INTRO - 4000 : t;
        const elapsed = t - (last || t),
            dt = Math.min(50, elapsed);
        last = t;
        const el = t - start,
            on = el > INTRO && !reduce;
        // Accumulate fractional beats so changing tempo never resets the pulse.
        const load = reduce || charge < 0.002 ? 0 : charge > 0.998 ? 1 : charge;
        bpm = REST_BPM + (PEAK_BPM - REST_BPM) * load;
        const period = 60000 / bpm;
        if (on) cycles += Math.min(elapsed, el - INTRO) / period;
        const ph = cycles % 1,
            nb = Math.floor(cycles);
        const atria = on ? pulse(ph, 0.14, 0.39) : 0;
        const vent = on ? pulse(Math.max(0, ph - 0.1), 0.21, 0.65) : 0;
        const art = on ? pulse(Math.max(0, ph - 0.19), 0.22, 0.69) : 0;
        const bp = reduce ? 1 : smoother(clamp01((el - INTRO * 0.55) / 1100));
        const introE = reduce ? 1 : smoother(clamp01(el / INTRO));

        if (!revealed && el > INTRO + 550) {
            revealed = true;
            rev.value = 1;
        }

        if (on && nb !== lastBeat) {
            lastBeat = nb;
            for (let i = 0; i < 3; i++) {
                const src = i % 2 ? [34, 3] : [47.5, 16.8];
                const a =
                    i % 2
                        ? -Math.PI / 2 + (Math.random() - 0.5) * 0.7
                        : -0.3 + (Math.random() - 0.5) * 0.7;
                const sp = 0.008 + Math.random() * 0.008;
                bits.push({
                    x: src[0],
                    y: src[1],
                    vx: Math.cos(a) * sp,
                    vy: Math.sin(a) * sp,
                    b: t + 0.2 * period,
                    sz: 0.6 + Math.random() * 0.4,
                });
            }
            if (el > INTRO + 1300) {
                const k = nb % 4;
                if (hover < 0 && threads.length === 8)
                    packets.push(
                        { th: threads[k], t0: t + 0.15 * period },
                        { th: threads[4 + k], t0: t + 0.15 * period },
                    );
                else {
                    activeUntil[k] = t + 1400;
                    activeUntil[4 + k] = t + 1400;
                }
            }
        }
        bits = bits.filter((b) => t - b.b < 1200);

        const ease = reduce ? 1 : 1 - Math.exp(-elapsed / 240);
        energy.forEach(
            (v, i) => (energy[i] += (Number(i === hover) - v) * ease),
        );
        charge += (energy.reduce((a, b) => a + b, 0) - charge) * ease;
        const deform = (x, y, kind, gx, gy) => {
            const soft = smoother(clamp01((x - SPLIT) / 7));
            const amp = soft * (1 + 0.14 * charge);
            if (kind === 'body') {
                const wv = smoother(clamp01((y - 25) / 28));
                // Contraction travels from apex to base, with a slight twist.
                const wave = on
                    ? pulse(Math.max(0, ph - 0.1 - 0.11 * (1 - wv)), 0.26, 0.76)
                    : 0;
                const squeeze = amp * wv * (vent + soft * (wave - vent));
                const f = 1 - amp * 0.05 * atria * (1 - wv);
                return [
                    CX +
                        (x - CX) * (f - 0.085 * squeeze) -
                        soft * squeeze * (y - CY) * 0.035,
                    CY + (y - CY) * (f - 0.065 * squeeze) - squeeze * 1.25,
                ];
            }
            const f = 1 + 0.08 * art * (kind === 'artery' ? 1 : 0.4) * amp;
            return [gx + (x - gx) * f, gy + (y - gy) * f];
        };
        // Advance one tooth per beat, then hold until the next contraction.
        const toothProgress = smoother(clamp01(ph / 0.62));
        const th0 =
            ((nb + toothProgress) * TAU) / GEARS[0].n + (1 - introE) * -2.2;
        const gAngle = GEARS.map((g, gi) =>
            gi === 0
                ? th0
                : -(GEARS[0].n / g.n) * (th0 - g.phi) +
                  g.phi +
                  Math.PI +
                  Math.PI / g.n,
        );
        const wr = ph * 50,
            wf = on ? clamp01(1 - wr / 46) : 0;

        // Hilos (en píxeles del contenedor)
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        threads.forEach((th) => {
            const g = reduce
                ? 1
                : smoother(clamp01((el - (INTRO - 100) - th.order * 90) / 700));
            if (g <= 0) return;
            const n = Math.floor((th.L * g) / 7);
            ctx.globalAlpha = 0.6;
            ctx.fillStyle = C.thread;
            ctx.beginPath();
            for (let j = 0; j <= n; j++) {
                const p = thAt(th, (j * 7) / th.L);
                ctx.moveTo(p[0] + 1, p[1]);
                ctx.arc(p[0], p[1], 1, 0, TAU);
            }
            ctx.fill();
            if (g >= 1) {
                const e = th.pts[64];
                ctx.globalAlpha = 1;
                ctx.fillStyle = '#CBD5E1';
                ctx.beginPath();
                ctx.arc(e[0], e[1], 3, 0, TAU);
                ctx.fill();
            }
        });
        for (const th of threads) {
            const power = energy[th.node];
            if (power < 0.01) continue;
            ctx.fillStyle = C.accent;
            for (let j = 0; j <= 100; j++) {
                const u = j / 100,
                    [x, y] = thAt(th, u);
                const glow = reduce
                    ? 0.3
                    : (0.5 + 0.5 * Math.cos(TAU * (2 * u + t / 720))) ** 12;
                ctx.globalAlpha = power * (0.13 + 0.73 * glow);
                ctx.beginPath();
                ctx.arc(x, y, 1 + 1.35 * glow, 0, TAU);
                ctx.fill();
            }
        }
        ctx.globalAlpha = 1;
        packets = packets.filter((pk) => {
            const u = (t - pk.t0) / 1100;
            if (u < 0) return true;
            if (u >= 1) {
                activeUntil[pk.th.node] = t + 1500;
                rings.push({ x: pk.th.pts[64][0], y: pk.th.pts[64][1], t0: t });
                return false;
            }
            const e = easeIO(u);
            ctx.fillStyle = C.accent;
            for (let j = 0; j < 7; j++) {
                const uu = e - j * 0.018;
                if (uu < 0) break;
                const p = thAt(pk.th, uu);
                ctx.globalAlpha = (1 - j / 7) * Math.min(1, u * 6);
                ctx.beginPath();
                ctx.arc(p[0], p[1], 2.2 - j * 0.2, 0, TAU);
                ctx.fill();
            }
            return true;
        });
        rings = rings.filter((r) => {
            const a = (t - r.t0) / 700;
            if (a >= 1) return false;
            ctx.globalAlpha = (1 - a) * 0.6;
            ctx.strokeStyle = C.accent;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(r.x, r.y, 3 + a * 12, 0, TAU);
            ctx.stroke();
            return true;
        });
        ctx.globalAlpha = 1;

        // Corazón (en unidades 64×64 dentro de su espacio)
        const unit = hs / 64;
        minR = 0.42 / unit;
        ctx.setTransform(dpr * unit, 0, 0, dpr * unit, dpr * hx, dpr * hy);
        if (charge > 0.01) {
            const halo = ctx.createRadialGradient(CX, CY, 0, CX, CY, 23);
            halo.addColorStop(0, C.accent);
            halo.addColorStop(1, 'transparent');
            ctx.fillStyle = halo;
            ctx.globalAlpha = charge * 0.14;
            ctx.fillRect(CX - 23, CY - 23, 46, 46);
            ctx.globalAlpha = 1;
        }
        if (bp > 0) drawBlueprint(bp);
        const hcx = hx + hs / 2,
            hcy = hy + hs / 2;
        for (const p of P) {
            const local = el - p.d;
            if (!reduce && local < 0) continue;
            let x, y;
            if (p.gear !== undefined) {
                const a = p.aa + gAngle[p.gear];
                x = GEARS[p.gear].x + Math.cos(a) * p.rr;
                y = GEARS[p.gear].y + Math.sin(a) * p.rr;
            } else {
                x = p.x;
                y = p.y;
                if (p.wob && !reduce) {
                    x += p.wob * Math.sin(t * 0.0011 + p.ph);
                    y += p.wob * Math.cos(t * 0.0009 + p.ph * 1.3);
                }
                if (!p.rigid) [x, y] = deform(x, y, p.kind, p.gx, p.gy);
            }
            let z = p.rigid ? p.z : p.z * (1 + vent * 0.14);
            let color = C[p.color];
            if (p.right && wf > 0) {
                const hl =
                    Math.exp(
                        -(((Math.hypot(p.x - WX, p.y - WY) - wr) / 1.9) ** 2),
                    ) * wf;
                if (hl > 0.18) {
                    color = C.accent;
                    z *= 1 + 0.75 * hl;
                }
            }
            if (p.node && on) z *= 1 + 0.35 * vent;
            let alpha = p.alpha;
            if (!reduce && local < FLIGHT + 50) {
                const e = smoother(clamp01(local / FLIGHT));
                const dx = Math.cos(p.sa),
                    dy = Math.sin(p.sa);
                const dist =
                    (Math.min(
                        (dx > 0 ? W - hcx : -hcx) / dx,
                        (dy > 0 ? H - hcy : -hcy) / dy,
                    ) +
                        8) /
                    unit;
                const sx = 32 + dx * dist,
                    sy = 32 + dy * dist,
                    lx = x - sx,
                    ly = y - sy,
                    len = Math.hypot(lx, ly) || 1;
                const bend = Math.sin(Math.PI * e) * p.cv * len;
                x = sx + lx * e + (-ly / len) * bend;
                y = sy + ly * e + (lx / len) * bend;
                alpha *= clamp01(local / 300);
            }
            dot(color, alpha, x, y, Math.max(minR, p.outline ? p.z : z));
        }
        if (bp > 0) {
            const py = 15 + 4.5 * vent;
            for (let row = 0; row < 2; row++)
                for (let x = 18.7; x <= 22.4; x += 0.5)
                    dot(
                        C.ink,
                        bp,
                        x,
                        py + row * 0.75,
                        Math.max(minR, 0.55 * zScale),
                    );
            for (let y = py - 0.6; y > py - 11; y -= 0.65)
                dot(C.ink, bp * 0.9, 20.5, y, Math.max(minR, 0.48 * zScale));
            dot(C.ink, bp, 20.5, py - 11, Math.max(minR, 0.8 * zScale));
        }
        if (on) {
            const progress = (ph - 0.1) / 0.75;
            for (let i = 0; i < 6; i++) {
                const u = progress - i * 0.019;
                if (u <= 0 || u >= 1) continue;
                const { x, y } = transferPath.at(u * transferPath.L);
                const [px, py] = deform(x, y, 'artery', 34, 17);
                const strength =
                    (1 - i / 6) * Math.min(1, u * 18, (1 - u) * 15);
                dot(C.accent, strength, px, py, 0.39 - i * 0.042);
            }
        }
        if (bp > 0 && !reduce) {
            const surge = 0.6 + 0.92 * vent + 0.33 * art;
            flows.forEach((f) => {
                for (let i = 0; i < f.tracers.length; i++) {
                    f.tracers[i] = (f.tracers[i] + f.speed * dt * surge) % 1;
                    for (let k = 0; k < 4; k++) {
                        const u = f.tracers[i] - k * 0.014;
                        if (u < 0) continue;
                        const idx = u * 120,
                            i0 = Math.floor(idx),
                            fr = idx - i0,
                            a0 = f.pts[i0],
                            a1 = f.pts[Math.min(120, i0 + 1)];
                        let x = a0[0] + (a1[0] - a0[0]) * fr,
                            y = a0[1] + (a1[1] - a0[1]) * fr;
                        if (x < SPLIT + 0.3) continue;
                        const q = deform(x, y, f.kind, f.gx, f.gy);
                        const fade = Math.min(1, u / 0.08, (1 - u) / 0.08);
                        dot(
                            C.flow,
                            bp * (0.85 - k * 0.2) * fade,
                            q[0],
                            q[1],
                            Math.max(minR, (0.62 - k * 0.1) * zScale * 1.8),
                        );
                    }
                }
            });
        }
        flush();
        bits.forEach((b) => {
            if (t < b.b) return;
            const a = t - b.b;
            ctx.globalAlpha = 1 - a / 1200;
            ctx.fillStyle = C.accent;
            ctx.fillRect(
                b.x + b.vx * a - b.sz / 2,
                b.y + b.vy * a - b.sz / 2,
                b.sz,
                b.sz,
            );
        });
        ctx.globalAlpha = 1;

        const key = activeUntil
            .map((u, i) => Number(hover >= 0 ? i === hover : t < u))
            .join('');
        if (key !== lastOn) {
            lastOn = key;
            lights.value = key;
        }
    };

    layout();
    if (reduce) {
        revealed = true;
        rev.value = 1;
    }
    const ro =
        typeof ResizeObserver !== 'undefined'
            ? new ResizeObserver(() => {
                  layout();
                  if (reduce) requestAnimationFrame(frame);
              })
            : null;
    if (ro) ro.observe(viz);
    if (document.fonts && document.fonts.ready)
        void document.fonts.ready.then(() => {
            if (alive) layout();
        });
    function resumeWhenVisible() {
        cancelAnimationFrame(raf);
        if (!alive || !visible || document.hidden) return;
        const now = performance.now();
        if (start !== null && last) start += now - last;
        last = now;
        raf = requestAnimationFrame(frame);
    }
    document.addEventListener('visibilitychange', resumeWhenVisible, {
        signal: events.signal,
    });
    const io =
        typeof IntersectionObserver !== 'undefined'
            ? new IntersectionObserver((en) => {
                  visible = en[0].isIntersecting;
                  resumeWhenVisible();
              })
            : null;
    if (io) io.observe(viz);
    raf = requestAnimationFrame(frame);
    return () => {
        events.abort();
        alive = false;
        cancelAnimationFrame(raf);
        if (ro) ro.disconnect();
        if (io) io.disconnect();
    };
}
