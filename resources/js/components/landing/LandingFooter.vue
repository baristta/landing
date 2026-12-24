<script setup>
import { honoraryDedication as localizedDedication } from '@/routes/localized';
import { Link } from '@inertiajs/vue3';
import { honoraryDedication as dedicatoria } from '@/routes';
import { useLanguage } from '@/lib/landing/language';
const { language, isDefault, t } = useLanguage();
</script>

<template>
    <footer style="background: #0b172b; padding: 28px 32px">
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
                color: #cbd5e1;
            "
        >
            <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span>© 2026 Baristta</span>
                <Link
                    :href="
                        isDefault
                            ? dedicatoria()
                            : localizedDedication(language)
                    "
                    style="color: #93c5fd"
                    class="hover:underline"
                    >{{ t('Dedicatoria') }}</Link
                >
            </div>
            <nav
                :aria-label="t('Pie de página')"
                style="display: flex; gap: 24px; flex-wrap: wrap"
            >
                <a href="https://xgc.do/" style="color: #cbd5e1"
                    >Powered by XG Consulting</a
                >
            </nav>
        </div>
    </footer>
</template>
