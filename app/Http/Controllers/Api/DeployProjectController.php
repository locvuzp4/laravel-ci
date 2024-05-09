<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use App\Jobs\DeployProject;
use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Models\Build;

class DeployProjectController extends Controller
{
    public function build(Request $request) {
        $project = Project::selectToBuild()->findOrFail($request->project_id);

        $build = Build::create([
            'project_id' => $project->id,
        ]);

        DeployProject::dispatch($project, $build->id);

        return response()->json([
            'message' => 'Build started',
            'build_id' => $build->id,
        ]);
    }
}
