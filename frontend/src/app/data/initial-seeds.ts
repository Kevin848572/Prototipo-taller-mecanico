import { Vehiculo, Repuesto, Cliente, ServicioOrden } from '../models/workshop.models';

export const INITIAL_VEHICULOS: Vehiculo[] = [
  {
    id: 'v-001',
    marca: 'Tesla',
    modelo: 'Model S Plaid',
    precio: '$89,990',
    imagen: 'img/vehiculo_sedan.png',
    estado: 'available',
    estado_txt: 'Disponible',
    anio: '2024',
    motor: 'Tri-Motor Eléctrico (1020 hp)',
    transmision: 'Automática (1-speed)',
    kilometraje: '1,200 KM'
  },
  {
    id: 'v-002',
    marca: 'Ford',
    modelo: 'F-150 Raptor R',
    precio: '$109,250',
    imagen: 'img/vehiculo_pickup.png',
    estado: 'reserved',
    estado_txt: 'Reservado',
    anio: '2023',
    motor: '5.2L Supercharged V8 (700 hp)',
    transmision: 'Automática (10-speed)',
    kilometraje: '8,500 KM'
  },
  {
    id: 'v-003',
    marca: 'Porsche',
    modelo: '911 Carrera S',
    precio: '$131,300',
    imagen: 'img/vehiculo_deportivo.png',
    estado: 'maintenance',
    estado_txt: 'En Taller',
    anio: '2022',
    motor: '3.0L Twin-Turbo Flat-6 (443 hp)',
    transmision: 'Manual (7-speed)',
    kilometraje: '14,300 KM'
  },
  {
    id: 'v-004',
    marca: 'Hyundai',
    modelo: 'Ioniq 6 Limited',
    precio: '$52,600',
    imagen: 'img/vehiculo_sedan.png',
    estado: 'available',
    estado_txt: 'Disponible',
    anio: '2024',
    motor: 'Single Motor Eléctrico (225 hp)',
    transmision: 'Automática (1-speed)',
    kilometraje: '350 KM'
  },
  {
    id: 'v-005',
    marca: 'Toyota',
    modelo: 'Tundra TRD Pro',
    precio: '$72,100',
    imagen: 'img/vehiculo_pickup.png',
    estado: 'available',
    estado_txt: 'Disponible',
    anio: '2023',
    motor: '3.4L Twin-Turbo V6 Hybrid (437 hp)',
    transmision: 'Automática (10-speed)',
    kilometraje: '21,400 KM'
  },
  {
    id: 'v-006',
    marca: 'Chevrolet',
    modelo: 'Corvette Stingray',
    precio: '$68,300',
    imagen: 'img/vehiculo_deportivo.png',
    estado: 'maintenance',
    estado_txt: 'En Taller',
    anio: '2021',
    motor: '6.2L V8 DI (495 hp)',
    transmision: 'Aut. 8-velocidades (DCT)',
    kilometraje: '32,100 KM'
  }
];

export const INITIAL_REPUESTOS: Repuesto[] = [
  {
    codigo: 'REP-1002',
    descripcion: 'Pastillas de Freno Cerámicas Delanteras',
    marca: 'Brembo',
    origen: 'Italia',
    categoria: 'Frenos',
    precio: 120.00,
    disponibilidad: 'available',
    disponibilidad_txt: 'Disponible',
    imagen: 'F-1',
    stock: 18
  },
  {
    codigo: 'REP-4091',
    descripcion: 'Filtro de Aceite Sintético de Alto Flujo',
    marca: 'Mobil 1',
    origen: 'EUA',
    categoria: 'Motor',
    precio: 18.50,
    disponibilidad: 'available',
    disponibilidad_txt: 'Disponible',
    imagen: 'M-1',
    stock: 45
  },
  {
    codigo: 'REP-3301',
    descripcion: 'Amortiguador de Suspensión Deportivo Delantero',
    marca: 'Bilstein B6',
    origen: 'Alemania',
    categoria: 'Suspensión y Dirección',
    precio: 145.00,
    disponibilidad: 'available',
    disponibilidad_txt: 'Disponible',
    imagen: 'S-1',
    stock: 8
  },
  {
    codigo: 'REP-8821',
    descripcion: 'Bandeja de Cárter de Motor de Aluminio',
    marca: 'OEM Toyota',
    origen: 'Japón',
    categoria: 'Motor',
    precio: 95.00,
    disponibilidad: 'out-of-stock',
    disponibilidad_txt: 'Agotado',
    imagen: 'M-2',
    stock: 0
  },
  {
    codigo: 'REP-5590',
    descripcion: 'Kit de Embrague Reforzado Completo',
    marca: 'LUK',
    origen: 'Alemania',
    categoria: 'Transmisión',
    precio: 320.00,
    disponibilidad: 'low-stock',
    disponibilidad_txt: 'Bajo Stock',
    imagen: 'T-1',
    stock: 3
  },
  {
    codigo: 'REP-6612',
    descripcion: 'Radiador de Aluminio de Doble Núcleo',
    marca: 'Mishimoto',
    origen: 'EUA',
    categoria: 'Refrigeración',
    precio: 280.00,
    disponibilidad: 'available',
    disponibilidad_txt: 'Disponible',
    imagen: 'R-1',
    stock: 12
  },
  {
    codigo: 'REP-7704',
    descripcion: 'Alternador de Alta Capacidad 140A',
    marca: 'Bosch',
    origen: 'Alemania',
    categoria: 'Sistema eléctrico',
    precio: 185.00,
    disponibilidad: 'available',
    disponibilidad_txt: 'Disponible',
    imagen: 'E-1',
    stock: 6
  },
  {
    codigo: 'REP-9002',
    descripcion: 'Guardabarros Delantero Izquierdo',
    marca: 'OEM Ford',
    origen: 'EUA',
    categoria: 'Carrocería',
    precio: 110.00,
    disponibilidad: 'low-stock',
    disponibilidad_txt: 'Bajo Stock',
    imagen: 'C-1',
    stock: 2
  }
];

