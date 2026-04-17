// core/aplication/use-cases/comandas/ServeComandaUseCase.ts
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { COMANDA_TOKEN } from '../../tokens/comanda.token';


@Injectable({ providedIn: 'root' })
export class ServeComandaUseCase {
    private comandasHttp = inject(COMANDA_TOKEN);
    execute(comandaId: number): Observable<string> {
        return this.comandasHttp.ServeComanda(comandaId);
    }
}