import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { HttpClient, HttpParams } from "@angular/common/http";
import { environment } from "../../../../../environments/environment.development";
import { OrderEntity } from "../../../domain/entitys/order.entity";
import { OrderRequestDto } from "../../dto/request/Order/OrderRequestDto";
import { IOrder } from "../../../domain/interfaces/ICrud";

@Injectable({ providedIn: 'root' })
export class OrderHttpService implements IOrder<OrderRequestDto, OrderEntity> {
    private readonly apiUrl = `${environment.apiUrl}/Orders`;
    private http = inject(HttpClient);

    Get(id: string): Observable<OrderEntity> {
        return this.http.get<OrderEntity>(`${this.apiUrl}/${id}`);
    }

    GetSingleById(id: number): Observable<OrderEntity> {
        return this.http.get<OrderEntity>(`${this.apiUrl}/${id}/single`);
    }

    GetAll(pageNumber: number): Observable<OrderEntity[]> {
        return this.http.get<OrderEntity[]>(`${this.apiUrl}?pageNumber=${pageNumber}`);
    }

    Create(dto: OrderRequestDto): Observable<OrderEntity> {
        return this.http.post<OrderEntity>(this.apiUrl, dto);
    }

    Update(id: number, dto: OrderRequestDto): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}`, dto);
    }

    Delete(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

    GetByTable(tableId: string): Observable<OrderEntity[]> {
        return this.http.get<OrderEntity[]>(`${this.apiUrl}/table/${tableId}`);
    }

    getOrderPending(): Observable<OrderEntity[]> {
        return this.http.get<OrderEntity[]>(`${this.apiUrl}/pending`);
    }

    getOrderConfirm(orderId: number): Observable<void> {
        return this.http.post<void>(`${this.apiUrl}/${orderId}/confirm`, {});
    }

    getMetrics(year: string): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/Metrics/Productivity/${year}`);
    }

    serveComanda(comandaId: number): Observable<void> {
        return this.http.post<void>(`${this.apiUrl}/comandas/${comandaId}/serve`, {});
    }

    // Método requerido por la interfaz vieja si no la has renombrado aún
    serveOrderItem(id: number): Observable<boolean> {
        // Redirigimos a la nueva lógica de comanda
        return this.http.post<boolean>(`${this.apiUrl}/comandas/${id}/serve`, {});
    }
}