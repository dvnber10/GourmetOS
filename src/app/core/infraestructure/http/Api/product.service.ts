import { inject, Injectable } from "@angular/core";
import { ProductRequestDto } from "../../dto/request/Product/ProductRequestDto";
import { ProductEntity } from "../../../domain/entitys/product.entity";
import { Observable } from "rxjs";
import { IProduct } from "../../../domain/interfaces/ICrud";
import { environment } from "../../../../../environments/environment.development";
import { HttpClient } from "@angular/common/http";

@Injectable({ providedIn: 'root' })
export class ProductHttpService implements IProduct<ProductRequestDto, ProductEntity> {

    private readonly apiUrl = `${environment.apiUrl}/Products`;
    private http = inject(HttpClient);

    // --- MÉTODOS ESPECÍFICOS DE IPRODUCT ---

    GetByCategory(categoryId: number, pageNumber: number): Observable<ProductEntity[]> {
        return this.http.get<ProductEntity[]>(`${this.apiUrl}/category/${categoryId}?PageNumber=${pageNumber}&PageSize=20`);
    }

    // --- IMPLEMENTACIÓN ICRUD ---

    Get(id: string): Observable<ProductEntity> {
        return this.http.get<ProductEntity>(`${this.apiUrl}/${id}`);
    }

    GetAll(pageNumber: number): Observable<ProductEntity[]> {
        // Ajustado para coincidir con el estándar de paginación del back
        return this.http.get<ProductEntity[]>(`${this.apiUrl}?pageNumber=${pageNumber}&pageSize=20`);
    }

    /**
     * Ahora devuelve ProductEntity. 
     * El backend debe responder con CreatedAtAction enviando el objeto creado.
     */
    Create(dto: ProductRequestDto): Observable<ProductEntity> {
        return this.http.post<ProductEntity>(`${this.apiUrl}`, dto);
    }

    /**
     * Ahora devuelve void (204 No Content).
     */
    Update(id: number, dto: ProductRequestDto): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}`, dto);
    }

    /**
     * Ahora devuelve void.
     */
    Delete(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}