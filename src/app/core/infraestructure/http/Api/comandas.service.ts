import { inject, Injectable } from "@angular/core";
import { IComanda } from "../../../domain/interfaces/ICrud";
import { ComandaEntity } from "../../../domain/entitys/comandas.entity";
import { Observable } from "rxjs";
import { environment } from "../../../../../environments/environment.development";
import { HttpClient } from "@angular/common/http";

@Injectable({
    providedIn: 'root'
})
export class ComandasHttpService implements IComanda<ComandaEntity>{

    private readonly apiUrl = `${environment.apiUrl}/Orders`;
    private http = inject(HttpClient);
    
    getComandasPending(): Observable<ComandaEntity[]> {
        return this.http.get<ComandaEntity[]>(`${this.apiUrl}/comandas/pending`);
    }
    getComandasActivas(id: number): Observable<ComandaEntity[]> {
        return this.http.get<ComandaEntity[]>(`${this.apiUrl}/${id}/comandas/activas`);
    }
    ServeComanda(id: number): Observable<string> {
        return this.http.post<string>(`${this.apiUrl}/comandas/${id}/serve`, id);
    }

}