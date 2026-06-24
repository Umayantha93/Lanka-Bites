<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\OrderConfirmationMail;
use App\Models\Order;
use App\Models\Pastry;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class OrderController extends Controller
{
    // Public: list of accepted delivery areas (within ~10km of central London)
    public static array $deliveryAreas = [
        'Camden', 'Islington', 'Hackney', 'Tower Hamlets', 'Southwark',
        'Lambeth', 'Westminster', 'Kensington', 'Chelsea', 'Hammersmith',
        'Fulham', 'Wandsworth', 'Lewisham', 'Greenwich', 'Newham',
        'Waltham Forest', 'Haringey', 'Barnet', 'Brent', 'Ealing',
        'Hounslow', 'Richmond', 'Kingston', 'Merton', 'Croydon',
        'Bromley', 'Bexley', 'Enfield', 'Redbridge', 'Havering',
        'Barking', 'Dagenham',
    ];

    public function areas()
    {
        return response()->json(self::$deliveryAreas);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'customer_name'  => 'required|string|max:255',
            'address'        => 'required|string|max:500',
            'area'           => 'required|string|in:' . implode(',', self::$deliveryAreas),
            'phone'          => 'required|string|max:20',
            'optional_phone' => 'nullable|string|max:20',
            'email'          => 'required|email|max:255',
            'notes'          => 'nullable|string|max:500',
            'items'          => 'required|array|min:1',
            'items.*.pastry_id' => 'required|exists:pastries,id',
            'items.*.quantity'  => 'required|integer|min:1',
        ]);

        // Build items with prices from DB (never trust client-side prices)
        $total = 0;
        $itemsData = [];
        foreach ($validated['items'] as $item) {
            $pastry = Pastry::findOrFail($item['pastry_id']);
            if (!$pastry->is_available) {
                return response()->json(['message' => "'{$pastry->name}' is currently unavailable."], 422);
            }
            $itemsData[] = [
                'pastry_id'  => $pastry->id,
                'quantity'   => $item['quantity'],
                'unit_price' => $pastry->price,
            ];
            $total += $pastry->price * $item['quantity'];
        }

        $order = Order::create([
            'customer_name'  => $validated['customer_name'],
            'address'        => $validated['address'],
            'area'           => $validated['area'],
            'phone'          => $validated['phone'],
            'optional_phone' => $validated['optional_phone'] ?? null,
            'email'          => $validated['email'],
            'notes'          => $validated['notes'] ?? null,
            'status'         => 'pending',
            'total_amount'   => $total,
        ]);

        $order->items()->createMany($itemsData);
        $order->load('items.pastry');

        Mail::to($order->email)->send(new OrderConfirmationMail($order));

        return response()->json(['message' => 'Order placed successfully!', 'order_id' => $order->id], 201);
    }

    // Admin: list all orders
    public function index(Request $request)
    {
        $status = $request->query('status');
        $query = Order::with('items.pastry')->latest();
        if ($status) {
            $query->where('status', $status);
        }
        return response()->json($query->get());
    }

    // Admin: mark order as completed
    public function complete(string $id)
    {
        $order = Order::findOrFail($id);
        $order->update(['status' => 'completed']);
        return response()->json(['message' => 'Order marked as completed']);
    }

    // Admin: delete order
    public function destroy(string $id)
    {
        Order::findOrFail($id)->delete();
        return response()->json(['message' => 'Order deleted']);
    }
}
