@php
    $seo = $page['props']['seo'];
    $localization = $page['props']['localization'];
@endphp
<!DOCTYPE html>
<html lang="{{ request()->attributes->get('localization')['current'] ?? config('app.locale') }}">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />

    <link rel="icon" href="data:," />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=JetBrains+Mono:wght@400;500&amp;family=Space+Grotesk:wght@500;600&amp;display=optional"
        rel="stylesheet"
    />

    @vite(['resources/css/app.css', 'resources/js/app.ts', "resources/js/pages/{$page['component']}.vue"])
    <x-inertia::head>
        <title>{{ $seo['title'] }}</title>
        <meta data-inertia="description" name="description" content="{{ $seo['description'] }}" />
        <link data-inertia="canonical" rel="canonical" href="{{ $seo['alternates'][$localization['current']] }}" />
        @foreach ($seo['alternates'] as $locale => $url)
            <link data-inertia="alternate-{{ $locale }}" rel="alternate" hreflang="{{ $locale }}" href="{{ $url }}" />
        @endforeach
        <link
            data-inertia="alternate-default"
            rel="alternate"
            hreflang="x-default"
            href="{{ $seo['alternates'][$localization['default']] }}"
        />
    </x-inertia::head>
</head>
<body>
    <x-inertia::app />
    @unless (app(\Inertia\Ssr\SsrState::class)->response)
        <main id="public-page-summary" class="mx-auto max-w-3xl px-6 py-12">
            <h1 class="text-4xl font-semibold">{{ $seo['title'] }}</h1>
            <p class="my-6">{{ $seo['description'] }}</p>
            <nav>
                @foreach (['home', 'honorary-dedication'] as $route)
                    <a
                        class="underline"
                        href="{{ \App\Http\PublicPageUrls::translations($route, $localization['default'])[$localization['current']] }}"
                    >{{ __('seo.'.$route.'.title') }}</a>
                @endforeach
                @foreach ($seo['alternates'] as $locale => $url)
                    <a
                        href="{{ $url }}"
                        lang="{{ $locale }}"
                        hreflang="{{ $locale }}"
                    >{{ $localization['available'][$locale] }}</a>
                @endforeach
            </nav>
        </main>
    @endunless
</body>
</html>
