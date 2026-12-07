import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue';

const sections = [
    { id: 'plataforma', label: 'Inicio' },
    { id: 'modulos', label: 'Módulos' },
    { id: 'axis', label: 'Axis AI' },
    { id: 'implementacion', label: 'Implementación' },
];

export function useLandingSlides() {
    const active = ref(0);
    const outgoing = ref(null);
    const desktop = ref(false);
    const header = ref(null);
    const listeners = new AbortController();
    let observer;
    let lockedUntil = 0;
    let lastWheel = 0;
    let consumed = false;
    let reading = false;
    let delta = 0;
    let touchY;
    let touchX;
    let touchDirection;
    const panel = () =>
        document.querySelectorAll('.landing-slide')[active.value];
    const canLeave = (direction) => {
        const el = panel();
        return direction > 0
            ? el.scrollTop + el.clientHeight >= el.scrollHeight - 2
            : el.scrollTop <= 1;
    };
    function select(index, record = true) {
        if (index < 0 || index >= sections.length || index === active.value)
            return;
        outgoing.value = matchMedia('(prefers-reduced-motion: reduce)').matches
            ? null
            : active.value;
        active.value = index;
        lockedUntil = performance.now() + 450;
        if (record) history.pushState(null, '', '#' + sections[index].id);
        void nextTick(() => {
            panel().scrollTop = 0;
            panel().focus({ preventScroll: true });
        });
    }
    function sync() {
        const hash =
            location.hash === '#desarrolladores'
                ? '#implementacion'
                : location.hash;
        const index = sections.findIndex((s) => '#' + s.id === hash);
        if (desktop.value) select(Math.max(index, 0), false);
    }
    onMounted(() => {
        const media = matchMedia('(min-width: 768px)');
        const headerElement = header.value.$el;
        const root = headerElement.parentElement;
        const resize = () => {
            desktop.value = media.matches;
            if (!desktop.value) outgoing.value = null;
            root.style.setProperty(
                '--header-height',
                headerElement.offsetHeight + 'px',
            );
            sync();
        };
        const enabled = () =>
            desktop.value && !document.querySelector('dialog[open]');
        const listen = (target, event, handler, passive = true) =>
            target.addEventListener(event, handler, {
                signal: listeners.signal,
                passive,
            });
        observer = new ResizeObserver(resize);
        observer.observe(headerElement);
        listen(media, 'change', resize);
        listen(window, 'popstate', sync);
        listen(window, 'hashchange', sync);
        listen(
            root,
            'click',
            (e) => {
                const link = e.target.closest('a[href^="#"]');
                if (
                    !enabled() ||
                    !link ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    e.altKey
                )
                    return;
                const index = sections.findIndex(
                    (s) => '#' + s.id === link.hash,
                );
                if (index < 0) return;
                e.preventDefault();
                select(index);
                panel().scrollTop = 0;
            },
            false,
        );
        listen(
            root,
            'wheel',
            (e) => {
                if (
                    !enabled() ||
                    e.ctrlKey ||
                    Math.abs(e.deltaX) > Math.abs(e.deltaY)
                )
                    return;
                const now = performance.now();
                if (now - lastWheel > 160) {
                    consumed = false;
                    reading = false;
                    delta = 0;
                }
                lastWheel = now;
                if (consumed || now < lockedUntil) {
                    e.preventDefault();
                    return;
                }
                if (!canLeave(Math.sign(e.deltaY))) {
                    reading = true;
                    return;
                }
                if (reading) return;
                e.preventDefault();
                delta +=
                    e.deltaY *
                    (e.deltaMode === 1
                        ? 16
                        : e.deltaMode === 2
                          ? innerHeight
                          : 1);
                if (Math.abs(delta) >= 24) {
                    consumed = true;
                    select(active.value + Math.sign(delta));
                }
            },
            false,
        );
        listen(root, 'touchstart', (e) => {
            touchY = e.touches[0].clientY;
            touchX = e.touches[0].clientX;
            touchDirection = enabled() ? [canLeave(-1), canLeave(1)] : [];
        });
        listen(root, 'touchend', (e) => {
            const distance = touchY - e.changedTouches[0].clientY;
            if (
                enabled() &&
                Math.abs(distance) > 60 &&
                Math.abs(distance) >
                    Math.abs(touchX - e.changedTouches[0].clientX) &&
                touchDirection?.[distance > 0 ? 1 : 0]
            )
                select(active.value + Math.sign(distance));
        });
        listen(
            window,
            'keydown',
            (e) => {
                if (
                    e.target.closest?.(
                        'select,input,textarea,[contenteditable="true"]',
                    )
                )
                    return;
                const direction = {
                    ArrowDown: 1,
                    PageDown: 1,
                    ArrowUp: -1,
                    PageUp: -1,
                }[e.key];
                if (
                    !enabled() ||
                    !direction ||
                    e.defaultPrevented ||
                    e.altKey ||
                    e.metaKey ||
                    e.ctrlKey
                )
                    return;
                if (canLeave(direction)) {
                    e.preventDefault();
                    if (!e.repeat) select(active.value + direction);
                }
            },
            false,
        );
        resize();
    });
    onBeforeUnmount(() => {
        listeners.abort();
        observer?.disconnect();
    });
    return { active, desktop, outgoing, sections, header };
}
