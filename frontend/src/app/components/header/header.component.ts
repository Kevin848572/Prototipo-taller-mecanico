import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { PostgrestService } from '../../services/postgrest.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="topbar">
      <div class="logo" routerLink="/">
        <div class="logo-icon">V</div>
        <span>S.A.V. Corporativo</span>
      </div>

      <nav aria-label="Navegación principal">
        <ul class="nav-links">
          <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" class="nav-link">Inicio</a></li>
          <li><a routerLink="/inventario" routerLinkActive="active" class="nav-link">Inventario</a></li>
          <li><a routerLink="/servicios" routerLinkActive="active" class="nav-link">Servicios</a></li>
          <li><a routerLink="/clientes" routerLinkActive="active" class="nav-link">Clientes</a></li>
          <li><a routerLink="/reportes" routerLinkActive="active" class="nav-link">Reportes</a></li>
          <li><a routerLink="/catalogo" routerLinkActive="active" class="nav-link">Catálogo</a></li>
        </ul>
      </nav>

      <div class="topbar-actions">
        <!-- Conmutador de Modo Oscuro / Modo Claro -->
        <button 
          type="button" 
          class="theme-toggle-btn" 
          (click)="themeService.toggleTheme()" 
          [title]="themeService.isDark() ? 'Cambiar a Modo Claro' : 'Cambiar a Modo Oscuro'"
          aria-label="Alternar tema de interfaz">
          @if (themeService.isDark()) {
            <!-- Sol para modo claro -->
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
          } @else {
            <!-- Luna para modo oscuro -->
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          }
        </button>

        <!-- Indicador de Conexión PostgREST / Modo Estático -->
        <button type="button" class="status-pill" (click)="openSettings.emit()" title="Configurar conexión API">
          <span class="status-indicator" [ngClass]="postgrest.isLivePostgrest() ? 'online' : 'offline'"></span>
          <span>{{ postgrest.isLivePostgrest() ? 'PostgREST: API En Vivo' : 'Modo: Estático' }}</span>
        </button>

        <!-- Botón de Modo Admin / Visitante -->
        @if (auth.isAdmin()) {
          <button type="button" class="btn btn-sm btn-danger" (click)="auth.logout()">
            Salir Admin
          </button>
        } @else {
          <button type="button" class="btn btn-sm btn-secondary" (click)="openLogin.emit()">
            Entrar Admin
          </button>
        }
      </div>
    </header>

    <!-- Barra de Estado Inferior -->
    <div class="admin-bar">
      <div>
        <span>ROL: </span>
        <strong [style.color]="auth.isAdmin() ? 'var(--accent-yellow)' : '#FFF'">
          {{ auth.isAdmin() ? 'ADMINISTRADOR (Acceso Total)' : 'MODO VISITANTE (Lectura y Pruebas)' }}
        </strong>
      </div>
      <div>
        <span>TEMA: </span>
        <strong [style.color]="themeService.isDark() ? 'var(--accent-yellow)' : '#FFF'">
          {{ themeService.isDark() ? 'MODO OSCURO' : 'MODO CLARO' }}
        </strong>
        <span style="margin-left: 1rem;">| BACKEND: </span>
        <span>{{ postgrest.isLivePostgrest() ? postgrest.postgrestUrl() : 'ESTÁTICO LOCAL' }}</span>
      </div>
    </div>
  `
})
export class HeaderComponent {
  @Output() openLogin = new EventEmitter<void>();
  @Output() openSettings = new EventEmitter<void>();

  constructor(
    public auth: AuthService,
    public postgrest: PostgrestService,
    public themeService: ThemeService
  ) {}
}
