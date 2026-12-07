<script setup>
import { useLanguage } from '@/lib/landing/language';
const { t } = useLanguage();
</script>

<template>
    <section
        id="plataforma"
        style="
            padding: clamp(24px, calc(15svh - 88px), 88px)
                clamp(16px, 3vw, 32px) 16px;
            text-align: center;
        "
    >
        <div
            style="
                max-width: 880px;
                margin: 0 auto;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: clamp(12px, 2svh, 24px);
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
                    font-size: clamp(40px, min(5vw, 6svh), 64px);
                    line-height: 1.02;
                    letter-spacing: -0.035em;
                    text-wrap: balance;
                "
            >
                {{ t('Construye aplicaciones empresariales con Baristta') }}
            </h1>
            <p
                style="
                    margin: 0;
                    max-width: 640px;
                    font-size: clamp(16px, 2svh, 19px);
                    line-height: 1.6;
                    color: #475569;
                    text-wrap: pretty;
                "
            >
                {{
                    t(
                        'Controla quién puede acceder a la información, consulta el historial de cambios y programa el envío de reportes. Tu equipo de desarrollo parte de una base común en Laravel y se concentra en las reglas de tu negocio.',
                    )
                }}
            </p>
        </div>
    </section>
</template>
