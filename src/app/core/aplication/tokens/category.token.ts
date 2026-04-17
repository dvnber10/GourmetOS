import { InjectionToken } from "@angular/core";
import { CategoryEntity } from "../../domain/entitys/category.entity";
import { CategoryRequestDto } from "../../infraestructure/dto/request/Category/CategoryRequestDto";
import { ICrud } from "../../domain/interfaces/ICrud";

export const CATEGORY_TOKEN = new InjectionToken<ICrud<CategoryRequestDto, CategoryEntity>>('CATEGORY_TOKEN');