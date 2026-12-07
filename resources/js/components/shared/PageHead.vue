<script setup lang="ts">
import { Head, usePage } from '@inertiajs/vue3';

const page = usePage();
</script>

<template>
    <Head :title="page.props.seo.title">
        <meta
            head-key="description"
            name="description"
            :content="page.props.seo.description"
        />
        <link
            head-key="canonical"
            rel="canonical"
            :href="page.props.seo.alternates[page.props.localization.current]"
        />
        <link
            v-for="(url, locale) in page.props.seo.alternates"
            :key="locale"
            :head-key="'alternate-' + locale"
            rel="alternate"
            :hreflang="locale"
            :href="url"
        />
        <link
            head-key="alternate-default"
            rel="alternate"
            hreflang="x-default"
            :href="page.props.seo.alternates[page.props.localization.default]"
        />
    </Head>
</template>
