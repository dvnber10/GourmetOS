import { InjectionToken } from "@angular/core";
import { ICrud } from "../../domain/interfaces/ICrud";
import { TableEntity } from "../../domain/entitys/table.entity";
import { TableRequestDto } from "../../infraestructure/dto/request/tables/tableRequestDto";

export const TABLE_TOKEN = new InjectionToken<ICrud<TableRequestDto, TableEntity>>('TABLE_TOKEN');