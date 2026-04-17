import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SESSION_TOKEN } from '../../tokens/auth.token';
import { AuthRegisterDto } from '../../../infraestructure/dto/request/auth/AuthRegisterDto';
import { SessionEntity } from '../../../domain/entitys/session.entity';

@Injectable({
  providedIn: 'root',
})
export class RegisterUseCase {
  private sessionService = inject(SESSION_TOKEN);

  execute(data: AuthRegisterDto): Observable<SessionEntity> {
    return this.sessionService.SigIn(data);
  }
}