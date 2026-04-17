import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SESSION_TOKEN } from '../../tokens/auth.token';
import { LoginRequestDto } from '../../../infraestructure/dto/request/auth/login.requestDto';
import { SessionEntity } from '../../../domain/entitys/session.entity';

@Injectable({
  providedIn: 'root',
})
export class LoginUseCase {
  // Inyectamos la abstracción (Interfaz) mediante el Token
  private sessionService = inject(SESSION_TOKEN);

  /**
   * Ejecuta la lógica de inicio de sesión.
   * @param credentials Objeto con email y password (DTO de entrada)
   * @returns Un Observable con la Entidad de Sesión ya mapeada
   */
  execute(credentials: LoginRequestDto): Observable<SessionEntity> {
    // Simplemente delegamos al servicio. 
    // El servicio se encarga de llamar a la API y usar el Mapper internamente.
    return this.sessionService.Login(credentials);
  }
}