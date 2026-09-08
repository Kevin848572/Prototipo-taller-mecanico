export interface Vehiculo {
  id: string;
  marca: string;
  modelo: string;
  precio: string;
  imagen: string;
  estado: 'available' | 'maintenance' | 'reserved';
  estado_txt: string;
  anio: string;
  motor: string;
  transmision: string;
  kilometraje: string;
}

export interface Repuesto {
  codigo: string;
  descripcion: string;
  marca: string;
  origen: string;
  categoria: string;
  precio: number;
  disponibilidad: 'available' | 'low-stock' | 'out-of-stock';
  disponibilidad_txt: string;
  imagen: string;
  stock: number;
}

export interface Cliente {
  id: string;
  nombre: string;
  telefono: string;
  email: string;
  vehiculo_asociado: string;
  vehiculo_id?: string;
  visitas_taller: number;
  estado: 'activo' | 'inactivo';
}

export interface ServicioOrden {
  id: string;
  vehiculo: string;
  cliente_nombre: string;
  falla_diagnostico: string;
  tecnico: string;
  columna_estado: 'diagnostico' | 'repuestos' | 'reparacion' | 'listo';
  fecha: string;
  costo_estimado: number;
}

export interface ToastMessage {
  id: number;
  tipo: 'success' | 'warning' | 'danger' | 'info';
  titulo: string;
  mensaje: string;
}
