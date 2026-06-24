<?php
$vehiculos = [
    [
        'id' => 'v-001',
        'marca' => 'Tesla',
        'modelo' => 'Model S Plaid',
        'precio' => '$89,990',
        'imagen' => '../img/vehiculo_sedan.png',
        'estado' => 'available',
        'estado_txt' => 'Disponible',
        'anio' => '2024',
        'motor' => 'Tri-Motor Eléctrico (1020 hp)',
        'transmision' => 'Automática (1-speed)',
        'kilometraje' => '1,200 KM',
    ],
    [
        'id' => 'v-002',
        'marca' => 'Ford',
        'modelo' => 'F-150 Raptor R',
        'precio' => '$109,250',
        'imagen' => '../img/vehiculo_pickup.png',
        'estado' => 'reserved',
        'estado_txt' => 'Reservado',
        'anio' => '2023',
        'motor' => '5.2L Supercharged V8 (700 hp)',
        'transmision' => 'Automática (10-speed)',
        'kilometraje' => '8,500 KM',
    ],
    [
        'id' => 'v-003',
        'marca' => 'Porsche',
        'modelo' => '911 Carrera S',
        'precio' => '$131,300',
        'imagen' => '../img/vehiculo_deportivo.png',
        'estado' => 'maintenance',
        'estado_txt' => 'En Taller',
        'anio' => '2022',
        'motor' => '3.0L Twin-Turbo Flat-6 (443 hp)',
        'transmision' => 'Manual (7-speed)',
        'kilometraje' => '14,300 KM',
    ],
    [
        'id' => 'v-004',
        'marca' => 'Hyundai',
        'modelo' => 'Ioniq 6 Limited',
        'precio' => '$52,600',
        'imagen' => '../img/vehiculo_sedan.png',
        'estado' => 'available',
        'estado_txt' => 'Disponible',
        'anio' => '2024',
        'motor' => 'Single Motor Eléctrico (225 hp)',
        'transmision' => 'Automática (1-speed)',
        'kilometraje' => '350 KM',
    ],
    [
        'id' => 'v-005',
        'marca' => 'Toyota',
        'modelo' => 'Tundra TRD Pro',
        'precio' => '$72,100',
        'imagen' => '../img/vehiculo_pickup.png',
        'estado' => 'available',
        'estado_txt' => 'Disponible',
        'anio' => '2023',
        'motor' => '3.4L Twin-Turbo V6 Hybrid (437 hp)',
        'transmision' => 'Automática (10-speed)',
        'kilometraje' => '21,400 KM',
    ],
    [
        'id' => 'v-006',
        'marca' => 'Chevrolet',
        'modelo' => 'Corvette Stingray',
        'precio' => '$68,300',
        'imagen' => '../img/vehiculo_deportivo.png',
        'estado' => 'maintenance',
        'estado_txt' => 'En Taller',
        'anio' => '2021',
        'motor' => '6.2L V8 DI (495 hp)',
        'transmision' => 'Aut. 8-velocidades (DCT)',
        'kilometraje' => '32,100 KM',
    ],
];

$total_vehiculos = count($vehiculos);
$disponibles = 0;
$mantenimiento = 0;
$reservados = 0;

foreach ($vehiculos as $v) {
    if ($v['estado'] === 'available') {
        $disponibles++;
    } elseif ($v['estado'] === 'maintenance') {
        $mantenimiento++;
    } elseif ($v['estado'] === 'reserved') {
        $reservados++;
    }
}