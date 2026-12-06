<script setup lang="ts">
import SiteHeader from '@/lib/landing/SiteHeader.vue';
import { t } from '@/lib/landing/language';
import { Head } from '@inertiajs/vue3';


const vertices = [
    { name: 'Jesús Minaya', x: 250, y: 78, labelY: 43 },
    { name: 'Susan Mota', x: 85, y: 345, labelY: 388 },
    { name: 'Evan Calcaño', x: 415, y: 345, labelY: 388 },
];
</script>

<template>
    <div class="dedication min-h-dvh bg-white text-slate-900">
        <Head :title="t('Dedicatoria')" />
        <SiteHeader />
        <main class="dedication-layout mx-auto grid min-h-[80svh] max-w-6xl items-center gap-8 px-6 py-10 md:grid-cols-2 md:gap-12">
            <svg viewBox="0 0 500 420" role="img" aria-labelledby="family-title" class="w-full">
                <title id="family-title">{{ t('Jesús Minaya, Susan Mota y Evan Calcaño unidos por un triángulo') }}</title>
                <defs>
                    <pattern id="draft-grid" width="16" height="16" patternUnits="userSpaceOnUse">
                        <path d="M16 0 H0 V16" fill="none" stroke="#cbd9e9" stroke-width=".7"/>
                    </pattern>
                </defs>
                <circle cx="250" cy="220" r="162" fill="url(#draft-grid)" />
                <circle cx="250" cy="220" r="162" fill="none" stroke="#d5dfef" stroke-dasharray="2 6"/>
                <g fill="none" stroke-linejoin="round">
                    <path d="M250 78 L415 345 H85 Z" stroke="#52719e" stroke-width="2.7" stroke-linecap="round" stroke-dasharray=".1 5"/>
                    <path d="M250 88 L406 340 H94 Z" stroke="#b8cbe5" />
                    <path class="signal" d="M250 78 L415 345 H85 Z" pathLength="300" stroke="#2563eb" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 96"/>
                </g>
                <g v-for="vertex in vertices" :key="vertex.name">
                    <circle class="vertex-halo" :cx="vertex.x" :cy="vertex.y" r="18" fill="none" stroke="#6697ff"/>
                    <circle :cx="vertex.x" :cy="vertex.y" r="13" fill="#eff6ff" stroke="#a6bfe6"/>
                    <circle :cx="vertex.x" :cy="vertex.y" r="4" fill="#2563eb"/>
                    <text :x="vertex.x" :y="vertex.labelY" text-anchor="middle" fill="#223854">{{ vertex.name }}</text>
                </g>
            </svg>
            <article class="pb-6">
                <h1 class="brand mb-6 text-4xl font-semibold tracking-tight lg:text-6xl">{{ t('A nuestros hijos') }}</h1>
                <p>{{ t('Jesús, Susan y Evan, este proyecto es para ustedes.') }}</p>
                <p>{{ t('Algún día quizá quieran saber qué hacíamos frente a la pantalla. Estábamos construyendo Baristta, aprendiendo juntos y volviendo a empezar cuando algo salía mal. Lo que más ilusión nos hace es poder enseñárselo y decirles que pensamos en ustedes mientras lo hacíamos.') }}</p>
                <p>{{ t('Les dedicamos cada hora de este esfuerzo, con todo el amor que sentimos al ser sus padres.') }}</p>
                <p class="signature">{{ t('Con cariño,') }}<br />{{ t('sus papás') }}</p>
            </article>
        </main>
    </div>
</template>
