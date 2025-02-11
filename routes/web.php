<?php

use App\Http\Controllers\Api\DeployProjectController;
use App\Http\Controllers\BuildController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\PullRequestController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use App\Http\Middleware\CheckSuperuser;

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    Route::get('/', [ProjectController::class, 'index'])->name('dashboard');

    Route::prefix('project')->group(function () {
        Route::get('/{id}/change', [ProjectController::class, 'change'])->name('project.change');
        Route::middleware(CheckSuperuser::class)->group(function () {
            Route::get('/create', [ProjectController::class, 'create'])->name('project.create');
            Route::post('/store', [ProjectController::class, 'store'])->name('project.store');
            Route::get('/{id}/edit', [ProjectController::class, 'edit'])->name('project.edit');
            Route::put('/{id}/update', [ProjectController::class, 'update'])->name('project.update');
        });
        Route::get('/{id}', [ProjectController::class, 'show'])->name('project.detail');
    });

    Route::prefix('pull-requests')->name('pull-request.')->group(function () {
        Route::get('/create', [PullRequestController::class, 'create'])->name('create');
        Route::post('/store', [PullRequestController::class, 'store'])->name('store');
    });

    Route::prefix('build/{projectId}')->group(function () {
        Route::get('/{buildId}', [BuildController::class, 'show'])->name('build.detail');
        Route::get('/{buildId}/log', [BuildController::class, 'log'])->name('build.log');
        Route::get('/{buildId}/change', [BuildController::class, 'change'])->name('build.change');
    });

    Route::prefix('api')->group(function () {
        Route::post('/build', [DeployProjectController::class, 'build'])->name('build');
    });

});

require __DIR__.'/auth.php';
