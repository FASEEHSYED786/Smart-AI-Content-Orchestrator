
<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class OrchestratorController extends Controller
{
    public function process(Request $request)
    {
        $prompt = $request->input('prompt');

        return response()->json([
            'pipeline' => [
                'input' => $prompt,
                'processing' => 'mock-ai-engine',
                'output' => strtoupper($prompt)
            ]
        ]);
    }
}
