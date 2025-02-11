<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\User;
use App\Http\Requests\StorePullRequest;
use Illuminate\Validation\ValidationException;

class PullRequestController extends Controller
{
    public function create()
    {
        $prManagers = User::whereNotNull('github_access_token')->get(['id', 'email']);

        return Inertia::render('PullRequest/Create', [
            'managers' => $prManagers,
            'noManagers' => $prManagers->isEmpty(),
        ]);
    }

    public function store(StorePullRequest $request)
    {
        $requestData = $request->validated();

        $repoData = $this->getRepoDataFromUrl($requestData['url']);

        if (!$repoData) {
            throw ValidationException::withMessages(['url' => 'The url field is invalid.']);
        }

        $prManager = User::where('id', $requestData['user_id'])->whereNotNull('github_access_token')->first();
    
        if (!$prManager) {
            throw ValidationException::withMessages(['user_id' => 'The user field is invalid.']);
        }

        $githubReponse = json_decode($this->curlToGithub(
            $repoData['owner'],
            $repoData['repo'],
            $requestData['head'],
            $requestData['base'],
            $requestData['title'],
            $prManager->github_access_token,
        ));

        if (!property_exists($githubReponse, 'id')) {
            return response()->json(['messageErrors' => $githubReponse->message], 400);
        }
        
        return response()->json(['message' => $githubReponse->html_url], 200);
    }

    private function getRepoDataFromUrl(string $url)
    {
        $position = strpos($url, 'github.com');
    
        if (strpos($url, 'github.com') !== false) {
            $repoData = explode('/', substr($url, $position + strlen('github.com') + 1));

            return [
                'owner' => $repoData[0],
                'repo' => isset($repoData[1]) ? str_replace('.git', '', $repoData[1]) : '',
            ];
        }
        
        return null;
    }

    private function curlToGithub(
        string $owner,
        string $repo,
        string $head,
        string $base,
        string $title,
        string $githubAccessToken,
    ) {
        $curl = curl_init();

        curl_setopt_array($curl, [
            CURLOPT_URL => "https://api.github.com/repos/$owner/$repo/pulls",
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_ENCODING => '',
            CURLOPT_MAXREDIRS => 10,
            CURLOPT_TIMEOUT => 0,
            CURLOPT_FOLLOWLOCATION => true,
            CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
            CURLOPT_CUSTOMREQUEST => 'POST',
            CURLOPT_POSTFIELDS => "{
                \"head\": \"$head\",
                \"base\": \"$base\",
                \"title\": \"$title\"
            }",
            CURLOPT_HTTPHEADER => [
                'Accept: application/vnd.github+json',
                "Authorization: Bearer $githubAccessToken",
                'X-GitHub-Api-Version: 2022-11-28',
                'Content-Type: application/json'
            ],
            CURLOPT_USERAGENT => 'Mozilla/4.0 (compatible; MSIE 6.0; Windows NT 5.1; SV1)',
        ]);


        $response = curl_exec($curl);

        curl_close($curl);

        return $response;
    }
}
