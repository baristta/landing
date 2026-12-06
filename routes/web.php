<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'landing')
    ->name('home');

Route::inertia('/honorary-dedication', 'honorary-dedication')
    ->name('honorary-dedication');
