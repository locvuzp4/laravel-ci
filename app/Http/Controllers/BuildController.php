<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Build;

class BuildController extends Controller
{
    //
    public function show(Request $request)
    {
        return Inertia::render('Build/Detail', [
            "build" => $this->getBuildLog($request->buildId),
        ]);
    }

    public function log(Request $request)
    {
        return Inertia::render('Build/Log', [
            "build" => $this->getBuildLog($request->buildId),
        ]);
    }

    private function getBuildLog($buildId) {
        return Build::with('project:id,name')->selectDetail()->where('id', $buildId)->first();
    }
}
