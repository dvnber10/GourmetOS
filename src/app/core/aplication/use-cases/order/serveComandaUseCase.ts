import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ORDER_TOKEN } from "../../tokens/order.token";

@Injectable({ providedIn: 'root' })
export class ServeComandaUseCase {
    private orderService = inject(ORDER_TOKEN);

    // Cambiamos el nombre del parámetro y el tipo de retorno
    execute(comandaId: number): Observable<void> {
        return this.orderService.serveComanda(comandaId);
    }
}