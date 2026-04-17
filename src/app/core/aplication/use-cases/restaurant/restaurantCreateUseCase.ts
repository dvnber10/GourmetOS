import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { RESTAURANT_TOKEN } from "../../tokens/restaurant.token";
import { RestaurantEntity } from "../../../domain/entitys/restaurant.entity"; // Asegura esta ruta

@Injectable({
    providedIn: 'root'
})
export class RestaurantCreateUseCase {
    private restaurantService = inject(RESTAURANT_TOKEN);

    // Cambia Observable<string> por Observable<RestaurantEntity>
    execute(dto: any): Observable<RestaurantEntity> { 
        return this.restaurantService.Create(dto);
    }
}