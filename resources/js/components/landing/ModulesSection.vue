<script setup>
import ModuleCard from '@/components/landing/ModuleCard.vue';
import { useLanguage } from '@/lib/landing/language';
const { t } = useLanguage();
const modules = [
    {
        label: '01 / Núcleo',
        title: 'Reportes y exportaciones',
        description:
            'Crea páginas de reportes con tablas nativas, guarda filtros y exporta los resultados de Eloquent o de una API.',
    },
    {
        label: '02 / Seguridad',
        title: 'Seguridad y accesos',
        description:
            'Consulta la actividad de autenticación y configura alertas de seguridad.',
    },
    {
        label: '03 / Control',
        title: 'Roles y permisos',
        description:
            'Sincroniza roles y permisos. Las políticas de tu aplicación deciden qué operaciones puede ejecutar cada usuario.',
    },
    {
        label: '04 / Inteligencia',
        title: 'Axis AI',
        description:
            'Conecta el chat del panel con los agentes y herramientas que habilites.',
    },
    {
        label: '05 / Documentos',
        title: 'Impresión y PDF',
        description:
            'Define plantillas para imprimir registros, revisar una vista previa y descargar documentos.',
    },
    {
        label: '06 / Análisis',
        title: 'Tableros personalizables',
        description:
            'Organiza los widgets del panel y conserva las preferencias de cada usuario.',
    },
    {
        label: '07 / Procesos',
        title: 'Automatización',
        description:
            'Programa tareas y envíos de reportes. Consulta el historial de ejecuciones, fallos y reintentos.',
    },
    {
        label: '08 / Comunicación',
        title: 'Anuncios y campañas',
        description:
            'Prepara campañas de correo, publica anuncios internos y consulta la bandeja de salida.',
    },
];
</script>

<template>
    <section
        id="modulos"
        style="
            padding: clamp(32px, 7svh, 96px) clamp(16px, 3vw, 32px);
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
                gap: clamp(20px, 4svh, 48px);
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
                        font-family: 'JetBrains Mono', ui-monospace, monospace;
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
                >
                    {{ t('Una tabla, varios usos') }}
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
                            'Filtra un reporte para ver los registros que necesitas. Exporta los resultados y programa su envío desde esa misma tabla.',
                        )
                    }}
                </p>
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
                <ModuleCard
                    v-for="item in modules"
                    :key="item.title"
                    :item="item"
                />
            </div>
        </div>
        <div class="core-extras">
            <h3>{{ t('Más funciones para tu operación') }}</h3>
            <p>
                {{
                    t(
                        'Adjunta archivos a tus registros y consulta su cronología. Habilita Academy para organizar cursos y certificados, o Calendario para reunir los eventos de tu aplicación.',
                    )
                }}
            </p>
        </div>
    </section>
</template>
