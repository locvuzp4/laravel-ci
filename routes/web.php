<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\Api\DeployProjectController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    Route::get('/dashboard', [ProjectController::class, 'index'])->name('dashboard');

    Route::prefix('project')->group(function() {
        // Route::get('/create', [ProjectController::class, 'create'])->name('project.create');
        // Route::post('/store', [ProjectController::class, 'store'])->name('project.store');
        Route::get('/{id}', [ProjectController::class, 'show'])->name('project.detail');
        Route::get('/{id}/build', [ProjectController::class, 'build'])->name('project.build');
        // Route::get('/{id}/edit', [ProjectController::class, 'edit'])->name('project.edit');
        // Route::patch('/{id}', [ProjectController::class, 'update'])->name('project.update');
        // Route::delete('/{id}', [ProjectController::class, 'destroy'])->name('project.destroy');
    });

    Route::prefix('api')->group(function() {
        Route::post('/build', [DeployProjectController::class, 'build'])->name('build');
    });

});

require __DIR__.'/auth.php';
