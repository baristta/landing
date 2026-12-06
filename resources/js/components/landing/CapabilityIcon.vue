<script setup>
defineProps({ index: Number });
</script>

<template>
    <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
    >
        <g v-if="index === 0">
            <path
                d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z"
            ></path>
            <path d="M9 12l2 2 4-4"></path>
        </g>
        <g v-if="index === 1">
            <circle cx="8" cy="15" r="4"></circle>
            <path d="M11 12l9-9"></path>
            <path d="M17 6l3 3"></path>
            <path d="M14.5 8.5l2 2"></path>
        </g>
        <g v-if="index === 2">
            <circle cx="12" cy="12" r="3"></circle>
            <circle cx="4.5" cy="5" r="2"></circle>
            <circle cx="19.5" cy="5" r="2"></circle>
            <circle cx="4.5" cy="19" r="2"></circle>
            <circle cx="19.5" cy="19" r="2"></circle>
            <path
                d="M6.2 6.5l3.6 3.4M17.8 6.5l-3.6 3.4M6.2 17.5l3.6-3.4M17.8 17.5l-3.6-3.4"
            ></path>
        </g>
        <g v-if="index === 3">
            <path d="M3 12a9 9 0 1 0 3-6.7L3 8"></path>
            <path d="M3 3v5h5"></path>
            <path d="M12 7v5l3 2"></path>
        </g>
        <g v-if="index === 4">
            <path
                d="M11 3c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7z"
            ></path>
            <path d="M19 15v5M16.5 17.5h5"></path>
        </g>
        <g v-if="index === 5">
            <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"></path>
            <path d="M9 8h6M9 12h6M9 16h3"></path>
        </g>
        <g v-if="index === 6">
            <path d="M4 4v16h16"></path>
            <path d="M8 16v-5M12 16V8M16 16v-3"></path>
        </g>
        <g v-if="index === 7">
            <path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z"></path>
        </g>
    </svg>
</template>
