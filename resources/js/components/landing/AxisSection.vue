<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue';
import { mountAxis, planets, threads, pitch, radius } from '@/lib/landing/axis';
import { useLanguage } from '@/lib/landing/language';
const { t } = useLanguage();
const axisArt = ref(null);
let stop;
onMounted(() => {
    stop = mountAxis(axisArt.value);
});
onBeforeUnmount(() => stop?.());
</script>

<template>
    <section id="axis" class="axis-panel">
        <div>
            <small>{{ t('// Inteligencia artificial') }}</small>
            <h2>{{ t('Axis AI en tu panel') }}</h2>
            <p>
                {{
                    t(
                        'Conversa con un agente desde tu panel. Tu aplicación decide qué datos puede consultar y qué herramientas tiene a su alcance.',
                    )
                }}
            </p>
            <dl>
                <dt>{{ t('Acceso por usuario') }}</dt>
                <dd>
                    {{
                        t(
                            'Define quién puede usar cada agente y autoriza las operaciones en el servidor.',
                        )
                    }}
                </dd>
                <dt>{{ t('Aprobación en el chat') }}</dt>
                <dd>
                    {{
                        t(
                            'Las herramientas que requieren confirmación presentan una tarjeta para revisar la acción.',
                        )
                    }}
                </dd>
                <dt>{{ t('Seguimiento del uso') }}</dt>
                <dd>
                    {{
                        t(
                            'Consulta las operaciones registradas y configura cuotas mensuales de tokens.',
                        )
                    }}
                </dd>
            </dl>
        </div>
        <div
            class="axis-art"
            ref="axisArt"
            role="img"
            :aria-label="
                t(
                    'Axis conecta al usuario con agentes, herramientas, acciones y tareas en paralelo.',
                )
            "
        >
            <canvas class="axis-spiral"></canvas>
            <svg
                class="axis-threads"
                viewBox="0 0 500 500"
                fill="none"
                stroke="#94a3b8"
                stroke-width="2"
                stroke-linecap="round"
                stroke-dasharray=".1 6"
            >
                <path v-for="path in threads" :key="path" :d="path" />
            </svg>
            <canvas class="axis-pulses"></canvas>
            <svg
                class="axis-planets"
                viewBox="0 0 500 500"
                text-anchor="middle"
            >
                <g v-for="(planet, i) in planets" :key="planet">
                    <circle r="22" fill="white" />
                    <g
                        :transform="`rotate(${i * 32 - 24})`"
                        fill="none"
                        :stroke="i % 2 ? '#4f6d8f' : '#334155'"
                        stroke-linecap="round"
                        :stroke-width="2 * radius"
                        :stroke-dasharray="`.01 ${pitch}`"
                    >
                        <circle r="21" />
                        <ellipse rx="11.55" ry="21" />
                        <ellipse
                            v-for="y in [-10, 0, 10]"
                            :key="y"
                            :cy="y"
                            :rx="Math.sqrt(441 - y * y)"
                            ry="1.89"
                        />
                        <ellipse
                            rx="29.82"
                            ry="6.72"
                            :stroke="i === 0 ? '#e24b4a' : '#2563eb'"
                            transform="rotate(-27)"
                        />
                        <circle
                            cx="26.46"
                            cy="-13.65"
                            r="2.7"
                            fill="#2563eb"
                            stroke="none"
                        />
                    </g>
                    <text>{{ t(planet) }}</text>
                </g>
            </svg>
        </div>
    </section>
</template>
