
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\OrchestratorController;

Route::post('/process', [OrchestratorController::class, 'process']);
