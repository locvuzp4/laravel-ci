<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use App\Events\DeployMessage;

class DeployProject implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    protected $project_id;

    protected $path;

    protected $command;

    /**
     * Create a new job instance.
     */
    public function __construct(int $project_id, string $path, string $command)
    {
        $this->project_id = $project_id;
        $this->path = $path;
        $this->command = $command;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        DeployMessage::dispatch($this->project_id, 'Deploying project '.$this->project_id.'...');
        \Log::info('Deploying project...');
        $descriptorspec = array(
            0 => array("pipe", "r"),  // stdin
            1 => array("pipe", "w"),  // stdout
            2 => array("pipe", "w")   // stderr
        );
        chdir($this->path);

        $process = proc_open($this->command,
            $descriptorspec,
            $pipes
        );

        if (is_resource($process)) {
            while ($s = fgets($pipes[1])) {
                \Log::info($s);
                echo $s;
                DeployMessage::dispatch($this->project_id, $s); // Send message to client
                flush(); // Flush buffer to display immediately
            }
            fclose($pipes[1]);
        }
    }
}
