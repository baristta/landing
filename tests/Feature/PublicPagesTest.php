<?php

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
