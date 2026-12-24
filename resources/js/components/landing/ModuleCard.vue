<script setup>
import { useLanguage } from '@/lib/landing/language';
const { t } = useLanguage();
defineProps({ item: { type: Object, required: true } });
</script>

<template>
    <div
        class="module-card"
        style="padding: 28px; display: flex; flex-direction: column; gap: 12px"
    >
        <span
            style="
                font-family: 'JetBrains Mono', ui-monospace, monospace;
                font-size: 11px;
                color: #93c5fd;
            "
            >{{ t(item.label) }}</span
        >
        <h3
            style="
                margin: 0;
                font-family: 'Space Grotesk', system-ui, sans-serif;
                font-weight: 600;
                font-size: 19px;
            "
        >
            {{ t(item.title) }}
        </h3>
        <p
            style="
                margin: 0;
                font-size: 15px;
                line-height: 1.6;
                color: var(--module-copy);
            "
        >
            {{ t(item.description) }}
        </p>
    </div>
</template>
