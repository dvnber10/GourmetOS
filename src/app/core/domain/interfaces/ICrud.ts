import { Observable } from "rxjs";

export interface ICrud<dto, entity> {
  Get(id: string): Observable<entity>;
  GetAll(pageNumber: number): Observable<entity[]>;
  Create(dto: dto): Observable<entity>; // CAMBIO: Devuelve la entidad creada (por el CreatedAtAction)
  Update(id: number, dto: dto): Observable<void>; // CAMBIO: NoContent (204)
  Delete(id: string): Observable<void>;
}

export interface IFiter<dto, entity> extends Omit<ICrud<dto, entity>, "Delete"> {
  Filter(data: string): Observable<entity[]>;

}
export interface IUser<dto, entity> extends ICrud<dto, entity> {
  getUserProfile(): Observable<entity>;
}

export interface IOrder<dto, entity> extends ICrud<dto, entity> {
  GetByTable(tableId: string): Observable<entity[]>; // CAMBIO: Una mesa puede tener varias órdenes
  GetSingleById(id: number): Observable<entity>; // NUEVO: Para la cuenta del usuario
  getOrderPending(): Observable<entity[]>; 
  getOrderConfirm(orderId: number): Observable<void>; // CAMBIO: Es una acción
  getMetrics(year: string): Observable<any>;
  serveComanda(comandaId: number): Observable<void>; // CAMBIO: De Item a Comanda
}
export interface IProduct<dto, entity> extends ICrud<dto, entity> {
  GetByCategory(categoryId: number, pageNumber: number): Observable<entity[]>;
}
export interface IPayment<dto, entity>{
  GetPaymentMethods(): Observable<string[]>;
  ProcessPayment(orderId: number, paymentData: dto): Observable<entity>;
}
export interface IComanda<entity>{
  getComandasPending(): Observable<entity[]>;
  getComandasActivas(id:number): Observable<entity[]>;
  ServeComanda(id: number): Observable<string>;
}
