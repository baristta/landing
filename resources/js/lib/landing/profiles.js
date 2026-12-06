export function listenForProfiles() {
    const controller = new AbortController();
    const dialog = document.getElementById('team-profile');
    const cards = [...dialog.querySelectorAll('[data-profile]')];
    let active = 0;
    let sliding = false;

    function showCard(index, direction = 0) {
        const card = cards[index];
        if (cards[active].contains(document.activeElement)) {
            dialog.querySelector('.cv-close').focus({ preventScroll: true });
        }
        const previous = cards[active];
        active = index;
        card.hidden = false;
        card.inert = false;
        dialog.setAttribute('aria-labelledby', card.querySelector('h2').id);
        dialog.scrollTop = 0;
        if (previous === card) return;
        previous.inert = true;
        if (
            !direction ||
            matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            previous.hidden = true;
            return;
        }
        sliding = true;
        const distance = direction * dialog.clientWidth;
        const timing = { duration: 520, easing: 'cubic-bezier(.45,0,.25,1)' };
        const center = { transform: 'translateX(0)' };
        const outgoing = previous.animate(
            [center, { transform: `translateX(${-distance}px)` }],
            timing,
        );
        const incoming = card.animate(
            [{ transform: `translateX(${distance}px)` }, center],
            timing,
        );
        void Promise.allSettled([outgoing.finished, incoming.finished]).then(
            () => {
                previous.hidden = true;
                sliding = false;
            },
        );
    }
    // Keep Reveal's document shortcuts out of the open profile.
    window.addEventListener(
        'keydown',
        (event) => {
            const dialog = event.target.closest?.('dialog.cv[open]');
            if (!dialog) return;
            event.stopPropagation();
            if (
                event.altKey ||
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey
            )
                return;
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            event.preventDefault();
            if (event.repeat || sliding || dialog.classList.contains('closing'))
                return;
            const direction = event.key === 'ArrowRight' ? 1 : -1;
            showCard(
                (active + direction + cards.length) % cards.length,
                direction,
            );
        },
        { capture: true, signal: controller.signal },
    );

    async function closeProfile(dialog) {
        if (!dialog.open || dialog.classList.contains('closing')) return;
        cards.forEach((card) =>
            card.getAnimations().forEach((animation) => animation.finish()),
        );
        dialog.style.setProperty(
            '--exit-from',
            getComputedStyle(dialog).transform,
        );
        dialog.classList.add('closing');
        await Promise.allSettled(
            dialog.getAnimations().map((animation) => animation.finished),
        );
        dialog.close();
        dialog.classList.remove('closing');
        dialog.style.removeProperty('--exit-from');
    }

    document.addEventListener(
        'cancel',
        (event) => {
            if (!event.target.matches('dialog.cv')) return;
            event.preventDefault();
            void closeProfile(event.target);
        },
        { capture: true, signal: controller.signal },
    );

    document.addEventListener(
        'click',
        (event) => {
            const trigger = event.target.closest('[data-cv]');
            if (trigger) {
                showCard(
                    cards.findIndex(
                        (card) => card.dataset.profile === trigger.dataset.cv,
                    ),
                );
                trigger.focus({ preventScroll: true });
                dialog.showModal();
                dialog.scrollTop = 0;
            }
            if (event.target.closest('.cv-close'))
                void closeProfile(event.target.closest('dialog'));
        },
        { signal: controller.signal },
    );
    return () => controller.abort();
}
