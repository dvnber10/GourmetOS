export interface ProductEntity {
    id: number,
    name: string ,
    restaurantId: number,
    categoryId: number,
    price: number,
    isAvailable: boolean
}