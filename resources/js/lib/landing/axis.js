export function mountAxis(root) {
    let visible = false;
    const canvas = root.querySelector('canvas');
    let c, dust;
    const durationMs = () => 1000 * (5 + Math.floor(Math.random() * 6));
    let remaining = durationMs();
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const { sin, cos, sqrt, PI, random } = Math,
        turn = 2 * PI;
    let target = 0,
        activity = 0,
        phase = 0,
        previous,
        frame,
        paused = motion.matches;
    const createDust = () =>
        Array.from({ length: 1850 }, (_, i) => ({
            u: random(),
            arm: i % 5,
            offset:
                (random() + random() + random() - 1.5) * (i % 4 ? 0.23 : 1.2),
            size: 0.45 + random() * 1.15,
            speed: 0.85 + 0.3 * random(),
        }));
    function dot(x, y, r, color, alpha = 1) {
        c.fillStyle = color;
        c.globalAlpha = alpha;
        c.beginPath();
        c.arc(x, y, r, 0, turn);
        c.fill();
    }
    function draw(now) {
        if (!visible || document.hidden) return;
        const delta = Math.max(0, now - (previous ?? now));
        if (!paused && visible && !document.hidden) {
            remaining -= delta;
            while (remaining <= 0) {
                target = 1 - target;
                remaining += durationMs();
            }
        }
        const state = target ? 'thinking' : 'idle';
        if (canvas.dataset.state !== state) canvas.dataset.state = state;
        const dt = Math.min(0.05, delta / 1000);
        previous = now;
        if (!paused) {
            activity += (target - activity) * (1 - Math.exp(-dt * 3));
            phase += dt * (0.32 + 1.05 * activity);
        }
        const scale = canvas.width / 500;
        c.setTransform(scale, 0, 0, scale, 250 * scale, 250 * scale);
        c.clearRect(-250, -250, 500, 500);
        const halo = c.createRadialGradient(0, 0, 0, 0, 0, 225);
        halo.addColorStop(0, '#499dff');
        halo.addColorStop(0.35, '#70afff22');
        halo.addColorStop(1, '#14327300');
        dot(0, 0, 225, halo, 0.68 + 0.3 * activity);
        for (const p of dust) {
            const u = 1 - ((p.u + phase * 0.085 * p.speed) % 1);
            const r = 43 + 178 * u;
            const a =
                (p.arm * turn) / 5 +
                phase -
                (3.45 + 0.75 * activity) * u +
                p.offset;
            const alpha =
                Math.min(1, u * 14, (1 - u) * 6) *
                (0.65 + 0.3 * sin(phase + p.u * 76));
            dot(
                r * cos(a),
                r * sin(a),
                p.size,
                p.size > 1.25 ? '#185fa5' : '#3184cf',
                alpha,
            );
            if (activity > 0.02 && p.size > 1.35)
                for (let k = 1; k <= 4; k++)
                    dot(
                        r * cos(a - k * 0.021),
                        r * sin(a - k * 0.021),
                        p.size * (1 - k * 0.14),
                        '#378add',
                        alpha * activity * 0.55,
                    );
        }
        // Rotating sphere, shaded toward the original upper-left glint.
        for (let i = 0; i < 1750; i++) {
            const y = (2 * (i + 0.5)) / 1750 - 1,
                ring = sqrt(1 - y * y),
                a = i * 2.399963 + phase;
            const x = ring * cos(a),
                z = ring * sin(a),
                light = -0.42 * x - 0.55 * y + 0.72 * z;
            dot(
                x * 46,
                y * 46,
                1.25 + 0.32 * z,
                light > 0.95 ? '#efffff' : light > 0.63 ? '#86dcff' : '#185fa5',
                z < 0 ? 0.19 : 0.95,
            );
        }
        for (let i = 0; i < 9; i++) {
            const a = i * 2.4 + phase * 0.84,
                r = 90 + ((i * 47) % 119);
            const x = r * cos(a),
                y = r * sin(a),
                s = 5 + 2 * sin(phase * 3 + i);
            dot(x, y, s * 1.8, '#ff6ca8', 0.09);
            c.globalAlpha = 1;
            c.fillStyle = '#d4537e';
            c.beginPath();
            for (let k = 0; k < 8; k++) {
                const d = k % 2 ? s * 0.28 : s;
                c.lineTo(x + d * cos((k * PI) / 4), y + d * sin((k * PI) / 4));
            }
            c.fill();
            dot(x, y, 1, '#fff');
        }
        if (visible && !paused && !document.hidden)
            frame = requestAnimationFrame(draw);
    }
    function refresh() {
        cancelAnimationFrame(frame);
        previous = undefined;
        if (!visible || document.hidden) return;
        c ??= canvas.getContext('2d');
        if (!c) return;
        dust ??= createDust();
        const size = Math.round(
            canvas.clientWidth * Math.min(2, devicePixelRatio),
        );
        if (canvas.width !== size || canvas.height !== size)
            canvas.width = canvas.height = size;
        frame = requestAnimationFrame(draw);
    }
    motion.onchange = () => {
        paused = motion.matches;
        refresh();
    };
    document.addEventListener('visibilitychange', refresh);
    const resize = new ResizeObserver(refresh);
    resize.observe(canvas);
    const viewport = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        refresh();
    });
    viewport.observe(canvas);
    return () => {
        cancelAnimationFrame(frame);
        viewport.disconnect();
        resize.disconnect();
        motion.onchange = null;
        document.removeEventListener('visibilitychange', refresh);
    };
}
