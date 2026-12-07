<?php

use Inertia\Testing\AssertableInertia as Assert;

test('pages share the configured languages and visitor preference', function (string $url, string $component, string $default, ?string $cookie, string $expected) {
    config(['app.locale' => $default]);
    if ($cookie !== null) {
        $this->withUnencryptedCookie('baristta_language', $cookie);
    }

    $this->get($url)->assertOk()->assertInertia(fn (Assert $page) => $page
        ->component($component, false)
        ->where('localization.default', $default)
        ->where('localization.current', $expected)
        ->where('localization.available.en', 'English')
        ->where('localization.available.es', 'Español'));
})->with([
    ['/', 'landing', 'en', null, 'en'],
    ['/honorary-dedication', 'honorary-dedication', 'es', null, 'es'],
    ['/', 'landing', 'en', 'es', 'en'],
    ['/es', 'landing', 'en', 'en', 'es'],
    ['/honorary-dedication', 'honorary-dedication', 'es', 'unknown', 'es'],
]);

test('error pages use the resolved request language', function (?string $cookie, string $title) {
    config(['app.locale' => 'es']);
    if ($cookie !== null) {
        $this->withUnencryptedCookie('baristta_language', $cookie);
    }

    $this->get('/missing-page')->assertNotFound()->assertSee($title);
})->with([[null, 'Página no encontrada'], ['en', 'Page not found']]);
