import { InjectionToken } from "@angular/core";
import { IOrder } from "../../domain/interfaces/ICrud";
import { OrderRequestDto } from "../../infraestructure/dto/request/Order/OrderRequestDto";
import { OrderEntity } from "../../domain/entitys/order.entity";

export const ORDER_TOKEN = new InjectionToken<IOrder<OrderRequestDto, OrderEntity>>('ORDER_TOKEN');