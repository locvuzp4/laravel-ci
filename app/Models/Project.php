<?php

namespace App\Models;

use App\Jobs\DeployProject;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'repository',
        'branch',
        'hostname',
        'directory',
        'command',
        'path',
    ];

    protected $appends = [
        'last_success_at',
        'last_failed_at',
        'current_status',
    ];

    protected $casts = [
        'command' => 'array',
    ];

    public function scopeSelectDefault($query)
    {
        return $query->select(
            'id',
            'name',
            'created_at',
        );
    }

    public function scopeSelectToBuild($query)
    {
        return $query->select(
            'id',
            'name',
            'directory',
            'command',
        );
    }

    public function build($webhook_payload = null, $user = null)
    {
        $build = Build::create([
            'project_id' => $this->id,
            'webhook_payload' => $webhook_payload,
        ]);

        DeployProject::dispatch($build, $user);

        return $build->id;
    }

    public function builds()
    {
        return $this->hasMany(Build::class);
    }

    public function last_build()
    {
        return $this->hasOne(Build::class)->latest('id');
    }

    public function last_success_build()
    {
        return $this->last_build()->where('status', 'success')->first();
    }

    public function last_failed_build()
    {
        return $this->last_build()->where('status', 'failed')->first();
    }

    public function getLastSuccessAtAttribute()
    {
        return $this->getFinishedAtBuildTime($this->last_success_build()?->finished_at);
    }

    public function getLastFailedAtAttribute()
    {
        return $this->getFinishedAtBuildTime($this->last_failed_build()?->finished_at);
    }

    public function getCurrentStatusAttribute()
    {
        return $this->last_build()->first()?->status;
    }

    private function getFinishedAtBuildTime($finished_at)
    {
        return $finished_at ? \Carbon\Carbon::parse($finished_at)->diffForHumans() : null;
    }

    public function getCommand()
    {
        $command = "";

        $command .= "cd $this->directory";
        $command .= "\n";

        if($this->path)
        {
            $command .= "export PATH=\"".$this->path.":\$PATH\"";
            $command .= "\n";

        }

        $command .= implode("\n", $this->command);

        \Log::info($command);

        if ($this->hostname) {
            $sshCommand = "ssh $this->hostname -T << 'EOF'";
            $sshCommand .= "\n";
            $sshCommand .= $command;
            $sshCommand .= "\nEOF";
            return $sshCommand;
        }

        return $command;
    }

}
