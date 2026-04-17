import { inject, Injectable } from "@angular/core";
import { CategoryEntity } from "../../../domain/entitys/category.entity";
import { CategoryRequestDto } from "../../dto/request/Category/CategoryRequestDto";
import { ICrud } from "../../../domain/interfaces/ICrud";
import { Observable } from "rxjs";
import { environment } from "../../../../../environments/environment.development";
import { HttpClient } from "@angular/common/http";

@Injectable({
    providedIn: 'root'
})
export class CategoryHttpService implements ICrud<CategoryRequestDto, CategoryEntity> {
    
    private readonly apiUrl = `${environment.apiUrl}/Categories`; // Centralizamos la ruta
    private http = inject(HttpClient);

    Get(id: string): Observable<CategoryEntity> {
        return this.http.get<CategoryEntity>(`${this.apiUrl}/${id}`);
    }

    GetAll(pageNumber: number): Observable<CategoryEntity[]> {
        return this.http.get<CategoryEntity[]>(`${this.apiUrl}?pageNumber=${pageNumber}&pageSize=20`);
    }

    // AHORA: Retorna Observable<CategoryEntity> porque el Back envía el objeto creado
    Create(dto: CategoryRequestDto): Observable<CategoryEntity> {
        return this.http.post<CategoryEntity>(`${this.apiUrl}`, dto);
    }

    // AHORA: Retorna Observable<void> para alinearse con el 204 No Content del Back
    Update(id: number, dto: CategoryRequestDto): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}`, dto);
    }

    // AHORA: Retorna Observable<void>
    Delete(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}