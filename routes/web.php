<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\BuildController;
use App\Http\Controllers\Api\DeployProjectController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    Route::get('/', [ProjectController::class, 'index'])->name('dashboard');

    Route::prefix('project')->group(function() {
        Route::get('/{id}', [ProjectController::class, 'show'])->name('project.detail');
    });

    Route::prefix('build/{projectId}')->group(function() {
        Route::get('/{buildId}', [BuildController::class, 'show'])->name('build.detail');
        Route::get('/{buildId}/log', [BuildController::class, 'log'])->name('build.log');
    });

    Route::prefix('api')->group(function() {
        Route::post('/build', [DeployProjectController::class, 'build'])->name('build');
    });

});

require __DIR__.'/auth.php';
