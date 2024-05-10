<?php

namespace App\Models;

use App\Jobs\DeployProject;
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

    public function build()
    {
        $this->notifyToSlack("Start build $this->name");
        $build = Build::create([
            'project_id' => $this->id,
        ]);

        DeployProject::dispatch($this, $build->id);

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

    public function notifyToSlack ($text) {

        $data = array(
            'text' => $text
        );

        $postfields = json_encode($data);
        $curl = curl_init();

        curl_setopt_array($curl, array(
        CURLOPT_URL => 'https://hooks.slack.com/services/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',
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_ENCODING => '',
        CURLOPT_MAXREDIRS => 10,
        CURLOPT_TIMEOUT => 0,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
        CURLOPT_CUSTOMREQUEST => 'POST',
        CURLOPT_POSTFIELDS => $postfields,
        CURLOPT_HTTPHEADER => array(
            'Content-type: application/json',
            'Cookie: b=b4da9b87c597d35f77e475e8fea43f9d'
        ),
        ));

        $response = curl_exec($curl);

        curl_close($curl);
        // echo $response;

    }
}
