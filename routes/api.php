<?php

use App\Http\Controllers\Api\AdminAuthController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\PastryController;
use Illuminate\Support\Facades\Route;

// Public routes
Route::get('/pastries', [PastryController::class, 'index']);
Route::get('/delivery-areas', [OrderController::class, 'areas']);
Route::post('/orders', [OrderController::class, 'store']);

// Auth routes
Route::post('/admin/login', [AdminAuthController::class, 'login']);
Route::post('/admin/logout', [AdminAuthController::class, 'logout'])->middleware('auth');
Route::get('/admin/me', [AdminAuthController::class, 'me'])->middleware('auth');

// Admin protected routes
Route::middleware('auth')->group(function () {
    // Pastry management
    Route::post('/admin/pastries', [PastryController::class, 'store']);
    Route::put('/admin/pastries/{id}', [PastryController::class, 'update']);
    Route::delete('/admin/pastries/{id}', [PastryController::class, 'destroy']);

    // Order management
    Route::get('/admin/orders', [OrderController::class, 'index']);
    Route::patch('/admin/orders/{id}/complete', [OrderController::class, 'complete']);
    Route::delete('/admin/orders/{id}', [OrderController::class, 'destroy']);
});
