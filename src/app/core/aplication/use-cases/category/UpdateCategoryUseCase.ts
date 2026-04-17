// import { inject, Injectable } from "@angular/core";
// import { CATEGORY_TOKEN } from "../../tokens/category.token";
// import { CategoryRequestDto } from "../../../infraestructure/dto/request/Category/CategoryRequestDto";

// @Injectable({ providedIn: 'root' })
// export class UpdateCategoryUseCase {
//     private categoryService = inject(CATEGORY_TOKEN);
//     execute(id: number, name: string) {
//         const categoryRequest: CategoryResponsetDto = {
//             id,
//             name
//         };
//         return this.categoryService.Update(categoryRequest);
//     }