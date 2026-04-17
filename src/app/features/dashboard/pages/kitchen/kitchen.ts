import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { firstValueFrom } from 'rxjs';

// Material & UI
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { NavbarComponent } from '../../components/navbar-component/navbar-component';
import { LoaderComponent } from '../../../auth/components/loader-component/loader-component';

// Use Cases & Service

import { GetProfileUseCase } from '../../../../core/aplication/use-cases/users/GetProfileUseCase';
import { ThemeService } from '../../../../core/aplication/services/theme.service';
import { GetKitchenComandaUseCase } from '../../../../core/aplication/use-cases/comanda/GetKitckenComandaUseCase';

@Component({
  selector: 'app-kitchen',
  standalone: true,
  imports: [
    CommonModule, MatIconModule, MatSnackBarModule,
    NavbarComponent, LoaderComponent
  ],
  templateUrl: './kitchen.html',
  styleUrls: ['./kitchen.scss']
})
export class Kitchen implements OnInit {
  // Inyectamos el UseCase que ahora maneja Comandas
  public kitchenUseCase = inject(GetKitchenComandaUseCase);
  public themeService = inject(ThemeService);
  private getProfile = inject(GetProfileUseCase);
  private snackBar = inject(MatSnackBar);

  isLoading = signal(false);

  // Computed property para mantener las comandas ordenadas por tiempo (FIFO)
  // Se actualiza automáticamente cuando el signal en el UseCase cambia
  public sortedComandas = computed(() => {
    return [...this.kitchenUseCase.comandas()].sort((a, b) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
  });

  async ngOnInit(): Promise<void> {
    this.isLoading.set(true);
    try {
      // Obtenemos el perfil para saber qué restaurante conectar
      const userProfile = await firstValueFrom(this.getProfile.execute());
      const restaurantId = userProfile?.restaurantId || 0; 

      if (restaurantId !== 0) {
        // Inicializa la carga HTTP de comandas/pending y conecta el WebSocket
        await this.kitchenUseCase.init(restaurantId);
      } else {
        this.snackBar.open('No se encontró ID de restaurante', 'Cerrar', { duration: 3000 });
      }
    } catch (error) {
      console.error('Kitchen Init Error:', error);
      this.snackBar.open('Error de conexión con el servidor de cocina', 'Cerrar', { duration: 5000 });
    } finally {
      this.isLoading.set(false);
    }
  }

  /**
   * Despacha una comanda específica.
   * Llama al UseCase que a su vez ejecuta el PUT HTTP.
   */
  async serveComanda(comandaId: number) {
    try {
      await this.kitchenUseCase.serveComanda(comandaId);
      this.snackBar.open(`Comanda #${comandaId} despachada`, 'OK', { duration: 2000 });
    } catch (error) {
      console.error('Serve Comanda Error:', error);
      this.snackBar.open('Error al intentar despachar la comanda', 'Reintentar');
    }
  }

  /**
   * Calcula los minutos transcurridos desde que se creó la comanda
   */
  getWaitTime(createdAt: string | Date): number {
    const start = new Date(createdAt).getTime();
    const now = new Date().getTime();
    const diffMs = now - start;
    return Math.floor(diffMs / 60000);
  }

  /**
   * Devuelve la clase de CSS según el tiempo de espera
   */
  getPriorityClass(createdAt: string | Date): string {
    const mins = this.getWaitTime(createdAt);
    if (mins >= 15) return 'priority-danger';   // Rojo: Mucho retraso
    if (mins >= 8) return 'priority-warning';   // Amarillo: En espera
    return 'priority-new';                      // Verde/Azul: Reciente
  }
}