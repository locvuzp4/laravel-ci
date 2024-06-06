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

    protected $descriptorspec = [
        0 => ['pipe', 'r'],  // stdin
        1 => ['pipe', 'w'],  // stdout
        2 => ['pipe', 'w'],   // stderr
    ];

    /**
     * Create a new job instance.
     */
    public function __construct(Build $build)
    {
        $this->build = $build;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $this->build->start();

        // move to project directory
        try {
            chdir($this->build->project->directory);
        } catch (\Throwable $th) {
            $this->build->end(false, 'No such file or directory');
        }

        // init resource process
        $process = proc_open($this->getCommand(),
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

    private function getCommand()
    {
        $command = "";

        if($this->build->project->path)
        {
            // add path to command
            $command .= "\n"."export PATH=\"".$this->build->project->path.":\$PATH\"";

            // health check
            // $command .= "\n"."echo \$PATH";
        }

        $command .= "\n" . implode("\n", $this->build->project->command);

        // \Log::info($command);

        return $command;
    }
}
