<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\DeployProjectController;
use App\Http\Controllers\Api\GithubWebhookController;

Route::prefix('webhook')->group(function() {
    Route::post('/github', [GithubWebhookController::class, 'store'])->name('webhook.github');
});

Route::post('/build', [DeployProjectController::class, 'build'])->name('build');

