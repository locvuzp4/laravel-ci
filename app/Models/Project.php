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

    public function scopeSelectDefault($query)
    {
        return $query->select(
            'id',
            'name',
            'created_at'
        );
    }

    public function builds()
    {
        return $this->hasMany(Build::class);
    }
}
