import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostgrestService } from '../../services/postgrest.service';

@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- ENCABEZADO -->
    <section class="dashboard-header">
      <div class="dashboard-title-row">
        <div class="dashboard-title">
          <h1>Reportes Operativos & Financieros</h1>
          <p>Métricas de rendimiento, facturación estimada y flujo de órdenes de taller</p>
        </div>
        <div class="dashboard-actions">
          <button type="button" class="btn btn-secondary" (click)="printReport()">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
            Imprimir Informe
          </button>
        </div>
      </div>

      <div class="stats-container">
        <div class="stat-card" style="background-color: var(--accent-sage); color: white;">
          <span class="stat-num">\${{ totalIngresosEstimados() | number:'1.0-0' }}</span>
          <span class="stat-label">Ingresos Órdenes Activas</span>
        </div>
        <div class="stat-card" style="background-color: var(--accent-yellow);">
          <span class="stat-num">95.4%</span>
          <span class="stat-label">Eficiencia Operativa</span>
        </div>
        <div class="stat-card" style="background-color: var(--accent-terracotta); color: white;">
          <span class="stat-num">2.4 Días</span>
          <span class="stat-label">Tiempo Promedio Taller</span>
        </div>
        <div class="stat-card">
          <span class="stat-num">4.9 / 5</span>
          <span class="stat-label">Satisfacción de Clientes</span>
        </div>
      </div>
    </section>

    <!-- GRÁFICAS Y DESGLOSE OPERATIVO -->
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap: 2rem; margin-bottom: 2rem;">
      
      <!-- Gráfica 1: Distribución del Flota de Vehículos -->
      <div class="stat-card" style="padding: 1.5rem;">
        <h3 style="font-size: 1.1rem; margin-bottom: 1.25rem;">Distribución de Estados de Flota</h3>
        
        <div style="display: flex; flex-direction: column; gap: 1rem; font-family: var(--font-mono); font-size: 0.85rem;">
          <div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.25rem;">
              <span>Disponibles en Venta ({{ postgrest.vehiculosDisponibles() }})</span>
              <strong>{{ porcentaje(postgrest.vehiculosDisponibles(), postgrest.vehiculos().length) }}%</strong>
            </div>
            <div style="height: 18px; background: #EEE; border: 2px solid var(--border-color);">
              <div [style.width.%]="porcentaje(postgrest.vehiculosDisponibles(), postgrest.vehiculos().length)" style="height: 100%; background-color: var(--accent-sage);"></div>
            </div>
          </div>

          <div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.25rem;">
              <span>En Mantenimiento Taller ({{ postgrest.vehiculosEnTaller() }})</span>
              <strong>{{ porcentaje(postgrest.vehiculosEnTaller(), postgrest.vehiculos().length) }}%</strong>
            </div>
            <div style="height: 18px; background: #EEE; border: 2px solid var(--border-color);">
              <div [style.width.%]="porcentaje(postgrest.vehiculosEnTaller(), postgrest.vehiculos().length)" style="height: 100%; background-color: var(--accent-terracotta);"></div>
            </div>
          </div>

          <div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.25rem;">
              <span>Reservados por Clientes ({{ postgrest.vehiculosReservados() }})</span>
              <strong>{{ porcentaje(postgrest.vehiculosReservados(), postgrest.vehiculos().length) }}%</strong>
            </div>
            <div style="height: 18px; background: #EEE; border: 2px solid var(--border-color);">
              <div [style.width.%]="porcentaje(postgrest.vehiculosReservados(), postgrest.vehiculos().length)" style="height: 100%; background-color: var(--accent-yellow);"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Gráfica 2: Flujo Semanal de Órdenes Técnicas -->
      <div class="stat-card" style="padding: 1.5rem;">
        <h3 style="font-size: 1.1rem; margin-bottom: 1.25rem;">Actividad Semanal de Taller</h3>
        
        <div style="display: flex; align-items: flex-end; justify-content: space-between; height: 160px; padding: 1rem 0.5rem 0; border-bottom: 3px solid var(--border-color);">
          <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
            <div style="width: 32px; height: 75px; background: var(--accent-sage); border: 2px solid var(--border-color);"></div>
            <span style="font-family: var(--font-mono); font-size: 0.75rem; font-weight: bold;">LUN</span>
          </div>
          <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
            <div style="width: 32px; height: 110px; background: var(--accent-terracotta); border: 2px solid var(--border-color);"></div>
            <span style="font-family: var(--font-mono); font-size: 0.75rem; font-weight: bold;">MAR</span>
          </div>
          <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
            <div style="width: 32px; height: 95px; background: var(--accent-yellow); border: 2px solid var(--border-color);"></div>
            <span style="font-family: var(--font-mono); font-size: 0.75rem; font-weight: bold;">MIÉ</span>
          </div>
          <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
            <div style="width: 32px; height: 130px; background: var(--accent-sage); border: 2px solid var(--border-color);"></div>
            <span style="font-family: var(--font-mono); font-size: 0.75rem; font-weight: bold;">JUE</span>
          </div>
          <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
            <div style="width: 32px; height: 145px; background: var(--accent-terracotta); border: 2px solid var(--border-color);"></div>
            <span style="font-family: var(--font-mono); font-size: 0.75rem; font-weight: bold;">VIE</span>
          </div>
          <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
            <div style="width: 32px; height: 60px; background: var(--accent-yellow); border: 2px solid var(--border-color);"></div>
            <span style="font-family: var(--font-mono); font-size: 0.75rem; font-weight: bold;">SÁB</span>
          </div>
        </div>
        <div style="font-family: var(--font-mono); font-size: 0.75rem; color: #666; margin-top: 0.75rem; text-align: right;">
          PROMEDIO: 8.2 SERVICIOS/DÍA
        </div>
      </div>

    </div>

    <!-- TABLA RESUMEN DE CONTROL TÉCNICO -->
    <h3 style="font-size: 1.2rem; margin-bottom: 1rem;">Mecánicos y Rendimiento por Especialista</h3>
    <section class="table-responsive">
      <table class="brutalist-table">
        <thead>
          <tr>
            <th>Especialista</th>
            <th>Área Técnica</th>
            <th style="text-align: center;">Órdenes Atendidas</th>
            <th style="text-align: center;">Calificación</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Mec. Luis Torres</strong></td>
            <td>Inyección & Motores</td>
            <td style="font-family: var(--font-mono); text-align: center; font-weight: bold;">18</td>
            <td style="font-family: var(--font-mono); text-align: center; color: var(--accent-terracotta); font-weight: bold;">4.9 ★</td>
            <td><span class="vehicle-badge badge-available" style="position: static;">En Turno</span></td>
          </tr>
          <tr>
            <td><strong>Mec. Carlos Ruiz</strong></td>
            <td>Suspensión & Dirección</td>
            <td style="font-family: var(--font-mono); text-align: center; font-weight: bold;">14</td>
            <td style="font-family: var(--font-mono); text-align: center; color: var(--accent-terracotta); font-weight: bold;">4.8 ★</td>
            <td><span class="vehicle-badge badge-available" style="position: static;">En Turno</span></td>
          </tr>
          <tr>
            <td><strong>Mec. Ana Morales</strong></td>
            <td>Sistemas Eléctricos & ABS</td>
            <td style="font-family: var(--font-mono); text-align: center; font-weight: bold;">22</td>
            <td style="font-family: var(--font-mono); text-align: center; color: var(--accent-terracotta); font-weight: bold;">5.0 ★</td>
            <td><span class="vehicle-badge badge-available" style="position: static;">En Turno</span></td>
          </tr>
        </tbody>
      </table>
    </section>
  `
})
export class ReportesComponent {
  constructor(public postgrest: PostgrestService) {}

  totalIngresosEstimados = computed(() =>
    this.postgrest.servicios().reduce((acc, s) => acc + (s.costo_estimado || 0), 0)
  );

  porcentaje(parcial: number, total: number): number {
    if (!total) return 0;
    return Math.round((parcial / total) * 100);
  }

  printReport() {
    window.print();
  }
}
