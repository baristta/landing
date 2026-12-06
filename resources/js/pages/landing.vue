<script>
import SiteHeader from '@/lib/landing/SiteHeader.vue';
import { t, language } from '@/lib/landing/language';
import { Head, Link } from '@inertiajs/vue3';
import { honoraryDedication as dedicatoria } from '@/routes';
import { ref, onMounted, onBeforeUnmount, watch } from 'vue';
import { useLandingSlides } from '@/lib/landing/slides';
import { mountAxis } from '@/lib/landing/axis';
import { startHeart } from '@/lib/landing/heart';
import { listenForProfiles } from '@/lib/landing/profiles';

export default {
    components: { SiteHeader, Head, Link },
    setup() {
        const slides = useLandingSlides();
        const refs = Object.fromEntries(
            [
                'axisArt',
                'viz',
                'cv',
                'spot',
                ...Array.from({ length: 8 }, (_, i) => 'n' + i),
            ].map((name) => [name, ref(null)]),
        );
        const rev = ref(0),
            on = ref('00000000');
        let stopProfiles, stopHeart, stopAxis, deck;
        onMounted(() => {
            stopProfiles = listenForProfiles();
            stopAxis = mountAxis(refs.axisArt.value);
            const nodes = Array.from(
                { length: 8 },
                (_, i) => refs['n' + i].value,
            );
            stopHeart = startHeart(
                refs.viz.value,
                refs.cv.value,
                refs.spot.value,
                nodes,
                rev,
                on,
            );
            deck = new window.Reveal(document.querySelector('#team-deck'), {
                embedded: true,
                keyboardCondition: 'focused',
                disableLayout: true,
                scrollActivationWidth: null,
                overview: false,
                hash: false,
                help: false,
                controlsTutorial: false,
                loop: true,
                progress: false,
                transition: 'slide',
            });
            const updateLabels = () => {
                for (const [dir, label] of [
                    ['left', 'Anterior'],
                    ['right', 'Siguiente'],
                ])
                    document
                        .querySelector('#team-deck .navigate-' + dir)
                        ?.setAttribute('aria-label', t(label));
            };
            deck.initialize().then(updateLabels);
            watch(language, updateLabels);
        });
        onBeforeUnmount(() => {
            stopProfiles?.();
            stopAxis?.();
            stopHeart?.();
            deck?.destroy();
        });
        return { ...refs, rev, on, ...slides, dedicatoria, t };
    },
};
</script>

