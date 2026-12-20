import { createGears, drivenGear, gearPoints, gearAngle } from './gears';

const tau = Math.PI * 2;
const { sin, cos, pow } = Math;
// Use the heart's outline density and particle radius in a 500-unit scene.
const unit = 500 / 64;
const density = 1.6;
export const pitch = (0.7 * unit) / density;
export const radius = (0.48 * 0.27 * unit) / density ** 0.4;

function fit(context, pixels) {
    context.canvas.width = context.canvas.height = pixels;
    const scale = pixels / 500;
    context.setTransform(scale, 0, 0, scale, pixels / 2, pixels / 2);
}

// Walk the length of the curve so bends and straight sections have the same spacing.
function dottedCurve(point, visit, spacing = pitch) {
    let [x, y] = point(0);
    let remaining = spacing;
    visit(x, y, 0);
    let count = 1;
    for (let i = 1; i <= 1200; i++) {
        const [nextX, nextY] = point(i / 1200);
        const length = Math.hypot(nextX - x, nextY - y);
        if (remaining <= length) {
            const fraction = remaining / length;
            visit(
                x + (nextX - x) * fraction,
                y + (nextY - y) * fraction,
                count++,
            );
            remaining += spacing;
        }
        remaining -= length;
        x = nextX;
        y = nextY;
    }
}

function dot(ctx, x, y, size, color, opacity = 1) {
    ctx.globalAlpha = opacity;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, tau);
    ctx.fill();
}
export const planets = [
    'Usuario',
    'Agentes',
    'Herramientas',
    'Acciones',
    'Tareas',
];
const ink = '#334155',
    steel = '#4F6D8F',
    accent = '#2563EB',
    flow = '#E24B4A';
// Node zero is Axis. Each step can carry several simultaneous signals.

const steps = [['10'], ['02', '03'], ['24', '35'], ['40', '50'], ['01']];
export const threads = [];
const nodes = [
    [250, 250],
    ...planets.map((_, i) => {
        const angle = (i * tau) / 5 - Math.PI / 2;
        const r = 183;
        return [250 + r * cos(angle), 250 + r * sin(angle)];
    }),
];
const paths = new Map();

for (const edge of new Set(steps.flat())) {
    const [a, b] = edge;
    const [x, y] = nodes[a],
        [endX, endY] = nodes[b];
    const bend = (a === '0' || b === '0' ? 0.12 : 0.21) * (a < b ? 1 : -1);
    const cx = (x + endX) / 2 + (endY - y) * bend;
    const cy = (y + endY) / 2 - (endX - x) * bend;
    if (!paths.has(b + a)) {
        threads.push(`M${x} ${y} Q${cx} ${cy} ${endX} ${endY}`);
    }
    paths.set(edge, (t) => {
        const u = 1 - t;
        return [
            u * u * x + 2 * u * t * cx + t * t * endX - 250,
            u * u * y + 2 * u * t * cy + t * t * endY - 250,
        ];
    });
}

