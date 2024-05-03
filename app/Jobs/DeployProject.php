<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class DeployProject implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    /**
     * Create a new job instance.
     */
    public function __construct()
    {
        //
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $descriptorspec = array(
            0 => array("pipe", "r"),  // stdin
            1 => array("pipe", "w"),  // stdout
            2 => array("pipe", "w")   // stderr
        );
        chdir('/Users/quanlv/laravel-ci');

        $process = proc_open(
            "
        composer --version
        composer update -vvv
        ",
            $descriptorspec,
            $pipes
        );

        if (is_resource($process)) {
            while ($s = fgets($pipes[1])) {
                echo $s;
                flush(); // Flush buffer to display immediately
            }
            fclose($pipes[1]);
        }
    }
}
