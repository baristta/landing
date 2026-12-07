<script setup>
import { useLanguage } from '@/lib/landing/language';
const { t } = useLanguage();
defineProps({ member: Object });
</script>
<template>
    <article class="cv-body" :data-profile="member.id">
        <div class="cv-photo">
            <img
                class="grayscale-50 hover:grayscale-0 motion-safe:transition-[filter] motion-safe:duration-500 motion-safe:ease-in-out"
                :src="member.photo"
                :alt="t(member.alt)"
                loading="lazy"
                decoding="async"
            /><span class="cover-signature" aria-hidden="true"
                >Baristta<span> / {{ member.id }}</span></span
            >
        </div>
        <div>
            <small>{{ t(member.role) }}</small>
            <h2 :id="'name-' + member.id">{{ member.name }}</h2>
            <p>{{ t(member.summary) }}</p>
            <template v-for="detail in member.details" :key="detail.title"
                ><h3>{{ t(detail.title) }}</h3>
                <p>{{ t(detail.text) }}</p></template
            >
        </div>
        <footer class="cv-links">
            <a
                v-for="link in member.links"
                :key="link.href"
                :href="link.href"
                >{{ t(link.label) }}</a
            >
        </footer>
    </article>
</template>
