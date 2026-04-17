import { Injectable, inject } from "@angular/core";
import { Observable } from "rxjs";
import { OrderEntity } from "../../../domain/entitys/order.entity";
import { ORDER_TOKEN } from "../../tokens/order.token";
import { OrderRequestDto } from "../../../infraestructure/dto/request/Order/OrderRequestDto";

@Injectable({
  providedIn: 'root'
})
export class CreateOrderUseCase {
  private orderService = inject(ORDER_TOKEN);

  /**
   * Ejecuta la creación de una nueva orden.
   * Se ajusta el retorno de Observable<string> a Observable<OrderEntity> 
   * para recibir la respuesta completa del servidor (ID, Total, etc).
   */
  execute(order: OrderRequestDto): Observable<OrderEntity> {
    return this.orderService.Create(order);
  }
}