<?php

namespace App\Console\Commands;

use App\Jobs\ProjectScan;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Process;
use App\Models\Project;

class ProjectScanCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'project:scan';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Scan folder and init project';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $getPathsCommand = "find /home/quanlv -name .git && find /var/www -name .git";

        Process::run($getPathsCommand, function (string $type, string $output) {
            $paths = explode("\n", $output);

            foreach($paths as $path) {
                if(preg_match('/\/\.(?!git$)[^\/]*/', $path) || $path === '') {
                    continue;
                }

                $cleanPath = preg_replace('/\/\.git$/', '', $path);

                $project = [];

                $project['directory'] = $cleanPath;
                $project['name'] = basename($cleanPath);
                $project['repository'] = preg_replace('/\n/', '', Process::run("cd ".$cleanPath." && git remote get-url origin")->output());
                $project['branch'] = preg_replace('/\n/', '', Process::run("cd ".$cleanPath." && git branch --show-current")->output());
                $project['command'] = ["git pull"];

                Project::create($project);
                echo "Found project: ".$cleanPath."\n";
            }
        });
    }
}
