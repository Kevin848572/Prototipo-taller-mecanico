import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PostgrestService } from '../../services/postgrest.service';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import { Repuesto } from '../../models/workshop.models';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <!-- ENCABEZADO -->
    <section class="dashboard-header">
      <div class="dashboard-title-row">
        <div class="dashboard-title">
          <h1>Catálogo de Repuestos Mecánicos</h1>
          <p>Consulta, filtros por sistema vehicular y control de inventario de piezas</p>
        </div>
        <div class="dashboard-actions">
          <button type="button" class="btn btn-secondary" (click)="printCatalog()">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
            Imprimir
          </button>
          <button type="button" class="btn btn-primary" (click)="openAddModal()">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            Nuevo Repuesto
          </button>
        </div>
      </div>

      <div class="stats-container">
        <div class="stat-card">
          <span class="stat-num">{{ postgrest.repuestos().length }}</span>
          <span class="stat-label">Total en Catálogo</span>
        </div>
        <div class="stat-card" style="background-color: var(--accent-sage); color: white;">
          <span class="stat-num">{{ repuestosDisponibles().length }}</span>
          <span class="stat-label">Disponible</span>
        </div>
        <div class="stat-card" style="background-color: var(--accent-yellow);">
          <span class="stat-num">{{ repuestosBajoStock().length }}</span>
          <span class="stat-label">Bajo Stock</span>
        </div>
        <div class="stat-card" style="background-color: var(--accent-terracotta); color: white;">
          <span class="stat-num">{{ repuestosAgotados().length }}</span>
          <span class="stat-label">Agotados</span>
        </div>
      </div>
    </section>

    <!-- LAYOUT CON BARRA LATERAL -->
    <div class="catalog-layout">
      
      <!-- SIDEBAR CATEGORÍAS -->
      <aside class="sidebar">
        <h3>Categorías</h3>
        <ul class="sidebar-menu">
          <li>
            <div class="sidebar-link" [class.active]="selectedCategory === 'all'" (click)="selectedCategory = 'all'">
              <span>Ver Todos</span>
              <span class="column-badge">{{ postgrest.repuestos().length }}</span>
            </div>
          </li>
          @for (cat of categorias; track cat) {
            <li>
              <div class="sidebar-link" [class.active]="selectedCategory === cat" (click)="selectedCategory = cat">
                <span>{{ cat }}</span>
                <span class="column-badge">{{ countByCategory(cat) }}</span>
              </div>
            </li>
          }
        </ul>
      </aside>

      <!-- LISTADO DE REPUESTOS -->
      <section class="catalog-content">
        
        <!-- Búsqueda -->
        <div class="search-bar-container" style="margin-bottom: 1.5rem;">
          <div class="search-input-group">
            <div class="search-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </div>
            <input type="text" class="search-input" [(ngModel)]="searchQuery" placeholder="Buscar por código, pieza o fabricante...">
          </div>
          <div style="font-family: var(--font-mono); font-size: 0.8rem; font-weight: 700;">
            {{ filteredRepuestos().length }} RESULTADOS
          </div>
        </div>

        <!-- Tabla de Repuestos -->
        <div class="table-responsive">
          <table class="brutalist-table">
            <thead>
              <tr>
                <th style="width: 110px;">Código</th>
                <th>Descripción / Refacción</th>
                <th>Categoría</th>
                <th>Fabricante</th>
                <th style="text-align: right;">Precio</th>
                <th style="text-align: center;">Stock</th>
                <th>Estado</th>
                @if (auth.isAdmin()) {
                  <th style="text-align: center;">Ajuste</th>
                }
              </tr>
            </thead>
            <tbody>
              @for (item of filteredRepuestos(); track item.codigo) {
                <tr>
                  <td style="font-family: var(--font-mono); font-weight: 800; color: var(--accent-terracotta);">
                    {{ item.codigo }}
                  </td>
                  <td>
                    <strong>{{ item.descripcion }}</strong>
                    <div style="font-size: 0.75rem; color: #666; font-family: var(--font-mono);">Origen: {{ item.origen }}</div>
                  </td>
                  <td>
                    <span style="font-size: 0.8rem; font-family: var(--font-mono); background: #EEE; padding: 0.15rem 0.45rem; border: 1px solid #CCC;">
                      {{ item.categoria }}
                    </span>
                  </td>
                  <td style="font-family: var(--font-mono);">{{ item.marca }}</td>
                  <td style="font-family: var(--font-mono); font-weight: 800; text-align: right; color: var(--accent-terracotta);">
                    \${{ item.precio | number:'1.2-2' }}
                  </td>
                  <td style="font-family: var(--font-mono); font-weight: 800; text-align: center;">
                    {{ item.stock }}
                  </td>
                  <td>
                    <span class="vehicle-badge" [ngClass]="'badge-' + item.disponibilidad" style="position: static; display: inline-block;">
                      {{ item.disponibilidad_txt }}
                    </span>
                  </td>
                  @if (auth.isAdmin()) {
                    <td style="text-align: center;">
                      <div style="display: inline-flex; gap: 0.25rem;">
                        <button class="btn btn-sm" (click)="adjustStock(item.codigo, -1)" [disabled]="item.stock <= 0">-</button>
                        <button class="btn btn-sm btn-primary" (click)="adjustStock(item.codigo, 1)">+</button>
                      </div>
                    </td>
                  }
                </tr>
              } @empty {
                <tr>
                  <td colspan="8" style="text-align: center; padding: 2rem; font-family: var(--font-mono);">
                    No hay repuestos registrados en esta categoría o búsqueda.
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>

      </section>

    </div>

    <!-- MODAL NUEVO REPUESTO -->
    @if (showAddModal) {
      <div class="modal-backdrop" (click)="showAddModal = false">
        <div class="modal-box" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>Agregar Pieza o Repuesto</h2>
            <button class="btn btn-sm" (click)="showAddModal = false">✕</button>
          </div>
          <form (ngSubmit)="submitNewRepuesto()">
            <div class="modal-body">
              <div class="form-group">
                <label class="form-label">Descripción de la Refacción</label>
                <input type="text" class="form-input" [(ngModel)]="newRepuesto.descripcion" name="descripcion" required placeholder="Ej. Bomba de Agua de Alto Rendimiento">
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div class="form-group">
                  <label class="form-label">Categoría</label>
                  <select class="form-select" [(ngModel)]="newRepuesto.categoria" name="categoria">
                    @for (cat of categorias; track cat) {
                      <option [value]="cat">{{ cat }}</option>
                    }
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Fabricante / Marca</label>
                  <input type="text" class="form-input" [(ngModel)]="newRepuesto.marca" name="marca" required placeholder="Ej. Bosch / Denso">
                </div>
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div class="form-group">
                  <label class="form-label">Precio ($)</label>
                  <input type="number" class="form-input" [(ngModel)]="newRepuesto.precio" name="precio" required placeholder="95.00">
                </div>
                <div class="form-group">
                  <label class="form-label">Stock Inicial</label>
                  <input type="number" class="form-input" [(ngModel)]="newRepuesto.stock" name="stock" required placeholder="10">
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">País de Origen</label>
                <input type="text" class="form-input" [(ngModel)]="newRepuesto.origen" name="origen" placeholder="Alemania / Japón / EUA">
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" (click)="showAddModal = false">Cancelar</button>
              <button type="submit" class="btn btn-primary">Guardar en Catálogo</button>
            </div>
          </form>
        </div>
      </div>
    }
  `
})
export class CatalogoComponent {
  searchQuery = '';
  selectedCategory = 'all';
  showAddModal = false;

  categorias = [
    'Motor',
    'Transmisión',
    'Suspensión y Dirección',
    'Frenos',
    'Sistema eléctrico',
    'Refrigeración',
    'Carrocería'
  ];

  newRepuesto: Partial<Repuesto> = {
    descripcion: '',
    categoria: 'Motor',
    marca: '',
    origen: 'Alemania',
    precio: 100,
    stock: 10
  };

  filteredRepuestos = computed(() => {
    let list = this.postgrest.repuestos();
    if (this.selectedCategory !== 'all') {
      list = list.filter(r => r.categoria === this.selectedCategory);
    }
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(r =>
        r.codigo.toLowerCase().includes(q) ||
        r.descripcion.toLowerCase().includes(q) ||
        r.marca.toLowerCase().includes(q) ||
        r.categoria.toLowerCase().includes(q)
      );
    }
    return list;
  });

  repuestosDisponibles = computed(() => this.postgrest.repuestos().filter(r => r.disponibilidad === 'available'));
  repuestosBajoStock = computed(() => this.postgrest.repuestos().filter(r => r.disponibilidad === 'low-stock'));
  repuestosAgotados = computed(() => this.postgrest.repuestos().filter(r => r.disponibilidad === 'out-of-stock'));

  constructor(
    public postgrest: PostgrestService,
    public auth: AuthService,
    private toast: ToastService
  ) {}

  countByCategory(cat: string): number {
    return this.postgrest.repuestos().filter(r => r.categoria === cat).length;
  }

  printCatalog() {
    window.print();
  }

  openAddModal() {
    this.newRepuesto = {
      descripcion: '',
      categoria: 'Motor',
      marca: '',
      origen: 'Alemania',
      precio: 100,
      stock: 10
    };
    this.showAddModal = true;
  }

  async adjustStock(codigo: string, delta: number) {
    await this.postgrest.updateRepuestoStock(codigo, delta);
  }

  async submitNewRepuesto() {
    if (!this.newRepuesto.descripcion || !this.newRepuesto.marca) {
      this.toast.show('danger', 'Formulario Incompleto', 'Por favor ingresa la descripción y la marca.');
      return;
    }

    const randId = Math.floor(1000 + Math.random() * 9000);
    const codigo = `REP-${randId}`;
    const stock = Number(this.newRepuesto.stock) || 0;
    const disponibilidad = stock === 0 ? 'out-of-stock' : stock < 5 ? 'low-stock' : 'available';
    const disponibilidad_txt = stock === 0 ? 'Agotado' : stock < 5 ? 'Bajo Stock' : 'Disponible';

    const item: Repuesto = {
      codigo,
      descripcion: this.newRepuesto.descripcion!,
      categoria: this.newRepuesto.categoria || 'Motor',
      marca: this.newRepuesto.marca!,
      origen: this.newRepuesto.origen || 'OEM',
      precio: Number(this.newRepuesto.precio) || 50,
      stock,
      disponibilidad,
      disponibilidad_txt,
      imagen: 'REP-GEN'
    };

    await this.postgrest.addRepuesto(item);
    this.showAddModal = false;
  }
}
