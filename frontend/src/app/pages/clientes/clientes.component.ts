import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PostgrestService } from '../../services/postgrest.service';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import { Cliente } from '../../models/workshop.models';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <!-- ENCABEZADO -->
    <section class="dashboard-header">
      <div class="dashboard-title-row">
        <div class="dashboard-title">
          <h1>Directorio de Clientes</h1>
          <p>Base de datos de propietarios, historial vehicular y canales de contacto</p>
        </div>
        <div class="dashboard-actions">
          <button type="button" class="btn btn-secondary" (click)="printClients()">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
            Exportar Lista
          </button>
          <button type="button" class="btn btn-primary" (click)="openRegisterModal()">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            Registrar Cliente
          </button>
        </div>
      </div>

      <div class="stats-container">
        <div class="stat-card" style="background-color: var(--accent-sage); color: white;">
          <span class="stat-num">{{ postgrest.clientes().length }}</span>
          <span class="stat-label">Clientes Totales</span>
        </div>
        <div class="stat-card" style="background-color: var(--accent-yellow);">
          <span class="stat-num">{{ postgrest.clientesActivos() }}</span>
          <span class="stat-label">Clientes Activos</span>
        </div>
        <div class="stat-card" style="background-color: var(--accent-terracotta); color: white;">
          <span class="stat-num">{{ clientesInactivos() }}</span>
          <span class="stat-label">Inactivos</span>
        </div>
        <div class="stat-card">
          <span class="stat-num">{{ totalVisitas() }}</span>
          <span class="stat-label">Visitas Acumuladas</span>
        </div>
      </div>
    </section>

    <!-- BARRA DE BÚSQUEDA Y FILTRO -->
    <section class="search-bar-container">
      <div class="search-input-group">
        <div class="search-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </div>
        <input type="text" class="search-input" [(ngModel)]="searchQuery" placeholder="Buscar por nombre, teléfono, email o vehículo...">
      </div>

      <div class="filter-group">
        <span class="filter-label">Estado:</span>
        <select class="filter-select" [(ngModel)]="selectedStatus">
          <option value="all">Ver Todos</option>
          <option value="activo">Activo</option>
          <option value="inactivo">Inactivo</option>
        </select>
      </div>

      <div style="font-family: var(--font-mono); font-size: 0.8rem; font-weight: 700; margin-left: auto;">
        MOSTRANDO: {{ filteredClientes().length }} REGISTROS
      </div>
    </section>

    <!-- TABLA DE CLIENTES -->
    <section class="table-responsive">
      <table class="brutalist-table">
        <thead>
          <tr>
            <th style="width: 120px;">ID Cliente</th>
            <th>Nombre Completo</th>
            <th>Teléfono / Contacto</th>
            <th>Email</th>
            <th>Vehículo Asociado</th>
            <th style="width: 130px; text-align: center;">Visitas Taller</th>
            <th style="width: 110px;">Estado</th>
          </tr>
        </thead>
        <tbody>
          @for (cliente of filteredClientes(); track cliente.id) {
            <tr>
              <td style="font-family: var(--font-mono); font-weight: 800; color: var(--accent-terracotta);">
                {{ cliente.id }}
              </td>
              <td><strong>{{ cliente.nombre }}</strong></td>
              <td style="font-family: var(--font-mono);">{{ cliente.telefono }}</td>
              <td style="font-family: var(--font-mono); font-size: 0.8rem; color: #555;">{{ cliente.email }}</td>
              <td>
                <span>{{ cliente.vehiculo_asociado }}</span>
              </td>
              <td style="font-family: var(--font-mono); font-weight: 800; text-align: center;">
                {{ cliente.visitas_taller }} {{ cliente.visitas_taller === 1 ? 'Servicio' : 'Servicios' }}
              </td>
              <td>
                <span class="vehicle-badge" [ngClass]="cliente.estado === 'activo' ? 'badge-available' : 'badge-maintenance'" style="position: static; display: inline-block;">
                  {{ cliente.estado === 'activo' ? 'Activo' : 'Inactivo' }}
                </span>
              </td>
            </tr>
          } @empty {
            <tr>
              <td colspan="7" style="text-align: center; padding: 2rem; font-family: var(--font-mono);">
                No se encontraron clientes registrados bajo este criterio.
              </td>
            </tr>
          }
        </tbody>
      </table>
    </section>

    <!-- MODAL REGISTRO DE CLIENTE -->
    @if (showRegisterModal) {
      <div class="modal-backdrop" (click)="showRegisterModal = false">
        <div class="modal-box" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>Registrar Propietario / Cliente</h2>
            <button class="btn btn-sm" (click)="showRegisterModal = false">✕</button>
          </div>
          <form (ngSubmit)="submitNewClient()">
            <div class="modal-body">
              <div class="form-group">
                <label class="form-label">Nombre Completo</label>
                <input type="text" class="form-input" [(ngModel)]="newClient.nombre" name="nombre" required placeholder="Ej. Roberto Méndez">
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div class="form-group">
                  <label class="form-label">Teléfono</label>
                  <input type="text" class="form-input" [(ngModel)]="newClient.telefono" name="telefono" required placeholder="+502 5555 1234">
                </div>
                <div class="form-group">
                  <label class="form-label">Email</label>
                  <input type="email" class="form-input" [(ngModel)]="newClient.email" name="email" placeholder="cliente@correo.com">
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Vehículo Asociado</label>
                <input type="text" class="form-input" [(ngModel)]="newClient.vehiculo_asociado" name="vehiculo_asociado" required placeholder="Ej. Toyota Tundra TRD Pro [v-005]">
              </div>
              <div class="form-group">
                <label class="form-label">Estado Inicial</label>
                <select class="form-select" [(ngModel)]="newClient.estado" name="estado">
                  <option value="activo">Activo</option>
                  <option value="inactivo">Inactivo</option>
                </select>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" (click)="showRegisterModal = false">Cancelar</button>
              <button type="submit" class="btn btn-primary">Registrar en Base de Datos</button>
            </div>
          </form>
        </div>
      </div>
    }
  `
})
export class ClientesComponent {
  searchQuery = '';
  selectedStatus = 'all';
  showRegisterModal = false;

  newClient: Partial<Cliente> = {
    nombre: '',
    telefono: '',
    email: '',
    vehiculo_asociado: '',
    estado: 'activo'
  };

  filteredClientes = computed(() => {
    let list = this.postgrest.clientes();
    if (this.selectedStatus !== 'all') {
      list = list.filter(c => c.estado === this.selectedStatus);
    }
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(c =>
        c.nombre.toLowerCase().includes(q) ||
        c.telefono.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.vehiculo_asociado.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q)
      );
    }
    return list;
  });

  clientesInactivos = computed(() => this.postgrest.clientes().filter(c => c.estado === 'inactivo').length);
  totalVisitas = computed(() => this.postgrest.clientes().reduce((acc, c) => acc + (c.visitas_taller || 0), 0));

  constructor(
    public postgrest: PostgrestService,
    public auth: AuthService,
    private toast: ToastService
  ) {}

  printClients() {
    window.print();
  }

  openRegisterModal() {
    this.newClient = {
      nombre: '',
      telefono: '',
      email: '',
      vehiculo_asociado: '',
      estado: 'activo'
    };
    this.showRegisterModal = true;
  }

  async submitNewClient() {
    if (!this.newClient.nombre || !this.newClient.telefono) {
      this.toast.show('danger', 'Error de Formulario', 'El nombre y teléfono son obligatorios.');
      return;
    }

    const randId = Math.floor(1000 + Math.random() * 9000);
    const id = `CLI-${randId}`;

    const item: Cliente = {
      id,
      nombre: this.newClient.nombre!,
      telefono: this.newClient.telefono!,
      email: this.newClient.email || 'contacto@sav.com',
      vehiculo_asociado: this.newClient.vehiculo_asociado || 'Vehículo en Diagnóstico',
      visitas_taller: 1,
      estado: (this.newClient.estado as any) || 'activo'
    };

    await this.postgrest.addCliente(item);
    this.showRegisterModal = false;
  }
}
