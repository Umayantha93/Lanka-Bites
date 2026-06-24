<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Order Confirmation</title>
    <style>
        body { font-family: Arial, sans-serif; background: #fdf6ec; margin: 0; padding: 20px; color: #333; }
        .container { max-width: 600px; margin: 0 auto; background: #fff; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .header { background: #b5451b; color: white; padding: 30px; text-align: center; }
        .header h1 { margin: 0; font-size: 28px; letter-spacing: 1px; }
        .header p { margin: 5px 0 0; opacity: 0.9; font-size: 14px; }
        .body { padding: 30px; }
        .greeting { font-size: 18px; margin-bottom: 20px; }
        .order-id { background: #fdf6ec; border-left: 4px solid #b5451b; padding: 10px 15px; margin-bottom: 25px; font-weight: bold; font-size: 16px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        th { background: #b5451b; color: white; padding: 10px; text-align: left; font-size: 14px; }
        td { padding: 10px; border-bottom: 1px solid #f0e0d0; font-size: 14px; }
        .total-row td { font-weight: bold; background: #fdf6ec; font-size: 16px; }
        .delivery-info { background: #fdf6ec; border-radius: 8px; padding: 20px; margin-bottom: 20px; }
        .delivery-info h3 { margin: 0 0 12px; color: #b5451b; font-size: 16px; }
        .delivery-info p { margin: 5px 0; font-size: 14px; }
        .footer { background: #b5451b; color: white; padding: 20px; text-align: center; font-size: 13px; }
        .footer a { color: #ffcba4; }
        .badge { display: inline-block; background: #e67e22; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🥐 Lanka Bites</h1>
            <p>Authentic Sri Lankan Pastries · London</p>
        </div>
        <div class="body">
            <p class="greeting">Hi <strong>{{ $order->customer_name }}</strong>, thank you for your order!</p>
            <div class="order-id">Order #{{ $order->id }} &nbsp;<span class="badge">Pending</span></div>

            <table>
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Qty</th>
                        <th>Unit Price</th>
                        <th>Subtotal</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($order->items as $item)
                    <tr>
                        <td>{{ $item->pastry->name }}</td>
                        <td>{{ $item->quantity }}</td>
                        <td>£{{ number_format($item->unit_price, 2) }}</td>
                        <td>£{{ number_format($item->unit_price * $item->quantity, 2) }}</td>
                    </tr>
                    @endforeach
                    <tr class="total-row">
                        <td colspan="3">Total</td>
                        <td>£{{ number_format($order->total_amount, 2) }}</td>
                    </tr>
                </tbody>
            </table>

            <div class="delivery-info">
                <h3>📦 Delivery Details</h3>
                <p><strong>Address:</strong> {{ $order->address }}, {{ $order->area }}</p>
                <p><strong>Phone:</strong> {{ $order->phone }}</p>
                @if($order->optional_phone)
                <p><strong>Alt Phone:</strong> {{ $order->optional_phone }}</p>
                @endif
                @if($order->notes)
                <p><strong>Notes:</strong> {{ $order->notes }}</p>
                @endif
            </div>

            <p style="font-size: 14px; color: #666;">We will deliver your order fresh and hot to your doorstep! If you have any questions, please reply to this email or call us.</p>
        </div>
        <div class="footer">
            <p>Lanka Bites · Authentic Sri Lankan Pastries · London</p>
            <p>Made with ❤️ in Sri Lankan style</p>
        </div>
    </div>
</body>
</html>
