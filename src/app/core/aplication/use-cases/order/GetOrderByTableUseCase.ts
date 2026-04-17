import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { OrderEntity } from "../../../domain/entitys/order.entity";
import { ORDER_TOKEN } from "../../tokens/order.token";

@Injectable({ providedIn: 'root' })
export class GetOrderByTableUseCase { // Renombrado para mayor claridad
    private orderService = inject(ORDER_TOKEN);

    // Ajustado a Observable<OrderEntity[]> porque una mesa devuelve una lista
    execute(tableId: string): Observable<OrderEntity[]> {
        return this.orderService.GetByTable(tableId);
    }
}