// core/aplication/use-cases/order/GetKitchenOrdersUseCase.ts
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { OrderHubService } from '../../../infraestructure/http/Api/orderHub.service';
import { GetComandasPendingUseCase } from './GetComandasPendingUseCase';


@Injectable({ providedIn: 'root' })
export class GetKitchenComandaUseCase {
  private getComandasPending = inject(GetComandasPendingUseCase);
  private orderHub = inject(OrderHubService);

  /**
   * Exponemos el signal de comandas del Hub.
   * Importante: Asegúrate que en OrderHubService el signal se llame 'activeComandas'
   */
  public comandas = this.orderHub.activeComandas;

  async init(restaurantId: number) {
    // 1. Conectamos el WebSocket primero para no perder eventos durante la carga inicial
    await this.orderHub.startConnection(restaurantId);

    // 2. Carga inicial de datos desde el nuevo servicio de Comandas
    try {
      const initialComandas = await firstValueFrom(this.getComandasPending.execute());
      
      // Seteamos el signal con las comandas reales de cocina
      this.orderHub.activeComandas.set(initialComandas);
      
      console.log('Dashboard de Cocina sincronizado con Comandas.');
    } catch (error) {
      console.error('Error al sincronizar dashboard de cocina:', error);
    }
  }

  async serveComanda(comandaId: number) {
    try {
      // Usamos el método que ya implementamos en el Hub que hace el PUT HTTP
      await this.orderHub.serveComanda(comandaId);

    } catch (error) {
      console.error('Error al despachar comanda:', error);
      throw error;
    }
  }

  stop() {
    this.orderHub.clearOrders(); // O clearComandas si lo renombraste
    this.orderHub.stopConnection();
  }
}