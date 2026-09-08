import { Injectable, signal, computed } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Vehiculo, Repuesto, Cliente, ServicioOrden } from '../models/workshop.models';
import {
  INITIAL_VEHICULOS,
  INITIAL_REPUESTOS,
  INITIAL_CLIENTES,
  INITIAL_SERVICIOS
} from '../data/initial-seeds';
import { ToastService } from './toast.service';

@Injectable({
  providedIn: 'root'
})
export class PostgrestService {
  // Configuración de endpoint PostgREST
  private readonly STORAGE_PREFIX = 'sav_proto_v2_';
  private readonly URL_KEY = 'sav_postgrest_url';
  private readonly FORCE_STATIC_KEY = 'sav_force_static';

  postgrestUrl = signal<string>('http://localhost:3000');
  isLivePostgrest = signal<boolean>(false);
  forceStaticMode = signal<boolean>(false);
  isChecking = signal<boolean>(false);

  // Estados de datos reactivos (Signals)
  vehiculos = signal<Vehiculo[]>([]);
  repuestos = signal<Repuesto[]>([]);
  clientes = signal<Cliente[]>([]);
  servicios = signal<ServicioOrden[]>([]);

  // Estadísticas calculadas reactivamente
  vehiculosDisponibles = computed(() => this.vehiculos().filter(v => v.estado === 'available').length);
  vehiculosEnTaller = computed(() => this.vehiculos().filter(v => v.estado === 'maintenance').length);
  vehiculosReservados = computed(() => this.vehiculos().filter(v => v.estado === 'reserved').length);

  serviciosActivos = computed(() => this.servicios().filter(s => s.columna_estado !== 'listo').length);
  serviciosCompletados = computed(() => this.servicios().filter(s => s.columna_estado === 'listo').length);

  clientesActivos = computed(() => this.clientes().filter(c => c.estado === 'activo').length);

  constructor(
    private http: HttpClient,
    private toast: ToastService
  ) {
    this.loadSettings();
    this.initData();
  }

