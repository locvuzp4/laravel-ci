<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use App\Events\DeployMessage;
use App\Models\Project;
use App\Models\Build;

class DeployProject implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    protected $project;

    protected $buildId;

    protected $output = '';

    protected $descriptorspec = array(
        0 => array("pipe", "r"),  // stdin
        1 => array("pipe", "w"),  // stdout
        2 => array("pipe", "w")   // stderr
    );

    /**
     * Create a new job instance.
     */
    public function __construct(Project $project, int $buildId)
    {
        $this->project = $project;
        $this->buildId = $buildId;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $this->displayMessage('Deploying '.$this->project->name.'...');

        // move to project directory
        try {
            chdir($this->project->directory);
        } catch (\Throwable $th) {
            $this->displayMessage('No such file or directory');
        }

        // init resource process
        $process = proc_open($this->getCommand(),
            $this->descriptorspec,
            $pipes
        );

        // run command
        if (is_resource($process)) {
            while ($s = fgets($pipes[1])) {
                $this->displayMessage($s);
            }
            fclose($pipes[1]);


            while ($s = fgets($pipes[2])) {
                $this->displayMessage($s);
            }
            fclose($pipes[2]);
        }

        // get exit code
        $isSuccess = proc_get_status($process)['exitcode'] === 0;

        if($isSuccess) {
            $this->displayMessage($this->project->name.' deploy successfully');
        } else {
            $this->displayMessage($this->project->name.' deploy failed');
        }

        Build::where('id', $this->buildId)->update([
            'status' =>  $isSuccess ? 'success' : 'failed',
            'finished_at' => now(),
            'output' => $this->output,
            'duration' => abs(now()->diffInSeconds(Build::find($this->buildId)->created_at))
        ]);

        $this->displayMessage('Done');
    }

    private function getCommand()
    {
        return implode(' && ', $this->project->command);
    }

    private function displayMessage($message): void
    {
        \Log::info($message);
        echo $message;
        DeployMessage::dispatch($this->buildId, $message); // Send message to client
        flush(); // Flush buffer to display immediately
        $this->output .= $message;
    }
}
