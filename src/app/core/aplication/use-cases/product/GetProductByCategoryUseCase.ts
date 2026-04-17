import { inject, Injectable } from "@angular/core";
import { PRODUCT_TOKEN } from "../../tokens/product.token";
import { Observable } from "rxjs";
import { ProductEntity } from "../../../domain/entitys/product.entity";

@Injectable({ providedIn: 'root' })
export class GetProductByCategoryUseCase{
    private productService = inject(PRODUCT_TOKEN);
    execute(categoryId: number, pageNumber: number): Observable<ProductEntity[]> {
        return this.productService.GetByCategory(categoryId, pageNumber);
    }
}