export function mountAxis(art) {
    const base = art.querySelector('.axis-spiral').getContext('2d');
    const pulse = art.querySelector('.axis-pulses').getContext('2d');
    if (!base || !pulse) return;
    const threadsLayer = art.querySelector('.axis-threads');
    const bodies = Array.from(art.querySelectorAll('.axis-planets > g'));
    const spinSeconds = [42, 58, 36, 64, 50];
    const spins = bodies.map((body) =>
        body.querySelector('g').transform.baseVal.getItem(0),
    );
    const labels = bodies.map((body) => body.querySelector('text'));
    const bounds = labels.map(
        (label) => 242 - label.getComputedTextLength() / 2,
    );
    function communicate(time) {
        const orbit = (tau * (time % 150)) / 150;
        threadsLayer.style.transform = `rotate(${orbit}rad)`;
        bodies.forEach((body, i) => {
            const [x, y] = nodes[i + 1];
            const dx = (x - 250) * cos(orbit) - (y - 250) * sin(orbit);
            const dy = (x - 250) * sin(orbit) + (y - 250) * cos(orbit);
            body.setAttribute(
                'transform',
                `translate(${250 + dx} ${250 + dy})`,
            );
            const turn = (time % spinSeconds[i]) / spinSeconds[i];
            spins[i].setRotate(i * 32 - 24 + turn * 360, 0, 0);
            const offset = Math.max(-bounds[i], Math.min(bounds[i], dx)) - dx;
            labels[i].setAttribute('transform', `translate(${offset} -32)`);
        });
        pulse.save();
        pulse.rotate(orbit);
        const position = time / 1.1;
        const step = Math.floor(position) % steps.length;
        const progress = position % 1;
        const previous = steps[(step + steps.length - 1) % steps.length];
        const hit = Math.exp(-progress * 6);
        for (const target of new Set(previous.map((edge) => edge[1]))) {
            const [x, y] = nodes[target];
            const radius = target === '0' ? 58 : 25;
            pulse.strokeStyle = accent;
            pulse.lineWidth = 1.2;
            pulse.globalAlpha = Math.sqrt(hit);
            pulse.beginPath();
            pulse.arc(x - 250, y - 250, radius + 20 * (1 - hit), 0, tau);
            pulse.stroke();
        }
        for (const edge of steps[step]) {
            const path = paths.get(edge);
            const distance = Math.hypot(
                nodes[edge[0]][0] - nodes[edge[1]][0],
                nodes[edge[0]][1] - nodes[edge[1]][1],
            );
            const start = (edge[0] === '0' ? 58 : 22) / distance;
            const end = 1 - (edge[1] === '0' ? 58 : 22) / distance;
            const t =
                start + (end - start) * (0.5 - 0.5 * cos(progress * Math.PI));
            const color = edge[1] === '1' || edge[1] === '0' ? flow : accent;
            for (let j = 0; j <= 48; j++) {
                const u = j / 48;
                const glow = pow(0.5 + 0.5 * cos(tau * (u - t)), 12);
                dot(pulse, ...path(u), 1 + glow, color, 0.16 + 0.65 * glow);
            }
            for (let j = 0; j < 7 && t >= j * 0.018; j++) {
                dot(
                    pulse,
                    ...path(t - j * 0.018),
                    3.6 - j * 0.34,
                    color,
                    1 - j / 7,
                );
            }
        }
        pulse.restore();
        return previous.some((edge) => edge[1] === '0') ? hit : 0;
    }
    function paintBackground() {
        base.fillStyle = '#94A3B8';
        base.globalAlpha = 0.14;
        for (let n = -216; n <= 216; n += 24) {
            base.fillRect(0, n, 216, 0.8);
            if (n >= 0) base.fillRect(n, -216, 0.8, 432);
        }
        base.strokeStyle = steel;
        base.globalAlpha = 0.55;
        base.setLineDash([6, 6]);
        base.beginPath();
        base.moveTo(0, -230);
        base.lineTo(0, 230);
        base.moveTo(66, -58);
        base.lineTo(205, -58);
        base.moveTo(66, 58);
        base.lineTo(205, 58);
        base.stroke();
        base.setLineDash([]);
        base.stroke(new Path2D('M198 -58V58 M191 -58H205 M191 58H205'));
        base.globalAlpha = 0.9;
        base.font = '13px monospace';
        base.fillText('Ø 116', 154, 4);
        for (let arm = 0; arm < 6; arm++) {
            dottedCurve(
                (u) => {
                    const a = (arm * tau) / 6 + u * 3.8,
                        r = 60 + u * 126;
                    return [r * cos(a), r * sin(a)];
                },
                (x, y, i) => {
                    dot(base, x, y, radius, x < 0 ? ink : steel);
                    if ((i + arm * 7) % 41 === 0)
                        dot(base, x, y, 1.65, accent, 0.9);
                },
            );
        }
    }

    function gearPath(profile, hub, spacing) {
        const path = new Path2D();
        function mark(x, y) {
            path.moveTo(x + radius, y);
            path.arc(x, y, radius, 0, tau);
        }
        dottedCurve(profile, mark, spacing);
        const count = Math.round((tau * hub) / pitch);
        for (let i = 0; i < count; i++) {
            const angle = (tau * i) / count;
            mark(hub * cos(angle), hub * sin(angle));
        }
        return path;
    }

    const outerGear = gearPath(
        (u) => {
            const angle = tau * u;
            const r = 50 + 6 * Math.tanh(3 * cos(angle * 12));
            return [r * cos(angle), r * sin(angle)];
        },
        39,
        pitch * 0.88,
    );

    const gearScale = 2.72;
    const [driver, lower, upper] = createGears(-6, -0.4);
    // Extend each branch independently so the two right gears can turn freely.
    const train = [
        [driver],
        [lower, driver],
        [upper, driver],
        [drivenGear(lower, 7, -23, 4), lower],
        [drivenGear(upper, 7, 21, 4), upper],
    ];
    const innerGears = train.map(([gear, parent]) => {
        const phase = parent
            ? gearAngle(gear, parent.n, gearAngle(parent, driver.n, 0))
            : 0;
        const step = ((parent === driver ? -1 : 1) * tau) / gear.n;
        const path = new Path2D();
        for (const [distance, angle, size] of gearPoints(gear, 1.25)) {
            const x = gearScale * distance * cos(angle);
            const y = gearScale * distance * sin(angle);
            path.moveTo(x + size, y);
            path.arc(x, y, size, 0, tau);
        }
        return {
            x: gear.x * gearScale,
            y: gear.y * gearScale,
            phase,
            step,
            path,
        };
    });

    function draw(time) {
        pulse.clearRect(-250, -250, 500, 500);
        const power = communicate(time);
        const scale = 1 + 0.065 * power + 0.015 * sin((time * tau) / 1.1);
        pulse.save();
        pulse.scale(scale, scale);
        dot(pulse, 0, 0, 58, 'white');
        // Advance one tooth, then rest until the next second.
        const progress = Math.min(1, (time % 1) / 0.38);
        const tooth =
            Math.floor(time) + progress * progress * (3 - 2 * progress);
        pulse.save();
        pulse.rotate((tooth * tau) / 12);
        pulse.fillStyle = ink;
        pulse.fill(outerGear);
        for (let i = 0; i < 3; i++) {
            const angle = (i * tau) / 3;
            dot(
                pulse,
                49 * cos(angle),
                49 * sin(angle),
                2.4,
                i === 0 ? flow : accent,
            );
        }
        pulse.restore();
        for (const gear of innerGears) {
            pulse.save();
            pulse.translate(gear.x, gear.y);
            pulse.rotate(gear.phase + tooth * gear.step);
            pulse.fillStyle = ink;
            pulse.fill(gear.path);
            dot(pulse, 0, 0, 1.6, accent);
            pulse.restore();
        }
        pulse.restore();
    }

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame,
        previous,
        visible = false,
        time = 0;
    function animate(now) {
        time += Math.min(60, now - (previous ?? now)) / 1000;
        previous = now;
        draw(time);
        if (!motion.matches) frame = requestAnimationFrame(animate);
    }
    function refresh() {
        cancelAnimationFrame(frame);
        previous = undefined;
        if (!visible || document.hidden) return;
        const pixels = Math.round(
            art.getBoundingClientRect().width * Math.min(2, devicePixelRatio),
        );
        if (!pixels) return;
        if (base.canvas.width !== pixels || base.canvas.height !== pixels) {
            fit(base, pixels);
            fit(pulse, pixels);
            paintBackground();
        }
        frame = requestAnimationFrame(animate);
    }
    const viewport = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        refresh();
    });
    const resize = new ResizeObserver(refresh);
    viewport.observe(art);
    resize.observe(art);
    motion.addEventListener('change', refresh);
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('resize', refresh);
    return () => {
        cancelAnimationFrame(frame);
        viewport.disconnect();
        resize.disconnect();
        motion.removeEventListener('change', refresh);
        document.removeEventListener('visibilitychange', refresh);
        window.removeEventListener('resize', refresh);
    };
}
