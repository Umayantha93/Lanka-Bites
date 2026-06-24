import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminLayout({ children }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = async () => {
        await logout();
        navigate('/admin/login');
    };

    const navLink = (to, label) => {
        const active = location.pathname === to;
        return (
            <Link
                to={to}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    active ? 'bg-white text-amber-700' : 'text-white hover:bg-white/20'
                }`}
            >
                {label}
            </Link>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <header className="bg-amber-700 text-white shadow-md sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link to="/" className="flex items-center gap-2 text-white hover:opacity-80">
                            <span className="text-2xl">🥐</span>
                            <span className="font-extrabold text-lg">Lanka Bites</span>
                        </Link>
                        <span className="bg-white/20 px-2 py-0.5 rounded text-xs font-medium">Admin</span>
                    </div>
                    <nav className="flex items-center gap-2">
                        {navLink('/admin', '📦 Orders')}
                        {navLink('/admin/pastries', '🥐 Menu')}
                        <span className="text-amber-200 text-sm ml-2 hidden sm:block">{user?.name}</span>
                        <button
                            onClick={handleLogout}
                            className="ml-2 bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
                        >
                            Logout
                        </button>
                    </nav>
                </div>
            </header>
            <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
                {children}
            </main>
        </div>
    );
}
