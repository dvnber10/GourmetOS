import { inject, Injectable } from "@angular/core";
import { TABLE_TOKEN } from "../../tokens/table.token";

@Injectable({ providedIn: 'root' })

export class GetAllTablesUseCase {
    private tableService = inject(TABLE_TOKEN);
    execute(pageNumber: number) {
        return this.tableService.GetAll(pageNumber);
    }
}