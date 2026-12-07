<script setup>
import PageHead from '@/components/shared/PageHead.vue';
import { provideLanguage } from '@/lib/landing/language';
import { useLandingSlides } from '@/lib/landing/slides';
import SiteHeader from '@/components/shared/SiteHeader.vue';
import HeroSection from '@/components/landing/HeroSection.vue';
import CapabilitiesSection from '@/components/landing/CapabilitiesSection.vue';
import ModulesSection from '@/components/landing/ModulesSection.vue';
import AxisSection from '@/components/landing/AxisSection.vue';
import DevelopersSection from '@/components/landing/DevelopersSection.vue';
import LandingFooter from '@/components/landing/LandingFooter.vue';
const slideContent = {
    plataforma: [HeroSection, CapabilitiesSection],
    modulos: [ModulesSection],
    axis: [AxisSection],
    implementacion: [DevelopersSection, LandingFooter],
};
const { t } = provideLanguage();
const { header, desktop, active, outgoing, sections } = useLandingSlides();
</script>
<template>
    <div
        style="
            --acc: #2563eb;
            font-family: 'Inter', system-ui, -apple-system, sans-serif;
            color: #0f172a;
            background: #ffffff;
        "
    >
        <PageHead />
        <SiteHeader ref="header" landing />
        <nav v-if="desktop" class="slide-dots" :aria-label="t('Secciones')">
            <a
                v-for="(slide, index) in sections"
                :key="slide.id"
                :href="'#' + slide.id"
                :aria-label="t(slide.label)"
                :title="t(slide.label)"
                :aria-current="active === index ? 'step' : undefined"
            ></a>
        </nav>
        <main
            class="landing-slides"
            :class="{ presenting: desktop, sliding: outgoing !== null }"
            :style="{ '--slide-offset': active > outgoing ? '100%' : '-100%' }"
        >
            <div
                v-for="(slide, index) in sections"
                :key="slide.id"
                class="landing-slide"
                :class="{
                    current: active === index,
                    outgoing: outgoing === index,
                }"
                @animationend.self="index === active && (outgoing = null)"
                :inert="desktop && active !== index"
                tabindex="-1"
            >
                <component
                    v-for="section in slideContent[slide.id]"
                    :is="section"
                    :key="section.__name"
                />
            </div>
        </main>
    </div>
</template>
