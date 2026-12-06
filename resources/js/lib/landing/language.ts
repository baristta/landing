import { ref, watch } from 'vue';
import english from './english.json';

const messages: Record<string, string> = english;
export const language = ref<'es' | 'en'>('en');
if (typeof document !== 'undefined') {
    watch(language, (value) => {
        document.documentElement.lang = value;
        document.cookie = `baristta_language=${value}; Path=/; Max-Age=31536000; SameSite=Lax`;
    }, { flush: 'sync' });
}
export function restoreLanguage() {
    language.value = document.cookie.split('; ').includes('baristta_language=es') ? 'es' : 'en';
    document.documentElement.lang = language.value;
}
export const t = (spanish: string) => language.value === 'en' ? messages[spanish] ?? spanish : spanish;
