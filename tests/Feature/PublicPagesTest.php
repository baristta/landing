<?php

use Dom\HTMLDocument;
use Inertia\Testing\AssertableInertia as Assert;

test('guests can open the public page from its named route', function (string $route, string $path, string $component) {
    $response = $this->get(route($route));

    $response->assertOk()->assertInertia(fn (Assert $page) => $page
        ->component($component, true)
        ->url($path)
        ->where('auth.user', null));
})->with([
    'landing' => ['home', '/', 'landing'],
    'dedication' => ['honorary-dedication', '/honorary-dedication', 'honorary-dedication'],
]);

test('public HTML exposes localized content and reciprocal search links without SSR', function (string $url, string $locale, string $englishPath, string $title) {
    config(['inertia.ssr.enabled' => false]);
    $response = $this->get($url.'?utm_source=test')->assertOk();
    $document = HTMLDocument::createFromString($response->getContent(), LIBXML_NOERROR, 'UTF-8');

    expect($document->documentElement->getAttribute('lang'))->toBe($locale)
        ->and($document->querySelector('title')->textContent)->toBe($title)
        ->and($document->querySelector('meta[name="description"]')->getAttribute('content'))->not->toBeEmpty()
        ->and($document->querySelector('link[rel="canonical"]')->getAttribute('href'))->toBe(url($url))
        ->and($document->querySelector('link[hreflang="en"]')->getAttribute('href'))->toBe(url($englishPath))
        ->and($document->querySelector('link[hreflang="es"]')->getAttribute('href'))->toBe(url('/es'.rtrim($englishPath, '/')))
        ->and($document->querySelector('link[hreflang="x-default"]')->getAttribute('href'))->toBe(url($englishPath))
        ->and($document->querySelector('main h1')->textContent)->not->toBeEmpty()
        ->and($document->querySelector('main nav a'))->not->toBeNull();
})->with([
    ['/', 'en', '/', 'Enterprise applications with Laravel | Baristta Core'],
    ['/es', 'es', '/', 'Aplicaciones empresariales con Laravel | Baristta Core'],
    ['/honorary-dedication', 'en', '/honorary-dedication', 'A dedication to our children | Baristta'],
    ['/es/honorary-dedication', 'es', '/honorary-dedication', 'Una dedicatoria a nuestros hijos | Baristta'],
]);
