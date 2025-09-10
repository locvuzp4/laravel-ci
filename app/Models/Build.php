<?php

namespace App\Models;
use Illuminate\Support\Facades\Auth;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Events\DeployMessage;

class Build extends Model
{
    use HasFactory;

    protected $fillable = [
        'project_id',
        'status',
        'duration',
        'output',
        'finished_at',
        'webhook_payload',
    ];

    protected $appends = [
        'display_finished_at',
    ];

    protected $casts = [
        'webhook_payload' => 'array',
    ];

    protected $output = '';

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
        return $query->select('id', 'status', 'duration', 'output', 'finished_at', 'project_id', 'webhook_payload');
    }

    public function getDisplayFinishedAtAttribute()
    {
        return \Carbon\Carbon::parse($this->finished_at)->diffForHumans();
    }

    public function start($user): void
    {
        $message = 'Start deploy '.$this->project->name.' - #'.$this->id.$this->getPusherName($user);

        $this->message($message."\n");
        // $this->notifyToSlack($message);
    }

    public function end(bool $status): void
    {
        $message = 'Success';
        $color = "#00FF00";

        if(!$status) {
            $message = 'Failed';
            $color = "#FF0000";
        }

        $this->message($message);
        \Log::info('duration: '.date('H:i:s', abs(now()->diffInSeconds($this->created_at))));

        $this->update([
            'status' => $status ? 'success' : 'failed',
            'finished_at' => now(),
            'output' => $this->output,
            'duration' => date('H:i:s', abs(now()->diffInSeconds($this->created_at))),
        ]);

        $this->message('Done');
        // $this->notifyToSlack($this->project->name.' - #'.$this->id.' Deploy '.$message, $color);
    }

    public function message($message): void
    {
        \Log::info($message);
        echo $message;
        DeployMessage::dispatch($this->id, $message); // Send message to client
        flush(); // Flush buffer to display immediately
        $this->output .= $message;
    }

    public function notifyToSlack ($text, $color = '#00FF00')
    {
        $data = array(
            'blocks' => array(
                array(
                    "type" => "section",
                    "text" => array(
                        "type" => "plain_text",
                        "text" => $text,
                        "emoji" => true
                    )
                )
            ),
            'attachments' => array(
                array(
                    'color' => $color,
                    'blocks' => array(
                        array(
                            'type' => 'section',
                            'text' => array(
                                'type' => 'mrkdwn',
                                'text' => $this->getLogUrl(),
                            )
                        ),
                        array(
                            'type' => 'section',
                            'text' => array(
                                'type' => 'plain_text',
                                'text' => 'Commits',
                            )
                        ),
                        array(
                            "type" => "rich_text",
                            "elements" => $this->getCommitsList(),
                        )
                    )
                )
            )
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
        echo $response;
    }

    private function getLogUrl(): string
    {
        return '(<'.config('app.url').'/build/'.$this->project->id.'/'.$this->id.'/log|Open log>)';
    }

    private function getPusherName($user): string
    {
        if($this->webhook_payload)
        {
            return ' by '.$this->webhook_payload['pusher']['name'];
        }

        if($user)
        {
            return ' by '.$user;
        }

        return '';
    }

    private function getCommitsList(): array
    {
        $webhook = $this->webhook_payload;

        if(empty($webhook))
        {
            return [];
        }

        $commits = [];

        foreach (array_slice($webhook['commits'], 0, 10) as $commit) {
            array_push($commits, array(
                'type' => 'rich_text_section',
                'elements' => array(
                    array(
                        'type' => 'link',
                        'url' => $commit['url'],
                        'text' => $commit['message'],
                    )
                )
            ));

            array_push($commits, array(
                'type' => 'rich_text_list',
                'style' => 'bullet',
                'elements' => array(
                    ...$this->getFileChange($commit['added']),
                    ...$this->getFileChange($commit['modified']),
                    ...$this->getFileChange($commit['removed']),
                ),
            ));
        }

        return $commits;
    }

    private function getFileChange(array $changes): array
    {
        $fileChanges = [];

        foreach(array_slice($changes, 0, 10) as $file) {
            array_push($fileChanges, array(
                'type' => 'rich_text_section',
                'elements' => array(
                    array(
                        "type" => "text",
                        "text" => $file,
                    )
                ),
            ));
        }

        return $fileChanges;
    }
}
