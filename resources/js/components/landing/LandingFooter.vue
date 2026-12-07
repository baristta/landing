<script setup>
import { honoraryDedication as localizedDedication } from '@/routes/localized';
import { Link } from '@inertiajs/vue3';
import { honoraryDedication as dedicatoria } from '@/routes';
import { useLanguage } from '@/lib/landing/language';
const { language, isDefault, t } = useLanguage();
</script>

<template>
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
                <Link
                    :href="
                        isDefault
                            ? dedicatoria()
                            : localizedDedication(language)
                    "
                    class="text-blue-700 hover:underline"
                    >{{ t('Dedicatoria') }}</Link
                >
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
</template>
