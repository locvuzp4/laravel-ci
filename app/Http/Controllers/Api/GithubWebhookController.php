<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\Project;

class GithubWebhookController extends Controller
{
    public function store(Request $request)
    {
        $payload = $request->all();

        $repository = $request['repository']['ssh_url'];
        $ref = $request['ref'];

        \Log::info('Github webhook', [
            'repository' => $repository,
            'branch' => $this->getBrandName($ref),
        ]);

        $projects = Project::where('repository', $repository)
                            ->where('branch', $this->getBrandName($ref))
                            ->selectToBuild()
                            ->get();

        foreach($projects as $project) {
            $project->build($payload);
        }

        return response()->json([
            'message' => 'Build started',
        ]);
    }

    private function getBrandName($ref)
    {
        return str_replace('refs/heads/', '', $ref);
    }
}
