import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PostgrestService } from '../../services/postgrest.service';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import { ServicioOrden } from '../../models/workshop.models';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <!-- ENCABEZADO -->
    <section class="dashboard-header">
      <div class="dashboard-title-row">
        <div class="dashboard-title">
          <h1>Servicios & Reparaciones</h1>
          <p>Monitoreo del taller en tiempo real e inspecciones mecánicas</p>
        </div>
        <div class="dashboard-actions">
          <button type="button" class="btn btn-secondary" (click)="printBoard()">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
            Imprimir Tablero
          </button>
          <button type="button" class="btn btn-primary" (click)="openCreateModal()">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            Nueva Orden
          </button>
        </div>
      </div>

      <div class="stats-container">
        <div class="stat-card" style="background-color: var(--accent-yellow);">
          <span class="stat-num">{{ ordenesDiagnostico().length }}</span>
          <span class="stat-label">En Diagnóstico</span>
        </div>
        <div class="stat-card" style="background-color: #D98852; color: white;">
          <span class="stat-num">{{ ordenesRepuestos().length }}</span>
          <span class="stat-label">Espera Repuestos</span>
        </div>
        <div class="stat-card" style="background-color: var(--accent-terracotta); color: white;">
          <span class="stat-num">{{ ordenesReparacion().length }}</span>
          <span class="stat-label">En Reparación</span>
        </div>
        <div class="stat-card" style="background-color: var(--accent-sage); color: white;">
          <span class="stat-num">{{ ordenesListo().length }}</span>
          <span class="stat-label">Listo para Entrega</span>
        </div>
      </div>
    </section>

    <!-- BARRA DE BÚSQUEDA Y CONTROL -->
    <section class="search-bar-container">
      <div class="search-input-group">
        <div class="search-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </div>
        <input type="text" class="search-input" [(ngModel)]="searchQuery" placeholder="Filtrar por orden, cliente, vehículo o técnico...">
      </div>

      <div style="font-family: var(--font-mono); font-size: 0.8rem; font-weight: 700; margin-left: auto;">
        MODO TABLERO KANBAN // S.A.V. V2.0
      </div>
    </section>

    <!-- TABLERO KANBAN -->
    <section class="kanban-board">
      
      <!-- COLUMNA 1: DIAGNÓSTICO -->
      <div class="kanban-column">
        <div class="kanban-column-header" style="background-color: var(--accent-yellow);">
          <span>Diagnóstico</span>
          <span class="column-badge">{{ ordenesDiagnostico().length }}</span>
        </div>
        <div class="kanban-cards">
          @for (item of ordenesDiagnostico(); track item.id) {
            <div class="service-card">
              <div class="service-id">{{ item.id }}</div>
              <div class="service-vehicle">{{ item.vehiculo }}</div>
              <div style="font-size: 0.75rem; color: #555; font-family: var(--font-mono);">Cliente: {{ item.cliente_nombre }}</div>
              <p class="service-desc">{{ item.falla_diagnostico }}</p>
              <div class="service-meta">
                <span style="font-weight: bold;">{{ item.tecnico }}</span>
                <span>{{ item.fecha }}</span>
              </div>
              <div style="margin-top: 0.5rem; display: flex; justify-content: flex-end; gap: 0.4rem;">
                <button class="btn btn-sm btn-secondary" (click)="move(item.id, 'repuestos')" title="Mover a Espera Repuestos">
                  Esperar Repuestos →
                </button>
              </div>
            </div>
          } @empty {
            <p style="text-align: center; color: #888; font-family: var(--font-mono); font-size: 0.8rem; margin: auto;">Sin órdenes</p>
          }
        </div>
      </div>

      <!-- COLUMNA 2: ESPERA REPUESTOS -->
      <div class="kanban-column">
        <div class="kanban-column-header" style="background-color: #D98852; color: white;">
          <span>Espera Repuestos</span>
          <span class="column-badge">{{ ordenesRepuestos().length }}</span>
        </div>
        <div class="kanban-cards">
          @for (item of ordenesRepuestos(); track item.id) {
            <div class="service-card">
              <div class="service-id">{{ item.id }}</div>
              <div class="service-vehicle">{{ item.vehiculo }}</div>
              <div style="font-size: 0.75rem; color: #555; font-family: var(--font-mono);">Cliente: {{ item.cliente_nombre }}</div>
              <p class="service-desc">{{ item.falla_diagnostico }}</p>
              <div class="service-meta">
                <span style="font-weight: bold;">{{ item.tecnico }}</span>
                <span>{{ item.fecha }}</span>
              </div>
              <div style="margin-top: 0.5rem; display: flex; justify-content: space-between; gap: 0.4rem;">
                <button class="btn btn-sm" (click)="move(item.id, 'diagnostico')">← Volver</button>
                <button class="btn btn-sm btn-danger" (click)="move(item.id, 'reparacion')">A Reparación →</button>
              </div>
            </div>
          } @empty {
            <p style="text-align: center; color: #888; font-family: var(--font-mono); font-size: 0.8rem; margin: auto;">Sin órdenes</p>
          }
        </div>
      </div>

      <!-- COLUMNA 3: EN REPARACIÓN -->
      <div class="kanban-column">
        <div class="kanban-column-header" style="background-color: var(--accent-terracotta); color: white;">
          <span>En Reparación</span>
          <span class="column-badge">{{ ordenesReparacion().length }}</span>
        </div>
        <div class="kanban-cards">
          @for (item of ordenesReparacion(); track item.id) {
            <div class="service-card">
              <div class="service-id">{{ item.id }}</div>
              <div class="service-vehicle">{{ item.vehiculo }}</div>
              <div style="font-size: 0.75rem; color: #555; font-family: var(--font-mono);">Cliente: {{ item.cliente_nombre }}</div>
              <p class="service-desc">{{ item.falla_diagnostico }}</p>
              <div class="service-meta">
                <span style="font-weight: bold;">{{ item.tecnico }}</span>
                <span>{{ item.fecha }}</span>
              </div>
              <div style="margin-top: 0.5rem; display: flex; justify-content: space-between; gap: 0.4rem;">
                <button class="btn btn-sm" (click)="move(item.id, 'repuestos')">← Repuestos</button>
                <button class="btn btn-sm btn-primary" (click)="move(item.id, 'listo')">Completar ✓</button>
              </div>
            </div>
          } @empty {
            <p style="text-align: center; color: #888; font-family: var(--font-mono); font-size: 0.8rem; margin: auto;">Sin órdenes</p>
          }
        </div>
      </div>

      <!-- COLUMNA 4: LISTO PARA ENTREGA -->
      <div class="kanban-column">
        <div class="kanban-column-header" style="background-color: var(--accent-sage); color: white;">
          <span>Listo para Entrega</span>
          <span class="column-badge">{{ ordenesListo().length }}</span>
        </div>
        <div class="kanban-cards">
          @for (item of ordenesListo(); track item.id) {
            <div class="service-card" style="border-left: 6px solid var(--accent-sage);">
              <div class="service-id">{{ item.id }}</div>
              <div class="service-vehicle">{{ item.vehiculo }}</div>
              <div style="font-size: 0.75rem; color: #555; font-family: var(--font-mono);">Cliente: {{ item.cliente_nombre }}</div>
              <p class="service-desc">{{ item.falla_diagnostico }}</p>
              <div class="service-meta">
                <span style="font-weight: bold;">{{ item.tecnico }}</span>
                <span>{{ item.fecha }}</span>
              </div>
              <div style="margin-top: 0.5rem; display: flex; justify-content: space-between; align-items: center;">
                <span style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--accent-sage); font-weight: bold;">SERVICIO LISTO</span>
                <button class="btn btn-sm btn-secondary" (click)="printOrder(item)">Imprimir Ficha</button>
              </div>
            </div>
          } @empty {
            <p style="text-align: center; color: #888; font-family: var(--font-mono); font-size: 0.8rem; margin: auto;">Sin órdenes</p>
          }
        </div>
      </div>

    </section>

    <!-- MODAL NUEVA ORDEN DE SERVICIO -->
    @if (showCreateModal) {
      <div class="modal-backdrop" (click)="showCreateModal = false">
        <div class="modal-box" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>Crear Nueva Orden de Taller</h2>
            <button class="btn btn-sm" (click)="showCreateModal = false">✕</button>
          </div>
          <form (ngSubmit)="submitNewOrder()">
            <div class="modal-body">
              <div class="form-group">
                <label class="form-label">Vehículo</label>
                <input type="text" class="form-input" [(ngModel)]="newOrder.vehiculo" name="vehiculo" required placeholder="Ej. Ford Ranger 2023">
              </div>
              <div class="form-group">
                <label class="form-label">Nombre del Cliente</label>
                <input type="text" class="form-input" [(ngModel)]="newOrder.cliente_nombre" name="cliente_nombre" required placeholder="Ej. Juan Pérez">
              </div>
              <div class="form-group">
                <label class="form-label">Mecánico / Técnico Asignado</label>
                <select class="form-select" [(ngModel)]="newOrder.tecnico" name="tecnico">
                  <option value="Mec. Luis Torres">Mec. Luis Torres (Especialista Motores)</option>
                  <option value="Mec. Carlos Ruiz">Mec. Carlos Ruiz (Suspensión y Frenos)</option>
                  <option value="Mec. Ana Morales">Mec. Ana Morales (Diagnóstico y Eléctrico)</option>
                  <option value="Mec. David Silva">Mec. David Silva (Transmisiones)</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Falla Reportada y Diagnóstico Inicial</label>
                <textarea class="form-textarea" rows="3" [(ngModel)]="newOrder.falla_diagnostico" name="falla_diagnostico" required placeholder="Describa el motivo de ingreso y los síntomas observados..."></textarea>
              </div>
              <div class="form-group">
                <label class="form-label">Costo Estimado ($)</label>
                <input type="number" class="form-input" [(ngModel)]="newOrder.costo_estimado" name="costo_estimado" placeholder="150.00">
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" (click)="showCreateModal = false">Cancelar</button>
              <button type="submit" class="btn btn-primary">Abrir Orden de Trabajo</button>
            </div>
          </form>
        </div>
      </div>
    }
  `
})
export class ServiciosComponent {
  searchQuery = '';
  showCreateModal = false;

  newOrder: Partial<ServicioOrden> = {
    vehiculo: '',
    cliente_nombre: '',
    tecnico: 'Mec. Luis Torres',
    falla_diagnostico: '',
    costo_estimado: 120.00
  };

  filteredServicios = computed(() => {
    let list = this.postgrest.servicios();
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(s =>
        s.id.toLowerCase().includes(q) ||
        s.vehiculo.toLowerCase().includes(q) ||
        s.cliente_nombre.toLowerCase().includes(q) ||
        s.tecnico.toLowerCase().includes(q)
      );
    }
    return list;
  });

  ordenesDiagnostico = computed(() => this.filteredServicios().filter(s => s.columna_estado === 'diagnostico'));
  ordenesRepuestos = computed(() => this.filteredServicios().filter(s => s.columna_estado === 'repuestos'));
  ordenesReparacion = computed(() => this.filteredServicios().filter(s => s.columna_estado === 'reparacion'));
  ordenesListo = computed(() => this.filteredServicios().filter(s => s.columna_estado === 'listo'));

  constructor(
    public postgrest: PostgrestService,
    public auth: AuthService,
    private toast: ToastService
  ) {}

  printBoard() {
    window.print();
  }

  printOrder(item: ServicioOrden) {
    alert(`Imprimiendo Orden ${item.id} - ${item.vehiculo} para el cliente ${item.cliente_nombre}.`);
  }

  openCreateModal() {
    this.newOrder = {
      vehiculo: '',
      cliente_nombre: '',
      tecnico: 'Mec. Luis Torres',
      falla_diagnostico: '',
      costo_estimado: 120.00
    };
    this.showCreateModal = true;
  }

  async move(id: string, nuevoEstado: 'diagnostico' | 'repuestos' | 'reparacion' | 'listo') {
    await this.postgrest.updateServicioEstado(id, nuevoEstado);
  }

  async submitNewOrder() {
    if (!this.newOrder.vehiculo || !this.newOrder.cliente_nombre || !this.newOrder.falla_diagnostico) {
      this.toast.show('danger', 'Formulario Incompleto', 'Completa los campos de vehículo, cliente y diagnóstico.');
      return;
    }

    const today = new Date();
    const dateStr = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}`;
    const randId = Math.floor(100 + Math.random() * 900);
    const id = `ORD-2026-${randId}`;

    const item: ServicioOrden = {
      id,
      vehiculo: this.newOrder.vehiculo!,
      cliente_nombre: this.newOrder.cliente_nombre!,
      tecnico: this.newOrder.tecnico || 'Mec. Luis Torres',
      falla_diagnostico: this.newOrder.falla_diagnostico!,
      columna_estado: 'diagnostico',
      fecha: dateStr,
      costo_estimado: this.newOrder.costo_estimado || 100.00
    };

    await this.postgrest.addServicio(item);
    this.showCreateModal = false;
  }
}
