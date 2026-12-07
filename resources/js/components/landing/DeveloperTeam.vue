<script setup>
import { onMounted, onBeforeUnmount } from 'vue';
import DeveloperProfile from '@/components/landing/DeveloperProfile.vue';
import { members } from '@/lib/landing/team';
import { listenForProfiles } from '@/lib/landing/profiles';
import { useLanguage } from '@/lib/landing/language';
const { t } = useLanguage();
let stop;
onMounted(() => {
    stop = listenForProfiles();
});
onBeforeUnmount(() => stop?.());
</script>
<template>
    <dialog
        class="cv"
        id="team-profile"
        :aria-labelledby="'name-' + members[0].id"
    >
        <div class="cv-bar">
            <strong>{{ t('Baristta / equipo') }}</strong>
            <button type="button" class="cv-close">{{ t('Cerrar ×') }}</button>
        </div>
        <DeveloperProfile
            v-for="(member, index) in members"
            :key="member.id"
            :member="member"
            :hidden="index !== 0"
        />
        <div class="cv-dots" role="group" :aria-label="t('Baristta / equipo')">
            <button
                v-for="(member, index) in members"
                :key="member.id"
                type="button"
                :data-member-index="index"
                :aria-current="index === 0 ? 'true' : undefined"
                :aria-label="member.name"
            ></button>
        </div>
        <button
            v-for="(label, index) in ['Anterior', 'Siguiente']"
            :key="label"
            type="button"
            class="cv-arrow"
            :data-direction="index ? 1 : -1"
            :aria-label="t(label)"
        >
            {{ index ? '›' : '‹' }}
        </button>
    </dialog>
</template>
