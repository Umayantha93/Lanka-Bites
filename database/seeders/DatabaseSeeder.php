<?php

namespace Database\Seeders;

use App\Models\Pastry;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        // Create admin user
        User::factory()->create([
            'name'     => 'Admin',
            'email'    => 'admin@lankabites.co.uk',
            'password' => Hash::make('admin1234'),
        ]);

        // Seed sample Sri Lankan pastries
        $pastries = [
            ['name' => 'Mutton Roll',       'price' => 2.50, 'description' => 'Crispy fried roll filled with spiced minced mutton.',       'ingredients' => 'Minced mutton, breadcrumbs, egg, onion, green chilli, curry leaves, spices'],
            ['name' => 'Egg Roll',          'price' => 2.00, 'description' => 'Golden roll packed with a perfectly seasoned boiled egg.',   'ingredients' => 'Egg, breadcrumbs, onion, green chilli, pepper, salt'],
            ['name' => 'Chicken Bun',       'price' => 2.20, 'description' => 'Soft bun filled with savoury devilled chicken.',             'ingredients' => 'Chicken, onion, tomato, capsicum, chilli, soy sauce, flour, yeast'],
            ['name' => 'Cheese Roll',       'price' => 2.00, 'description' => 'Crispy roll oozing with melted cheese and mild spices.',     'ingredients' => 'Cheddar cheese, leek, green chilli, pepper, breadcrumbs'],
            ['name' => 'Fish Roll',         'price' => 2.30, 'description' => 'Seasoned tuna wrapped in a crispy golden roll.',             'ingredients' => 'Canned tuna, potato, onion, green chilli, dill, breadcrumbs'],
            ['name' => 'Vegetable Cutlet',  'price' => 1.80, 'description' => 'Deep-fried patty loaded with mixed vegetables and spices.',  'ingredients' => 'Potato, carrot, leek, green beans, onion, egg, breadcrumbs, spices'],
            ['name' => 'Pol Paan',          'price' => 1.50, 'description' => 'Coconut-filled bread roll baked to golden perfection.',     'ingredients' => 'Fresh coconut, sugar, flour, yeast, butter, salt'],
            ['name' => 'Kiri Paan',         'price' => 1.50, 'description' => 'Soft milk bread with a slightly sweet, fluffy texture.',    'ingredients' => 'Milk, flour, yeast, sugar, butter, egg'],
            ['name' => 'Chicken Patty',     'price' => 2.50, 'description' => 'Flaky pastry filled with spiced minced chicken.',           'ingredients' => 'Chicken mince, potato, onion, curry powder, pastry shell'],
            ['name' => 'Sausage Bun',       'price' => 2.00, 'description' => 'Soft bun wrapped around a juicy pork or chicken sausage.',  'ingredients' => 'Sausage, flour, yeast, egg, butter'],
            ['name' => 'Seeni Sambol Bun',  'price' => 1.80, 'description' => 'Bun stuffed with tangy and sweet caramelised onion sambol.','ingredients' => 'Caramelised onion, Maldive fish, chilli, flour, yeast'],
            ['name' => 'Short Eats Platter','price' => 8.00, 'description' => 'A mixed platter of 4 assorted Sri Lankan short eats.',      'ingredients' => 'Assorted — includes mutton roll, egg roll, cutlet and bun'],
        ];

        foreach ($pastries as $p) {
            Pastry::create([
                'name'         => $p['name'],
                'description'  => $p['description'],
                'ingredients'  => $p['ingredients'],
                'price'        => $p['price'],
                'is_available' => true,
            ]);
        }
    }
}