  private loadSettings(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      const savedUrl = localStorage.getItem(this.URL_KEY);
      if (savedUrl) {
        this.postgrestUrl.set(savedUrl);
      }
      const savedStatic = localStorage.getItem(this.FORCE_STATIC_KEY);
      if (savedStatic !== null) {
        this.forceStaticMode.set(savedStatic === 'true');
      }
    }
  }

  setPostgrestUrl(url: string): void {
    const cleanUrl = url.trim().replace(/\/$/, '');
    this.postgrestUrl.set(cleanUrl);
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(this.URL_KEY, cleanUrl);
    }
    this.checkConnectionAndLoad();
  }

  toggleForceStaticMode(force: boolean): void {
    this.forceStaticMode.set(force);
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(this.FORCE_STATIC_KEY, force ? 'true' : 'false');
    }
    if (force) {
      this.isLivePostgrest.set(false);
      this.loadLocalData();
      this.toast.show('info', 'Modo Estático Activado', 'Operando de forma autónoma con persistencia local.');
    } else {
      this.checkConnectionAndLoad();
    }
  }

  async initData(): Promise<void> {
    if (this.forceStaticMode()) {
      this.loadLocalData();
      return;
    }
    await this.checkConnectionAndLoad();
  }

  async checkConnectionAndLoad(): Promise<boolean> {
    this.isChecking.set(true);
    const url = this.postgrestUrl();

    try {
      // Prueba de ping al endpoint de vehiculos de PostgREST con timeout corto
      const test = await firstValueFrom(
        this.http.get<Vehiculo[]>(`${url}/vehiculos?limit=1`, {
          headers: new HttpHeaders({ 'Accept': 'application/json' })
        })
      );

      this.isLivePostgrest.set(true);
      this.isChecking.set(false);
      await this.loadFromPostgrest();
      this.toast.show('success', 'PostgREST Conectado', `Sincronizado con API en ${url}`);
      return true;
    } catch (err) {
      this.isLivePostgrest.set(false);
      this.isChecking.set(false);
      this.loadLocalData();
      // Informar amigablemente que está en modo estático
      console.log('PostgREST no disponible en ' + url + '. Iniciando en Modo Estático Autónomo.');
      return false;
    }
  }

  // --- CARGA DESDE POSTGREST ---
  private async loadFromPostgrest(): Promise<void> {
    const url = this.postgrestUrl();
    try {
      const [v, r, c, s] = await Promise.all([
        firstValueFrom(this.http.get<Vehiculo[]>(`${url}/vehiculos?order=id.asc`)),
        firstValueFrom(this.http.get<Repuesto[]>(`${url}/repuestos?order=codigo.asc`)),
        firstValueFrom(this.http.get<Cliente[]>(`${url}/clientes?order=id.asc`)),
        firstValueFrom(this.http.get<ServicioOrden[]>(`${url}/servicios_ordenes?order=id.desc`))
      ]);

      this.vehiculos.set(v || []);
      this.repuestos.set(r || []);
      this.clientes.set(c || []);
      this.servicios.set(s || []);

      // Sincronizar copia local de respaldo
      this.saveLocalBackup();
    } catch (error) {
      console.error('Error cargando datos de PostgREST:', error);
      this.loadLocalData();
    }
  }

  // --- CARGA DESDE MOCK LOCAL (MODO ESTÁTICO) ---
  private loadLocalData(): void {
    if (typeof window === 'undefined' || !window.localStorage) {
      this.vehiculos.set(INITIAL_VEHICULOS);
      this.repuestos.set(INITIAL_REPUESTOS);
      this.clientes.set(INITIAL_CLIENTES);
      this.servicios.set(INITIAL_SERVICIOS);
      return;
    }

    const vSaved = localStorage.getItem(this.STORAGE_PREFIX + 'vehiculos');
    const rSaved = localStorage.getItem(this.STORAGE_PREFIX + 'repuestos');
    const cSaved = localStorage.getItem(this.STORAGE_PREFIX + 'clientes');
    const sSaved = localStorage.getItem(this.STORAGE_PREFIX + 'servicios');

    this.vehiculos.set(vSaved ? JSON.parse(vSaved) : INITIAL_VEHICULOS);
    this.repuestos.set(rSaved ? JSON.parse(rSaved) : INITIAL_REPUESTOS);
    this.clientes.set(cSaved ? JSON.parse(cSaved) : INITIAL_CLIENTES);
    this.servicios.set(sSaved ? JSON.parse(sSaved) : INITIAL_SERVICIOS);

    this.saveLocalBackup();
  }

  private saveLocalBackup(): void {
    if (typeof window === 'undefined' || !window.localStorage) return;
    localStorage.setItem(this.STORAGE_PREFIX + 'vehiculos', JSON.stringify(this.vehiculos()));
    localStorage.setItem(this.STORAGE_PREFIX + 'repuestos', JSON.stringify(this.repuestos()));
    localStorage.setItem(this.STORAGE_PREFIX + 'clientes', JSON.stringify(this.clientes()));
    localStorage.setItem(this.STORAGE_PREFIX + 'servicios', JSON.stringify(this.servicios()));
  }

  // ==========================================
  // OPERACIONES CRUD: VEHÍCULOS
  // ==========================================
  async addVehiculo(item: Vehiculo): Promise<boolean> {
    if (this.isLivePostgrest()) {
      try {
        await firstValueFrom(
          this.http.post(`${this.postgrestUrl()}/vehiculos`, item, {
            headers: new HttpHeaders({
              'Content-Type': 'application/json',
              'Prefer': 'return=representation'
            })
          })
        );
      } catch (e) {
        this.toast.show('warning', 'Aviso PostgREST', 'Guardando en caché estática local.');
      }
    }

    this.vehiculos.update(list => [item, ...list]);
    this.saveLocalBackup();
    this.toast.show('success', 'Vehículo Registrado', `${item.marca} ${item.modelo} añadido al inventario.`);
    return true;
  }

  async updateVehiculo(item: Vehiculo): Promise<boolean> {
    if (this.isLivePostgrest()) {
      try {
        await firstValueFrom(
          this.http.patch(`${this.postgrestUrl()}/vehiculos?id=eq.${item.id}`, item, {
            headers: new HttpHeaders({
              'Content-Type': 'application/json',
              'Prefer': 'return=representation'
            })
          })
        );
      } catch (e) {
        console.warn('Error al actualizar en PostgREST', e);
      }
    }

    this.vehiculos.update(list => list.map(v => v.id === item.id ? item : v));
    this.saveLocalBackup();
    this.toast.show('success', 'Vehículo Actualizado', `Ficha de ${item.marca} actualizada correctamente.`);
    return true;
  }

  async deleteVehiculo(id: string): Promise<boolean> {
    if (this.isLivePostgrest()) {
      try {
        await firstValueFrom(
          this.http.delete(`${this.postgrestUrl()}/vehiculos?id=eq.${id}`)
        );
      } catch (e) {
        console.warn('Error al eliminar en PostgREST', e);
      }
    }

    this.vehiculos.update(list => list.filter(v => v.id !== id));
    this.saveLocalBackup();
    this.toast.show('danger', 'Vehículo Removido', `Registro ${id} eliminado.`);
    return true;
  }

  // ==========================================
  // OPERACIONES CRUD: REPUESTOS
  // ==========================================
  async addRepuesto(item: Repuesto): Promise<boolean> {
    if (this.isLivePostgrest()) {
      try {
        await firstValueFrom(
          this.http.post(`${this.postgrestUrl()}/repuestos`, item, {
            headers: new HttpHeaders({
              'Content-Type': 'application/json',
              'Prefer': 'return=representation'
            })
          })
        );
      } catch (e) {
        console.warn(e);
      }
    }

    this.repuestos.update(list => [item, ...list]);
    this.saveLocalBackup();
    this.toast.show('success', 'Repuesto Agregado', `${item.descripcion} agregado al catálogo.`);
    return true;
  }

  async updateRepuestoStock(codigo: string, delta: number): Promise<void> {
    const repuesto = this.repuestos().find(r => r.codigo === codigo);
    if (!repuesto) return;

    const newStock = Math.max(0, repuesto.stock + delta);
    const disponibilidad = newStock === 0 ? 'out-of-stock' : newStock < 5 ? 'low-stock' : 'available';
    const disponibilidad_txt = newStock === 0 ? 'Agotado' : newStock < 5 ? 'Bajo Stock' : 'Disponible';

    const updated: Repuesto = { ...repuesto, stock: newStock, disponibilidad, disponibilidad_txt };

    if (this.isLivePostgrest()) {
      try {
        await firstValueFrom(
          this.http.patch(`${this.postgrestUrl()}/repuestos?codigo=eq.${codigo}`, {
            stock: newStock,
            disponibilidad,
            disponibilidad_txt
          })
        );
      } catch (e) {
        console.warn(e);
      }
    }

    this.repuestos.update(list => list.map(r => r.codigo === codigo ? updated : r));
    this.saveLocalBackup();
    this.toast.show('info', 'Stock Modificado', `Nuevo stock para ${codigo}: ${newStock} unidades`);
  }

  // ==========================================
  // OPERACIONES CRUD: CLIENTES
  // ==========================================
  async addCliente(item: Cliente): Promise<boolean> {
    if (this.isLivePostgrest()) {
      try {
        await firstValueFrom(
          this.http.post(`${this.postgrestUrl()}/clientes`, item, {
            headers: new HttpHeaders({
              'Content-Type': 'application/json',
              'Prefer': 'return=representation'
            })
          })
        );
      } catch (e) {
        console.warn(e);
      }
    }

    this.clientes.update(list => [item, ...list]);
    this.saveLocalBackup();
    this.toast.show('success', 'Cliente Registrado', `${item.nombre} registrado con éxito.`);
    return true;
  }

  // ==========================================
  // OPERACIONES CRUD: SERVICIOS
  // ==========================================
  async addServicio(item: ServicioOrden): Promise<boolean> {
    if (this.isLivePostgrest()) {
      try {
        await firstValueFrom(
          this.http.post(`${this.postgrestUrl()}/servicios_ordenes`, item, {
            headers: new HttpHeaders({
              'Content-Type': 'application/json',
              'Prefer': 'return=representation'
            })
          })
        );
      } catch (e) {
        console.warn(e);
      }
    }

    this.servicios.update(list => [item, ...list]);
    this.saveLocalBackup();
    this.toast.show('success', 'Orden Creada', `Orden ${item.id} iniciada para ${item.vehiculo}.`);
    return true;
  }

  async updateServicioEstado(id: string, nuevoEstado: 'diagnostico' | 'repuestos' | 'reparacion' | 'listo'): Promise<void> {
    if (this.isLivePostgrest()) {
      try {
        await firstValueFrom(
          this.http.patch(`${this.postgrestUrl()}/servicios_ordenes?id=eq.${id}`, { columna_estado: nuevoEstado })
        );
      } catch (e) {
        console.warn(e);
      }
    }

    this.servicios.update(list =>
      list.map(s => s.id === id ? { ...s, columna_estado: nuevoEstado } : s)
    );
    this.saveLocalBackup();
    this.toast.show('info', 'Estado de Orden Actualizado', `Orden ${id} movida a ${nuevoEstado.toUpperCase()}.`);
  }

  // Reiniciar datos al valor de fábrica (seeds)
  resetToDefaultSeeds(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem(this.STORAGE_PREFIX + 'vehiculos');
      localStorage.removeItem(this.STORAGE_PREFIX + 'repuestos');
      localStorage.removeItem(this.STORAGE_PREFIX + 'clientes');
      localStorage.removeItem(this.STORAGE_PREFIX + 'servicios');
    }
    this.vehiculos.set(INITIAL_VEHICULOS);
    this.repuestos.set(INITIAL_REPUESTOS);
    this.clientes.set(INITIAL_CLIENTES);
    this.servicios.set(INITIAL_SERVICIOS);
    this.saveLocalBackup();
    this.toast.show('warning', 'Restablecimiento Completo', 'Se han restaurado los datos originales del prototipo.');
  }
}
