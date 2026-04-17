import { inject, Injectable } from "@angular/core";
import { RESTAURANT_TOKEN } from "../../tokens/restaurant.token";

@Injectable({
    providedIn: 'root'
})
export class RestaurantGetAllUseCase {
    
    private restaurantService = inject(RESTAURANT_TOKEN);
    execute(pageNumber: number) {
        return this.restaurantService.GetAll(pageNumber);
    }
}