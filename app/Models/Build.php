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
        'finished_at'
    ];

    public function project() {
        return $this->belongsTo(Project::class);
    }
}
