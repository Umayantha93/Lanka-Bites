import React, { useEffect, useState } from 'react';
import PastryCard from '../components/PastryCard';
import CartSidebar from '../components/CartSidebar';
import { useCart } from '../context/CartContext';
import api from '../api';

export default function Home() {
    const [pastries, setPastries] = useState([]);
    const [loading, setLoading] = useState(true);
    const { setIsOpen, totalItems, totalPrice } = useCart();

    useEffect(() => {
        api.get('/pastries')
            .then(res => setPastries(res.data))
            .catch(() => setPastries([]))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="min-h-screen bg-amber-50 font-sans">
            {/* Hero / Navbar */}
            <header className="bg-amber-700 text-white shadow-md sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="text-3xl">🥐</span>
                        <div>
                            <h1 className="text-xl font-extrabold tracking-wide leading-none">Lanka Bites</h1>
                            <p className="text-amber-200 text-xs">Authentic Sri Lankan Pastries · London</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsOpen(true)}
                        className="relative flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl transition text-sm font-semibold cursor-pointer"
                    >
                        🛒 Cart
                        {totalItems > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center font-bold">
                                {totalItems}
                            </span>
                        )}
                        {totalItems > 0 && <span className="text-amber-100">£{totalPrice.toFixed(2)}</span>}
                    </button>
                </div>
            </header>

            {/* Banner */}
            <section className="bg-gradient-to-br from-amber-700 via-amber-600 to-orange-500 text-white py-16 px-4 text-center">
                <h2 className="text-4xl md:text-5xl font-extrabold mb-3">
                    Fresh Sri Lankan Pastries
                </h2>
                <p className="text-amber-100 text-lg max-w-xl mx-auto mb-4">
                    Handcrafted daily in the heart of London. Authentic flavours from the streets of Sri Lanka — delivered to your door.
                </p>
                <div className="flex flex-wrap justify-center gap-3 text-sm">
                    <span className="bg-white/20 px-4 py-1 rounded-full">📍 Delivers within London (10km)</span>
                    <span className="bg-white/20 px-4 py-1 rounded-full">🌶️ Sri Lankan Recipes</span>
                    <span className="bg-white/20 px-4 py-1 rounded-full">🔥 Made Fresh Daily</span>
                </div>
            </section>

            {/* Menu Grid */}
            <main className="max-w-7xl mx-auto px-4 py-12">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-800">Our Menu</h2>
                        <p className="text-gray-500 mt-1">Select your favourites and add them to your cart</p>
                    </div>
                    <span className="text-sm text-amber-700 font-medium bg-amber-100 px-3 py-1 rounded-full">
                        {pastries.filter(p => p.is_available).length} items available
                    </span>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="bg-white rounded-2xl shadow-md h-72 animate-pulse">
                                <div className="h-48 bg-amber-100 rounded-t-2xl" />
                                <div className="p-4 space-y-2">
                                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                                    <div className="h-3 bg-gray-100 rounded w-1/2" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : pastries.length === 0 ? (
                    <div className="text-center py-20 text-gray-400">
                        <div className="text-6xl mb-4">🥐</div>
                        <p className="text-xl">Menu coming soon!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {pastries.map(pastry => (
                            <PastryCard key={pastry.id} pastry={pastry} />
                        ))}
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="bg-amber-800 text-white py-8 px-4 mt-12">
                <div className="max-w-7xl mx-auto text-center">
                    <p className="text-xl font-bold mb-1">🥐 Lanka Bites</p>
                    <p className="text-amber-300 text-sm">Authentic Sri Lankan Pastries · London, UK</p>
                    <p className="text-amber-400 text-xs mt-3">Delivering within 10km of central London</p>
                </div>
            </footer>

            <CartSidebar />
        </div>
    );
}
