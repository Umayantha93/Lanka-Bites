<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class OrderItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'order_id', 'pastry_id', 'quantity', 'unit_price',
    ];

    protected $casts = [
        'unit_price' => 'float',
    ];

    public function pastry()
    {
        return $this->belongsTo(Pastry::class);
    }

    public function order()
    {
        return $this->belongsTo(Order::class);
    }
}
