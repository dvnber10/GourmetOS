import { InjectionToken } from "@angular/core";
import { IComanda } from "../../domain/interfaces/ICrud";
import { ComandaEntity } from "../../domain/entitys/comandas.entity";

export const COMANDA_TOKEN = new InjectionToken<IComanda<ComandaEntity>>('COMANDA_TOKEN');