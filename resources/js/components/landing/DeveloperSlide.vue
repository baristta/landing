<script setup>
import { useLanguage } from '@/lib/landing/language';
const { t } = useLanguage();
defineProps({ member: Object });
</script>
<template>
    <section>
        <div class="profile">
            <div class="team-avatar">
                <img
                    :src="member.photo"
                    alt=""
                    loading="lazy"
                    decoding="async"
                />
            </div>
            <small>{{ t(member.caption) }}</small>
            <h3>
                <button
                    type="button"
                    class="cv-open"
                    :data-cv="member.id"
                    aria-haspopup="dialog"
                >
                    {{ member.name }} <span aria-hidden="true">→</span>
                </button>
            </h3>
            <a :href="member.links[0].href"
                >{{ member.links[0].href.split('/').pop() }} ↗</a
            >
        </div>
    </section>
</template>
