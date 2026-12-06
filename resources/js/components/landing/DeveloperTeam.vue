<script setup>
import DeveloperSlide from '@/components/landing/DeveloperSlide.vue';
import DeveloperProfile from '@/components/landing/DeveloperProfile.vue';
import { ref, onMounted, onBeforeUnmount, watch } from 'vue';
import { members } from '@/lib/landing/team';
import { listenForProfiles } from '@/lib/landing/profiles';
import { useLanguage } from '@/lib/landing/language';
const { t, language } = useLanguage();
const deckElement = ref(null);
let deck, stop;
onMounted(() => {
    stop = listenForProfiles();
    deck = new window.Reveal(deckElement.value, {
        embedded: true,
        keyboardCondition: 'focused',
        disableLayout: true,
        scrollActivationWidth: null,
        overview: false,
        hash: false,
        help: false,
        controlsTutorial: false,
        loop: true,
        progress: false,
        transition: 'slide',
    });
    const updateLabels = () => {
        for (const [dir, label] of [
            ['left', 'Anterior'],
            ['right', 'Siguiente'],
        ])
            deckElement.value
                .querySelector('.navigate-' + dir)
                ?.setAttribute('aria-label', t(label));
    };
    deck.initialize().then(updateLabels);
    watch(language, updateLabels);
});
onBeforeUnmount(() => {
    stop?.();
    deck?.destroy();
});
</script>
<template>
    <section class="team">
        <dialog class="cv" id="team-profile" aria-labelledby="name-RM">
            <div class="cv-bar">
                <strong>{{ t('Baristta / equipo') }}</strong
                ><button type="button" class="cv-close">
                    {{ t('Cerrar ×') }}
                </button>
            </div>
            <DeveloperProfile
                v-for="(member, index) in members"
                :key="member.id"
                :member="member"
                :hidden="index !== 0"
            />
        </dialog>
        <h2>{{ t('El equipo de Baristta') }}</h2>
        <div
            class="reveal"
            id="team-deck"
            ref="deckElement"
            tabindex="0"
            :aria-label="t('Desarrolladores de Baristta')"
        >
            <div class="slides">
                <DeveloperSlide
                    v-for="member in members"
                    :key="member.id"
                    :member="member"
                />
            </div>
        </div>
    </section>
</template>
