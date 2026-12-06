<script setup>
import { useLanguage } from '@/lib/landing/language';
const { t } = useLanguage();
</script>
<template>
    <section class="pb-6">
        <h1
            class="brand mb-6 text-4xl font-semibold tracking-tight lg:text-6xl"
        >
            {{ t('A nuestros hijos') }}
        </h1>
        <p>{{ t('Jesús, Susan y Evan, este proyecto es para ustedes.') }}</p>
        <p>
            {{
                t(
                    'Algún día quizá quieran saber qué hacíamos frente a la pantalla. Estábamos construyendo Baristta, aprendiendo juntos y volviendo a empezar cuando algo salía mal. Lo que más ilusión nos hace es poder enseñárselo y decirles que pensamos en ustedes mientras lo hacíamos.',
                )
            }}
        </p>
        <p>
            {{
                t(
                    'Les dedicamos cada hora de este esfuerzo, con todo el amor que sentimos al ser sus padres.',
                )
            }}
        </p>
        <p class="signature">
            {{ t('Con cariño,') }}<br />{{ t('sus papás') }}
        </p>
    </section>
</template>
