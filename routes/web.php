<?php

use App\Http\Controllers\HonoraryDedicationController;
use App\Http\Controllers\LandingController;
use Illuminate\Support\Facades\Route;

Route::get('/', LandingController::class)
    ->name('home');

Route::get('/honorary-dedication', HonoraryDedicationController::class)
    ->name('honorary-dedication');
