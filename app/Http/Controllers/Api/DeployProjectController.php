<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\Request;

class DeployProjectController extends Controller
{
    public function build(Request $request)
    {
        $project = Project::selectToBuild()->findOrFail($request->project_id);
        $buildId = $project->build(null, auth()->user()->email);

        return response()->json([
            'message' => 'Build started',
            'build_id' => $buildId,
        ]);
    }
}
