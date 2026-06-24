<?php
/**
 * SISTEMA ADMINISTRATIVO DE VEHÍCULOS (S.A.V.)
 * PROTOTIPO DE INTERFAZ GRÁFICA - ENTREGABLE PRINCIPAL
 * 
 * Desarrollado con:
 * - HTML5 Semántico
 * - CSS3 Moderno (Neo-Brutalismo Minimalista)
 * - PHP 8 para renderizado estructurado
 * 
 * * Sin dependencias de base de datos MySQL (completamente enfocado en UI/UX y maquetación)
 */

// 1. SIMULACIÓN DE DATOS DEL INVENTARIO (MOCK DATA)
// Estructurado para simular un conjunto de registros de base de datos.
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

// 2. LOGICA DE CONTROL DE ESTADÍSTICAS RÁPIDAS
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
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>S.A.V. - Sistema Administrativo de Vehículos</title>
    
    <!-- Meta etiquetas de SEO y accesibilidad -->
    <meta name="description" content="Prototipo interactivo de panel administrativo para control de inventario de vehículos con estética Neo-Brutalista Retro-Moderna.">
    <meta name="author" content="Antigravity UI/UX Team">
    
    <!-- Enlace al archivo de diseño personalizado -->
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <!-- 1. MODELO DE NAVEGACIÓN: TOPBAR RÍGIDA -->
    <header class="topbar" id="main-header">
        <div class="logo">
            <div class="logo-icon">V</div>
            <span>S.A.V. Corporativo</span>
        </div>
        <nav aria-label="Navegación principal">
            <ul class="nav-links">
                <li><a href="../index.html" class="nav-link" id="nav-hub">Inicio</a></li>
                <li><a href="inventario.php" class="nav-link active" id="nav-inv">Inventario</a></li>
                <li><a href="servicios.html" class="nav-link" id="nav-serv">Servicios</a></li>
                <li><a href="clientes.html" class="nav-link" id="nav-clie">Clientes</a></li>
                <li><a href="reportes.html" class="nav-link" id="nav-rep">Reportes</a></li>
                <li><a href="catalogo.html" class="nav-link" id="nav-cat">Catálogo</a></li>
            </ul>
        </nav>
    </header>

    <!-- CONTENIDO PRINCIPAL DE LA PÁGINA -->
    <main>
        
        <!-- ENCABEZADO DE DASHBOARD E INFORMACIÓN CORPORATIVA -->
        <section class="dashboard-header" id="dashboard-summary">
            <div class="dashboard-title">
                <h1>Control de Inventario</h1>
                <p>Monitoreo en tiempo real de unidades de la agencia</p>
            </div>
            
            <!-- Botones mecánicos de control general -->
            <div class="dashboard-actions">
                <button type="button" class="btn btn-secondary" id="btn-print-report" onclick="window.print();">
                    <!-- Icono SVG simple de impresora -->
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square" stroke-linejoin="miter"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
                    Imprimir Reporte
                </button>
                <button type="button" class="btn btn-primary" id="btn-add-vehicle" data-admin-only onclick="alert('Funcionalidad de agregar unidad (Solo Prototipo)');">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square" stroke-linejoin="miter"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                    Ingresar Unidad
                </button>
            </div>

            <!-- CONTENEDOR DE ESTADÍSTICAS RÁPIDAS (Widgets Neo-Brutalistas) -->
            <div class="stats-container" id="quick-stats">
                <div class="stat-card" id="stat-total-card">
                    <span class="stat-num"><?php echo $total_vehiculos; ?></span>
                    <span class="stat-label">Total Vehículos</span>
                </div>
                <div class="stat-card stat-available" id="stat-avail-card">
                    <span class="stat-num"><?php echo $disponibles; ?></span>
                    <span class="stat-label">Disponibles</span>
                </div>
                <div class="stat-card stat-maintenance" id="stat-maint-card">
                    <span class="stat-num"><?php echo $mantenimiento; ?></span>
                    <span class="stat-label">En Taller / Mantenimiento</span>
                </div>
                <div class="stat-card" id="stat-res-card" style="border-color: var(--border-color); background-color: var(--accent-yellow);">
                    <span class="stat-num"><?php echo $reservados; ?></span>
                    <span class="stat-label">Reservados</span>
                </div>
            </div>
        </section>

        <!-- FILTROS INTERACTIVOS DEL INVENTARIO -->
        <section class="filters-bar" id="filters-section">
            <div class="filter-group">
                <span class="filter-label">Estado de Unidad</span>
                <select class="filter-select" id="status-filter" aria-label="Filtrar por estado del vehículo">
                    <option value="all">Ver Todos</option>
                    <option value="available">Disponible</option>
                    <option value="maintenance">En Taller</option>
                    <option value="reserved">Reservado</option>
                </select>
            </div>
            
            <div class="filter-group">
                <span class="filter-label">Ordenar Por</span>
                <select class="filter-select" id="sort-filter" aria-label="Ordenar vehículos">
                    <option value="default">Por Defecto</option>
                    <option value="low-price">Menor Precio</option>
                    <option value="high-price">Mayor Precio</option>
                </select>
            </div>
            
            <div style="font-family: var(--font-mono); font-size: 0.8rem; font-weight: 700; margin-left: auto;">
                S.A.V. PROTO V1.0 // VISTA ACTIVA: <span id="active-view-label">INVENTARIO COMPLETO</span>
            </div>
        </section>

        <!-- 2. FORMATO INDIVIDUAL DE PANTALLA: CUADRÍCULA DE VEHÍCULOS (CSS GRID) -->
        <section class="vehicle-grid" id="inventory-grid" aria-label="Cuadrícula de vehículos en inventario">
            <?php foreach ($vehiculos as $v): ?>
                <!-- Tarjeta de vehículo individual con data-attributes para interactividad con JS -->
                <article class="vehicle-card" data-status="<?php echo $v['estado']; ?>" data-price="<?php echo floatval(str_replace(['$', ','], '', $v['precio'])); ?>" id="card-<?php echo $v['id']; ?>">
                    
                    <!-- Imagen de la unidad -->
                    <div class="vehicle-img-wrapper">
                        <!-- Badge Neo-Brutalista -->
                        <div class="vehicle-badge badge-<?php echo $v['estado']; ?>">
                            <span><?php echo $v['estado_txt']; ?></span>
                            <!-- En impresión se genera un pseudo-elemento que extrae el estado del badge -->
                        </div>
                        
                        <img src="<?php echo $v['imagen']; ?>" alt="Imagen de <?php echo $v['marca'] . ' ' . $v['modelo']; ?>" class="vehicle-img" loading="lazy">
                        
                        <!-- Precio Flotante -->
                        <div class="vehicle-price"><?php echo $v['precio']; ?></div>
                    </div>

                    <!-- Contenido Informativo -->
                    <div class="vehicle-content">
                        <div class="vehicle-header">
                            <span class="vehicle-brand"><?php echo $v['marca']; ?></span>
                            <h2 class="vehicle-model"><?php echo $v['modelo']; ?></h2>
                        </div>

                        <!-- Ficha de Especificaciones Técnicas (Estilo Retro Reporte) -->
                        <ul class="vehicle-specs">
                            <li class="spec-item">
                                <span class="spec-label">Año</span>
                                <span class="spec-value"><?php echo $v['anio']; ?></span>
                            </li>
                            <li class="spec-item">
                                <span class="spec-label">Motor</span>
                                <span class="spec-value"><?php echo $v['motor']; ?></span>
                            </li>
                            <li class="spec-item">
                                <span class="spec-label">Transmisión</span>
                                <span class="spec-value"><?php echo $v['transmision']; ?></span>
                            </li>
                            <li class="spec-item">
                                <span class="spec-label">Kilometraje</span>
                                <span class="spec-value"><?php echo $v['kilometraje']; ?></span>
                            </li>
                        </ul>

                        <!-- Acciones en Tarjeta (Botones de Teclado Mecánico) -->
                        <div class="vehicle-actions">
                            <button type="button" class="btn btn-sm" onclick="alert('Detalle de <?php echo $v['marca'] . ' ' . $v['modelo']; ?> (ID: <?php echo $v['id']; ?>)');">
                                Ver detalles
                            </button>
                            <button type="button" class="btn btn-sm btn-primary" data-admin-only onclick="alert('Editar especificaciones de <?php echo $v['marca'] . ' ' . $v['modelo']; ?>');">
                                Editar
                            </button>
                        </div>
                    </div>
                </article>
            <?php endforeach; ?>
        </section>

    </main>

    <!-- FOOTER RÍGIDO BRUTALISTA -->
    <footer id="main-footer">
        <div class="footer-content">
            <div class="footer-brand">Sistema Administrativo de Vehículos</div>
            <div class="footer-text">PROTO_V1.0 - CONEXIÓN CON BD: DESACTIVADA (DEMO FRONTEND)</div>
            <div class="footer-text" style="margin-top: 10px;">Diseñado bajo lineamientos Neo-Brutalisas Minimalistas para eficiencia corporativa y fácil portabilidad.</div>
        </div>
    </footer>

    <!-- INTERACTIVIDAD COMPLEMENTARIA (VANILLA JAVASCRIPT) -->
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            const statusFilter = document.getElementById('status-filter');
            const sortFilter = document.getElementById('sort-filter');
            const activeViewLabel = document.getElementById('active-view-label');
            const inventoryGrid = document.getElementById('inventory-grid');
            const originalCards = Array.from(inventoryGrid.children);

            // Filtro por Estado (Disponible, En Taller, Reservado)
            function applyFilters() {
                const statusValue = statusFilter.value;
                const sortValue = sortFilter.value;

                // Actualizar Etiqueta del Sistema
                if (statusValue === 'all') {
                    activeViewLabel.textContent = 'INVENTARIO COMPLETO';
                } else if (statusValue === 'available') {
                    activeViewLabel.textContent = 'UNIDADES DISPONIBLES';
                } else if (statusValue === 'maintenance') {
                    activeViewLabel.textContent = 'UNIDADES EN MANTENIMIENTO';
                } else if (statusValue === 'reserved') {
                    activeViewLabel.textContent = 'UNIDADES APARTADAS / RESERVADAS';
                }

                // Filtrar elementos de la cuadrícula
                let filteredCards = originalCards.filter(card => {
                    if (statusValue === 'all') return true;
                    return card.getAttribute('data-status') === statusValue;
                });

                // Ordenar elementos si corresponde
                if (sortValue === 'low-price') {
                    filteredCards.sort((a, b) => {
                        return parseFloat(a.getAttribute('data-price')) - parseFloat(b.getAttribute('data-price'));
                    });
                } else if (sortValue === 'high-price') {
                    filteredCards.sort((a, b) => {
                        return parseFloat(b.getAttribute('data-price')) - parseFloat(a.getAttribute('data-price'));
                    });
                }

                // Volver a renderizar en la cuadrícula de forma limpia
                inventoryGrid.innerHTML = '';
                if (filteredCards.length === 0) {
                    // Estado vacío Neo-Brutalista
                    const emptyState = document.createElement('div');
                    emptyState.style.gridColumn = '1 / -1';
                    emptyState.style.padding = '3rem';
                    emptyState.style.textAlign = 'center';
                    emptyState.style.border = 'var(--border-thick)';
                    emptyState.style.backgroundColor = 'var(--card-bg)';
                    emptyState.style.boxShadow = 'var(--shadow-medium)';
                    emptyState.innerHTML = `
                        <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">[!] Sin Coincidencias</h3>
                        <p style="font-family: var(--font-mono); font-size: 0.9rem;">No se encontraron unidades registradas bajo esta categoría.</p>
                    `;
                    inventoryGrid.appendChild(emptyState);
                } else {
                    filteredCards.forEach(card => inventoryGrid.appendChild(card));
                }
            }

            statusFilter.addEventListener('change', applyFilters);
            sortFilter.addEventListener('change', applyFilters);

            // Simulación de navegación (Activa los links del topbar)
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    if(link.id !== 'nav-inv') {
                        alert(`Módulo "${link.textContent}" es parte de las futuras expansiones del prototipo.`);
                        return;
                    }
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                });
            });
        });
    </script>
    <script src="../Controlador/auth.js" defer></script>
</body>
</html>


