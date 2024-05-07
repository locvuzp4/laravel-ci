<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use App\Jobs\DeployProject;
use App\Http\Controllers\Controller;
use App\Models\Project;

class DeployProjectController extends Controller
{
    public function build(Request $request) {
        $project = Project::selectToBuild()->findOrFail($request->project_id);

        DeployProject::dispatch($project->id, $project->directory, $project->command);
    }
}
