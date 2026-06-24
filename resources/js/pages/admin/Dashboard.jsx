import React, { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api';

export default function AdminDashboard() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('pending');
    const [completing, setCompleting] = useState(null);
    const [expanded, setExpanded] = useState(null);

    const loadOrders = () => {
        setLoading(true);
        api.get(`/admin/orders?status=${filter}`)
            .then(res => setOrders(res.data))
            .catch(() => setOrders([]))
            .finally(() => setLoading(false));
    };

    useEffect(() => { loadOrders(); }, [filter]);

    const handleComplete = async (id) => {
        setCompleting(id);
        try {
            await api.patch(`/admin/orders/${id}/complete`);
            setOrders(prev => prev.filter(o => o.id !== id));
        } finally {
            setCompleting(null);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this order permanently?')) return;
        await api.delete(`/admin/orders/${id}`);
        setOrders(prev => prev.filter(o => o.id !== id));
    };

    const pendingCount = filter === 'pending' ? orders.length : null;

    return (
        <AdminLayout>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-extrabold text-gray-800">Orders</h1>
                    <p className="text-gray-500 text-sm">Manage incoming and completed orders</p>
                </div>
                <div className="flex gap-2">
                    {['pending', 'completed'].map(s => (
                        <button
                            key={s}
                            onClick={() => setFilter(s)}
                            className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize transition-colors cursor-pointer ${
                                filter === s
                                    ? s === 'pending' ? 'bg-orange-500 text-white' : 'bg-green-600 text-white'
                                    : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                            }`}
                        >
                            {s === 'pending' ? '⏳' : '✅'} {s}
                        </button>
                    ))}
                </div>
            </div>

            {loading ? (
                <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="bg-white rounded-2xl p-5 animate-pulse h-24" />
                    ))}
                </div>
            ) : orders.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                    <div className="text-5xl mb-3">{filter === 'pending' ? '⏳' : '✅'}</div>
                    <p className="text-lg">No {filter} orders</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map(order => (
                        <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            {/* Order Header */}
                            <div
                                className="flex items-center justify-between p-5 cursor-pointer hover:bg-gray-50 transition-colors"
                                onClick={() => setExpanded(expanded === order.id ? null : order.id)}
                            >
                                <div className="flex items-center gap-4">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold text-gray-800">#{order.id}</span>
                                            <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                                                order.status === 'pending' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'
                                            }`}>{order.status}</span>
                                        </div>
                                        <p className="text-gray-700 font-semibold">{order.customer_name}</p>
                                        <p className="text-gray-500 text-sm">{order.area} · {order.phone}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="text-right">
                                        <p className="font-bold text-amber-700 text-lg">£{Number(order.total_amount).toFixed(2)}</p>
                                        <p className="text-gray-400 text-xs">{order.items?.length} item{order.items?.length !== 1 ? 's' : ''}</p>
                                    </div>
                                    <span className="text-gray-300 text-xl">{expanded === order.id ? '▲' : '▼'}</span>
                                </div>
                            </div>

                            {/* Expanded Detail */}
                            {expanded === order.id && (
                                <div className="border-t border-gray-100 px-5 pb-5 pt-4 bg-amber-50/40">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                                        <div>
                                            <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-2">Customer Details</p>
                                            <p className="text-sm"><span className="font-semibold">Name:</span> {order.customer_name}</p>
                                            <p className="text-sm"><span className="font-semibold">Address:</span> {order.address}, {order.area}</p>
                                            <p className="text-sm"><span className="font-semibold">Phone:</span> {order.phone}</p>
                                            {order.optional_phone && <p className="text-sm"><span className="font-semibold">Alt Phone:</span> {order.optional_phone}</p>}
                                            <p className="text-sm"><span className="font-semibold">Email:</span> {order.email}</p>
                                            {order.notes && <p className="text-sm"><span className="font-semibold">Notes:</span> {order.notes}</p>}
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-2">Order Items</p>
                                            <div className="space-y-1">
                                                {order.items?.map(item => (
                                                    <div key={item.id} className="flex justify-between text-sm">
                                                        <span>{item.pastry?.name} ×{item.quantity}</span>
                                                        <span className="font-medium">£{(item.unit_price * item.quantity).toFixed(2)}</span>
                                                    </div>
                                                ))}
                                                <div className="flex justify-between text-sm font-bold border-t border-amber-200 pt-1 mt-1">
                                                    <span>Total</span>
                                                    <span className="text-amber-700">£{Number(order.total_amount).toFixed(2)}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex gap-3 justify-end">
                                        {order.status === 'pending' && (
                                            <button
                                                onClick={() => handleComplete(order.id)}
                                                disabled={completing === order.id}
                                                className="bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white px-5 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer"
                                            >
                                                {completing === order.id ? 'Completing...' : '✅ Mark as Delivered'}
                                            </button>
                                        )}
                                        <button
                                            onClick={() => handleDelete(order.id)}
                                            className="bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
                                        >
                                            🗑 Delete
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
