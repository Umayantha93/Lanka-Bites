import React from 'react';
import { useCart } from '../context/CartContext';

export default function PastryCard({ pastry }) {
    const { addToCart } = useCart();

    const imageUrl = pastry.image_path
        ? `/storage/${pastry.image_path}`
        : null;

    return (
        <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300 group">
            <div className="relative h-48 bg-amber-100 overflow-hidden">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={pastry.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-6xl">🥐</div>
                )}
                {!pastry.is_available && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="text-white font-bold bg-red-600 px-3 py-1 rounded-full text-sm">Unavailable</span>
                    </div>
                )}
            </div>
            <div className="p-4 flex flex-col flex-1">
                <h3 className="font-bold text-gray-800 text-lg mb-1">{pastry.name}</h3>
                {pastry.description && (
                    <p className="text-gray-500 text-sm mb-2 flex-1 line-clamp-2">{pastry.description}</p>
                )}
                {pastry.ingredients && (
                    <p className="text-xs text-amber-600 mb-3 line-clamp-1">
                        <span className="font-medium">Ingredients:</span> {pastry.ingredients}
                    </p>
                )}
                <div className="flex items-center justify-between mt-auto">
                    <span className="text-xl font-bold text-amber-700">£{Number(pastry.price).toFixed(2)}</span>
                    <button
                        onClick={() => addToCart(pastry)}
                        disabled={!pastry.is_available}
                        className="bg-amber-600 hover:bg-amber-700 disabled:bg-gray-300 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}
