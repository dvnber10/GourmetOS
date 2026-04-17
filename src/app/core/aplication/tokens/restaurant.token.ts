import { InjectionToken } from "@angular/core";
import { ICrud } from "../../domain/interfaces/ICrud";
import { RestaurantCreateDto } from "../../infraestructure/dto/request/restaurant/restaurantCreateDto";
import { RestaurantEntity } from "../../domain/entitys/restaurant.entity";

export const RESTAURANT_TOKEN = new InjectionToken<ICrud<RestaurantCreateDto, RestaurantEntity>>('RESTAURANT_TOKEN');