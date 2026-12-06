<script setup>
import CapabilityIcon from '@/components/landing/CapabilityIcon.vue';
import { useLanguage } from '@/lib/landing/language';
const { t } = useLanguage();
defineProps(['item', 'index', 'active', 'rev']);
</script>

<template>
    <div
        class="bt-node"
        :style="{ '--d': index * 90 + 'ms' }"
        :data-on="active"
        :data-in="rev"
        style="
            width: 100%;
            max-width: 290px;
            box-sizing: border-box;
            display: flex;
            gap: 14px;
            align-items: flex-start;
            padding: 14px 16px;
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: var(--radius-card);
        "
    >
        <div
            class="bt-ic"
            style="
                flex: none;
                width: 36px;
                height: 36px;
                box-sizing: border-box;
                border-radius: var(--radius-control);
                border: 1px solid #e2e8f0;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #334155;
            "
        >
            <CapabilityIcon :index="index" />
        </div>
        <div
            style="
                display: flex;
                flex-direction: column;
                gap: 3px;
                min-width: 0;
            "
        >
            <div style="display: flex; align-items: baseline; gap: 8px">
                <span
                    style="
                        font-family: 'JetBrains Mono', ui-monospace, monospace;
                        font-size: 11px;
                        color: #64748b;
                    "
                    >{{ String(index + 1).padStart(2, '0') }}</span
                ><span
                    style="
                        font-family: 'Space Grotesk', system-ui, sans-serif;
                        font-weight: 600;
                        font-size: 16px;
                    "
                    >{{ t(item.title) }}</span
                >
            </div>
            <span
                style="font-size: 13.5px; line-height: 1.45; color: #475569"
                >{{ t(item.description) }}</span
            >
        </div>
    </div>
</template>
