import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { InventarioComponent } from './pages/inventario/inventario.component';
import { ServiciosComponent } from './pages/servicios/servicios.component';
import { ClientesComponent } from './pages/clientes/clientes.component';
import { ReportesComponent } from './pages/reportes/reportes.component';
import { CatalogoComponent } from './pages/catalogo/catalogo.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent, title: 'S.A.V. - Taller Mecánico' },
  { path: 'inventario', component: InventarioComponent, title: 'S.A.V. - Inventario' },
  { path: 'servicios', component: ServiciosComponent, title: 'S.A.V. - Servicios y Taller' },
  { path: 'clientes', component: ClientesComponent, title: 'S.A.V. - Directorio de Clientes' },
  { path: 'reportes', component: ReportesComponent, title: 'S.A.V. - Reportes y Métricas' },
  { path: 'catalogo', component: CatalogoComponent, title: 'S.A.V. - Catálogo de Repuestos' },
  { path: '**', redirectTo: '' }
];
