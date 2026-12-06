<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ResolveLanguage
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $available = config('app.supported_locales');
        $configured = config('app.locale');
        $fallback = config('app.fallback_locale');
        $default = isset($available[$configured]) ? $configured : (isset($available[$fallback]) ? $fallback : array_key_first($available));
        $cookie = $request->cookies->all()['baristta_language'] ?? null;
        $current = is_string($cookie) && isset($available[$cookie]) ? $cookie : $default;

        $request->attributes->set('localization', compact('default', 'current', 'available'));
        app()->setLocale($current);

        try {
            return $next($request);
        } finally {
            app()->setLocale($configured);
        }
    }
}
