import { Injectable, signal } from '@angular/core';
import { ToastMessage } from '../models/workshop.models';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  toasts = signal<ToastMessage[]>([]);
  private nextId = 1;

  show(tipo: 'success' | 'warning' | 'danger' | 'info', titulo: string, mensaje: string) {
    const id = this.nextId++;
    const toast: ToastMessage = { id, tipo, titulo, mensaje };
    this.toasts.update(list => [...list, toast]);

    setTimeout(() => {
      this.remove(id);
    }, 4500);
  }

  remove(id: number) {
    this.toasts.update(list => list.filter(t => t.id !== id));
  }
}
