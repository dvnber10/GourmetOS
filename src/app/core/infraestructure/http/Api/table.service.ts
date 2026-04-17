import { inject, Injectable } from "@angular/core";
import { ICrud } from "../../../domain/interfaces/ICrud";
import { TableRequestDto } from "../../dto/request/tables/tableRequestDto";
import { TableEntity } from "../../../domain/entitys/table.entity";
import { Observable } from "rxjs";
import { environment } from "../../../../../environments/environment.development";
import { HttpClient } from "@angular/common/http";

@Injectable({
    providedIn: 'root'
})
export class TableHttpService implements ICrud<TableRequestDto, TableEntity> {
    
    private readonly apiUrl = `${environment.apiUrl}/Tables`;
    private http = inject(HttpClient);

    Get(id: string): Observable<TableEntity> {
        return this.http.get<TableEntity>(`${this.apiUrl}/${id}`);
    }

    GetAll(pageNumber: number): Observable<TableEntity[]> {
        // Mantenemos la estructura de paginación por consistencia, 
        // aunque las mesas suelen ser un set más pequeño.
        return this.http.get<TableEntity[]>(`${this.apiUrl}?pageNumber=${pageNumber}&pageSize=50`);
    }

    /**
     * Devuelve la TableEntity creada (incluyendo su ID y código QR si el back lo genera).
     */
    Create(dto: TableRequestDto): Observable<TableEntity> {
        return this.http.post<TableEntity>(this.apiUrl, dto);
    }

    /**
     * Responde con void (204 No Content).
     */
    Update(id: number, dto: TableRequestDto): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}`, dto);
    }

    /**
     * Responde con void.
     */
    Delete(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}