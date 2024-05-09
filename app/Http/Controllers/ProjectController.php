<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Project;
use App\Models\Build;

class ProjectController extends Controller
{
    //
    public function index()
    {
        return Inertia::render('Dashboard', [
            "projects" => Project::selectDefault()->orderBy('id', 'desc')->paginate(20),
        ]);
    }

    public function show(Request $request)
    {
        $project = Project::selectDefault()->where('id', $request->id)->first();

        return Inertia::render('Project/Detail', [
            "project" => $project,
            "builds" => $project->builds()->orderBy('id', 'desc')->paginate(10),
            "last_build" => $project->last_build()->first(),
            "last_success_build" => $project->last_success_build(),
            "last_failed_build" => $project->last_failed_build(),
        ]);
    }
}
