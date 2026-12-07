<script setup>
import CapabilityCard from '@/components/landing/CapabilityCard.vue';
import { onMounted, onBeforeUnmount, ref } from 'vue';
import { startHeart } from '@/lib/landing/heart';
import { useLanguage } from '@/lib/landing/language';
const { t } = useLanguage();
const capabilities = [
    {
        title: 'Seguridad',
        description: 'Historial de accesos y alertas de seguridad',
    },
    {
        title: 'Roles y permisos',
        description: 'Cada usuario ve y hace solo lo que le toca',
    },
    {
        title: 'Fuentes de datos',
        description: 'Consultas Eloquent y datos de APIs',
    },
    {
        title: 'Auditoría',
        description: 'Historial de cambios en tus registros',
    },
    {
        title: 'Axis AI',
        description: 'Agentes y herramientas dentro del panel',
    },
    {
        title: 'Documentos PDF',
        description: 'Plantillas, vista previa e impresión',
    },
    {
        title: 'Tableros',
        description: 'Widgets y preferencias por usuario',
    },
    {
        title: 'Automatización',
        description: 'Tareas programadas que corren solas',
    },
];
const viz = ref(null),
    cv = ref(null),
    spot = ref(null),
    rev = ref(0),
    on = ref('00000000');
let stop;
onMounted(() => {
    stop = startHeart(
        viz.value,
        cv.value,
        spot.value,
        [...viz.value.querySelectorAll('.bt-node')],
        rev,
        on,
    );
});
onBeforeUnmount(() => stop?.());
</script>

<template>
    <section
        :aria-label="t('Capacidades de Baristta')"
        style="
            padding: clamp(12px, 2svh, 24px) clamp(16px, 3vw, 32px)
                clamp(24px, calc(18svh - 120px), 96px);
        "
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
                        min(40%, 48svh, 500px)
                    ) minmax(0, 1fr);
                gap: clamp(16px, calc(9vw - 80px), 56px);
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
                    gap: clamp(10px, 1.6svh, 18px);
                    align-items: flex-end;
                "
            >
                <CapabilityCard
                    v-for="(item, i) in capabilities.slice(0, 4)"
                    :key="item.title"
                    :item="item"
                    :index="i"
                    :active="on[i]"
                    :rev="rev"
                />
            </div>

            <div
                ref="spot"
                class="bt-spot"
                role="img"
                :aria-label="
                    t(
                        'Corazón de Baristta latiendo: una mitad mecánica con engranajes y una mitad orgánica con flujo sanguíneo',
                    )
                "
                style="position: relative; width: 100%; aspect-ratio: 1 / 1"
            ></div>

            <div
                class="bt-side"
                style="
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    gap: clamp(10px, 1.6svh, 18px);
                    align-items: flex-start;
                "
            >
                <CapabilityCard
                    v-for="(item, i) in capabilities.slice(4, 8)"
                    :key="item.title"
                    :item="item"
                    :index="i + 4"
                    :active="on[i + 4]"
                    :rev="rev"
                />
            </div>
        </div>
    </section>
</template>
