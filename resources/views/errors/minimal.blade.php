@php
    $preferred = request()->cookies->all()['baristta_language'] ?? null;
    $language = request()->attributes->get('localization')['current']
        ?? (is_string($preferred) && isset(config('app.supported_locales')[$preferred]) ? $preferred : config('app.locale'));
    $title = __($__env->yieldContent('title'), [], $language);
@endphp
<!doctype html>
<html lang="{{ $language }}">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>
        @yield('code')
        · {{ $title }} · Baristta
    </title>
    <style>
        * {
            box-sizing: border-box;
        }
        body {
            margin: 0;
            min-height: 100svh;
            display: grid;
            place-items: center;
            padding: 2rem 1rem;
            text-align: center;
            color: #192336;
            font-family: system-ui, sans-serif;
            background: radial-gradient(ellipse at center, #fff4f3, #fff 65%);
        }
        main {
            max-width: 40rem;
        }
        .error-heart {
            position: relative;
            width: min(84vw, 48svh, 30rem);
            aspect-ratio: 1;
            margin: 0 auto 1rem;
        }
        .error-heart > * {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
        }
        .error-heart.ready svg {
            display: none;
        }
        .pump {
            transform-origin: 32px 39px;
        }
        @media (prefers-reduced-motion: no-preference) {
            .pump {
                animation: failing-pulse 3.8s ease-in-out infinite;
            }
            .cog {
                animation: jam 2.6s ease-in-out infinite;
            }
            .reverse {
                animation-direction: reverse;
            }
            .flow {
                animation: interrupted-flow 3.8s linear infinite;
            }
        }
        @keyframes failing-pulse {
            0%,
            15%,
            32%,
            50%,
            100% {
                transform: scale(1);
            }
            8% {
                transform: scale(1.035, 1.05);
            }
            23%,
            43% {
                transform: scale(1.015, 1.022);
            }
        }
        @keyframes jam {
            0%,
            100% {
                transform: rotate(0);
            }
            26%,
            42%,
            70% {
                transform: rotate(19deg);
            }
            32%,
            48% {
                transform: rotate(13deg);
            }
        }
        @keyframes interrupted-flow {
            0% {
                stroke-dashoffset: 7;
            }
            16%,
            30% {
                stroke-dashoffset: 4;
            }
            48%,
            100% {
                stroke-dashoffset: 0;
            }
        }
        small {
            font:
                600 0.85rem ui-monospace,
                monospace;
            color: #ac2036;
        }
        h1 {
            font-size: clamp(2rem, 6vw, 3.3rem);
            line-height: 1.1;
            letter-spacing: -0.045em;
            margin: 0.65rem 0;
        }
        p {
            color: #475569;
            line-height: 1.6;
        }
        a {
            display: inline-block;
            margin-top: 0.75rem;
            padding: 0.75rem 1.25rem;
            background: #192336;
            color: white;
            border-radius: 1rem;
            text-decoration: none;
        }
    </style>
</head>
<body>
    <main>
        <div class="error-heart" aria-hidden="true">
            <canvas></canvas>
            <svg viewBox="0 0 64 64">
                <defs>
                    <pattern id="dots" width="1.15" height="1.15" patternUnits="userSpaceOnUse">
                        <circle cx=".55" cy=".55" r=".2" fill="#ce3049" />
                    </pattern>
                </defs>
                <defs>
                    <pattern id="grid" width="4" height="4" patternUnits="userSpaceOnUse">
                        <path d="M4 0H0V4" fill="none" stroke="#eed4d6" stroke-width=".12" />
                    </pattern>
                    <g id="gear" fill="#fff7f5" stroke="#8e2537" stroke-width=".28">
                        <polygon points="4.10,0.00 4.94,0.78 4.76,1.55 3.65,1.86 3.32,2.41 3.54,3.54 2.94,4.05 1.86,3.65 1.27,3.90 0.59,3.75 0.00,3.80 -0.64,4.05 -1.27,3.90 -2.27,4.46 -2.94,4.05 -2.90,2.90 -3.32,2.41 -4.46,2.27 -4.76,1.55 -4.05,0.64 -4.10,0.00 -4.94,-0.78 -4.76,-1.55 -3.65,-1.86 -3.32,-2.41 -3.54,-3.54 -2.94,-4.05 -1.86,-3.65 -1.27,-3.90 -0.78,-4.94 -0.00,-5.00 0.64,-4.05 1.27,-3.90 2.27,-4.46 2.94,-4.05 2.90,-2.90 3.32,-2.41 4.46,-2.27 4.76,-1.55 4.05,-0.64" />
                        <circle r="2.2" fill="url(#dots)" />
                        <circle r=".65" />
                        <path d="M1 -3.9 .5 -3 1 -2.6 .4 -2" fill="none" />
                    </g>
                </defs>
                <rect x="32" width="27" height="61" fill="url(#grid)" />
                <path d="M32 0V61 M52 3H57 M55 3V58 M52 58H57" fill="none" stroke="#c38f95" stroke-width=".18" stroke-dasharray=".8 .5" />
                <g class="pump" fill="url(#dots)" stroke="#b32038" stroke-width=".38" stroke-dasharray=".15 .54" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M18 26 L18 6 L23 6 L23 25 Z" />
                    <path d="M17 44 L15 52 L19.5 52 L21 46 Z" />
                    <path d="M30 10 L29 3 L32 3 L33 9 Z" />
                    <path d="M34.5 8 L34.5 2 L37 2 L37 8 Z" />
                    <path d="M39 8.5 L40 3 L42.5 3.5 L41.5 10 Z" />
                    <path d="M27 27 C26 18 27 10 34 8 C40 6 44 10 43 17 L43 24 L39 24 L39 17 C39 13 37 11 34 12 C31 13 31 19 32 27 Z" />
                    <path d="M19 24 C13 28 12 38 17 45 C22 52 34 56 45 58 C49 58 51 54 50 49 C49 40 47 31 42 25 C38 22 33 23 30 25 C27 23 22 22 19 24 Z" />
                    <path d="M30 28 C31 22 34 18 38 17 L47 15 L48 18.5 L39 21 C37 22 35 25 35 29 Z" />
                    <path d="M33 29 C36 37 40 46 44 55" />
                    <path d="M36.5 37 C40 38 43 40 46.5 41" />
                    <path d="M39 44 C42 45 45 47 48 48" />
                    <path d="M38 41 C36 44 35 47 35.5 51" />
                    <path d="M41.5 50 C43.5 52 46 53 48 53" />
                    <path class="flow" d="M33 29 C36 37 40 46 44 55" fill="none" stroke="#db203d" stroke-width=".55" stroke-dasharray="1 6" />
                    <g stroke-dasharray="none">
                        <g transform="translate(21 36)"><use href="#gear" class="cog" /></g>
                        <g transform="translate(26.2 29.8) scale(.76)"><use href="#gear" class="cog reverse" /></g>
                        <g transform="translate(26 42.5) scale(.75)"><use href="#gear" class="cog reverse" /></g>
                    </g>
                </g>
            </svg>
        </div>
        <small
            >Baristta · Error
            @yield('code')
        </small>
        <h1>{{ $title }}</h1>
        <p>{{ __($__env->yieldContent('message'), [], $language) }}</p>
        <a href="{{ route('home') }}">{{ __('Volver al inicio', [], $language) }}</a>
    </main>
    @vite('resources/js/lib/errors/broken-heart.js')
</body>
</html>
