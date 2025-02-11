<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePullRequest extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'url' => ['required', 'string', 'max:2048'],
            'title' => ['required', 'string', 'max:255'],
            'head' => ['required', 'string', 'max:255'],
            'base' => ['required', 'string', 'max:255'],
            'user_id' => ['required', 'integer'],
        ];
    }
}
