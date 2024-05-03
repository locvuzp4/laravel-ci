<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use App\Jobs\DeployProject;
use App\Http\Controllers\Controller;

class DeployProjectController extends Controller
{
    public function build(Request $request) {
        $test_path = '/home/thdeathz/intern/hls-boilerplate';
        $test_command = 'yarn build';

        DeployProject::dispatch($test_path, $test_command);
    }
}
