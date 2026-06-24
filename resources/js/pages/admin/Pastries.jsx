import React, { useEffect, useState, useRef } from 'react';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api';

const emptyForm = { name: '', description: '', ingredients: '', price: '', is_available: true, image: null };

export default function AdminPastries() {
    const [pastries, setPastries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editItem, setEditItem] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [preview, setPreview] = useState(null);
    const fileRef = useRef();

    const load = () => {
        setLoading(true);
        api.get('/pastries').then(res => setPastries(res.data)).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const openAdd = () => {
        setEditItem(null);
        setForm(emptyForm);
        setPreview(null);
        setErrors({});
        setShowForm(true);
    };

    const openEdit = (p) => {
        setEditItem(p);
        setForm({ name: p.name, description: p.description || '', ingredients: p.ingredients || '', price: p.price, is_available: p.is_available, image: null });
        setPreview(p.image_path ? `/storage/${p.image_path}` : null);
        setErrors({});
        setShowForm(true);
    };

    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;
        if (type === 'file') {
            const file = files[0];
            setForm(f => ({ ...f, image: file }));
            setPreview(file ? URL.createObjectURL(file) : null);
        } else if (type === 'checkbox') {
            setForm(f => ({ ...f, [name]: checked }));
        } else {
            setForm(f => ({ ...f, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        setSubmitting(true);

        const data = new FormData();
        data.append('name', form.name);
        data.append('description', form.description);
        data.append('ingredients', form.ingredients);
        data.append('price', form.price);
        data.append('is_available', form.is_available ? '1' : '0');
        if (form.image) data.append('image', form.image);
        if (editItem) data.append('_method', 'PUT');

        try {
            if (editItem) {
                await api.post(`/admin/pastries/${editItem.id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } });
            } else {
                await api.post('/admin/pastries', data, { headers: { 'Content-Type': 'multipart/form-data' } });
            }
            setShowForm(false);
            load();
        } catch (err) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors || {});
            } else {
                setErrors({ general: 'Something went wrong. Please try again.' });
            }
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this pastry?')) return;
        await api.delete(`/admin/pastries/${id}`);
        setPastries(prev => prev.filter(p => p.id !== id));
    };

    const toggleAvailable = async (p) => {
        const data = new FormData();
        data.append('is_available', p.is_available ? '0' : '1');
        data.append('_method', 'PUT');
        await api.post(`/admin/pastries/${p.id}`, data);
        setPastries(prev => prev.map(item => item.id === p.id ? { ...item, is_available: !item.is_available } : item));
    };

    return (
        <AdminLayout>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-extrabold text-gray-800">Menu Management</h1>
                    <p className="text-gray-500 text-sm">{pastries.length} pastries in the menu</p>
                </div>
                <button
                    onClick={openAdd}
                    className="bg-amber-600 hover:bg-amber-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-colors cursor-pointer flex items-center gap-2"
                >
                    + Add Pastry
                </button>
            </div>

            {loading ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {[...Array(6)].map((_, i) => <div key={i} className="bg-white rounded-2xl h-48 animate-pulse" />)}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    {pastries.map(p => (
                        <div key={p.id} className={`bg-white rounded-2xl shadow-sm border overflow-hidden ${!p.is_available ? 'opacity-60' : 'border-gray-100'}`}>
                            <div className="h-40 bg-amber-100 relative overflow-hidden">
                                {p.image_path ? (
                                    <img src={`/storage/${p.image_path}`} alt={p.name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-5xl">🥐</div>
                                )}
                                <div className="absolute top-2 right-2">
                                    <button
                                        onClick={() => toggleAvailable(p)}
                                        className={`text-xs px-2 py-1 rounded-full font-bold cursor-pointer ${p.is_available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
                                    >
                                        {p.is_available ? 'Available' : 'Unavailable'}
                                    </button>
                                </div>
                            </div>
                            <div className="p-4">
                                <h3 className="font-bold text-gray-800 truncate">{p.name}</h3>
                                <p className="text-amber-700 font-bold text-lg">£{Number(p.price).toFixed(2)}</p>
                                {p.description && <p className="text-gray-500 text-xs mt-1 line-clamp-2">{p.description}</p>}
                                <div className="flex gap-2 mt-3">
                                    <button onClick={() => openEdit(p)} className="flex-1 bg-amber-50 hover:bg-amber-100 text-amber-700 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer">
                                        ✏️ Edit
                                    </button>
                                    <button onClick={() => handleDelete(p.id)} className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer">
                                        🗑 Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Add/Edit Modal */}
            {showForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/50" onClick={() => setShowForm(false)} />
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                        <div className="bg-amber-700 text-white px-6 py-4 rounded-t-2xl flex items-center justify-between">
                            <h2 className="text-lg font-bold">{editItem ? 'Edit Pastry' : 'Add New Pastry'}</h2>
                            <button onClick={() => setShowForm(false)} className="text-white/80 hover:text-white text-2xl leading-none cursor-pointer">&times;</button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            {errors.general && <div className="bg-red-50 text-red-700 rounded-xl p-3 text-sm">{errors.general}</div>}

                            {/* Image Upload */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Photo</label>
                                <div
                                    onClick={() => fileRef.current.click()}
                                    className="border-2 border-dashed border-amber-300 rounded-xl p-4 text-center cursor-pointer hover:bg-amber-50 transition-colors"
                                >
                                    {preview ? (
                                        <img src={preview} alt="preview" className="h-32 mx-auto rounded-xl object-cover" />
                                    ) : (
                                        <div className="text-gray-400 text-sm">
                                            <div className="text-3xl mb-1">📷</div>
                                            Click to upload image
                                        </div>
                                    )}
                                </div>
                                <input ref={fileRef} type="file" name="image" accept="image/*" onChange={handleChange} className="hidden" />
                                {errors.image && <p className="text-xs text-red-500 mt-1">{errors.image[0]}</p>}
                            </div>

                            <FormField label="Name *" name="name" value={form.name} onChange={handleChange} required error={errors.name} />
                            <FormField label="Price (£) *" name="price" type="number" step="0.01" min="0" value={form.price} onChange={handleChange} required error={errors.price} />

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                                <textarea name="description" value={form.description} onChange={handleChange} rows={2} className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none" placeholder="Brief description..." />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Ingredients</label>
                                <textarea name="ingredients" value={form.ingredients} onChange={handleChange} rows={2} className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none" placeholder="e.g. Chicken, onion, green chilli..." />
                            </div>

                            <div className="flex items-center gap-3">
                                <input type="checkbox" id="is_available" name="is_available" checked={form.is_available} onChange={handleChange} className="w-4 h-4 accent-amber-600" />
                                <label htmlFor="is_available" className="text-sm font-semibold text-gray-700 cursor-pointer">Available for ordering</label>
                            </div>

                            <div className="flex gap-3 pt-2">
                                <button type="button" onClick={() => setShowForm(false)} className="flex-1 border border-gray-300 text-gray-600 py-2.5 rounded-xl font-semibold hover:bg-gray-50 transition-colors cursor-pointer">
                                    Cancel
                                </button>
                                <button type="submit" disabled={submitting} className="flex-1 bg-amber-600 hover:bg-amber-700 disabled:bg-amber-300 text-white py-2.5 rounded-xl font-bold transition-colors cursor-pointer">
                                    {submitting ? 'Saving...' : editItem ? 'Save Changes' : 'Add Pastry'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}

function FormField({ label, name, type = 'text', value, onChange, required, error, ...rest }) {
    return (
        <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">{label}</label>
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                {...rest}
            />
            {error && <p className="text-xs text-red-500 mt-1">{error[0]}</p>}
        </div>
    );
}
