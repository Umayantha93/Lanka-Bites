import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cart, setCart] = useState([]);
    const [isOpen, setIsOpen] = useState(false);

    const addToCart = (pastry) => {
        setCart(prev => {
            const existing = prev.find(i => i.id === pastry.id);
            if (existing) {
                return prev.map(i => i.id === pastry.id ? { ...i, quantity: i.quantity + 1 } : i);
            }
            return [...prev, { ...pastry, quantity: 1 }];
        });
        setIsOpen(true);
    };

    const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));

    const updateQty = (id, qty) => {
        if (qty < 1) { removeFromCart(id); return; }
        setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: qty } : i));
    };

    const clearCart = () => setCart([]);

    const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
    const totalPrice = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

    return (
        <CartContext.Provider value={{ cart, isOpen, setIsOpen, addToCart, removeFromCart, updateQty, clearCart, totalItems, totalPrice }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);
