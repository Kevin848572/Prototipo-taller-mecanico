<?php
$repuestos = [
    [
        'codigo' => 'REP-1002',
        'descripcion' => 'Pastillas de Freno Cerámicas Delanteras',
        'marca' => 'Brembo',
        'origen' => 'Italia',
        'categoria' => 'Frenos',
        'precio' => 120.00,
        'disponibilidad' => 'available',
        'disponibilidad_txt' => 'Disponible',
        'imagen' => 'F-1'
    ],
    [
        'codigo' => 'REP-4091',
        'descripcion' => 'Filtro de Aceite Sintético de Alto Flujo',
        'marca' => 'Mobil 1',
        'origen' => 'EUA',
        'categoria' => 'Motor',
        'precio' => 18.50,
        'disponibilidad' => 'available',
        'disponibilidad_txt' => 'Disponible',
        'imagen' => 'M-1'
    ],
    [
        'codigo' => 'REP-3301',
        'descripcion' => 'Amortiguador de Suspensión Deportivo Delantero',
        'marca' => 'Bilstein B6',
        'origen' => 'Alemania',
        'categoria' => 'Suspensión y Dirección',
        'precio' => 145.00,
        'disponibilidad' => 'available',
        'disponibilidad_txt' => 'Disponible',
        'imagen' => 'S-1'
    ],
    [
        'codigo' => 'REP-8821',
        'descripcion' => 'Bandeja de Cárter de Motor de Aluminio',
        'marca' => 'OEM Toyota',
        'origen' => 'Japón',
        'categoria' => 'Motor',
        'precio' => 95.00,
        'disponibilidad' => 'out-of-stock',
        'disponibilidad_txt' => 'Agotado',
        'imagen' => 'M-2'
    ],
    [
        'codigo' => 'REP-5590',
        'descripcion' => 'Kit de Embrague Reforzado Completo',
        'marca' => 'LUK',
        'origen' => 'Alemania',
        'categoria' => 'Transmisión',
        'precio' => 320.00,
        'disponibilidad' => 'low-stock',
        'disponibilidad_txt' => 'Bajo Stock',
        'imagen' => 'T-1'
    ],
    [
        'codigo' => 'REP-6612',
        'descripcion' => 'Radiador de Aluminio de Doble Núcleo',
        'marca' => 'Mishimoto',
        'origen' => 'EUA',
        'categoria' => 'Refrigeración',
        'precio' => 280.00,
        'disponibilidad' => 'available',
        'disponibilidad_txt' => 'Disponible',
        'imagen' => 'R-1'
    ],
    [
        'codigo' => 'REP-7704',
        'descripcion' => 'Alternador de Alta Capacidad 140A',
        'marca' => 'Bosch',
        'origen' => 'Alemania',
        'categoria' => 'Sistema eléctrico',
        'precio' => 185.00,
        'disponibilidad' => 'available',
        'disponibilidad_txt' => 'Disponible',
        'imagen' => 'E-1'
    ],
    [
        'codigo' => 'REP-9002',
        'descripcion' => 'Guardabarros Delantero Izquierdo',
        'marca' => 'OEM Ford',
        'origen' => 'EUA',
        'categoria' => 'Carrocería',
        'precio' => 110.00,
        'disponibilidad' => 'low-stock',
        'disponibilidad_txt' => 'Bajo Stock',
        'imagen' => 'C-1'
    ]
];

$total = count($repuestos);
$stats = [
    'available' => count(array_filter($repuestos, fn($r) => $r['disponibilidad'] === 'available')),
    'low-stock' => count(array_filter($repuestos, fn($r) => $r['disponibilidad'] === 'low-stock')),
    'out-of-stock' => count(array_filter($repuestos, fn($r) => $r['disponibilidad'] === 'out-of-stock')),
];

$categorias = ['Motor', 'Transmisión', 'Suspensión y Dirección', 'Frenos', 'Sistema eléctrico', 'Refrigeración', 'Carrocería'];
$cat_counts = [];
foreach ($categorias as $cat) {
    $cat_counts[$cat] = count(array_filter($repuestos, fn($r) => $r['categoria'] === $cat));
}

function format_precio($amount) {
    return '$' . number_format($amount, 2);
}