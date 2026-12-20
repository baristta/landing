const TAU = 2 * Math.PI;
const gearModule = 1.1;

export function drivenGear(driver, n, degrees, holes) {
    const phi = (degrees * Math.PI) / 180;
    const r = (gearModule * n) / 2;
    const distance = driver.r + r;
    return {
        x: driver.x + Math.cos(phi) * distance,
        y: driver.y + Math.sin(phi) * distance,
        n,
        r,
        phi,
        holes,
    };
}

export function createGears(x, y) {
    const driver = { x, y, n: 10, holes: 5, r: gearModule * 5 };
    return [
        driver,
        drivenGear(driver, 7, 55, 4),
        drivenGear(driver, 6, -60, 3),
    ];
}

export function gearPoints(g, areaStep) {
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

    return pts;
}

export function gearAngle(gear, driverTeeth, angle) {
    if (gear.phi === undefined) return angle;
    return (
        -(driverTeeth / gear.n) * (angle - gear.phi) +
        gear.phi +
        Math.PI +
        Math.PI / gear.n
    );
}
