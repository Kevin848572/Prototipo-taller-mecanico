import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly ADMIN_KEY = 'sav_admin_session';
  private readonly ADMIN_USER_KEY = 'sav_admin_user';

  isAdmin = signal<boolean>(false);
  currentUser = signal<string>('Visitante');

  constructor() {
    this.checkSession();
  }

  checkSession(): boolean {
    if (typeof window !== 'undefined') {
      const isAuth = sessionStorage.getItem(this.ADMIN_KEY) === '1' || localStorage.getItem(this.ADMIN_KEY) === '1';
      const user = sessionStorage.getItem(this.ADMIN_USER_KEY) || localStorage.getItem(this.ADMIN_USER_KEY) || 'Administrador';
      this.isAdmin.set(isAuth);
      this.currentUser.set(isAuth ? user : 'Visitante');
      return isAuth;
    }
    return false;
  }

  login(username: string, password: string, remember: boolean = false): { success: boolean; message: string } {
    if (username.trim().toLowerCase() === 'admin' && password === 'SAV-2026!') {
      if (typeof window !== 'undefined') {
        sessionStorage.setItem(this.ADMIN_KEY, '1');
        sessionStorage.setItem(this.ADMIN_USER_KEY, 'Administrador');
        if (remember) {
          localStorage.setItem(this.ADMIN_KEY, '1');
          localStorage.setItem(this.ADMIN_USER_KEY, 'Administrador');
        } else {
          localStorage.removeItem(this.ADMIN_KEY);
          localStorage.removeItem(this.ADMIN_USER_KEY);
        }
      }
      this.isAdmin.set(true);
      this.currentUser.set('Administrador');
      return { success: true, message: 'Sesión iniciada como Administrador S.A.V.' };
    }
    return { success: false, message: 'Credenciales inválidas. Usa usuario: admin y clave: SAV-2026!' };
  }

  logout(): void {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem(this.ADMIN_KEY);
      sessionStorage.removeItem(this.ADMIN_USER_KEY);
      localStorage.removeItem(this.ADMIN_KEY);
      localStorage.removeItem(this.ADMIN_USER_KEY);
    }
    this.isAdmin.set(false);
    this.currentUser.set('Visitante');
  }
}
