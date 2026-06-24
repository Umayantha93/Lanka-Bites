<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'customer_name', 'address', 'area', 'phone', 'optional_phone',
        'email', 'status', 'total_amount', 'notes',
    ];

    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }
}
