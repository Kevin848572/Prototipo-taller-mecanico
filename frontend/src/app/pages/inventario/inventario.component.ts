import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PostgrestService } from '../../services/postgrest.service';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import { Vehiculo } from '../../models/workshop.models';

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <!-- ENCABEZADO -->
    <section class="dashboard-header">
      <div class="dashboard-title-row">
        <div class="dashboard-title">
          <h1>Inventario de Vehículos</h1>
          <p>Control de unidades en exhibición, cotizaciones y especificaciones técnicas</p>
        </div>
        <div class="dashboard-actions">
          <button type="button" class="btn btn-secondary" (click)="printPage()">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
            Imprimir
          </button>
          @if (auth.isAdmin()) {
            <button type="button" class="btn btn-primary" (click)="openAddModal()">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              Nuevo Vehículo
            </button>
          } @else {
            <span class="btn btn-sm" style="background: #EEE; cursor: default;" title="Inicia sesión como admin para agregar vehículos">
              🔒 Registro (Solo Admin)
            </span>
          }
        </div>
      </div>

      <!-- ESTADÍSTICAS RÁPIDAS -->
      <div class="stats-container">
        <div class="stat-card">
          <span class="stat-num">{{ postgrest.vehiculos().length }}</span>
          <span class="stat-label">Total en Flota</span>
        </div>
        <div class="stat-card" style="background-color: var(--accent-sage); color: white;">
          <span class="stat-num">{{ postgrest.vehiculosDisponibles() }}</span>
          <span class="stat-label">Disponibles</span>
        </div>
        <div class="stat-card" style="background-color: var(--accent-terracotta); color: white;">
          <span class="stat-num">{{ postgrest.vehiculosEnTaller() }}</span>
          <span class="stat-label">En Mantenimiento</span>
        </div>
        <div class="stat-card" style="background-color: var(--accent-yellow);">
          <span class="stat-num">{{ postgrest.vehiculosReservados() }}</span>
          <span class="stat-label">Reservados</span>
        </div>
      </div>
    </section>

    <!-- BARRA DE BÚSQUEDA Y FILTROS -->
    <section class="search-bar-container">
      <div class="search-input-group">
        <div class="search-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </div>
        <input type="text" class="search-input" [(ngModel)]="searchQuery" placeholder="Buscar por marca, modelo o ID...">
      </div>

      <div class="filter-group">
        <span class="filter-label">Estado:</span>
        <select class="filter-select" [(ngModel)]="selectedFilter">
          <option value="all">Ver Todos</option>
          <option value="available">Disponible</option>
          <option value="maintenance">En Taller</option>
          <option value="reserved">Reservado</option>
        </select>
      </div>

      <div style="display: flex; gap: 0.5rem; margin-left: auto;">
        <button class="btn btn-sm" [class.btn-primary]="viewMode === 'grid'" (click)="viewMode = 'grid'">
          Cuadrícula
        </button>
        <button class="btn btn-sm" [class.btn-primary]="viewMode === 'table'" (click)="viewMode = 'table'">
          Tabla
        </button>
      </div>
    </section>

    <!-- VISTA EN CUADRÍCULA -->
    @if (viewMode === 'grid') {
      <div class="vehicle-grid">
        @for (vehiculo of filteredVehiculos(); track vehiculo.id) {
          <article class="vehicle-card">
            <div class="vehicle-img-wrapper" (click)="viewDetails(vehiculo)" style="cursor: pointer;">
              <div class="vehicle-badge" [ngClass]="'badge-' + vehiculo.estado">
                {{ vehiculo.estado_txt }}
              </div>
              <img [src]="vehiculo.imagen" [alt]="vehiculo.marca + ' ' + vehiculo.modelo" (error)="onImgError($event)">
            </div>
            <div class="vehicle-content">
              <div style="font-family: var(--font-mono); font-size: 0.75rem; color: #888; text-transform: uppercase;">
                {{ vehiculo.id }} • {{ vehiculo.anio }}
              </div>
              <h3 style="font-size: 1.3rem; margin: 0.2rem 0;">{{ vehiculo.marca }} {{ vehiculo.modelo }}</h3>
              <div class="vehicle-price">{{ vehiculo.precio }}</div>

              <div class="specs-grid">
                <div class="spec-item">
                  <strong>Motor</strong>
                  <span>{{ vehiculo.motor }}</span>
                </div>
                <div class="spec-item">
                  <strong>Transmisión</strong>
                  <span>{{ vehiculo.transmision }}</span>
                </div>
                <div class="spec-item">
                  <strong>Odómetro</strong>
                  <span>{{ vehiculo.kilometraje }}</span>
                </div>
                <div class="spec-item">
                  <strong>Año</strong>
                  <span>{{ vehiculo.anio }}</span>
                </div>
              </div>

              <div style="margin-top: auto; display: flex; gap: 0.5rem;">
                <button type="button" class="btn btn-sm btn-secondary" style="flex: 1;" (click)="viewDetails(vehiculo)">
                  Ficha Técnica
                </button>
                @if (auth.isAdmin()) {
                  <button type="button" class="btn btn-sm btn-danger" (click)="deleteVehiculo(vehiculo.id)" title="Eliminar vehículo">
                    ✕
                  </button>
                }
              </div>
            </div>
          </article>
        } @empty {
          <div style="grid-column: 1 / -1; padding: 3rem; text-align: center; background: white; border: var(--border-thick);">
            <h3>No se encontraron vehículos</h3>
            <p style="font-family: var(--font-mono); font-size: 0.85rem; margin-top: 0.5rem;">Prueba cambiando el término de búsqueda o el filtro.</p>
          </div>
        }
      </div>
    }

    <!-- VISTA EN TABLA -->
    @if (viewMode === 'table') {
      <section class="table-responsive">
        <table class="brutalist-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Vehículo</th>
              <th>Año</th>
              <th>Precio</th>
              <th>Kilometraje</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            @for (vehiculo of filteredVehiculos(); track vehiculo.id) {
              <tr>
                <td style="font-family: var(--font-mono); font-weight: bold;">{{ vehiculo.id }}</td>
                <td>
                  <strong>{{ vehiculo.marca }} {{ vehiculo.modelo }}</strong>
                  <div style="font-size: 0.75rem; color: #666; font-family: var(--font-mono);">{{ vehiculo.motor }}</div>
                </td>
                <td style="font-family: var(--font-mono);">{{ vehiculo.anio }}</td>
                <td style="font-family: var(--font-mono); font-weight: bold; color: var(--accent-terracotta);">{{ vehiculo.precio }}</td>
                <td style="font-family: var(--font-mono);">{{ vehiculo.kilometraje }}</td>
                <td>
                  <span class="vehicle-badge" [ngClass]="'badge-' + vehiculo.estado" style="position: static; display: inline-block;">
                    {{ vehiculo.estado_txt }}
                  </span>
                </td>
                <td>
                  <div style="display: flex; gap: 0.4rem;">
                    <button class="btn btn-sm btn-secondary" (click)="viewDetails(vehiculo)">Ver</button>
                    @if (auth.isAdmin()) {
                      <button class="btn btn-sm btn-danger" (click)="deleteVehiculo(vehiculo.id)">✕</button>
                    }
                  </div>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </section>
    }

    <!-- MODAL FICHA TÉCNICA -->
    @if (selectedVehiculo) {
      <div class="modal-backdrop" (click)="selectedVehiculo = null">
        <div class="modal-box" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>Ficha Técnica: {{ selectedVehiculo.marca }} {{ selectedVehiculo.modelo }}</h2>
            <button class="btn btn-sm" (click)="selectedVehiculo = null">✕</button>
          </div>
          <div class="modal-body">
            <div style="text-align: center; background-color: #EEE; border: 2px solid var(--border-color); padding: 1rem;">
              <img [src]="selectedVehiculo.imagen" [alt]="selectedVehiculo.modelo" style="max-height: 180px; max-width: 100%; object-fit: contain;">
            </div>
            
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <div class="vehicle-price" style="font-size: 1.8rem;">{{ selectedVehiculo.precio }}</div>
              <span class="vehicle-badge" [ngClass]="'badge-' + selectedVehiculo.estado" style="position: static;">
                {{ selectedVehiculo.estado_txt }}
              </span>
            </div>

            <div class="specs-grid">
              <div class="spec-item"><strong>ID Interno</strong><span>{{ selectedVehiculo.id }}</span></div>
              <div class="spec-item"><strong>Año Modelo</strong><span>{{ selectedVehiculo.anio }}</span></div>
              <div class="spec-item"><strong>Motorización</strong><span>{{ selectedVehiculo.motor }}</span></div>
              <div class="spec-item"><strong>Transmisión</strong><span>{{ selectedVehiculo.transmision }}</span></div>
              <div class="spec-item"><strong>Kilometraje</strong><span>{{ selectedVehiculo.kilometraje }}</span></div>
              <div class="spec-item"><strong>Condición</strong><span>Certificado por Taller S.A.V.</span></div>
            </div>

            @if (auth.isAdmin()) {
              <div style="background: #FFFDF0; border: 2px solid var(--border-color); padding: 0.75rem;">
                <label class="form-label" style="margin-bottom: 0.35rem; display: block;">Cambiar Estado del Vehículo:</label>
                <div style="display: flex; gap: 0.5rem;">
                  <button class="btn btn-sm btn-primary" (click)="changeEstado(selectedVehiculo, 'available', 'Disponible')">Disponible</button>
                  <button class="btn btn-sm btn-danger" (click)="changeEstado(selectedVehiculo, 'maintenance', 'En Taller')">En Taller</button>
                  <button class="btn btn-sm btn-secondary" (click)="changeEstado(selectedVehiculo, 'reserved', 'Reservado')">Reservado</button>
                </div>
              </div>
            }
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" (click)="selectedVehiculo = null">Cerrar</button>
          </div>
        </div>
      </div>
    }

    <!-- MODAL NUEVO VEHÍCULO -->
    @if (showAddModal) {
      <div class="modal-backdrop" (click)="showAddModal = false">
        <div class="modal-box" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>Registrar Nuevo Vehículo</h2>
            <button class="btn btn-sm" (click)="showAddModal = false">✕</button>
          </div>
          <form (ngSubmit)="submitNewVehiculo()">
            <div class="modal-body">
              <div class="form-group">
                <label class="form-label">Marca</label>
                <input type="text" class="form-input" [(ngModel)]="newVehiculo.marca" name="marca" required placeholder="Ej. BMW">
              </div>
              <div class="form-group">
                <label class="form-label">Modelo</label>
                <input type="text" class="form-input" [(ngModel)]="newVehiculo.modelo" name="modelo" required placeholder="Ej. M3 Competition">
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div class="form-group">
                  <label class="form-label">Precio</label>
                  <input type="text" class="form-input" [(ngModel)]="newVehiculo.precio" name="precio" required placeholder="Ej. $75,000">
                </div>
                <div class="form-group">
                  <label class="form-label">Año</label>
                  <input type="text" class="form-input" [(ngModel)]="newVehiculo.anio" name="anio" required placeholder="2024">
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Motor</label>
                <input type="text" class="form-input" [(ngModel)]="newVehiculo.motor" name="motor" required placeholder="Ej. 3.0L Twin-Turbo (503 hp)">
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div class="form-group">
                  <label class="form-label">Transmisión</label>
                  <input type="text" class="form-input" [(ngModel)]="newVehiculo.transmision" name="transmision" required placeholder="Automática 8-vel">
                </div>
                <div class="form-group">
                  <label class="form-label">Kilometraje</label>
                  <input type="text" class="form-input" [(ngModel)]="newVehiculo.kilometraje" name="kilometraje" required placeholder="0 KM">
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Tipo de Carrocería (Imagen)</label>
                <select class="form-select" [(ngModel)]="newVehiculo.imagen" name="imagen">
                  <option value="img/vehiculo_sedan.png">Sedán / Ejecutivo</option>
                  <option value="img/vehiculo_pickup.png">Pickup / Camioneta</option>
                  <option value="img/vehiculo_deportivo.png">Deportivo / Cupé</option>
                </select>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" (click)="showAddModal = false">Cancelar</button>
              <button type="submit" class="btn btn-primary">Guardar en Inventario</button>
            </div>
          </form>
        </div>
      </div>
    }
  `
})
export class InventarioComponent {
  searchQuery = '';
  selectedFilter = 'all';
  viewMode: 'grid' | 'table' = 'grid';

  selectedVehiculo: Vehiculo | null = null;
  showAddModal = false;

  newVehiculo: Partial<Vehiculo> = {
    marca: '',
    modelo: '',
    precio: '$',
    anio: '2024',
    motor: '',
    transmision: 'Automática',
    kilometraje: '0 KM',
    imagen: 'img/vehiculo_sedan.png',
    estado: 'available',
    estado_txt: 'Disponible'
  };

  filteredVehiculos = computed(() => {
    let list = this.postgrest.vehiculos();
    if (this.selectedFilter !== 'all') {
      list = list.filter(v => v.estado === this.selectedFilter);
    }
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(v =>
        v.marca.toLowerCase().includes(q) ||
        v.modelo.toLowerCase().includes(q) ||
        v.id.toLowerCase().includes(q)
      );
    }
    return list;
  });

  constructor(
    public postgrest: PostgrestService,
    public auth: AuthService,
    private toast: ToastService
  ) {}

  printPage() {
    window.print();
  }

  viewDetails(vehiculo: Vehiculo) {
    this.selectedVehiculo = vehiculo;
  }

  openAddModal() {
    this.newVehiculo = {
      marca: '',
      modelo: '',
      precio: '$',
      anio: '2024',
      motor: '',
      transmision: 'Automática',
      kilometraje: '0 KM',
      imagen: 'img/vehiculo_sedan.png',
      estado: 'available',
      estado_txt: 'Disponible'
    };
    this.showAddModal = true;
  }

  async submitNewVehiculo() {
    if (!this.newVehiculo.marca || !this.newVehiculo.modelo) {
      this.toast.show('danger', 'Campos Requeridos', 'Por favor ingresa marca y modelo.');
      return;
    }

    const nextNum = this.postgrest.vehiculos().length + 1;
    const id = `v-${String(nextNum).padStart(3, '0')}`;

    const item: Vehiculo = {
      id,
      marca: this.newVehiculo.marca!,
      modelo: this.newVehiculo.modelo!,
      precio: this.newVehiculo.precio || '$50,000',
      anio: this.newVehiculo.anio || '2024',
      motor: this.newVehiculo.motor || 'Estándar',
      transmision: this.newVehiculo.transmision || 'Automática',
      kilometraje: this.newVehiculo.kilometraje || '0 KM',
      imagen: this.newVehiculo.imagen || 'img/vehiculo_sedan.png',
      estado: (this.newVehiculo.estado as any) || 'available',
      estado_txt: this.newVehiculo.estado_txt || 'Disponible'
    };

    await this.postgrest.addVehiculo(item);
    this.showAddModal = false;
  }

  async changeEstado(v: Vehiculo, estado: 'available' | 'maintenance' | 'reserved', txt: string) {
    const updated = { ...v, estado, estado_txt: txt };
    await this.postgrest.updateVehiculo(updated);
    this.selectedVehiculo = updated;
  }

  async deleteVehiculo(id: string) {
    if (confirm(`¿Estás seguro de que deseas eliminar el vehículo ${id}?`)) {
      await this.postgrest.deleteVehiculo(id);
      if (this.selectedVehiculo?.id === id) {
        this.selectedVehiculo = null;
      }
    }
  }

  onImgError(event: any) {
    event.target.src = 'img/vehiculo_sedan.png';
  }
}
