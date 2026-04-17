import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ORDER_TOKEN } from "../../tokens/order.token";
import { OrderEntity } from "../../../domain/entitys/order.entity";

@Injectable({
    providedIn: 'root'
})
export class GetOrderByIdUseCase {
    private orderService = inject(ORDER_TOKEN);

    /**
     * Obtiene el detalle completo de una orden específica.
     * Ideal para mostrar la cuenta del usuario o el resumen total del pedido.
     * @param orderId ID único de la orden
     * @returns Observable con la OrderEntity y sus ítems aplanados
     */
    execute(orderId: number): Observable<OrderEntity> {
        // Importante: Invocamos GetSingleById definido en el IOrder/OrderHttpService
        return this.orderService.GetSingleById(orderId);
    }
}