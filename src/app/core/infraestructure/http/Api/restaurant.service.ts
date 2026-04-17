import { inject, Injectable } from "@angular/core";
import { environment } from "../../../../../environments/environment.development";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { RestaurantCreateDto } from "../../dto/request/restaurant/restaurantCreateDto";
import { RestaurantEntity } from "../../../domain/entitys/restaurant.entity";
import { ICrud } from "../../../domain/interfaces/ICrud";

@Injectable({ providedIn: 'root' })
export class RestaurantHttpService implements ICrud<RestaurantCreateDto, RestaurantEntity> {

    private readonly apiUrl = `${environment.apiUrl}/Restaurants`;
    private http = inject(HttpClient);

    Get(id: string): Observable<RestaurantEntity> {
        return this.http.get<RestaurantEntity>(`${this.apiUrl}/${id}`);
    }

    GetAll(pageNumber: number): Observable<RestaurantEntity[]> {
        return this.http.get<RestaurantEntity[]>(`${this.apiUrl}?pageNumber=${pageNumber}&pageSize=20`);
    }

    /**
     * Ahora devuelve la entidad completa del restaurante creado.
     */
    Create(dto: RestaurantCreateDto): Observable<RestaurantEntity> {
        return this.http.post<RestaurantEntity>(this.apiUrl, dto, { responseType: 'json'});
    }

    /**
     * Responde con void (204 No Content).
     */
    Update(id: number, dto: RestaurantCreateDto): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}`, dto);
    }

    /**
     * Responde con void.
     */
    Delete(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}