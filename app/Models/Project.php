<?php

namespace App\Models;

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
        'command'
    ];

    protected $appends = [
        'last_success_at',
        'last_failure_at'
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
            'directory',
            'command',
        );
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
        return $this->last_build()->where('status', 'success');
    }

    public function last_failure_build()
    {
        return $this->last_build()->where('status', 'failure');
    }

    public function getLastSuccessAtAttribute() {
        return $this->getFinishedAtBuildTime($this->last_success_build()->first()?->finished_at);
    }

    public function getLastFailureAtAttribute() {
        return $this->getFinishedAtBuildTime($this->last_failure_build()->first()?->finished_at);
    }

    private function getFinishedAtBuildTime($finished_at) {
        return $finished_at ? \Carbon\Carbon::parse($finished_at)->diffForHumans() : null;
    }
}
