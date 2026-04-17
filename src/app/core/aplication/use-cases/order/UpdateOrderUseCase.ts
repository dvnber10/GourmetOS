import { inject, Injectable } from "@angular/core";
import { ORDER_TOKEN } from "../../tokens/order.token";
import { Observable } from "rxjs";
import { OrderRequestDto } from "../../../infraestructure/dto/request/Order/OrderRequestDto";

@Injectable({ providedIn: 'root' })
export class UpdateOrderUseCase {
    private orderService = inject(ORDER_TOKEN);

    execute(id: number, order: OrderRequestDto): Observable<void> {
        return this.orderService.Update(id, order);
    }
}