<?php

namespace App\Http\Controllers;

use App\Models\Build;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BuildController extends Controller
{
    //
    public function show(Request $request)
    {
        return Inertia::render('Build/Detail', [
            'build' => $this->getBuildLog($request->buildId),
        ]);
    }

    public function log(Request $request)
    {
        return Inertia::render('Build/Log', [
            'build' => $this->getBuildLog($request->buildId),
        ]);
    }

    public function change(Request $request)
    {
        return Inertia::render('Build/Change', [
            'build' => $this->getBuildLog($request->buildId),
        ]);
    }

    private function getBuildLog($buildId)
    {
        return Build::with('project:id,name')->selectDetail()->where('id', $buildId)->first();
    }
}
