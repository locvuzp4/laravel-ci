<?php

use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('channel_for_everyone', function ($user) {
    // return (int) $user->id === (int) $id;
    return true;
});

Broadcast::channel('build.{projectId}', function ($user, int $projectId) {
    return true;
});
