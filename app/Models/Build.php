<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Build extends Model
{
    use HasFactory;

    protected $fillable = [
        'project_id',
        'status',
        'duration',
        'output',
        'finished_at',
    ];

    protected $appends = [
        'display_finished_at',
    ];

    public function project()
    {
        return $this->belongsTo(Project::class);
    }

    public function scopeSelectDefault($query)
    {
        return $query->select('id', 'status', 'finished_at');
    }

    public function scopeSelectDetail($query)
    {
        return $query->select('id', 'status', 'duration', 'output', 'finished_at', 'project_id');
    }

    public function getDisplayFinishedAtAttribute()
    {
        return \Carbon\Carbon::parse($this->finished_at)->diffForHumans();
    }
}
