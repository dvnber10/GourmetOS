import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  // Estado privado del tema (false = light, true = dark)
  private darkModeSignal = signal<boolean>(false);

  // Exponemos el valor de forma pública y reactiva
  // Esto es lo que usaremos en los componentes
  isDarkMode = computed(() => this.darkModeSignal());

  constructor() {
    // Al iniciar, verificamos si el usuario ya tenía una preferencia guardada
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      this.setDarkMode(true);
    }
  }

  // Método que te pedía el error (o uno equivalente para obtener el estado)
  getCurrentTheme(): boolean {
    return this.darkModeSignal();
  }

  toggleTheme(): void {
    this.setDarkMode(!this.darkModeSignal());
  }

  private setDarkMode(isDark: boolean): void {
    this.darkModeSignal.set(isDark);
    
    // Aplicamos o removemos la clase al body del HTML
    if (isDark) {
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
    }
  }
}