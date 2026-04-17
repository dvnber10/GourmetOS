// core/aplication/use-cases/comandas/GetComandasPendingUseCase.ts
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ComandaEntity } from '../../../domain/entitys/comandas.entity';
import { COMANDA_TOKEN } from '../../tokens/comanda.token';

@Injectable({ providedIn: 'root' })
export class GetComandasPendingUseCase {
  private comandasHttp = inject(COMANDA_TOKEN);

  execute(): Observable<ComandaEntity[]> {
    return this.comandasHttp.getComandasPending();
  }
}