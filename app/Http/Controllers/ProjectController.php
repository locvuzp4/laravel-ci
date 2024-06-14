<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\Build;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProjectController extends Controller
{
    //
    public function index()
    {
        return Inertia::render('Dashboard', [
            'projects' => Project::selectDefault()->orderBy('id', 'desc')->paginate(200),
        ]);
    }

    public function show(Request $request)
    {
        $project = Project::selectDefault()->where('id', $request->id)->first();

        return Inertia::render('Project/Detail', [
            'project' => $project,
            'builds' => $project->builds()->orderBy('id', 'desc')->paginate(10),
            'last_build' => $project->last_build()->first(),
            'last_success_build' => $project->last_success_build(),
            'last_failed_build' => $project->last_failed_build(),
        ]);
    }

    public function change(Request $request)
    {
        return Inertia::render('Project/Change', [
            'builds' => Build::where('project_id', $request->id)->whereNot('webhook_payload', null)->orderBy('id', 'desc')->paginate(10),
            'project' => Project::selectDefault()->where('id', $request->id)->first(),
        ]);
    }
}
