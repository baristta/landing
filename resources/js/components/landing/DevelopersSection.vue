<script setup>
import DeveloperTeam from '@/components/landing/DeveloperTeam.vue';
import { useLanguage } from '@/lib/landing/language';
const { t } = useLanguage();
const technologies = [
    'Ecosistema Laravel 13 · PHP 8.4+',
    'Livewire 4',
    'Tailwind CSS',
    'Bases de datos de Laravel · MySQL, MariaDB, PostgreSQL, SQLite y SQL Server',
    'Laravel Cloud friendly',
];
</script>

<template>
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
                        font-family: 'JetBrains Mono', ui-monospace, monospace;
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
                >
                    {{ t('Integra Core en tu proyecto') }}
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
                            'Con acceso al paquete privado, instala Core con Composer y habilita las funciones que necesita tu panel.',
                        )
                    }}
                </p>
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
                        v-for="item in technologies"
                        :key="item"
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
                        ><span>{{ t(item) }}</span>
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
                        font-family: 'JetBrains Mono', ui-monospace, monospace;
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
        <DeveloperTeam />
    </section>
</template>
