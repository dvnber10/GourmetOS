import { InjectionToken } from "@angular/core";
import { ProductEntity } from "../../domain/entitys/product.entity";
import { ProductRequestDto } from "../../infraestructure/dto/request/Product/ProductRequestDto";
import { IProduct } from "../../domain/interfaces/ICrud";

export const PRODUCT_TOKEN = new InjectionToken<IProduct<ProductRequestDto, ProductEntity>>('PRODUCT_TOKEN');