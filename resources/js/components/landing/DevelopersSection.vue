<script setup>
import DeveloperTeam from '@/components/landing/DeveloperTeam.vue';
import { useLanguage } from '@/lib/landing/language';
const { t } = useLanguage();
const steps = [
    [
        'Acceso',
        'Cada responsable consulta los pedidos de las sucursales que tiene asignadas.',
    ],
    [
        'Historial',
        'Si un pedido cambia de estado, el responsable puede revisar el registro para ver quién hizo el cambio.',
    ],
    [
        'Reportes',
        'El equipo guarda un filtro de pedidos pendientes y programa el envío para los lunes. Si falla un envío, puede consultar el historial de ejecuciones y reintentos.',
    ],
];
</script>

<template>
    <section
        id="implementacion"
        style="padding: clamp(32px, 7svh, 96px) clamp(16px, 3vw, 32px)"
    >
        <div
            style="
                max-width: 1200px;
                margin: 0 auto;
                display: grid;
                grid-template-columns: repeat(
                    auto-fit,
                    minmax(min(440px, 100%), 1fr)
                );
                gap: clamp(24px, 4vw, 64px);
                align-items: center;
            "
        >
            <div style="display: flex; flex-direction: column; gap: 18px">
                <span
                    style="
                        font-family: 'JetBrains Mono', ui-monospace, monospace;
                        font-size: 12px;
                        color: #475569;
                    "
                    >{{ t('Tecnología propia') }}</span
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
                >
                    {{ t('Cómo desarrollamos con Baristta Core') }}
                </h2>
                <p
                    style="
                        margin: 0;
                        font-size: 17px;
                        line-height: 1.6;
                        color: #475569;
                        text-wrap: pretty;
                    "
                >
                    {{
                        t(
                            'Baristta Core es la tecnología propietaria que usamos para crear aplicaciones empresariales con Laravel. Cada proyecto parte de una base común para gestionar permisos, consultar cambios y programar reportes. Sobre esa base, el equipo desarrolla los flujos de trabajo que necesita cada negocio.',
                        )
                    }}
                </p>
                <p class="text-base leading-relaxed text-slate-600">
                    {{
                        t(
                            'Para cada implementación definimos de dónde vienen los datos, quién puede consultarlos y qué decisiones debe apoyar el reporte. Los registros pueden venir de la aplicación Laravel o de una API del negocio. Las políticas de acceso determinan qué operaciones puede realizar cada rol.',
                        )
                    }}
                </p>
                <a
                    href="#desarrolladores"
                    aria-haspopup="dialog"
                    aria-controls="team-profile"
                    class="self-start font-semibold text-blue-700 hover:underline"
                >
                    {{ t('Conoce al equipo') }}
                    <span aria-hidden="true">→</span>
                </a>
            </div>
            <div
                class="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8"
            >
                <small class="font-mono text-slate-600">{{
                    t('Ejemplo de uso')
                }}</small>
                <h3 class="mt-2 text-2xl font-semibold">
                    {{ t('Un reporte semanal de pedidos pendientes') }}
                </h3>
                <ol
                    class="mt-5 list-decimal space-y-4 pl-5 marker:text-blue-700"
                >
                    <li
                        v-for="[title, description] in steps"
                        :key="title"
                        class="pl-1"
                    >
                        <strong>{{ t(title) }}.</strong> {{ t(description) }}
                    </li>
                </ol>
            </div>
        </div>
        <DeveloperTeam />
    </section>
</template>
