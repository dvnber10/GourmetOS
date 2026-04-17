import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { GetAllTablesUseCase } from '../../../../core/aplication/use-cases/tables/GetAllTablesUseCase';
import { GetOrderByTableUseCase } from '../../../../core/aplication/use-cases/order/GetOrderByTableUseCase';
import { GetMethodsUseCase } from '../../../../core/aplication/use-cases/payment/getMethodsUseCase';
import { TableEntity } from '../../../../core/domain/entitys/table.entity';
import { ThemeService } from '../../../../core/aplication/services/theme.service';
import { firstValueFrom } from 'rxjs';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { NavbarComponent } from '../../components/navbar-component/navbar-component';
import { LoaderComponent } from '../../../auth/components/loader-component/loader-component';
import { Router } from '@angular/router';
import { OrderHubService } from '../../../../core/infraestructure/http/Api/orderHub.service';
import { ProcessPaymentUseCase } from '../../../../core/aplication/use-cases/payment/ProcessPaymentUseCase';
import { PaymentRequestDto } from '../../../../core/infraestructure/dto/request/Payments/PaymentsRequestDto';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-cashier',
  standalone: true,
  imports: [
    CommonModule, MatIconModule, MatButtonModule, 
    MatChipsModule, MatDialogModule, NavbarComponent, LoaderComponent
  ],
  templateUrl: './cashier.html',
  styleUrl: './cashier.scss',
})
export class Cashier implements OnInit {
  currentStep = signal<number>(1);
  tables = signal<TableEntity[]>([]);
  isLoading = signal(false);
  paymentMethods = signal<string[]>([]);
  
  private hubService = inject(OrderHubService);
  activeOrders = this.hubService.activeOrders; 

  private tableUseCase = inject(GetAllTablesUseCase);
  private getOrderByTableUseCase = inject(GetOrderByTableUseCase); 
  private paymentMethodsUseCase = inject(GetMethodsUseCase);
  private processPaymentUseCase = inject(ProcessPaymentUseCase);
  public themeService = inject(ThemeService);
  private dialog = inject(MatDialog);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  // Computed: Consolidado de la cuenta CORREGIDO
  selectedOrder = computed(() => {
    const orders = this.activeOrders();
    if (orders.length === 0) return null;

    // Usamos 'items' directamente de la OrderEntity (ya no existe 'comandas')
    const allItems = orders.flatMap(o => o.items ?? []);

    return {
      tableId: orders[0].tableId,
      tableNumber: orders[0].tableNumber,
      items: allItems,
      total: orders.reduce((acc, o) => acc + (o.total ?? 0), 0),
      orderIds: orders.map(o => o.id),
      // Si el status es menor a 4 (Ready/Served), significa que aún hay platos pendientes
      hasPendingComandas: orders.some(o => o.status < 4)
    };
  });

  async ngOnInit() {
    await this.loadTables();
    await this.hubService.startConnection(1); 
  }

  async loadTables() {
    this.isLoading.set(true);
    try {
      const tables = await firstValueFrom(this.tableUseCase.execute(1));
      this.tables.set(tables);
    } finally {
      this.isLoading.set(false);
    }
  }

  async goToDetail(table: TableEntity) {
    if (table.status !== 'OCCUPIED') {
      this.router.navigate(['/dashboard/see-table', table.id]);
      return;
    }

    this.isLoading.set(true);
    try {
      const tableOrders = await firstValueFrom(this.getOrderByTableUseCase.execute(table.id.toString()));
      
      // Filtramos las que no estén pagadas (Status 5 según tu lógica)
      const unpaidOrders = tableOrders.filter(o => o.status !== 5);
      this.activeOrders.set(unpaidOrders);
      
      this.currentStep.set(2);
    } catch (error) {
      console.error('Error al cargar órdenes de la mesa:', error);
    } finally {
      this.isLoading.set(false);
    }
  }

  async openPaymentModal(templateRef: any) {
    if (this.selectedOrder()?.hasPendingComandas) {
      if (!confirm('¡Atención! Hay platos que aún no han sido marcados como listos en cocina. ¿Deseas cerrar la cuenta de todos modos?')) {
        return;
      }
    }

    await this.loadPaymentMethods();
    this.dialog.open(templateRef, { width: '450px' });
  }

  async completePayment(method: string) {
  this.isLoading.set(true);
  try {
    const ordersToClose = this.activeOrders();
    const orderIds = ordersToClose.map(o => o.id);

    // Creamos las promesas usando el nuevo Caso de Uso de Pagos
    const paymentPromises = ordersToClose.map(order => {
      const paymentRequest: PaymentRequestDto = {
        method: method
      };

      // Ejecutamos el caso de uso específico de pagos
      return firstValueFrom(this.processPaymentUseCase.execute(order.tableId, paymentRequest));
    });

    // Esperamos a que todos los pagos se procesen en el backend
    await Promise.all(paymentPromises);
    
    // ÉXITO: Limpiamos la UI
    this.snackBar.open('¡Pago procesado y cuenta cerrada!', 'Cerrar', { duration: 3000 });
    
    this.dialog.closeAll();
    this.currentStep.set(1);
    this.activeOrders.set([]); 
    
    // Refrescamos las mesas para que aparezcan como LIBRES (Status 1/Available)
    await this.loadTables(); 
    
  } catch (error) {
    console.error('Error al procesar pago con el nuevo Caso de Uso:', error);
    this.snackBar.open('Hubo un error al procesar el pago. Intenta de nuevo.', 'OK');
  } finally {
    this.isLoading.set(false);
  }
}

  async loadPaymentMethods() {
    try {
      const response: any = await firstValueFrom(this.paymentMethodsUseCase.execute());
      this.paymentMethods.set(response.supportedMethods || []);
    } catch (e) {
      this.paymentMethods.set(['Efectivo', 'Tarjeta']); // Fallback por si falla el endpoint
    }
  }

  getMethodIcon(method: string): string {
    const icons: { [key: string]: string } = {
      'card': 'credit_card',
      'cash': 'payments',
      'transfer': 'account_balance'
    };
    return icons[method.toLowerCase()] || 'help_outline';
  }
  goTotable(id: number){
    this.router.navigate(['/dashboard/see-table', id])
  }
}