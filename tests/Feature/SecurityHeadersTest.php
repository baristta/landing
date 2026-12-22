<?php

use Illuminate\Support\Facades\Route;

test('https responses include security headers', function () {
    $this->withoutVite();

    $this->get('https://localhost/')->assertOk()
        ->assertHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), fullscreen=(self)')
        ->assertHeader('Content-Security-Policy', "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'")
        ->assertHeader('X-Content-Type-Options', 'nosniff')
        ->assertHeader('X-Frame-Options', 'SAMEORIGIN')
        ->assertHeader('Cross-Origin-Resource-Policy', 'same-origin')
        ->assertHeader('Cross-Origin-Opener-Policy', 'same-origin')
        ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
        ->assertHeaderMissing('Strict-Transport-Security');
});

test('http errors keep stricter headers and omit hsts', function () {
    Route::get('/header-check', fn () => response('Denied', 403, ['X-Frame-Options' => 'DENY']));

    $this->get('http://localhost/header-check')->assertForbidden()
        ->assertHeader('X-Frame-Options', 'DENY')
        ->assertHeader('Content-Security-Policy')
        ->assertHeaderMissing('Strict-Transport-Security');
});
