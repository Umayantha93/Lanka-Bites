<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pastry;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PastryController extends Controller
{
    public function index()
    {
        return response()->json(Pastry::orderBy('name')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'description' => 'nullable|string',
            'ingredients' => 'nullable|string',
            'price'       => 'required|numeric|min:0',
            'is_available'=> 'boolean',
            'image'       => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('pastries', 'public');
        }

        $pastry = Pastry::create([
            'name'         => $validated['name'],
            'description'  => $validated['description'] ?? null,
            'ingredients'  => $validated['ingredients'] ?? null,
            'price'        => $validated['price'],
            'is_available' => $validated['is_available'] ?? true,
            'image_path'   => $imagePath,
        ]);

        return response()->json($pastry, 201);
    }

    public function update(Request $request, string $id)
    {
        $pastry = Pastry::findOrFail($id);

        $validated = $request->validate([
            'name'        => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'ingredients' => 'nullable|string',
            'price'       => 'sometimes|numeric|min:0',
            'is_available'=> 'boolean',
            'image'       => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        if ($request->hasFile('image')) {
            if ($pastry->image_path) {
                Storage::disk('public')->delete($pastry->image_path);
            }
            $validated['image_path'] = $request->file('image')->store('pastries', 'public');
        }

        unset($validated['image']);
        $pastry->update($validated);

        return response()->json($pastry);
    }

    public function destroy(string $id)
    {
        $pastry = Pastry::findOrFail($id);
        if ($pastry->image_path) {
            Storage::disk('public')->delete($pastry->image_path);
        }
        $pastry->delete();
        return response()->json(['message' => 'Deleted']);
    }
}
