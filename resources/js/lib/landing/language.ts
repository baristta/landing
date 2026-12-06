import { usePage } from '@inertiajs/vue3';
import {
    computed,
    inject,
    onMounted,
    provide,
    ref,
    type InjectionKey,
    watch,
} from 'vue';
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
    const current = ref(options.value.current);
    const language = computed({
        get: () => current.value,
        set(value: string) {
            if (!Object.hasOwn(available.value, value)) return;
            current.value = value;
            document.cookie = `baristta_language=${value}; Path=/; Max-Age=31536000; SameSite=Lax`;
        },
    });
    function sync() {
        const cookie = document.cookie
            .split('; ')
            .find((item) => item.startsWith('baristta_language='))
            ?.split('=')[1];
        current.value =
            cookie && Object.hasOwn(available.value, cookie)
                ? cookie
                : options.value.current;
        document.documentElement.lang = current.value;
    }
    onMounted(() => {
        sync();
        watch(options, sync);
        watch(
            current,
            (value) => {
                document.documentElement.lang = value;
            },
            { flush: 'sync' },
        );
    });
    const t = (text: string) => catalogs[current.value]?.[text] ?? text;
    return { language, available, t };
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