export const INITIAL_CLIENTES: Cliente[] = [
  {
    id: 'CLI-9821',
    nombre: 'Carlos Gómez',
    telefono: '+502 5521 8890',
    email: 'carlos.gomez@empresa.com',
    vehiculo_asociado: 'Tesla Model S Plaid [v-001]',
    vehiculo_id: 'v-001',
    visitas_taller: 2,
    estado: 'activo'
  },
  {
    id: 'CLI-1049',
    nombre: 'María Rodríguez',
    telefono: '+502 4432 9901',
    email: 'm.rodriguez@gmail.com',
    vehiculo_asociado: 'Ford F-150 Raptor R [v-002]',
    vehiculo_id: 'v-002',
    visitas_taller: 1,
    estado: 'activo'
  },
  {
    id: 'CLI-3382',
    nombre: 'Juan Pérez',
    telefono: '+502 5590 1234',
    email: 'jperez_autos@outlook.com',
    vehiculo_asociado: 'Porsche 911 Carrera S [v-003]',
    vehiculo_id: 'v-003',
    visitas_taller: 5,
    estado: 'activo'
  },
  {
    id: 'CLI-4921',
    nombre: 'Ana López',
    telefono: '+502 3389 4432',
    email: 'ana.lopez@corporativo.gt',
    vehiculo_asociado: 'Hyundai Ioniq 6 [v-004]',
    vehiculo_id: 'v-004',
    visitas_taller: 0,
    estado: 'inactivo'
  },
  {
    id: 'CLI-5510',
    nombre: 'Roberto Méndez',
    telefono: '+502 5012 3344',
    email: 'rmendez@logistica.com',
    vehiculo_asociado: 'Toyota Tundra TRD Pro [v-005]',
    vehiculo_id: 'v-005',
    visitas_taller: 3,
    estado: 'activo'
  }
];

export const INITIAL_SERVICIOS: ServicioOrden[] = [
  {
    id: 'ORD-2026-089',
    vehiculo: 'Corvette Stingray',
    cliente_nombre: 'Luis Torres (Flotilla)',
    falla_diagnostico: 'Escaneo general por pérdida de potencia en revoluciones bajas. Código de error OBD2 apunta a inyectores de combustible.',
    tecnico: 'Mec. Luis Torres',
    columna_estado: 'diagnostico',
    fecha: '24/06',
    costo_estimado: 150.00
  },
  {
    id: 'ORD-2026-085',
    vehiculo: 'F-150 Raptor R',
    cliente_nombre: 'María Rodríguez',
    falla_diagnostico: 'Reemplazo de amortiguadores traseros FOX y bujes de horquilla. Solicitud enviada a almacén, repuestos llegan en 24 horas.',
    tecnico: 'Mec. Carlos Ruiz',
    columna_estado: 'repuestos',
    fecha: '22/06',
    costo_estimado: 420.00
  },
  {
    id: 'ORD-2026-087',
    vehiculo: '911 Carrera S',
    cliente_nombre: 'Juan Pérez',
    falla_diagnostico: 'Cambio de pastillas y discos de freno cerámicos delanteros. Realizando purga manual del sistema hidráulico ABS.',
    tecnico: 'Mec. Luis Torres',
    columna_estado: 'reparacion',
    fecha: '23/06',
    costo_estimado: 380.00
  },
  {
    id: 'ORD-2026-081',
    vehiculo: 'Tesla Model S Plaid',
    cliente_nombre: 'Carlos Gómez',
    falla_diagnostico: 'Inspección de suspensión neumática y calibración de sensores de tracción en tren delantero. Pruebas dinámicas finalizadas.',
    tecnico: 'Mec. Ana Morales',
    columna_estado: 'listo',
    fecha: '21/06',
    costo_estimado: 95.00
  }
];
