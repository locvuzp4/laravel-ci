<?php

namespace App\Jobs;

use App\Events\DeployMessage;
use App\Models\Build;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class DeployProject implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    protected $build;

    protected $user;

    protected $descriptorspec = [
        0 => ['pipe', 'r'],  // stdin
        1 => ['pipe', 'w'],  // stdout
        2 => ['pipe', 'w'],   // stderr
    ];

    /**
     * Create a new job instance.
     */
    public function __construct(Build $build, $user)
    {
        $this->build = $build;
        $this->user = $user;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $this->build->start($this->user);

        // init resource process
        $process = proc_open($this->build->project->getCommand(),
            $this->descriptorspec,
            $pipes
        );

        // run command
        if (is_resource($process)) {
            while ($s = fgets($pipes[1])) {
                $this->build->message($s);
            }
            fclose($pipes[1]);

            while ($s = fgets($pipes[2])) {
                $this->build->message($s);
            }
            fclose($pipes[2]);
        }

        // \Log::info('=====> exit code:');
        // \Log::info(proc_get_status($process)['exitcode']);

        // get exit code
        $isSuccess = proc_get_status($process)['exitcode'] === 0;

        $this->build->end($isSuccess);
    }
}
