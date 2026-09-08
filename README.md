# S.A.V. - Sistema Administrativo de Vehículos (Taller Mecánico) 2.0

Prototipo interactivo de alta fidelidad para la administración de taller automotriz, control de inventario de vehículos, gestión de reparaciones por etapas (Kanban), directorio de clientes y catálogo de refacciones con estilo **Neo-Brutalismo Corporativo**.

---

## 🚀 Arquitectura del Proyecto

El sistema está dividido en una arquitectura moderna y modular:

- **Frontend (`frontend/`)**: Aplicación Single Page Application (SPA) desarrollada con **Angular 18**, **TypeScript**, componentes standalone, **Signals reactivos** y **CSS Neo-Brutalista**.
- **Backend (`backend/`)**: Base de datos **PostgreSQL 16** con API RESTful automática provista por **PostgREST** y orquestación con **Docker Compose**.
- **Modo Estático Autónomo**: El frontend puede operar de forma 100% autónoma en cualquier hosting estático (como **Vercel** o **GitHub Pages**) persistiendo datos en `localStorage` y precargado con datos semilla iniciales.

---

## 🔐 Credenciales de Acceso (Modo Administrador)

Para desbloquear las funciones de alta, edición y borrado de registros:

- **Usuario**: `admin`
- **Contraseña**: `SAV-2026!`
- *Incluye soporte para recordar sesión persistente.*

---

## 🛠️ Ejecución Local

### Prerrequisitos
- Node.js 18+ o 20+
- pnpm instalado (`npm install -g pnpm`)
- (Opcional) Docker Desktop para ejecutar PostgREST localmente

### 1. Iniciar el Frontend
```bash
# Desde la raíz del proyecto
pnpm start
# O ingresando a frontend
cd frontend
pnpm install
pnpm start
```
La aplicación estará disponible en `http://localhost:4200/`.

### 2. (Opcional) Iniciar PostgREST + PostgreSQL
```bash
# Iniciar contenedores en segundo plano
pnpm postgrest:up

# Detener contenedores
pnpm postgrest:down
```
La API PostgREST responderá en `http://localhost:3000`.

---

## ☁️ Despliegue en Vercel

El proyecto incluye archivos de configuración optimizados (`vercel.json`):

1. Sube este repositorio a tu cuenta de GitHub / GitLab.
2. En [vercel.com](https://vercel.com), haz clic en **"Add New..."** > **"Project"** e importa este repositorio.
3. Vercel detectará la configuración automáticamente desde `vercel.json` (usando `pnpm --dir frontend install` y `pnpm --dir frontend build`).
4. Haz clic en **Deploy**.