<template>
    <div
        style="
            --acc: #2563eb;
            font-family: 'Inter', system-ui, -apple-system, sans-serif;
            color: #0f172a;
            background: #ffffff;
        "
    >
        <Head :title="t('Inicio')" /><SiteHeader ref="header" landing />
        <nav v-if="desktop" class="slide-dots" :aria-label="t('Secciones')">
            <a v-for="(slide, index) in sections" :key="slide.id" :href="'#' + slide.id"
               :aria-label="t(slide.label)" :title="t(slide.label)" :aria-current="active === index ? 'step' : undefined"></a>
        </nav>
        <main class="landing-slides" :class="{ presenting: desktop }">

        <div class="landing-slide" :class="{ current: active === 0 }" :inert="desktop && active !== 0" tabindex="-1">
        <section
            id="plataforma"
            style="padding: 88px 32px 16px; text-align: center"
        >
            <div
                style="
                    max-width: 880px;
                    margin: 0 auto;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 24px;
                "
            >
                <div
                    style="
                        display: inline-flex;
                        align-items: center;
                        gap: 8px;
                        padding: 6px 12px;
                        border: 1px solid #e2e8f0;
                        border-radius: var(--radius-control);
                        font-family: 'JetBrains Mono', ui-monospace, monospace;
                        font-size: 12px;
                        color: #475569;
                    "
                >
                    <span
                        style="
                            width: 6px;
                            height: 6px;
                            border-radius: 50%;
                            background: var(--acc);
                        "
                    ></span>
                    <span>{{ t('Baristta Core · Ecosistema Laravel') }}</span>
                </div>
                <h1
                    style="
                        margin: 0;
                        font-family: 'Space Grotesk', system-ui, sans-serif;
                        font-weight: 600;
                        font-size: clamp(40px, 5vw, 64px);
                        line-height: 1.02;
                        letter-spacing: -0.035em;
                        text-wrap: balance;
                    "
                >{{ t('Construye aplicaciones empresariales con Baristta') }}</h1>
                <p
                    style="
                        margin: 0;
                        max-width: 640px;
                        font-size: 19px;
                        line-height: 1.6;
                        color: #475569;
                        text-wrap: pretty;
                    "
                >{{ t('Controla quién puede acceder a la información, consulta el historial de cambios y programa el envío de reportes. Tu equipo de desarrollo parte de una base común en Laravel y se concentra en las reglas de tu negocio.') }}</p>
            </div>
        </section>

        <section
            :aria-label="t('Capacidades de Baristta')"
            style="padding: 24px 32px 96px"
        >
            <div
                ref="viz"
                class="bt-viz"
                style="
                    position: relative;
                    max-width: 1240px;
                    margin: 0 auto;
                    display: grid;
                    grid-template-columns: minmax(0, 1fr) minmax(
                            0,
                            500px
                        ) minmax(0, 1fr);
                    gap: 56px;
                    align-items: center;
                "
            >
                <canvas
                    ref="cv"
                    aria-hidden="true"
                    style="
                        position: absolute;
                        inset: 0;
                        width: 100%;
                        height: 100%;
                        pointer-events: none;
                    "
                ></canvas>

                <div
                    class="bt-side"
                    style="
                        position: relative;
                        display: flex;
                        flex-direction: column;
                        gap: 18px;
                        align-items: flex-end;
                    "
                >
                    <div
                        ref="n0"
                        class="bt-node"
                        :data-on="on[0]"
                        :data-in="rev"
                        style="
                            --d: 0ms;
                            width: 100%;
                            max-width: 290px;
                            box-sizing: border-box;
                            display: flex;
                            gap: 14px;
                            align-items: flex-start;
                            padding: 14px 16px;
                            background: #ffffff;
                            border: 1px solid #e2e8f0;
                            border-radius: var(--radius-card);
                        "
                    >
                        <div
                            class="bt-ic"
                            style="
                                flex: none;
                                width: 36px;
                                height: 36px;
                                box-sizing: border-box;
                                border-radius: var(--radius-control);
                                border: 1px solid #e2e8f0;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                color: #334155;
                            "
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.75"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <path
                                    d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z"
                                ></path>
                                <path d="M9 12l2 2 4-4"></path>
                            </svg>
                        </div>
                        <div
                            style="
                                display: flex;
                                flex-direction: column;
                                gap: 3px;
                                min-width: 0;
                            "
                        >
                            <div
                                style="
                                    display: flex;
                                    align-items: baseline;
                                    gap: 8px;
                                "
                            >
                                <span
                                    style="
                                        font-family:
                                            'JetBrains Mono', ui-monospace,
                                            monospace;
                                        font-size: 11px;
                                        color: #64748b;
                                    "
                                    >01</span
                                ><span
                                    style="
                                        font-family:
                                            'Space Grotesk', system-ui,
                                            sans-serif;
                                        font-weight: 600;
                                        font-size: 16px;
                                    "
                                    >{{ t('Seguridad') }}</span
                                >
                            </div>
                            <span
                                style="
                                    font-size: 13.5px;
                                    line-height: 1.45;
                                    color: #475569;
                                "
                                >{{ t('Historial de accesos y alertas de seguridad') }}</span
                            >
                        </div>
                    </div>
                    <div
                        ref="n1"
                        class="bt-node"
                        :data-on="on[1]"
                        :data-in="rev"
                        style="
                            --d: 90ms;
                            width: 100%;
                            max-width: 290px;
                            box-sizing: border-box;
                            display: flex;
                            gap: 14px;
                            align-items: flex-start;
                            padding: 14px 16px;
                            background: #ffffff;
                            border: 1px solid #e2e8f0;
                            border-radius: var(--radius-card);
                        "
                    >
                        <div
                            class="bt-ic"
                            style="
                                flex: none;
                                width: 36px;
                                height: 36px;
                                box-sizing: border-box;
                                border-radius: var(--radius-control);
                                border: 1px solid #e2e8f0;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                color: #334155;
                            "
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.75"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <circle cx="8" cy="15" r="4"></circle>
                                <path d="M11 12l9-9"></path>
                                <path d="M17 6l3 3"></path>
                                <path d="M14.5 8.5l2 2"></path>
                            </svg>
                        </div>
                        <div
                            style="
                                display: flex;
                                flex-direction: column;
                                gap: 3px;
                                min-width: 0;
                            "
                        >
                            <div
                                style="
                                    display: flex;
                                    align-items: baseline;
                                    gap: 8px;
                                "
                            >
                                <span
                                    style="
                                        font-family:
                                            'JetBrains Mono', ui-monospace,
                                            monospace;
                                        font-size: 11px;
                                        color: #64748b;
                                    "
                                    >02</span
                                ><span
                                    style="
                                        font-family:
                                            'Space Grotesk', system-ui,
                                            sans-serif;
                                        font-weight: 600;
                                        font-size: 16px;
                                    "
                                    >{{ t('Roles y permisos') }}</span
                                >
                            </div>
                            <span
                                style="
                                    font-size: 13.5px;
                                    line-height: 1.45;
                                    color: #475569;
                                "
                                >{{ t('Cada usuario ve y hace solo lo que le toca') }}</span
                            >
                        </div>
                    </div>
                    <div
                        ref="n2"
                        class="bt-node"
                        :data-on="on[2]"
                        :data-in="rev"
                        style="
                            --d: 180ms;
                            width: 100%;
                            max-width: 290px;
                            box-sizing: border-box;
                            display: flex;
                            gap: 14px;
                            align-items: flex-start;
                            padding: 14px 16px;
                            background: #ffffff;
                            border: 1px solid #e2e8f0;
                            border-radius: var(--radius-card);
                        "
                    >
                        <div
                            class="bt-ic"
                            style="
                                flex: none;
                                width: 36px;
                                height: 36px;
                                box-sizing: border-box;
                                border-radius: var(--radius-control);
                                border: 1px solid #e2e8f0;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                color: #334155;
                            "
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.75"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <circle cx="12" cy="12" r="3"></circle>
                                <circle cx="4.5" cy="5" r="2"></circle>
                                <circle cx="19.5" cy="5" r="2"></circle>
                                <circle cx="4.5" cy="19" r="2"></circle>
                                <circle cx="19.5" cy="19" r="2"></circle>
                                <path
                                    d="M6.2 6.5l3.6 3.4M17.8 6.5l-3.6 3.4M6.2 17.5l3.6-3.4M17.8 17.5l-3.6-3.4"
                                ></path>
                            </svg>
                        </div>
                        <div
                            style="
                                display: flex;
                                flex-direction: column;
                                gap: 3px;
                                min-width: 0;
                            "
                        >
                            <div
                                style="
                                    display: flex;
                                    align-items: baseline;
                                    gap: 8px;
                                "
                            >
                                <span
                                    style="
                                        font-family:
                                            'JetBrains Mono', ui-monospace,
                                            monospace;
                                        font-size: 11px;
                                        color: #64748b;
                                    "
                                    >03</span
                                ><span
                                    style="
                                        font-family:
                                            'Space Grotesk', system-ui,
                                            sans-serif;
                                        font-weight: 600;
                                        font-size: 16px;
                                    "
                                    >{{ t('Fuentes de datos') }}</span
                                >
                            </div>
                            <span
                                style="
                                    font-size: 13.5px;
                                    line-height: 1.45;
                                    color: #475569;
                                "
                                >{{ t('Consultas Eloquent y datos de APIs') }}</span
                            >
                        </div>
                    </div>
                    <div
                        ref="n3"
                        class="bt-node"
                        :data-on="on[3]"
                        :data-in="rev"
                        style="
                            --d: 270ms;
                            width: 100%;
                            max-width: 290px;
                            box-sizing: border-box;
                            display: flex;
                            gap: 14px;
                            align-items: flex-start;
                            padding: 14px 16px;
                            background: #ffffff;
                            border: 1px solid #e2e8f0;
                            border-radius: var(--radius-card);
                        "
                    >
                        <div
                            class="bt-ic"
                            style="
                                flex: none;
                                width: 36px;
                                height: 36px;
                                box-sizing: border-box;
                                border-radius: var(--radius-control);
                                border: 1px solid #e2e8f0;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                color: #334155;
                            "
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.75"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M3 12a9 9 0 1 0 3-6.7L3 8"></path>
                                <path d="M3 3v5h5"></path>
                                <path d="M12 7v5l3 2"></path>
                            </svg>
                        </div>
                        <div
                            style="
                                display: flex;
                                flex-direction: column;
                                gap: 3px;
                                min-width: 0;
                            "
                        >
                            <div
                                style="
                                    display: flex;
                                    align-items: baseline;
                                    gap: 8px;
                                "
                            >
                                <span
                                    style="
                                        font-family:
                                            'JetBrains Mono', ui-monospace,
                                            monospace;
                                        font-size: 11px;
                                        color: #64748b;
                                    "
                                    >04</span
                                ><span
                                    style="
                                        font-family:
                                            'Space Grotesk', system-ui,
                                            sans-serif;
                                        font-weight: 600;
                                        font-size: 16px;
                                    "
                                    >{{ t('Auditoría') }}</span
                                >
                            </div>
                            <span
                                style="
                                    font-size: 13.5px;
                                    line-height: 1.45;
                                    color: #475569;
                                "
                                >{{ t('Historial de cambios en tus registros') }}</span
                            >
                        </div>
                    </div>
                </div>

                <div
                    ref="spot"
                    class="bt-spot"
                    role="img"
                    :aria-label="t('Corazón de Baristta latiendo: una mitad mecánica con engranajes y una mitad orgánica con flujo sanguíneo')"
                    style="position: relative; width: 100%; aspect-ratio: 1 / 1"
                ></div>

                <div
                    class="bt-side"
                    style="
                        position: relative;
                        display: flex;
                        flex-direction: column;
                        gap: 18px;
                        align-items: flex-start;
                    "
                >
                    <div
                        ref="n4"
                        class="bt-node"
                        :data-on="on[4]"
                        :data-in="rev"
                        style="
                            --d: 360ms;
                            width: 100%;
                            max-width: 290px;
                            box-sizing: border-box;
                            display: flex;
                            gap: 14px;
                            align-items: flex-start;
                            padding: 14px 16px;
                            background: #ffffff;
                            border: 1px solid #e2e8f0;
                            border-radius: var(--radius-card);
                        "
                    >
                        <div
                            class="bt-ic"
                            style="
                                flex: none;
                                width: 36px;
                                height: 36px;
                                box-sizing: border-box;
                                border-radius: var(--radius-control);
                                border: 1px solid #e2e8f0;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                color: #334155;
                            "
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.75"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <path
                                    d="M11 3c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7z"
                                ></path>
                                <path d="M19 15v5M16.5 17.5h5"></path>
                            </svg>
                        </div>
                        <div
                            style="
                                display: flex;
                                flex-direction: column;
                                gap: 3px;
                                min-width: 0;
                            "
                        >
                            <div
                                style="
                                    display: flex;
                                    align-items: baseline;
                                    gap: 8px;
                                "
                            >
                                <span
                                    style="
                                        font-family:
                                            'JetBrains Mono', ui-monospace,
                                            monospace;
                                        font-size: 11px;
                                        color: #64748b;
                                    "
                                    >05</span
                                ><span
                                    style="
                                        font-family:
                                            'Space Grotesk', system-ui,
                                            sans-serif;
                                        font-weight: 600;
                                        font-size: 16px;
                                    "
                                    >Axis AI</span
                                >
                            </div>
                            <span
                                style="
                                    font-size: 13.5px;
                                    line-height: 1.45;
                                    color: #475569;
                                "
                                >{{ t('Agentes y herramientas dentro del panel') }}</span
                            >
                        </div>
                    </div>
                    <div
                        ref="n5"
                        class="bt-node"
                        :data-on="on[5]"
                        :data-in="rev"
                        style="
                            --d: 450ms;
                            width: 100%;
                            max-width: 290px;
                            box-sizing: border-box;
                            display: flex;
                            gap: 14px;
                            align-items: flex-start;
                            padding: 14px 16px;
                            background: #ffffff;
                            border: 1px solid #e2e8f0;
                            border-radius: var(--radius-card);
                        "
                    >
                        <div
                            class="bt-ic"
                            style="
                                flex: none;
                                width: 36px;
                                height: 36px;
                                box-sizing: border-box;
                                border-radius: var(--radius-control);
                                border: 1px solid #e2e8f0;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                color: #334155;
                            "
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.75"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"></path>
                                <path d="M9 8h6M9 12h6M9 16h3"></path>
                            </svg>
                        </div>
                        <div
                            style="
                                display: flex;
                                flex-direction: column;
                                gap: 3px;
                                min-width: 0;
                            "
                        >
                            <div
                                style="
                                    display: flex;
                                    align-items: baseline;
                                    gap: 8px;
                                "
                            >
                                <span
                                    style="
                                        font-family:
                                            'JetBrains Mono', ui-monospace,
                                            monospace;
                                        font-size: 11px;
                                        color: #64748b;
                                    "
                                    >06</span
                                ><span
                                    style="
                                        font-family:
                                            'Space Grotesk', system-ui,
                                            sans-serif;
                                        font-weight: 600;
                                        font-size: 16px;
                                    "
                                    >{{ t('Documentos PDF') }}</span
                                >
                            </div>
                            <span
                                style="
                                    font-size: 13.5px;
                                    line-height: 1.45;
                                    color: #475569;
                                "
                                >{{ t('Plantillas, vista previa e impresión') }}</span
                            >
                        </div>
                    </div>
                    <div
                        ref="n6"
                        class="bt-node"
                        :data-on="on[6]"
                        :data-in="rev"
                        style="
                            --d: 540ms;
                            width: 100%;
                            max-width: 290px;
                            box-sizing: border-box;
                            display: flex;
                            gap: 14px;
                            align-items: flex-start;
                            padding: 14px 16px;
                            background: #ffffff;
                            border: 1px solid #e2e8f0;
                            border-radius: var(--radius-card);
                        "
                    >
                        <div
                            class="bt-ic"
                            style="
                                flex: none;
                                width: 36px;
                                height: 36px;
                                box-sizing: border-box;
                                border-radius: var(--radius-control);
                                border: 1px solid #e2e8f0;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                color: #334155;
                            "
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.75"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M4 4v16h16"></path>
                                <path d="M8 16v-5M12 16V8M16 16v-3"></path>
                            </svg>
                        </div>
                        <div
                            style="
                                display: flex;
                                flex-direction: column;
                                gap: 3px;
                                min-width: 0;
                            "
                        >
                            <div
                                style="
                                    display: flex;
                                    align-items: baseline;
                                    gap: 8px;
                                "
                            >
                                <span
                                    style="
                                        font-family:
                                            'JetBrains Mono', ui-monospace,
                                            monospace;
                                        font-size: 11px;
                                        color: #64748b;
                                    "
                                    >07</span
                                ><span
                                    style="
                                        font-family:
                                            'Space Grotesk', system-ui,
                                            sans-serif;
                                        font-weight: 600;
                                        font-size: 16px;
                                    "
                                    >{{ t('Tableros') }}</span
                                >
                            </div>
                            <span
                                style="
                                    font-size: 13.5px;
                                    line-height: 1.45;
                                    color: #475569;
                                "
                                >{{ t('Widgets y preferencias por usuario') }}</span
                            >
                        </div>
                    </div>
                    <div
                        ref="n7"
                        class="bt-node"
                        :data-on="on[7]"
                        :data-in="rev"
                        style="
                            --d: 630ms;
                            width: 100%;
                            max-width: 290px;
                            box-sizing: border-box;
                            display: flex;
                            gap: 14px;
                            align-items: flex-start;
                            padding: 14px 16px;
                            background: #ffffff;
                            border: 1px solid #e2e8f0;
                            border-radius: var(--radius-card);
                        "
                    >
                        <div
                            class="bt-ic"
                            style="
                                flex: none;
                                width: 36px;
                                height: 36px;
                                box-sizing: border-box;
                                border-radius: var(--radius-control);
                                border: 1px solid #e2e8f0;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                color: #334155;
                            "
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.75"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z"></path>
                            </svg>
                        </div>
                        <div
                            style="
                                display: flex;
                                flex-direction: column;
                                gap: 3px;
                                min-width: 0;
                            "
                        >
                            <div
                                style="
                                    display: flex;
                                    align-items: baseline;
                                    gap: 8px;
                                "
                            >
                                <span
                                    style="
                                        font-family:
                                            'JetBrains Mono', ui-monospace,
                                            monospace;
                                        font-size: 11px;
                                        color: #64748b;
                                    "
                                    >08</span
                                ><span
                                    style="
                                        font-family:
                                            'Space Grotesk', system-ui,
                                            sans-serif;
                                        font-weight: 600;
                                        font-size: 16px;
                                    "
                                    >{{ t('Automatización') }}</span
                                >
                            </div>
                            <span
                                style="
                                    font-size: 13.5px;
                                    line-height: 1.45;
                                    color: #475569;
                                "
                                >{{ t('Tareas programadas que corren solas') }}</span
                            >
                        </div>
                    </div>
                </div>
            </div>
        </section>

        </div><div class="landing-slide" :class="{ current: active === 1 }" :inert="desktop && active !== 1" tabindex="-1">
        <section
            id="modulos"
            style="
                padding: 96px 32px;
                border-top: 1px solid #eef2f6;
                background: #fafbfc;
            "
        >
            <div
                style="
                    max-width: 1200px;
                    margin: 0 auto;
                    display: flex;
                    flex-direction: column;
                    gap: 48px;
                "
            >
                <div
                    style="
                        display: flex;
                        flex-direction: column;
                        gap: 14px;
                        max-width: 640px;
                    "
                >
                    <span
                        style="
                            font-family:
                                'JetBrains Mono', ui-monospace, monospace;
                            font-size: 12px;
                            color: #475569;
                        "
                        >{{ t('// Un solo núcleo') }}</span
                    >
                    <h2
                        style="
                            margin: 0;
                            font-family: 'Space Grotesk', system-ui, sans-serif;
                            font-weight: 600;
                            font-size: clamp(32px, 4vw, 46px);
                            line-height: 1.08;
                            letter-spacing: -0.03em;
                            text-wrap: balance;
                        "
                    >{{ t('Una tabla, varios usos') }}</h2>
                    <p
                        style="
                            margin: 0;
                            font-size: 17px;
                            line-height: 1.6;
                            color: #475569;
                            text-wrap: pretty;
                        "
                    >{{ t('Filtra un reporte para ver los registros que necesitas. Exporta los resultados y programa su envío desde esa misma tabla.') }}</p>
                </div>
                <div
                    style="
                        display: grid;
                        grid-template-columns: repeat(
                            auto-fit,
                            minmax(min(270px, 100%), 1fr)
                        );
                        gap: 12px;
                    "
                >
                    <div
                        class="module-card"
                        style="
                            background: #ffffff;
                            padding: 28px;
                            display: flex;
                            flex-direction: column;
                            gap: 12px;
                        "
                    >
                        <span
                            style="
                                font-family:
                                    'JetBrains Mono', ui-monospace, monospace;
                                font-size: 11px;
                                color: #64748b;
                            "
                            >{{ t('01 / Núcleo') }}</span
                        >
                        <h3
                            style="
                                margin: 0;
                                font-family:
                                    'Space Grotesk', system-ui, sans-serif;
                                font-weight: 600;
                                font-size: 19px;
                            "
                        >{{ t('Reportes y exportaciones') }}</h3>
                        <p
                            style="
                                margin: 0;
                                font-size: 15px;
                                line-height: 1.6;
                                color: #475569;
                            "
                        >{{ t('Crea páginas de reportes con tablas nativas, guarda filtros y exporta los resultados de Eloquent o de una API.') }}</p>
                    </div>
                    <div
                        class="module-card"
                        style="
                            background: #ffffff;
                            padding: 28px;
                            display: flex;
                            flex-direction: column;
                            gap: 12px;
                        "
                    >
                        <span
                            style="
                                font-family:
                                    'JetBrains Mono', ui-monospace, monospace;
                                font-size: 11px;
                                color: #64748b;
                            "
                            >{{ t('02 / Seguridad') }}</span
                        >
                        <h3
                            style="
                                margin: 0;
                                font-family:
                                    'Space Grotesk', system-ui, sans-serif;
                                font-weight: 600;
                                font-size: 19px;
                            "
                        >{{ t('Seguridad y accesos') }}</h3>
                        <p
                            style="
                                margin: 0;
                                font-size: 15px;
                                line-height: 1.6;
                                color: #475569;
                            "
                        >{{ t('Consulta la actividad de autenticación y configura alertas de seguridad.') }}</p>
                    </div>
                    <div
                        class="module-card"
                        style="
                            background: #ffffff;
                            padding: 28px;
                            display: flex;
                            flex-direction: column;
                            gap: 12px;
                        "
                    >
                        <span
                            style="
                                font-family:
                                    'JetBrains Mono', ui-monospace, monospace;
                                font-size: 11px;
                                color: #64748b;
                            "
                            >{{ t('03 / Control') }}</span
                        >
                        <h3
                            style="
                                margin: 0;
                                font-family:
                                    'Space Grotesk', system-ui, sans-serif;
                                font-weight: 600;
                                font-size: 19px;
                            "
                        >{{ t('Roles y permisos') }}</h3>
                        <p
                            style="
                                margin: 0;
                                font-size: 15px;
                                line-height: 1.6;
                                color: #475569;
                            "
                        >{{ t('Sincroniza roles y permisos. Las políticas de tu aplicación deciden qué operaciones puede ejecutar cada usuario.') }}</p>
                    </div>
                    <div
                        class="module-card"
                        style="
                            background: #ffffff;
                            padding: 28px;
                            display: flex;
                            flex-direction: column;
                            gap: 12px;
                        "
                    >
                        <span
                            style="
                                font-family:
                                    'JetBrains Mono', ui-monospace, monospace;
                                font-size: 11px;
                                color: #64748b;
                            "
                            >{{ t('04 / Inteligencia') }}</span
                        >
                        <h3
                            style="
                                margin: 0;
                                font-family:
                                    'Space Grotesk', system-ui, sans-serif;
                                font-weight: 600;
                                font-size: 19px;
                            "
                        >
                            Axis AI
                        </h3>
                        <p
                            style="
                                margin: 0;
                                font-size: 15px;
                                line-height: 1.6;
                                color: #475569;
                            "
                        >{{ t('Conecta el chat del panel con los agentes y herramientas que habilites.') }}</p>
                    </div>
                    <div
                        class="module-card"
                        style="
                            background: #ffffff;
                            padding: 28px;
                            display: flex;
                            flex-direction: column;
                            gap: 12px;
                        "
                    >
                        <span
                            style="
                                font-family:
                                    'JetBrains Mono', ui-monospace, monospace;
                                font-size: 11px;
                                color: #64748b;
                            "
                            >{{ t('05 / Documentos') }}</span
                        >
                        <h3
                            style="
                                margin: 0;
                                font-family:
                                    'Space Grotesk', system-ui, sans-serif;
                                font-weight: 600;
                                font-size: 19px;
                            "
                        >{{ t('Impresión y PDF') }}</h3>
                        <p
                            style="
                                margin: 0;
                                font-size: 15px;
                                line-height: 1.6;
                                color: #475569;
                            "
                        >{{ t('Define plantillas para imprimir registros, revisar una vista previa y descargar documentos.') }}</p>
                    </div>
                    <div
                        class="module-card"
                        style="
                            background: #ffffff;
                            padding: 28px;
                            display: flex;
                            flex-direction: column;
                            gap: 12px;
                        "
                    >
                        <span
                            style="
                                font-family:
                                    'JetBrains Mono', ui-monospace, monospace;
                                font-size: 11px;
                                color: #64748b;
                            "
                            >{{ t('06 / Análisis') }}</span
                        >
                        <h3
                            style="
                                margin: 0;
                                font-family:
                                    'Space Grotesk', system-ui, sans-serif;
                                font-weight: 600;
                                font-size: 19px;
                            "
                        >{{ t('Tableros personalizables') }}</h3>
                        <p
                            style="
                                margin: 0;
                                font-size: 15px;
                                line-height: 1.6;
                                color: #475569;
                            "
                        >{{ t('Organiza los widgets del panel y conserva las preferencias de cada usuario.') }}</p>
                    </div>
                    <div
                        class="module-card"
                        style="
                            background: #ffffff;
                            padding: 28px;
                            display: flex;
                            flex-direction: column;
                            gap: 12px;
                        "
                    >
                        <span
                            style="
                                font-family:
                                    'JetBrains Mono', ui-monospace, monospace;
                                font-size: 11px;
                                color: #64748b;
                            "
                            >{{ t('07 / Procesos') }}</span
                        >
                        <h3
                            style="
                                margin: 0;
                                font-family:
                                    'Space Grotesk', system-ui, sans-serif;
                                font-weight: 600;
                                font-size: 19px;
                            "
                        >{{ t('Automatización') }}</h3>
                        <p
                            style="
                                margin: 0;
                                font-size: 15px;
                                line-height: 1.6;
                                color: #475569;
                            "
                        >{{ t('Programa tareas y envíos de reportes. Consulta el historial de ejecuciones, fallos y reintentos.') }}</p>
                    </div>
                    <div
                        class="module-card"
                        style="
                            background: #ffffff;
                            padding: 28px;
                            display: flex;
                            flex-direction: column;
                            gap: 12px;
                        "
                    >
                        <span
                            style="
                                font-family:
                                    'JetBrains Mono', ui-monospace, monospace;
                                font-size: 11px;
                                color: #64748b;
                            "
                            >{{ t('08 / Comunicación') }}</span
                        >
                        <h3
                            style="
                                margin: 0;
                                font-family:
                                    'Space Grotesk', system-ui, sans-serif;
                                font-weight: 600;
                                font-size: 19px;
                            "
                        >{{ t('Anuncios y campañas') }}</h3>
                        <p
                            style="
                                margin: 0;
                                font-size: 15px;
                                line-height: 1.6;
                                color: #475569;
                            "
                        >{{ t('Prepara campañas de correo, publica anuncios internos y consulta la bandeja de salida.') }}</p>
                    </div>
                </div>
            </div>
            <div class="core-extras">
                <h3>{{ t('Más funciones para tu operación') }}</h3>
                <p>{{ t('Adjunta archivos a tus registros y consulta su cronología. Habilita Academy para organizar cursos y certificados, o Calendario para reunir los eventos de tu aplicación.') }}</p>
            </div>
        </section>
        </div><div class="landing-slide" :class="{ current: active === 2 }" :inert="desktop && active !== 2" tabindex="-1">
        <section id="axis" class="axis-panel">
            <div>
                <small>{{ t('// Inteligencia artificial') }}</small>
                <h2>{{ t('Axis AI en tu panel') }}</h2>
                <p>{{ t('Conversa con un agente desde tu panel. Tu aplicación decide qué datos puede consultar y qué herramientas tiene a su alcance.') }}</p>
                <dl>
                    <dt>{{ t('Acceso por usuario') }}</dt>
                    <dd>{{ t('Define quién puede usar cada agente y autoriza las operaciones en el servidor.') }}</dd>
                    <dt>{{ t('Aprobación en el chat') }}</dt>
                    <dd>{{ t('Las herramientas que requieren confirmación presentan una tarjeta para revisar la acción.') }}</dd>
                    <dt>{{ t('Seguimiento del uso') }}</dt>
                    <dd>{{ t('Consulta las operaciones registradas y configura cuotas mensuales de tokens.') }}</dd>
                </dl>
            </div>
            <div class="axis-art" ref="axisArt">
                <canvas
                    :aria-label="t('Vórtice de partículas azules con estrellas rosas')"
                    role="img"
                ></canvas>
            </div>
        </section>
        </div><div class="landing-slide" :class="{ current: active === 3 }" :inert="desktop && active !== 3" tabindex="-1">
        <section id="desarrolladores" style="padding: 96px 32px">
            <div
                style="
                    max-width: 1200px;
                    margin: 0 auto;
                    display: grid;
                    grid-template-columns: repeat(
                        auto-fit,
                        minmax(min(440px, 100%), 1fr)
                    );
                    gap: 64px;
                    align-items: center;
                "
            >
                <div style="display: flex; flex-direction: column; gap: 18px">
                    <span
                        style="
                            font-family:
                                'JetBrains Mono', ui-monospace, monospace;
                            font-size: 12px;
                            color: #475569;
                        "
                        >{{ t('// Para desarrolladores') }}</span
                    >
                    <h2
                        style="
                            margin: 0;
                            font-family: 'Space Grotesk', system-ui, sans-serif;
                            font-weight: 600;
                            font-size: clamp(32px, 4vw, 46px);
                            line-height: 1.08;
                            letter-spacing: -0.03em;
                            text-wrap: balance;
                        "
                    >{{ t('Integra Core en tu proyecto') }}</h2>
                    <p
                        style="
                            margin: 0;
                            font-size: 17px;
                            line-height: 1.6;
                            color: #475569;
                            text-wrap: pretty;
                        "
                    >{{ t('Con acceso al paquete privado, instala Core con Composer y habilita las funciones que necesita tu panel.') }}</p>
                    <ul
                        style="
                            margin: 8px 0 0;
                            padding: 0;
                            list-style: none;
                            display: flex;
                            flex-direction: column;
                            gap: 12px;
                            font-size: 15px;
                            color: #334155;
                        "
                    >
                        <li
                            style="
                                display: flex;
                                gap: 10px;
                                align-items: flex-start;
                            "
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="var(--acc)"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                                style="flex: none; margin-top: 2px"
                            >
                                <path d="M5 12l5 5 9-10"></path></svg
                            ><span>{{ t('Ecosistema Laravel 13 · PHP 8.4+') }}</span>
                        </li>
                        <li
                            style="
                                display: flex;
                                gap: 10px;
                                align-items: flex-start;
                            "
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="var(--acc)"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                                style="flex: none; margin-top: 2px"
                            >
                                <path d="M5 12l5 5 9-10"></path></svg
                            ><span>Livewire 4</span>
                        </li>
                        <li
                            style="
                                display: flex;
                                gap: 10px;
                                align-items: flex-start;
                            "
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="var(--acc)"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                                style="flex: none; margin-top: 2px"
                            >
                                <path d="M5 12l5 5 9-10"></path></svg
                            ><span>Tailwind CSS</span>
                        </li>
                        <li
                            style="
                                display: flex;
                                gap: 10px;
                                align-items: flex-start;
                            "
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="var(--acc)"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                                style="flex: none; margin-top: 2px"
                            >
                                <path d="M5 12l5 5 9-10"></path></svg
                            ><span>{{ t('Bases de datos de Laravel · MySQL, MariaDB, PostgreSQL, SQLite y SQL Server') }}</span>
                        </li>
                        <li
                            style="
                                display: flex;
                                gap: 10px;
                                align-items: flex-start;
                            "
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="var(--acc)"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                                style="flex: none; margin-top: 2px"
                            >
                                <path d="M5 12l5 5 9-10"></path></svg
                            ><span>Laravel Cloud friendly</span>
                        </li>
                    </ul>
                </div>
                <div
                    style="
                        background: #0f172a;
                        border-radius: var(--radius-panel);
                        overflow: hidden;
                        border: 1px solid #1e293b;
                    "
                >
                    <div
                        style="
                            display: flex;
                            align-items: center;
                            gap: 8px;
                            padding: 14px 18px;
                            border-bottom: 1px solid #1e293b;
                        "
                    >
                        <span
                            style="
                                width: 10px;
                                height: 10px;
                                border-radius: 50%;
                                background: #334155;
                            "
                        ></span>
                        <span
                            style="
                                width: 10px;
                                height: 10px;
                                border-radius: 50%;
                                background: #334155;
                            "
                        ></span>
                        <span
                            style="
                                width: 10px;
                                height: 10px;
                                border-radius: 50%;
                                background: #334155;
                            "
                        ></span>
                        <span
                            style="
                                margin-left: 8px;
                                font-family:
                                    'JetBrains Mono', ui-monospace, monospace;
                                font-size: 12px;
                                color: #94a3b8;
                            "
                            >terminal</span
                        >
                    </div>
                    <div
                        style="
                            padding: 24px 22px 28px;
                            display: flex;
                            flex-direction: column;
                            gap: 12px;
                            font-family:
                                'JetBrains Mono', ui-monospace, monospace;
                            font-size: 14px;
                            line-height: 1.6;
                            color: #e2e8f0;
                            overflow-x: auto;
                        "
                    >
                        <div style="overflow-wrap: anywhere">
                            $ composer require "baristta/core:^2.0"
                        </div>
                    </div>
                </div>
            </div>
            <dialog class="cv" id="team-profile" aria-labelledby="name-RM">
                <div class="cv-bar">
                    <strong>{{ t('Baristta / equipo') }}</strong
                    ><button type="button" class="cv-close">{{ t('Cerrar ×') }}</button>
                </div>
                <article class="cv-body" data-profile="RM">
                    <div class="cv-photo">
                        <img
                            src="/baristta/developers/romaldy.png"
                            :alt="t('Retrato de Romaldy Minaya')"
                            loading="lazy"
                            decoding="async"
                        />
                    <span class="cover-signature" aria-hidden="true">Baristta<span> / RM</span></span>
                    </div>
                    <div>
                        <small>{{ t('Creador principal de Baristta') }}</small>
                        <h2 id="name-RM">Romaldy Minaya</h2>
                        <p>{{ t('Desarrolla software de gestión en el Ecosistema Laravel. Creó Baristta para que los equipos puedan reutilizar funciones comunes y concentrarse en las reglas de cada negocio.') }}</p>
                        <h3>Baristta Core</h3>
                        <p>{{ t('Diseño de una base compartida para gestionar permisos, auditar registros y programar reportes en distintos proyectos.') }}</p>
                        <h3>{{ t('Desarrollo web') }}</h3>
                        <p>{{ t('Experiencia con PHP y aplicaciones administrativas. En Baristta trabaja con Livewire y Vue.js.') }}</p>
                    </div>
                    <footer class="cv-links">
                        <a href="https://xgc.do/@romaldyminaya">{{ t('Perfil XGC ↗') }}</a
                        ><a href="https://github.com/baristta/core"
                            >Baristta Core ↗</a
                        >
                    </footer>
                </article>
            <article class="cv-body" data-profile="SM" hidden>
                    <div class="cv-photo">
                        <img
                            src="/baristta/developers/santo.png"
                            :alt="t('Retrato de Santo Mota')"
                            loading="lazy"
                            decoding="async"
                        />
                    <span class="cover-signature" aria-hidden="true">Baristta<span> / SM</span></span>
                    </div>
                    <div>
                        <small>{{ t('Desarrollador de Baristta') }}</small>
                        <h2 id="name-SM">Santo Mota</h2>
                        <p>{{ t('Desarrollador de Baristta y consultor con experiencia en SAP y programación ABAP.') }}</p>
                        <h3>{{ t('Consultoría SAP') }}</h3>
                        <p>{{ t('Obtuvo la certificación SAP ABAP y compartió su experiencia de preparación y evaluación con otros desarrolladores.') }}</p>
                        <h3>{{ t('Comunidad Ayuda SAP') }}</h3>
                        <p>{{ t('Participa como SMota en la comunidad de habla hispana, donde responde consultas técnicas sobre SAP.') }}</p>
                    </div>
                    <footer class="cv-links">
                        <a href="https://xgc.do/@santomota">{{ t('Perfil XGC ↗') }}</a
                        ><a href="https://www.linkedin.com/in/santomota/"
                            >LinkedIn ↗</a
                        ><a
                            href="https://www.consultoria-sap.com/2017/01/certificar-sap-abap-experiencia.html"
                            >{{ t('Experiencia en SAP ↗') }}</a
                        >
                    </footer>
                </article>
            <article class="cv-body" data-profile="AC" hidden>
                    <div class="cv-photo">
                        <img
                            src="/baristta/developers/ariel.png"
                            :alt="t('Retrato de Ariel Calcaño')"
                            loading="lazy"
                            decoding="async"
                        />
                    <span class="cover-signature" aria-hidden="true">Baristta<span> / AC</span></span>
                    </div>
                    <div>
                        <small>{{ t('Aliado estratégico de Baristta') }}</small>
                        <h2 id="name-AC">Ariel Calcaño</h2>
                        <p>{{ t('Aliado estratégico de Baristta vinculado a Caxiar, empresa dominicana de software para el sector automotriz.') }}</p>
                        <h3>{{ t('Gestión de concesionarios') }}</h3>
                        <p>{{ t('Con Dealer Admin, Caxiar reúne inventario, márgenes, contabilidad e indicadores para concesionarios de República Dominicana.') }}</p>
                        <h3>{{ t('Facturación electrónica') }}</h3>
                        <p>{{ t('Caxiar ofrece servicios de facturación electrónica autorizados por la DGII e integra la emisión de comprobantes en su software de gestión.') }}</p>
                    </div>
                    <footer class="cv-links">
                        <a href="https://xgc.do/@arielcalcano">{{ t('Perfil XGC ↗') }}</a
                        ><a href="https://www.caxiar.com/">Caxiar ↗</a>
                    </footer>
                </article>
            </dialog>
            <div class="team">
                <h2>{{ t('El equipo de Baristta') }}</h2>
                <div
                    class="reveal"
                    id="team-deck"
                    tabindex="0"
                    :aria-label="t('Desarrolladores de Baristta')"
                >
                    <div class="slides">
                        <section>
                            <div class="profile">
                                <div class="team-avatar">
                                    <img
                                        src="/baristta/developers/romaldy.png"
                                        alt=""
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </div>
                                <small>{{ t('Creador principal · 01 / 03') }}</small>
                                <h3>
                                    <button
                                        type="button"
                                        class="cv-open"
                                        data-cv="RM"
                                        aria-haspopup="dialog"
                                    >
                                        Romaldy Minaya
                                        <span aria-hidden="true">→</span>
                                    </button>
                                </h3>
                                <a href="https://xgc.do/@romaldyminaya"
                                    >@romaldyminaya ↗</a
                                >
                            </div>
                        </section>
                        <section>
                            <div class="profile">
                                <div class="team-avatar">
                                    <img
                                        src="/baristta/developers/santo.png"
                                        alt=""
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </div>
                                <small>{{ t('Desarrollador · 02 / 03') }}</small>
                                <h3>
                                    <button
                                        type="button"
                                        class="cv-open"
                                        data-cv="SM"
                                        aria-haspopup="dialog"
                                    >
                                        Santo Mota
                                        <span aria-hidden="true">→</span>
                                    </button>
                                </h3>
                                <a href="https://xgc.do/@santomota"
                                    >@santomota ↗</a
                                >
                            </div>
                        </section>
                        <section>
                            <div class="profile">
                                <div class="team-avatar">
                                    <img
                                        src="/baristta/developers/ariel.png"
                                        alt=""
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </div>
                                <small>{{ t('Aliado estratégico · 03 / 03') }}</small>
                                <h3>
                                    <button
                                        type="button"
                                        class="cv-open"
                                        data-cv="AC"
                                        aria-haspopup="dialog"
                                    >
                                        Ariel Calcaño
                                        <span aria-hidden="true">→</span>
                                    </button>
                                </h3>
                                <a href="https://xgc.do/@arielcalcano"
                                    >@arielcalcano ↗</a
                                >
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </section>

        <footer style="border-top: 1px solid #eef2f6; padding: 28px 32px">
            <div
                style="
                    max-width: 1200px;
                    margin: 0 auto;
                    display: flex;
                    flex-wrap: wrap;
                    gap: 16px;
                    justify-content: space-between;
                    align-items: center;
                    font-size: 14px;
                    color: #64748b;
                "
            >
                <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span>© 2026 Baristta</span>
                    <Link :href="dedicatoria()" class="text-blue-700 hover:underline">{{ t('Dedicatoria') }}</Link>
                </div>
                <nav
                    :aria-label="t('Pie de página')"
                    style="display: flex; gap: 24px; flex-wrap: wrap"
                >
                    <a href="https://xgc.do/" style="color: #64748b"
                        >Powered by XG Consulting</a
                    >
                </nav>
            </div>
        </footer>
        </div></main>
    </div>
</template>
