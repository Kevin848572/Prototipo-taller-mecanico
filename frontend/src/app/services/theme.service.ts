import { Injectable, signal, effect } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly THEME_KEY = 'sav_theme_mode';
  theme = signal<ThemeMode>('light');

  constructor() {
    this.initTheme();

    // Sincronizar clase CSS en el elemento raíz cada vez que el Signal cambia
    effect(() => {
      const current = this.theme();
      if (typeof document !== 'undefined') {
        const body = document.body;
        if (current === 'dark') {
          body.classList.add('dark-theme');
          body.classList.remove('light-theme');
          document.documentElement.setAttribute('data-theme', 'dark');
        } else {
          body.classList.add('light-theme');
          body.classList.remove('dark-theme');
          document.documentElement.setAttribute('data-theme', 'light');
        }
      }
    });
  }

  private initTheme(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = localStorage.getItem(this.THEME_KEY) as ThemeMode | null;
      if (saved === 'light' || saved === 'dark') {
        this.theme.set(saved);
        return;
      }

      // Si no hay preferencia guardada, verificar el esquema del sistema operativo
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        this.theme.set('dark');
        return;
      }
    }
    this.theme.set('light');
  }

  toggleTheme(): void {
    const next: ThemeMode = this.theme() === 'light' ? 'dark' : 'light';
    this.setTheme(next);
  }

  setTheme(mode: ThemeMode): void {
    this.theme.set(mode);
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(this.THEME_KEY, mode);
    }
  }

  isDark(): boolean {
    return this.theme() === 'dark';
  }
}
