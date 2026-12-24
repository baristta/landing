<script setup>
import PageHead from '@/components/shared/PageHead.vue';
import { provideLanguage } from '@/lib/landing/language';
import SiteHeader from '@/components/shared/SiteHeader.vue';
import HeroSection from '@/components/landing/HeroSection.vue';
import CapabilitiesSection from '@/components/landing/CapabilitiesSection.vue';
import ModulesSection from '@/components/landing/ModulesSection.vue';
import AxisSection from '@/components/landing/AxisSection.vue';
import DevelopersSection from '@/components/landing/DevelopersSection.vue';
import LandingFooter from '@/components/landing/LandingFooter.vue';
provideLanguage();
</script>
<template>
    <div
        class="landing-page"
        style="
            --acc: #2563eb;
            font-family: 'Inter', system-ui, -apple-system, sans-serif;
            color: #0f172a;
            background: #ffffff;
        "
    >
        <PageHead />
        <SiteHeader landing />
        <main>
            <HeroSection />
            <CapabilitiesSection />
            <ModulesSection />
            <AxisSection />
            <DevelopersSection />
        </main>
        <LandingFooter />
    </div>
</template>
