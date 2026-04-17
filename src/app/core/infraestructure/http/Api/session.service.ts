import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { environment } from '../../../../../environments/environment.development';

// Interfaces y Entidades
import { ISession } from '../../../domain/interfaces/Isession';
import { SessionEntity } from '../../../domain/entitys/session.entity';

// DTOs
import { LoginRequestDto } from '../../dto/request/auth/login.requestDto';
import { AuthRegisterDto } from '../../dto/request/auth/AuthRegisterDto';
import { SessionResponseDto } from '../../dto/response/auth/session.responseDto';

// Mapper
import { SessionMapper } from '../../../aplication/mappers/session.mapper';

@Injectable({
  providedIn: 'root',
})
export class SessionHttpService implements ISession<
  LoginRequestDto,
  AuthRegisterDto,
  SessionEntity
> {
  private readonly apiUrl = `${environment.apiUrl}/Auth`;
  
  private http = inject(HttpClient);
  private mapper = inject(SessionMapper);

  /**
   * Proceso de Login
   */
  Login(user: LoginRequestDto): Observable<SessionEntity> {
    return this.http
      .post<SessionResponseDto>(`${this.apiUrl}/login`, user, { withCredentials: true })
      .pipe(
        map((res) => this.mapper.fromDto(res)),
        catchError((error) => {
          console.error('Login error:', error);
          return of(null as unknown as SessionEntity);
        })
      );
  }

  /**
   * Proceso de Registro (SignIn)
   */
  SigIn(data: AuthRegisterDto): Observable<SessionEntity> {
    return this.http
      .post<SessionResponseDto>(`${this.apiUrl}/register`, data)
      .pipe(
        map((res) => this.mapper.fromDto(res))
      );
  }

  Logout(): Observable<boolean> {
    // Aquí podrías llamar a un endpoint de revoke token si tu API lo tiene
    return this.http.post(`${this.apiUrl}/logout`, {}, { withCredentials: true }).pipe(
      map(() => true),
      catchError(() => of(false))
    );
  }

  ResetPassword(mail: string): Observable<boolean> {
    return this.http.post<boolean>(`${this.apiUrl}/reset-password`, { mail });
  }

  VerifyMail(mail: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiUrl}/verify/${mail}`);
  }

  isAuthenticated(): Observable<boolean> {
    return this.http.get<{ authenticated: boolean }>(
      `${environment.apiUrl}/Auth/auth/status`, 
      { withCredentials: true }
    ).pipe(
      map(res => res.authenticated),
      catchError(() => of(false))
    );
  }
}