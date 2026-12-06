<!DOCTYPE html>
<html lang="{{ request()->attributes->get('localization')['current'] ?? config('app.locale') }}">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />

    <link rel="icon" href="data:," />
    <link rel="stylesheet" href="/baristta/reveal.css" />
    <script src="/baristta/reveal.js"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=JetBrains+Mono:wght@400;500&amp;family=Space+Grotesk:wght@500;600&amp;display=swap"
        rel="stylesheet"
    />

    @vite(['resources/css/app.css', 'resources/js/app.ts', "resources/js/pages/{$page['component']}.vue"])
    <x-inertia::head>
        <title>Baristta Core</title>
    </x-inertia::head>
</head>
<body>
    <x-inertia::app />
</body>
</html>
