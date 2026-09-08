import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-login-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="modal-backdrop" (click)="close.emit()">
      <div class="modal-box" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2>Acceso de Administrador</h2>
          <button class="btn btn-sm" (click)="close.emit()">✕</button>
        </div>
        <form (ngSubmit)="submitLogin()">
          <div class="modal-body">
            <div style="background-color: var(--accent-yellow); padding: 0.75rem; border: 2px solid var(--border-color); font-family: var(--font-mono); font-size: 0.78rem; margin-bottom: 0.5rem;">
              <strong>Credenciales por Defecto (Entorno de Prototipo):</strong><br>
              Usuario: <code>admin</code><br>
              Contraseña: <code>SAV-2026!</code>
            </div>

            <div class="form-group">
              <label class="form-label">Usuario</label>
              <input type="text" class="form-input" [(ngModel)]="username" name="username" required autocomplete="username" placeholder="admin">
            </div>

            <div class="form-group">
              <label class="form-label">Contraseña</label>
              <input type="password" class="form-input" [(ngModel)]="password" name="password" required autocomplete="current-password" placeholder="••••••••">
            </div>

            <div class="form-group" style="display: flex; align-items: center; gap: 0.6rem; margin-top: 0.5rem;">
              <input type="checkbox" id="adminRemember" [(ngModel)]="rememberMe" name="rememberMe" style="width: 18px; height: 18px; accent-color: var(--accent-sage); cursor: pointer;">
              <label for="adminRemember" class="form-label" style="margin-bottom: 0; cursor: pointer; font-size: 0.85rem;">Mantener sesión iniciada (Recordar)</label>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" (click)="close.emit()">Cancelar</button>
            <button type="submit" class="btn btn-primary">Ingresar al Sistema</button>
          </div>
        </form>
      </div>
    </div>
  `
})
export class LoginModalComponent {
  @Output() close = new EventEmitter<void>();
  username = 'admin';
  password = '';
  rememberMe = true;

  constructor(
    private auth: AuthService,
    private toast: ToastService
  ) {}

  submitLogin() {
    const res = this.auth.login(this.username, this.password, this.rememberMe);
    if (res.success) {
      this.toast.show('success', 'Bienvenido', res.message);
      this.close.emit();
    } else {
      this.toast.show('danger', 'Error de Acceso', res.message);
    }
  }
}
