import { inject, Injectable } from "@angular/core";
import { RESTAURANT_TOKEN } from "../../tokens/restaurant.token";

@Injectable({
    providedIn: 'root'
})
export class RestaurantGetUseCase {
    private restaurantService = inject(RESTAURANT_TOKEN);
    execute(id: string) {
        return this.restaurantService.Get(id);
    }
}