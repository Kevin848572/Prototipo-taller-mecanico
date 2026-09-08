import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PostgrestService } from '../../services/postgrest.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- HERO DASHBOARD HEADER -->
    <section class="dashboard-header" style="border-top: 6px solid var(--accent-sage);">
      <!-- Ilustración Vectorial Blueprint de Auto -->
      <img src="img/car-hero-blueprint.svg" alt="Plano Vectorial Auto" class="hero-blueprint-img">

      <div class="dashboard-title-row">
        <div class="dashboard-title">
          <div style="display: inline-flex; align-items: center; gap: 0.5rem; margin-bottom: 0.35rem;">
            <span style="background-color: var(--accent-yellow); color: #1F2228; font-family: var(--font-mono); font-size: 0.72rem; font-weight: 900; padding: 0.2rem 0.6rem; border: 2px solid var(--border-color); box-shadow: 2px 2px 0px var(--shadow-color);">
              S.A.V. V2.0 PRO
            </span>
            <span style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--text-muted);">
              SISTEMA ADMINISTRATIVO DE VEHÍCULOS
            </span>
          </div>
          <h1>Taller Mecánico Corporativo</h1>
          <p>Plataforma de alta precisión para gestión de flota, diagnóstico técnico y órdenes de servicio</p>
        </div>
        <div class="dashboard-actions">
          <button type="button" class="btn btn-secondary" (click)="runDiagnostic()">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
            Diagnóstico Red: {{ postgrest.isLivePostgrest() ? 'ONLINE' : 'ESTÁTICO' }}
          </button>
          <a routerLink="/inventario" class="btn btn-primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            Explorar Inventario
          </a>
        </div>
      </div>

      <!-- INDICADORES RÁPIDOS KPI -->
      <div class="stats-container">
        <div class="stat-card" style="border-top: 5px solid var(--accent-sage);">
          <span class="stat-num" style="color: var(--accent-sage);">{{ postgrest.vehiculosDisponibles() }}</span>
          <span class="stat-label">Disponibles en Venta</span>
          <span style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;">
            De {{ postgrest.vehiculos().length }} vehículos totales
          </span>
        </div>

        <div class="stat-card" style="border-top: 5px solid var(--accent-terracotta);">
          <span class="stat-num" style="color: var(--accent-terracotta);">{{ postgrest.vehiculosEnTaller() }}</span>
          <span class="stat-label">Órdenes en Taller</span>
          <span style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;">
            En inspección o reparación
          </span>
        </div>

        <div class="stat-card" style="border-top: 5px solid var(--accent-yellow);">
          <span class="stat-num" style="color: var(--accent-yellow);">{{ postgrest.clientes().length }}</span>
          <span class="stat-label">Clientes Registrados</span>
          <span style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;">
            {{ postgrest.clientesActivos() }} cuentas activas
          </span>
        </div>

        <div class="stat-card" style="border-top: 5px solid var(--accent-blue);">
          <span class="stat-num" style="color: var(--accent-blue);">{{ postgrest.repuestos().length }}</span>
          <span class="stat-label">Piezas en Catálogo</span>
          <span style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;">
            7 categorías registradas
          </span>
        </div>
      </div>
    </section>

    <!-- ACCESO DIRECTO A MÓDULOS -->
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
      <h2 style="font-size: 1.4rem;">Módulos del Sistema</h2>
      <span style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-muted);">
        SELECCIONA UN MÓDULO OPERATIVO
      </span>
    </div>

    <section class="hub-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 1.5rem; margin-bottom: 2.5rem;">
      
      <!-- Módulo Inventario -->
      <article class="vehicle-card" routerLink="/inventario" style="cursor: pointer;">
        <div class="vehicle-img-wrapper" style="height: 140px; background: linear-gradient(135deg, rgba(78,135,82,0.2), var(--img-bg)); display: flex; align-items: center; justify-content: center;">
          <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--accent-sage);"><rect x="1" y="3" width="22" height="13" rx="2" ry="2"/><path d="M9 21h6"/><path d="M12 16v5"/></svg>
          <div class="vehicle-badge badge-available">Inventario</div>
        </div>
        <div class="vehicle-content">
          <h3 style="font-size: 1.2rem; margin-bottom: 0.4rem;">Control de Inventario</h3>
          <p style="font-family: var(--font-mono); font-size: 0.8rem; margin-bottom: 1rem; color: var(--text-muted);">
            Vehículos en sala, cotizaciones, fichas técnicas completas y control de estados en agencia.
          </p>
          <div style="margin-top: auto; display: flex; justify-content: space-between; align-items: center;">
            <span style="font-family: var(--font-mono); font-size: 0.8rem; font-weight: bold;">
              {{ postgrest.vehiculos().length }} Unidades
            </span>
            <span class="btn btn-sm btn-primary">Acceder →</span>
          </div>
        </div>
      </article>

      <!-- Módulo Servicios -->
      <article class="vehicle-card" routerLink="/servicios" style="cursor: pointer;">
        <div class="vehicle-img-wrapper" style="height: 140px; background: linear-gradient(135deg, rgba(217,83,56,0.2), var(--img-bg)); display: flex; align-items: center; justify-content: center;">
          <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--accent-terracotta);"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
          <div class="vehicle-badge badge-maintenance">Servicios</div>
        </div>
        <div class="vehicle-content">
          <h3 style="font-size: 1.2rem; margin-bottom: 0.4rem;">Servicios & Reparaciones</h3>
          <p style="font-family: var(--font-mono); font-size: 0.8rem; margin-bottom: 1rem; color: var(--text-muted);">
            Tablero Kanban de órdenes de trabajo, asignación por mecánicos y estados de inspección.
          </p>
          <div style="margin-top: auto; display: flex; justify-content: space-between; align-items: center;">
            <span style="font-family: var(--font-mono); font-size: 0.8rem; font-weight: bold;">
              {{ postgrest.serviciosActivos() }} Activos
            </span>
            <span class="btn btn-sm btn-danger">Acceder →</span>
          </div>
        </div>
      </article>

      <!-- Módulo Clientes -->
      <article class="vehicle-card" routerLink="/clientes" style="cursor: pointer;">
        <div class="vehicle-img-wrapper" style="height: 140px; background: linear-gradient(135deg, rgba(244,186,30,0.2), var(--img-bg)); display: flex; align-items: center; justify-content: center;">
          <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--accent-yellow);"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          <div class="vehicle-badge badge-reserved">Clientes</div>
        </div>
        <div class="vehicle-content">
          <h3 style="font-size: 1.2rem; margin-bottom: 0.4rem;">Directorio de Clientes</h3>
          <p style="font-family: var(--font-mono); font-size: 0.8rem; margin-bottom: 1rem; color: var(--text-muted);">
            Base de propietarios, teléfonos, correos y recuento de mantenimientos por vehículo.
          </p>
          <div style="margin-top: auto; display: flex; justify-content: space-between; align-items: center;">
            <span style="font-family: var(--font-mono); font-size: 0.8rem; font-weight: bold;">
              {{ postgrest.clientes().length }} Registros
            </span>
            <span class="btn btn-sm btn-secondary">Acceder →</span>
          </div>
        </div>
      </article>

      <!-- Módulo Catálogo -->
      <article class="vehicle-card" routerLink="/catalogo" style="cursor: pointer;">
        <div class="vehicle-img-wrapper" style="height: 140px; background: linear-gradient(135deg, rgba(47,125,186,0.2), var(--img-bg)); display: flex; align-items: center; justify-content: center;">
          <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--accent-blue);"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
          <div class="vehicle-badge" style="background-color: var(--accent-blue); color: white;">Catálogo</div>
        </div>
        <div class="vehicle-content">
          <h3 style="font-size: 1.2rem; margin-bottom: 0.4rem;">Catálogo de Repuestos</h3>
          <p style="font-family: var(--font-mono); font-size: 0.8rem; margin-bottom: 1rem; color: var(--text-muted);">
            Refacciones mecánicas clasificadas por sistema, disponibilidad y ajuste de inventario.
          </p>
          <div style="margin-top: auto; display: flex; justify-content: space-between; align-items: center;">
            <span style="font-family: var(--font-mono); font-size: 0.8rem; font-weight: bold;">
              {{ postgrest.repuestos().length }} Piezas
            </span>
            <span class="btn btn-sm btn-dark">Acceder →</span>
          </div>
        </div>
      </article>

      <!-- Módulo Reportes -->
      <article class="vehicle-card" routerLink="/reportes" style="cursor: pointer;">
        <div class="vehicle-img-wrapper" style="height: 140px; background: linear-gradient(135deg, rgba(143,168,143,0.2), var(--img-bg)); display: flex; align-items: center; justify-content: center;">
          <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--accent-sage);"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
          <div class="vehicle-badge" style="background-color: var(--accent-yellow); color: #1F2228;">Reportes</div>
        </div>
        <div class="vehicle-content">
          <h3 style="font-size: 1.2rem; margin-bottom: 0.4rem;">Métricas & Reportes</h3>
          <p style="font-family: var(--font-mono); font-size: 0.8rem; margin-bottom: 1rem; color: var(--text-muted);">
            Facturación estimada de órdenes activas, flujo semanal y desempeño de mecánicos.
          </p>
          <div style="margin-top: auto; display: flex; justify-content: space-between; align-items: center;">
            <span style="font-family: var(--font-mono); font-size: 0.8rem; font-weight: bold;">
              95.4% Eficiencia
            </span>
            <span class="btn btn-sm btn-secondary">Acceder →</span>
          </div>
        </div>
      </article>

    </section>
  `
})
export class DashboardComponent {
  constructor(
    public postgrest: PostgrestService,
    private toast: ToastService
  ) {}

  async runDiagnostic() {
    const online = await this.postgrest.checkConnectionAndLoad();
    if (online) {
      this.toast.show('success', 'Diagnóstico Exitoso', 'Conexión a PostgREST verificada en puerto 3000.');
    } else {
      this.toast.show('info', 'Modo Estático Activo', 'La página funciona autónomamente con datos locales.');
    }
  }
}
