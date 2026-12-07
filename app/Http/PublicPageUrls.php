<?php

namespace App\Http;

class PublicPageUrls
{
    /** @return array<string, string> */
    public static function translations(string $route, string $default): array
    {
        $urls = [];
        foreach (array_keys(config('app.supported_locales')) as $locale) {
            $urls[$locale] = $locale === $default
                ? route($route)
                : route('localized.'.$route, ['locale' => $locale]);
        }

        return $urls;
    }
}
