import { inject, Injectable } from "@angular/core";
import { IUser } from "../../../domain/interfaces/ICrud";
import { UserRequestDto } from "../../dto/request/user/userRequestDto";
import { UserEntity } from "../../../domain/entitys/user.entity";
import { Observable } from "rxjs";
import { environment } from "../../../../../environments/environment.development";
import { HttpClient } from "@angular/common/http";

@Injectable({ providedIn: 'root' })
export class UserHttpService implements IUser<UserRequestDto, UserEntity> {
    
    private readonly apiUrl = `${environment.apiUrl}/Auth`;
    private http = inject(HttpClient);

    // --- MÉTODOS ESPECÍFICOS DE IUSER ---

    getUserProfile(): Observable<UserEntity> {
        return this.http.get<UserEntity>(`${this.apiUrl}/me`);
    }

    // --- IMPLEMENTACIÓN ICRUD ---

    Get(id: string): Observable<UserEntity> {
        return this.http.get<UserEntity>(`${this.apiUrl}/${id}`);
    }

    GetAll(pageNumber: number): Observable<UserEntity[]> {
        return this.http.get<UserEntity[]>(`${this.apiUrl}?pageNumber=${pageNumber}&pageSize=20`);
    }

    /**
     * Ahora devuelve la UserEntity creada tras el registro.
     */
    Create(dto: UserRequestDto): Observable<UserEntity> {
        return this.http.post<UserEntity>(`${this.apiUrl}/register`, dto, {responseType: 'json'});
    }

    /**
     * Responde con void (204 No Content).
     */
    Update(id: number, dto: UserRequestDto): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}`, dto);
    }

    /**
     * Responde con void.
     */
    Delete(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}