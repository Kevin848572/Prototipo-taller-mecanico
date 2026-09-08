-- ==============================================================================
-- SISTEMA ADMINISTRATIVO DE VEHÍCULOS (S.A.V.) - TALLER MECÁNICO
-- ESQUEMA COMPLETO PARA POSTGREST + POSTGRESQL 16
-- ==============================================================================

-- 1. CONFIGURACIÓN DE ROLES PARA POSTGREST
-- PostgREST utiliza el rol 'authenticator' para recibir peticiones y cambia
-- al rol 'anon' para peticiones públicas o a roles autenticados según el JWT.

DO $$
BEGIN
    IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'anon') THEN
        CREATE ROLE anon NOLOGIN;
    END IF;
    IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'authenticator') THEN
        CREATE ROLE authenticator NOINHERIT LOGIN PASSWORD 'sav_secret_pass_2026';
    END IF;
    GRANT anon TO authenticator;
END
$$;

-- Otorgar permisos sobre el esquema público
GRANT USAGE ON SCHEMA public TO anon, authenticator;

-- 2. TABLA: VEHICULOS
CREATE TABLE IF NOT EXISTS public.vehiculos (
    id VARCHAR(50) PRIMARY KEY,
    marca VARCHAR(100) NOT NULL,
    modelo VARCHAR(100) NOT NULL,
    precio VARCHAR(50) NOT NULL,
    imagen VARCHAR(255) NOT NULL DEFAULT 'assets/img/vehiculo_sedan.png',
    estado VARCHAR(50) NOT NULL DEFAULT 'available', -- 'available', 'maintenance', 'reserved'
    estado_txt VARCHAR(50) NOT NULL DEFAULT 'Disponible',
    anio VARCHAR(10) NOT NULL,
    motor VARCHAR(150) NOT NULL,
    transmision VARCHAR(100) NOT NULL,
    kilometraje VARCHAR(50) NOT NULL,
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. TABLA: REPUESTOS
CREATE TABLE IF NOT EXISTS public.repuestos (
    codigo VARCHAR(50) PRIMARY KEY,
    descripcion VARCHAR(255) NOT NULL,
    marca VARCHAR(100) NOT NULL,
    origen VARCHAR(100) NOT NULL,
    categoria VARCHAR(100) NOT NULL,
    precio NUMERIC(10,2) NOT NULL,
    disponibilidad VARCHAR(50) NOT NULL DEFAULT 'available', -- 'available', 'low-stock', 'out-of-stock'
    disponibilidad_txt VARCHAR(50) NOT NULL DEFAULT 'Disponible',
    imagen VARCHAR(50) NOT NULL DEFAULT 'GEN-1',
    stock INT NOT NULL DEFAULT 10,
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. TABLA: CLIENTES
CREATE TABLE IF NOT EXISTS public.clientes (
    id VARCHAR(50) PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    telefono VARCHAR(50) NOT NULL,
    email VARCHAR(150),
    vehiculo_asociado VARCHAR(150) NOT NULL,
    vehiculo_id VARCHAR(50) REFERENCES public.vehiculos(id) ON DELETE SET NULL,
    visitas_taller INT NOT NULL DEFAULT 0,
    estado VARCHAR(50) NOT NULL DEFAULT 'activo', -- 'activo', 'inactivo'
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. TABLA: SERVICIOS / ÓRDENES DE TALLER
CREATE TABLE IF NOT EXISTS public.servicios_ordenes (
    id VARCHAR(50) PRIMARY KEY,
    vehiculo VARCHAR(150) NOT NULL,
    cliente_nombre VARCHAR(150) NOT NULL,
    falla_diagnostico TEXT NOT NULL,
    tecnico VARCHAR(100) NOT NULL,
    columna_estado VARCHAR(50) NOT NULL DEFAULT 'diagnostico', -- 'diagnostico', 'repuestos', 'reparacion', 'listo'
    fecha VARCHAR(50) NOT NULL,
    costo_estimado NUMERIC(10,2) DEFAULT 0.00,
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. TABLA: USUARIOS (CONTROL DE ACCESO ADMIN/OPERADOR)
CREATE TABLE IF NOT EXISTS public.usuarios (
    id SERIAL PRIMARY KEY,
    usuario VARCHAR(50) UNIQUE NOT NULL,
    nombre_completo VARCHAR(100) NOT NULL,
    rol VARCHAR(50) NOT NULL DEFAULT 'admin',
    activo BOOLEAN NOT NULL DEFAULT TRUE
);

-- 7. PERMISOS COMPLETOS PARA POSTGREST (ROL ANON Y AUTHENTICATOR)
GRANT ALL ON TABLE public.vehiculos TO anon, authenticator;
GRANT ALL ON TABLE public.repuestos TO anon, authenticator;
GRANT ALL ON TABLE public.clientes TO anon, authenticator;
GRANT ALL ON TABLE public.servicios_ordenes TO anon, authenticator;
GRANT ALL ON TABLE public.usuarios TO anon, authenticator;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticator;

-- 8. DATOS SEMILLA (SEEDS) EXACTOS DEL PROTOTIPO S.A.V.

-- Vehículos
INSERT INTO public.vehiculos (id, marca, modelo, precio, imagen, estado, estado_txt, anio, motor, transmision, kilometraje)
VALUES
('v-001', 'Tesla', 'Model S Plaid', '$89,990', 'img/vehiculo_sedan.png', 'available', 'Disponible', '2024', 'Tri-Motor Eléctrico (1020 hp)', 'Automática (1-speed)', '1,200 KM'),
('v-002', 'Ford', 'F-150 Raptor R', '$109,250', 'img/vehiculo_pickup.png', 'reserved', 'Reservado', '2023', '5.2L Supercharged V8 (700 hp)', 'Automática (10-speed)', '8,500 KM'),
('v-003', 'Porsche', '911 Carrera S', '$131,300', 'img/vehiculo_deportivo.png', 'maintenance', 'En Taller', '2022', '3.0L Twin-Turbo Flat-6 (443 hp)', 'Manual (7-speed)', '14,300 KM'),
('v-004', 'Hyundai', 'Ioniq 6 Limited', '$52,600', 'img/vehiculo_sedan.png', 'available', 'Disponible', '2024', 'Single Motor Eléctrico (225 hp)', 'Automática (1-speed)', '350 KM'),
('v-005', 'Toyota', 'Tundra TRD Pro', '$72,100', 'img/vehiculo_pickup.png', 'available', 'Disponible', '2023', '3.4L Twin-Turbo V6 Hybrid (437 hp)', 'Automática (10-speed)', '21,400 KM'),
('v-006', 'Chevrolet', 'Corvette Stingray', '$68,300', 'img/vehiculo_deportivo.png', 'maintenance', 'En Taller', '2021', '6.2L V8 DI (495 hp)', 'Aut. 8-velocidades (DCT)', '32,100 KM')
ON CONFLICT (id) DO NOTHING;

-- Repuestos
INSERT INTO public.repuestos (codigo, descripcion, marca, origen, categoria, precio, disponibilidad, disponibilidad_txt, imagen, stock)
VALUES
('REP-1002', 'Pastillas de Freno Cerámicas Delanteras', 'Brembo', 'Italia', 'Frenos', 120.00, 'available', 'Disponible', 'F-1', 18),
('REP-4091', 'Filtro de Aceite Sintético de Alto Flujo', 'Mobil 1', 'EUA', 'Motor', 18.50, 'available', 'Disponible', 'M-1', 45),
('REP-3301', 'Amortiguador de Suspensión Deportivo Delantero', 'Bilstein B6', 'Alemania', 'Suspensión y Dirección', 145.00, 'available', 'Disponible', 'S-1', 8),
('REP-8821', 'Bandeja de Cárter de Motor de Aluminio', 'OEM Toyota', 'Japón', 'Motor', 95.00, 'out-of-stock', 'Agotado', 'M-2', 0),
('REP-5590', 'Kit de Embrague Reforzado Completo', 'LUK', 'Alemania', 'Transmisión', 320.00, 'low-stock', 'Bajo Stock', 'T-1', 3),
('REP-6612', 'Radiador de Aluminio de Doble Núcleo', 'Mishimoto', 'EUA', 'Refrigeración', 280.00, 'available', 'Disponible', 'R-1', 12),
('REP-7704', 'Alternador de Alta Capacidad 140A', 'Bosch', 'Alemania', 'Sistema eléctrico', 185.00, 'available', 'Disponible', 'E-1', 6),
('REP-9002', 'Guardabarros Delantero Izquierdo', 'OEM Ford', 'EUA', 'Carrocería', 110.00, 'low-stock', 'Bajo Stock', 'C-1', 2)
ON CONFLICT (codigo) DO NOTHING;

-- Clientes
INSERT INTO public.clientes (id, nombre, telefono, email, vehiculo_asociado, vehiculo_id, visitas_taller, estado)
VALUES
('CLI-9821', 'Carlos Gómez', '+502 5521 8890', 'carlos.gomez@empresa.com', 'Tesla Model S Plaid [v-001]', 'v-001', 2, 'activo'),
('CLI-1049', 'María Rodríguez', '+502 4432 9901', 'm.rodriguez@gmail.com', 'Ford F-150 Raptor R [v-002]', 'v-002', 1, 'activo'),
('CLI-3382', 'Juan Pérez', '+502 5590 1234', 'jperez_autos@outlook.com', 'Porsche 911 Carrera S [v-003]', 'v-003', 5, 'activo'),
('CLI-4921', 'Ana López', '+502 3389 4432', 'ana.lopez@corporativo.gt', 'Hyundai Ioniq 6 [v-004]', 'v-004', 0, 'inactivo'),
('CLI-5510', 'Roberto Méndez', '+502 5012 3344', 'rmendez@logistica.com', 'Toyota Tundra TRD Pro [v-005]', 'v-005', 3, 'activo')
ON CONFLICT (id) DO NOTHING;

-- Órdenes de Servicio
INSERT INTO public.servicios_ordenes (id, vehiculo, cliente_nombre, falla_diagnostico, tecnico, columna_estado, fecha, costo_estimado)
VALUES
('ORD-2026-089', 'Corvette Stingray', 'Luis Torres (Flotilla)', 'Escaneo general por pérdida de potencia en revoluciones bajas. Código de error OBD2 apunta a inyectores de combustible.', 'Mec. Luis Torres', 'diagnostico', '24/06', 150.00),
('ORD-2026-085', 'F-150 Raptor R', 'María Rodríguez', 'Reemplazo de amortiguadores traseros FOX y bujes de horquilla. Solicitud enviada a almacén, repuestos en espera.', 'Mec. Carlos Ruiz', 'repuestos', '22/06', 420.00),
('ORD-2026-087', '911 Carrera S', 'Juan Pérez', 'Cambio de pastillas y discos de freno cerámicos delanteros. Realizando purga manual del sistema hidráulico ABS.', 'Mec. Luis Torres', 'reparacion', '23/06', 380.00),
('ORD-2026-081', 'Tesla Model S Plaid', 'Carlos Gómez', 'Inspección de suspensión neumática y rotación de neumáticos. Pruebas de alineación láser finalizadas con éxito.', 'Mec. Ana Morales', 'listo', '21/06', 95.00)
ON CONFLICT (id) DO NOTHING;

-- Usuario inicial
INSERT INTO public.usuarios (usuario, nombre_completo, rol, activo)
VALUES ('admin', 'Administrador S.A.V.', 'admin', true)
ON CONFLICT (usuario) DO NOTHING;
