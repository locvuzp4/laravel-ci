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

    public function build($webhook_payload = null)
    {
        $build = Build::create([
            'project_id' => $this->id,
            'webhook_payload' => $webhook_payload,
        ]);

        DeployProject::dispatch($build);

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

    // protected function command(): Attribute
    // {
    //     return Attribute::make(
    //         get: function ($value) {
    //             return implode("\n", json_decode($value, true));
    //         },
    //         set: function ($value) {
    //             return json_encode(explode("\n", $value));
    //         },
    //     );
    // }
}
