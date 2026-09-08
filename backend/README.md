# 🚀 Backend PostgREST - S.A.V. Taller Mecánico

Este backend proporciona una API REST instantánea generada directamente a partir del esquema de base de datos PostgreSQL utilizando **PostgREST**.

---

## 📦 1. Ejecución Rápida con Docker Compose

Si tienes Docker instalado:

```bash
cd backend
docker compose up -d
```

Esto iniciará:
- **PostgreSQL 16** en el puerto `5432` con la base de datos `sav_db` y el archivo `db/init.sql` inicializado.
- **PostgREST** en el puerto `3000` (`http://localhost:3000`).

Para verificar el estado de la API:
```bash
curl http://localhost:3000/vehiculos
```

---

## ⚙️ 2. Ejecución Standalone (Sin Docker)

Si tienes PostgreSQL instalado localmente:

1. Ejecuta el script SQL en tu PostgreSQL:
   ```bash
   psql -U postgres -d postgres -c "CREATE DATABASE sav_db;"
   psql -U postgres -d sav_db -f db/init.sql
   ```
2. Descarga el ejecutable de PostgREST desde [postgrest.org](https://postgrest.org/) o vía gestor de paquetes (`winget install PostgREST.PostgREST` / `brew install postgrest`).
3. Ejecuta PostgREST con el archivo de configuración:
   ```bash
   postgrest postgrest.conf
   ```

---

## 📡 3. Endpoints Disponibles en PostgREST

- **Vehículos**:
  - `GET /vehiculos` - Listar todos los vehículos
  - `GET /vehiculos?estado=eq.available` - Filtrar por estado
  - `POST /vehiculos` - Registrar un nuevo vehículo
  - `PATCH /vehiculos?id=eq.v-001` - Actualizar vehículo
  - `DELETE /vehiculos?id=eq.v-001` - Eliminar vehículo
- **Repuestos**:
  - `GET /repuestos` - Listar catálogo de piezas
  - `GET /repuestos?categoria=eq.Frenos` - Filtrar por categoría
  - `POST /repuestos` - Crear repuesto
- **Clientes**:
  - `GET /clientes` - Directorio de clientes
  - `POST /clientes` - Registrar nuevo cliente
- **Órdenes de Servicio**:
  - `GET /servicios_ordenes` - Órdenes de taller activas
  - `PATCH /servicios_ordenes?id=eq.ORD-2026-089` - Mover en el tablero Kanban

---

## 🛡️ 4. Modo Estático y Fallback Offline en el Frontend

La aplicación Angular cuenta con un conmutador inteligente:
- Si PostgREST está corriendo en `http://localhost:3000`, la aplicación realiza peticiones REST en vivo.
- Si PostgREST no está activo, la aplicación Angular conmuta automáticamente a **Modo Estático Autónomo** usando `localStorage`, permitiendo usar la aplicación al 100% de forma estática sin necesidad de servidores adicionales.
