<?php

use Illuminate\Support\Facades\Route;

test('https responses include security headers', function () {
    $this->withoutVite();

    $this->get('https://localhost/')->assertOk()
        ->assertHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), fullscreen=(self)')
        ->assertHeaderMissing('Content-Security-Policy-Report-Only')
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

test('enforces a single policy and rotates script nonces', function () {
    $previous = null;
    foreach ([1, 2] as $attempt) {
        $response = $this->get('https://localhost/');
        $policies = $response->headers->all('Content-Security-Policy');
        $this->assertCount(1, $policies);
        $policy = $policies[0];
        $this->assertStringContainsString("base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'", $policy);
        $this->assertStringContainsString("default-src 'none'", $policy);
        $this->assertStringContainsString("script-src-attr 'none'", $policy);
        $this->assertSame(1, preg_match("/script-src 'self' 'nonce-([^']+)'([^;]*)/", $policy, $matches));
        $this->assertStringNotContainsString("'unsafe-inline'", $matches[2]);
        $this->assertNotSame($previous, $matches[1]);
        $previous = $matches[1];
    }
});
