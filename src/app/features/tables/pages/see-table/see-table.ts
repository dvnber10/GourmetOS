import { Component, computed, inject, signal, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

// Material
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDividerModule } from '@angular/material/divider';

// Entities & Use Cases
import { CategoryEntity } from '../../../../core/domain/entitys/category.entity';
import { ProductEntity } from '../../../../core/domain/entitys/product.entity';
import { OrderEntity, OrderItemEntity } from '../../../../core/domain/entitys/order.entity';
import { CategoryGetAllUseCase } from '../../../../core/aplication/use-cases/category/CategoryGetAllUseCase';
import { GetProductByCategoryUseCase } from '../../../../core/aplication/use-cases/product/GetProductByCategoryUseCase';
import { UpdateOrderUseCase } from '../../../../core/aplication/use-cases/order/UpdateOrderUseCase';
import { CreateOrderUseCase } from '../../../../core/aplication/use-cases/order/CreateOrderUseCase';
import { GetOrderByTableUseCase } from '../../../../core/aplication/use-cases/order/GetOrderByTableUseCase';
import { OrderRequestDto } from '../../../../core/infraestructure/dto/request/Order/OrderRequestDto';
import { LoaderComponent } from '../../../auth/components/loader-component/loader-component';
import { ThemeService } from '../../../../core/aplication/services/theme.service';

interface CartItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
}

@Component({
  selector: 'app-see-table',
  standalone: true,
  imports: [
    CommonModule, MatCardModule, MatIconModule, MatButtonModule,
    MatProgressSpinnerModule, MatSnackBarModule, MatDividerModule, LoaderComponent
  ],
  templateUrl: './see-table.html',
  styleUrl: './see-table.scss',
})
export class SeeTable implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);
  public themeService = inject(ThemeService);
  private location = inject(Location);

  private productsByCategoryUseCase = inject(GetProductByCategoryUseCase);
  private categoriesUseCase = inject(CategoryGetAllUseCase);
  private updateOrderUseCase = inject(UpdateOrderUseCase);
  private createOrderUseCase = inject(CreateOrderUseCase);
  private getOrderByTableUseCase = inject(GetOrderByTableUseCase); // Nombre corregido

  // --- SIGNALS DE ESTADO ---
  categories = signal<CategoryEntity[]>([]);
  products = signal<ProductEntity[]>([]);
  activeOrders = signal<OrderEntity[]>([]); // Sincronizado con la realidad de la mesa
  cart = signal<CartItem[]>([]);

  selectedCategoryId = signal<number | null>(null);
  isLoadingProducts = signal(false);
  isLoading = signal(false);
  tableId = this.route.snapshot.params['tableId'];

  // --- SIGNALS COMPUTADOS ---

  // Aplanamos los items ya confirmados (enviados a cocina) de todas las órdenes de la mesa
  confirmedItems = computed(() => {
    return this.activeOrders().flatMap(order =>
      order.items.map(item => ({
        ...item,
        status: order.status // El status de la orden nos dice en qué fase está el plato
      }))
    );
  });

  // Obtenemos el ID de la orden más reciente o la principal para hacer el Update
  currentOrder = computed(() =>
    this.activeOrders().length > 0 ? this.activeOrders()[0] : null
  );

  totalOrder = computed(() => {
    const confirmedTotal = this.activeOrders().reduce((acc, o) => acc + (o.total ?? 0), 0);
    const cartTotal = this.cart().reduce((acc, item) => acc + (item.price * item.quantity), 0);
    return confirmedTotal + cartTotal;
  });

  async ngOnInit() {
    this.isLoading.set(true);
    try {
      // 1. Cargar Categorías (Usamos restaurantId 1 por ahora)
      const cats = await firstValueFrom(this.categoriesUseCase.execute(1));
      this.categories.set(cats);

      // 2. Cargar datos de la mesa
      await this.refreshTableStatus();

      // 3. Seleccionar primera categoría por defecto
      if (cats.length > 0) await this.selectCategory(cats[0].id);
    } finally {
      this.isLoading.set(false);
    }
  }

  private async refreshTableStatus() {
    try {
      const orders = await firstValueFrom(this.getOrderByTableUseCase.execute(this.tableId));
      // Filtramos solo las órdenes que no están pagadas (status != 5)
      this.activeOrders.set(orders.filter(o => o.status !== 5));
    } catch (error) {
      this.activeOrders.set([]);
    }
  }

  async selectCategory(id: number) {
    this.selectedCategoryId.set(id);
    this.isLoadingProducts.set(true);
    try {
      const prods = await firstValueFrom(this.productsByCategoryUseCase.execute(id, 1));
      this.products.set(prods);
    } finally {
      this.isLoadingProducts.set(false);
    }
  }

  addToOrder(product: any) {
    this.cart.update(current => {
      const id = product.id || product.productId;
      const existing = current.find(i => i.productId === id);
      if (existing) {
        return current.map(i => i.productId === id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...current, {
        productId: id,
        name: product.name || product.productName,
        price: product.price,
        quantity: 1
      }];
    });
  }

  removeFromOrder(productId: number) {
    this.cart.update(current => {
      const item = current.find(i => i.productId === productId);
      if (!item) return current;
      if (item.quantity > 1) {
        return current.map(i => i.productId === productId ? { ...i, quantity: i.quantity - 1 } : i);
      }
      return current.filter(i => i.productId !== productId);
    });
  }

  async confirmToKitchen() {
    if (this.cart().length === 0) return;
    this.isLoadingProducts.set(true);

    // Mapeamos el carrito al DTO de request
    const payload: OrderRequestDto = {
      tableId: Number(this.tableId),
      tableNumber: Number(this.tableId), // En tu caso parece que coinciden
      items: this.cart().map(({ productId, quantity }) => ({ productId, quantity }))
    };

    try {
      const activeOrder = this.currentOrder();

      if (activeOrder) {
        // Si ya hay una orden, actualizamos (añadimos items)
        await firstValueFrom(this.updateOrderUseCase.execute(activeOrder.id, payload));
      } else {
        // Si la mesa está vacía, creamos la primera orden
        await firstValueFrom(this.createOrderUseCase.execute(payload));
      }

      this.cart.set([]);
      await this.refreshTableStatus();
      this.snackBar.open('¡Pedido enviado a cocina!', 'Cerrar', { duration: 3000 });
      this.router.navigate(['/dashboard/staff']);
    } catch (error: any) {
      this.snackBar.open('Error al enviar pedido', 'Cerrar', { duration: 3000 });
    } finally {
      this.isLoadingProducts.set(false);
    }
  }
  goBack() { this.location.back(); }
}