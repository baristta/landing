<script setup lang="ts">
import SiteHeader from '@/components/shared/SiteHeader.vue';
import FamilyTriangle from '@/components/honorary-dedication/FamilyTriangle.vue';
import DedicationLetter from '@/components/honorary-dedication/DedicationLetter.vue';
import { provideLanguage } from '@/lib/landing/language';
import PageHead from '@/components/shared/PageHead.vue';

provideLanguage();
</script>

<template>
    <div class="dedication min-h-dvh bg-white text-slate-900">
        <PageHead />
        <SiteHeader />
        <main
            class="dedication-layout mx-auto grid min-h-[80svh] max-w-6xl items-center gap-8 px-6 py-10 md:grid-cols-2 md:gap-12"
        >
            <FamilyTriangle />
            <DedicationLetter />
        </main>
    </div>
</template>
