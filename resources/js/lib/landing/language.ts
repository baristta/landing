import { usePage } from '@inertiajs/vue3';
import { computed, inject, onMounted, provide, type InjectionKey } from 'vue';
import english from './english.json';

export interface Localization {
    current: string;
    default: string;
    available: Record<string, string>;
}

const catalogs: Record<string, Record<string, string>> = { en: english };

function createLanguage() {
    const page = usePage();
    const options = computed(() => page.props.localization);
    const available = computed(() => options.value.available);
    const current = computed(() => options.value.current);
    const isDefault = computed(() => current.value === options.value.default);
    const language = computed({
        get: () => current.value,
        set(value: string) {
            if (!Object.hasOwn(available.value, value)) return;
            document.cookie = `baristta_language=${value}; Path=/; Max-Age=31536000; SameSite=Lax`;
            window.location.assign(
                page.props.seo.alternates[value] + window.location.hash,
            );
        },
    });
    onMounted(() => document.getElementById('public-page-summary')?.remove());
    const t = (text: string) => catalogs[current.value]?.[text] ?? text;
    return { language, available, isDefault, t };
}

export const languageKey: InjectionKey<ReturnType<typeof createLanguage>> =
    Symbol('language');
export function useLanguage() {
    const language = inject(languageKey);
    if (!language) throw new Error('Language provider is missing');
    return language;
}
export function provideLanguage() {
    const state = createLanguage();
    provide(languageKey, state);
    return state;
}
