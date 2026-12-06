<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue';
import { mountAxis } from '@/lib/landing/axis';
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
        <div class="axis-art" ref="axisArt">
            <canvas
                :aria-label="
                    t('Vórtice de partículas azules con estrellas rosas')
                "
                role="img"
            ></canvas>
        </div>
    </section>
</template>
