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
        return Inertia::render('Project/Detail', [
            "project" => $this->getProject($request->id),
        ]);
    }

    public function build(Request $request)
    {
        return Inertia::render('Project/Build', [
            "project" => $this->getProject($request->id),
        ]);
    }

    private function getProject($id)
    {
        return Project::selectDefault()->where('id', $id)->first();
    }
}
