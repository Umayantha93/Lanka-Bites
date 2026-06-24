import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import api from '../api';

const AREAS = [
    'Camden', 'Islington', 'Hackney', 'Tower Hamlets', 'Southwark',
    'Lambeth', 'Westminster', 'Kensington', 'Chelsea', 'Hammersmith',
    'Fulham', 'Wandsworth', 'Lewisham', 'Greenwich', 'Newham',
    'Waltham Forest', 'Haringey', 'Barnet', 'Brent', 'Ealing',
    'Hounslow', 'Richmond', 'Kingston', 'Merton', 'Croydon',
    'Bromley', 'Bexley', 'Enfield', 'Redbridge', 'Havering',
    'Barking', 'Dagenham',
];

export default function CartSidebar() {
    const { cart, isOpen, setIsOpen, removeFromCart, updateQty, clearCart, totalPrice, totalItems } = useCart();
    const [step, setStep] = useState('cart'); // 'cart' | 'form' | 'success'
    const [form, setForm] = useState({ customer_name: '', address: '', area: '', phone: '', optional_phone: '', email: '', notes: '' });
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [orderId, setOrderId] = useState(null);

    useEffect(() => {
        if (!isOpen) { setStep('cart'); setErrors({}); }
    }, [isOpen]);

    const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        setSubmitting(true);
        try {
            const items = cart.map(i => ({ pastry_id: i.id, quantity: i.quantity }));
            const res = await api.post('/orders', { ...form, items });
            setOrderId(res.data.order_id);
            clearCart();
            setStep('success');
        } catch (err) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors || {});
            } else {
                setErrors({ general: err.response?.data?.message || 'Something went wrong. Please try again.' });
            }
        } finally {
            setSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/50" onClick={() => setIsOpen(false)} />

            {/* Sidebar */}
            <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col overflow-hidden">
                {/* Header */}
                <div className="bg-amber-700 text-white px-5 py-4 flex items-center justify-between flex-shrink-0">
                    <div>
                        <h2 className="text-xl font-bold">
                            {step === 'cart' ? '🛒 Your Cart' : step === 'form' ? '📋 Checkout' : '✅ Order Placed!'}
                        </h2>
                        {step === 'cart' && <p className="text-amber-200 text-sm">{totalItems} item{totalItems !== 1 ? 's' : ''}</p>}
                    </div>
                    <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white text-2xl leading-none cursor-pointer">&times;</button>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {/* CART STEP */}
                    {step === 'cart' && (
                        <div className="p-5">
                            {cart.length === 0 ? (
                                <div className="text-center py-16 text-gray-400">
                                    <div className="text-5xl mb-3">🥐</div>
                                    <p>Your cart is empty</p>
                                </div>
                            ) : (
                                <>
                                    <div className="space-y-3 mb-4">
                                        {cart.map(item => (
                                            <div key={item.id} className="flex items-center gap-3 bg-amber-50 rounded-xl p-3">
                                                <div className="flex-1 min-w-0">
                                                    <p className="font-semibold text-gray-800 truncate">{item.name}</p>
                                                    <p className="text-amber-700 text-sm font-medium">£{Number(item.price).toFixed(2)} each</p>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <button onClick={() => updateQty(item.id, item.quantity - 1)} className="w-7 h-7 rounded-full bg-amber-200 hover:bg-amber-300 font-bold text-amber-800 flex items-center justify-center cursor-pointer">−</button>
                                                    <span className="w-6 text-center font-semibold">{item.quantity}</span>
                                                    <button onClick={() => updateQty(item.id, item.quantity + 1)} className="w-7 h-7 rounded-full bg-amber-200 hover:bg-amber-300 font-bold text-amber-800 flex items-center justify-center cursor-pointer">+</button>
                                                </div>
                                                <div className="text-right min-w-[60px]">
                                                    <p className="font-bold text-gray-800">£{(item.price * item.quantity).toFixed(2)}</p>
                                                    <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 text-xs cursor-pointer">Remove</button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="border-t border-amber-200 pt-3 mb-5">
                                        <div className="flex justify-between text-lg font-bold">
                                            <span>Total</span>
                                            <span className="text-amber-700">£{totalPrice.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    )}

                    {/* FORM STEP */}
                    {step === 'form' && (
                        <form id="order-form" onSubmit={handleSubmit} className="p-5 space-y-4">
                            {errors.general && (
                                <div className="bg-red-50 text-red-700 p-3 rounded-xl text-sm">{errors.general}</div>
                            )}

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Delivery Area *</label>
                                <select name="area" value={form.area} onChange={handleChange} required className="w-full border border-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm">
                                    <option value="">— Select your area —</option>
                                    {AREAS.map(a => <option key={a} value={a}>{a}</option>)}
                                </select>
                                {!form.area && <p className="text-xs text-orange-500 mt-1">⚠️ We only deliver within 10km of central London</p>}
                                {errors.area && <p className="text-xs text-red-500 mt-1">{errors.area[0]}</p>}
                            </div>

                            <FieldInput label="Full Name *" name="customer_name" value={form.customer_name} onChange={handleChange} required error={errors.customer_name} />
                            <FieldInput label="Delivery Address *" name="address" value={form.address} onChange={handleChange} required error={errors.address} placeholder="Street, house number..." />
                            <FieldInput label="Phone Number *" name="phone" type="tel" value={form.phone} onChange={handleChange} required error={errors.phone} />
                            <FieldInput label="Alternative Phone" name="optional_phone" type="tel" value={form.optional_phone} onChange={handleChange} error={errors.optional_phone} />
                            <FieldInput label="Email Address *" name="email" type="email" value={form.email} onChange={handleChange} required error={errors.email} placeholder="Confirmation will be sent here" />
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Order Notes (optional)</label>
                                <textarea name="notes" value={form.notes} onChange={handleChange} rows={2} className="w-full border border-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm resize-none" placeholder="Any special instructions..." />
                            </div>

                            {/* Order summary mini */}
                            <div className="bg-amber-50 rounded-xl p-3 text-sm">
                                <p className="font-semibold text-amber-800 mb-1">Order Summary</p>
                                {cart.map(i => (
                                    <div key={i.id} className="flex justify-between text-gray-600">
                                        <span>{i.name} ×{i.quantity}</span>
                                        <span>£{(i.price * i.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                                <div className="flex justify-between font-bold text-amber-800 border-t border-amber-200 mt-2 pt-2">
                                    <span>Total</span><span>£{totalPrice.toFixed(2)}</span>
                                </div>
                            </div>
                        </form>
                    )}

                    {/* SUCCESS STEP */}
                    {step === 'success' && (
                        <div className="p-8 text-center">
                            <div className="text-7xl mb-4">🎉</div>
                            <h3 className="text-2xl font-bold text-green-700 mb-2">Order Confirmed!</h3>
                            <p className="text-gray-600 mb-1">Order #{orderId} has been placed.</p>
                            <p className="text-gray-500 text-sm">A confirmation email with your bill has been sent to your inbox.</p>
                            <p className="text-gray-400 text-sm mt-4">Your delicious Sri Lankan pastries are on their way! 🥐</p>
                        </div>
                    )}
                </div>

                {/* Footer Buttons */}
                <div className="p-5 border-t border-gray-100 flex-shrink-0 bg-white">
                    {step === 'cart' && cart.length > 0 && (
                        <button onClick={() => setStep('form')} className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-xl font-bold text-base transition-colors cursor-pointer">
                            Proceed to Checkout →
                        </button>
                    )}
                    {step === 'form' && (
                        <div className="flex gap-3">
                            <button type="button" onClick={() => setStep('cart')} className="flex-1 border border-amber-400 text-amber-700 py-3 rounded-xl font-semibold hover:bg-amber-50 transition-colors cursor-pointer">
                                ← Back
                            </button>
                            <button type="submit" form="order-form" disabled={submitting} className="flex-1 bg-amber-600 hover:bg-amber-700 disabled:bg-amber-300 text-white py-3 rounded-xl font-bold transition-colors cursor-pointer">
                                {submitting ? 'Placing...' : 'Place Order'}
                            </button>
                        </div>
                    )}
                    {step === 'success' && (
                        <button onClick={() => setIsOpen(false)} className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-bold transition-colors cursor-pointer">
                            Continue Shopping
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

function FieldInput({ label, name, type = 'text', value, onChange, required, error, placeholder }) {
    return (
        <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">{label}</label>
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                placeholder={placeholder}
                className="w-full border border-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm"
            />
            {error && <p className="text-xs text-red-500 mt-1">{error[0]}</p>}
        </div>
    );
}
