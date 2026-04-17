import { inject, Injectable, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import * as signalR from "@microsoft/signalr";
import { environment } from "../../../../../environments/environment.development";
import { OrderEntity } from "../../../domain/entitys/order.entity";
import { ComandaEntity } from "../../../domain/entitys/comandas.entity";
import { OrderMapper } from "../../../aplication/mappers/order.mapper";
import { lastValueFrom } from "rxjs";

@Injectable({ providedIn: 'root' })
export class OrderHubService {
  private hubConnection: signalR.HubConnection | undefined;
  private mapper = inject(OrderMapper);
  private http = inject(HttpClient);

  // --- SIGNALS ---
  // Para la Cocina (Tickets de preparación)
  activeComandas = signal<ComandaEntity[]>([]);
  // Para la Caja (Cuentas y mesas ocupadas)
  activeOrders = signal<OrderEntity[]>([]);

  public async startConnection(restaurantId: number) {
    if (this.hubConnection?.state === signalR.HubConnectionState.Connected) return;

    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl(`${environment.serverUrl}/orderHub`, {
        accessTokenFactory: () => localStorage.getItem('token') || '',
        skipNegotiation: false,
        transport: signalR.HttpTransportType.WebSockets
      })
      .withAutomaticReconnect()
      .build();

    this.registerHandlers();

    try {
      await this.hubConnection.start();
      await this.hubConnection.invoke('JoinRestaurant', restaurantId);
    } catch (err) {
      console.error('Error SignalR:', err);
    }
  }

  private registerHandlers() {
    if (!this.hubConnection) return;

    // --- HANDLER PARA COMANDAS (COCINA) ---
    const handleComandaUpdate = (dto: any) => {
      const updatedComanda = dto as ComandaEntity; 
      this.activeComandas.update(comandas => {
        const index = comandas.findIndex(c => c.id === updatedComanda.id);
        
        if (updatedComanda.status === 'Served') {
          return comandas.filter(c => c.id !== updatedComanda.id);
        }

        if (index !== -1) {
          const newComandas = [...comandas];
          newComandas[index] = updatedComanda;
          return newComandas;
        }
        return [updatedComanda, ...comandas];
      });
    };

    // --- HANDLER PARA ÓRDENES (CAJA) ---
    const handleOrderUpdate = (dto: any) => {
      const updatedOrder = this.mapper.fromDto(dto);
      this.activeOrders.update(orders => {
        const index = orders.findIndex(o => o.id === updatedOrder.id);
        
        // Status 5 = Pagado (Desaparece de la vista de caja de esa mesa)
        if (updatedOrder.status === 5) {
          return orders.filter(o => o.id !== updatedOrder.id);
        }

        if (index !== -1) {
          const newOrders = [...orders];
          newOrders[index] = updatedOrder;
          return newOrders;
        }
        return [updatedOrder, ...orders];
      });
    };

    // --- SUSCRIPCIÓN A EVENTOS ---

    // Eventos de Cocina
    this.hubConnection.on('NewComanda', (dto) => {
      handleComandaUpdate(dto);
      this.playNotificationSound();
    });
    this.hubConnection.on('ComandaServed', handleComandaUpdate);

    // Eventos de Caja / General
    this.hubConnection.on('OrderConfirmed', handleOrderUpdate);
    this.hubConnection.on('OrderUpdated', handleOrderUpdate);
    
    this.hubConnection.on('OrderFinished', (orderId: number) => {
      // Limpiamos ambos flujos
      this.activeComandas.update(c => c.filter(com => com.orderId !== orderId));
      this.activeOrders.update(o => o.filter(ord => ord.id !== orderId));
    });
  }

  /**
   * ACCIÓN: Marcar como servida vía HTTP.
   */
  public async serveComanda(comandaId: number): Promise<void> {
    const url = `${environment.serverUrl}/api/Orders/comandas/${comandaId}/serve`;
    await lastValueFrom(this.http.post(url, {}));
  }

  private playNotificationSound() {
    const audio = new Audio('assets/sounds/ticket-print.mp3');
    audio.play().catch(() => { });
  }

  public stopConnection() {
    this.hubConnection?.stop();
  }

  public clearOrders() {
    this.activeComandas.set([]);
    this.activeOrders.set([]);
  }
}