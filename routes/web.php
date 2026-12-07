<?php

use App\Http\Controllers\HonoraryDedicationController;
use App\Http\Controllers\LandingController;
use App\Http\Controllers\SitemapController;
use Illuminate\Support\Facades\Route;

$publicPages = function (): void {
    Route::get('/', LandingController::class)->name('home');
    Route::get('/honorary-dedication', HonoraryDedicationController::class)->name('honorary-dedication');
};

Route::group([], $publicPages);
Route::prefix('{locale}')->name('localized.')
    ->whereIn('locale', array_diff(array_keys(config('app.supported_locales')), [config('app.locale')]))
    ->group($publicPages);

Route::get('/sitemap.xml', SitemapController::class)->name('sitemap');
