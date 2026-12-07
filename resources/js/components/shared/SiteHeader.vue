<script setup lang="ts">
import { home as localizedHome } from '@/routes/localized';
import { home } from '@/routes';
import { useLanguage } from '@/lib/landing/language';
const { language, available, isDefault, t } = useLanguage();
const props = defineProps<{ landing?: boolean }>();
const sectionLink = (id: string) =>
    (props.landing
        ? ''
        : isDefault.value
          ? home.url()
          : localizedHome.url(language.value)) +
    '#' +
    id;
</script>
<template>
    <header class="site-header" style="border-bottom: 1px solid #eef2f6">
        <div
            style="
                max-width: 1200px;
                margin: 0 auto;
                padding: 14px 32px;
                min-height: 44px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 24px;
                flex-wrap: wrap;
            "
        >
            <a
                :href="sectionLink('plataforma')"
                :aria-label="t('Baristta, inicio')"
                style="
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    color: #0f172a;
                "
            >
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >
                    <path
                        d="M12 20.5s-7.5-4.6-7.5-10.4A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.5 2.7c0 5.8-7.5 10.4-7.5 10.4z"
                        fill="none"
                        stroke="#0F172A"
                        stroke-width="2.2"
                        stroke-linecap="round"
                        stroke-dasharray="0 3.3"
                    ></path>
                    <circle cx="12" cy="12" r="2.2" fill="#2563eb"></circle>
                </svg>
                <span
                    style="
                        font-family: 'Space Grotesk', system-ui, sans-serif;
                        font-weight: 600;
                        font-size: 21px;
                        letter-spacing: -0.02em;
                    "
                    >Baristta</span
                >
            </a>
            <nav
                :aria-label="t('Principal')"
                style="
                    display: flex;
                    align-items: center;
                    gap: 28px;
                    font-size: 14px;
                    flex-wrap: wrap;
                "
            >
                <a :href="sectionLink('modulos')">{{ t('Módulos') }}</a>
                <a :href="sectionLink('axis')">Axis AI</a>
                <a :href="sectionLink('desarrolladores')">{{
                    t('Desarrolladores')
                }}</a>
                <select
                    v-model="language"
                    :aria-label="t('Idioma')"
                    class="language-picker"
                >
                    <option
                        v-for="(label, code) in available"
                        :key="code"
                        :value="code"
                        :lang="code"
                    >
                        {{ label }}
                    </option>
                </select>
            </nav>
        </div>
    </header>
</template>
