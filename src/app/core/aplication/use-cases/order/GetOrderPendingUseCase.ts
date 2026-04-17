import { inject, Injectable } from "@angular/core";
import { ORDER_TOKEN } from "../../tokens/order.token";
import { OrderEntity } from "../../../domain/entitys/order.entity";
import { Observable } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class GetOrderPendingUseCase {
  private orderService = inject(ORDER_TOKEN);

  execute(): Observable<OrderEntity[]> {
    return this.orderService.getOrderPending();
  }
}