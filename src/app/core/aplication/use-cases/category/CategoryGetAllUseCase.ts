import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { CategoryEntity } from "../../../domain/entitys/category.entity";
import { CATEGORY_TOKEN } from "../../tokens/category.token";

@Injectable({
    providedIn: 'root'
})
export class CategoryGetAllUseCase {
    private CategoryService = inject(CATEGORY_TOKEN);
    execute(pageNumber: number): Observable<CategoryEntity[]> {
        return this.CategoryService.GetAll(pageNumber);
    }
}