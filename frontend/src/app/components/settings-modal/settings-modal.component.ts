import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PostgrestService } from '../../services/postgrest.service';

@Component({
  selector: 'app-settings-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="modal-backdrop" (click)="close.emit()">
      <div class="modal-box" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2>Configuración de Conexión y Backend</h2>
          <button class="btn btn-sm" (click)="close.emit()">✕</button>
        </div>
        <div class="modal-body">
          <div style="background-color: #F8F6F0; border: 2px solid var(--border-color); padding: 1rem; font-size: 0.85rem;">
            <strong>Arquitectura Dual S.A.V.</strong><br>
            La aplicación puede operar en dos modos:
            <ul style="margin: 0.5rem 0 0 1.25rem; font-family: var(--font-mono); font-size: 0.78rem;">
              <li><strong>Modo PostgREST API:</strong> Conecta directamente a la API REST de PostgreSQL (por defecto en <code>http://localhost:3000</code>).</li>
              <li><strong>Modo Estático Autónomo:</strong> Ejecución 100% en cliente con persistencia local en <code>localStorage</code> (ideal para demostraciones, GitHub Pages o cuando Docker/PostgREST está apagado).</li>
            </ul>
          </div>

          <div class="form-group">
            <label class="form-label">URL del Servidor PostgREST</label>
            <input type="text" class="form-input" [(ngModel)]="apiUrl" placeholder="http://localhost:3000">
            <small style="font-family: var(--font-mono); font-size: 0.75rem; color: #666;">
              Endpoint base generado por PostgREST para el esquema público.
            </small>
          </div>

          <div class="form-group" style="margin-top: 0.5rem;">
            <label class="form-label" style="display: flex; align-items: center; gap: 0.6rem; cursor: pointer;">
              <input type="checkbox" [(ngModel)]="forceStatic" style="width: 18px; height: 18px; accent-color: var(--accent-terracotta);">
              Forzar Modo Estático Offline (Sin Backend)
            </label>
            <small style="font-family: var(--font-mono); font-size: 0.75rem; color: #666;">
              Activa la simulación local y desactiva las peticiones de red hacia PostgREST.
            </small>
          </div>

          <div style="border-top: 2px solid #DDD; padding-top: 1rem; display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-weight: 800; font-size: 0.82rem; text-transform: uppercase;">Restablecer Prototipo</div>
              <small style="font-family: var(--font-mono); font-size: 0.72rem; color: #888;">Restaura los datos semilla originales.</small>
            </div>
            <button type="button" class="btn btn-sm btn-danger" (click)="resetSeeds()">Reiniciar Datos</button>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" (click)="close.emit()">Cerrar</button>
          <button type="button" class="btn btn-primary" (click)="saveSettings()">Guardar y Probar Conexión</button>
        </div>
      </div>
    </div>
  `
})
export class SettingsModalComponent {
  @Output() close = new EventEmitter<void>();
  apiUrl: string = '';
  forceStatic: boolean = false;

  constructor(public postgrest: PostgrestService) {
    this.apiUrl = this.postgrest.postgrestUrl();
    this.forceStatic = this.postgrest.forceStaticMode();
  }

  saveSettings() {
    this.postgrest.toggleForceStaticMode(this.forceStatic);
    this.postgrest.setPostgrestUrl(this.apiUrl);
    this.close.emit();
  }

  resetSeeds() {
    if (confirm('¿Deseas restaurar los datos semilla iniciales de vehículos, repuestos, clientes y servicios?')) {
      this.postgrest.resetToDefaultSeeds();
      this.close.emit();
    }
  }
}
