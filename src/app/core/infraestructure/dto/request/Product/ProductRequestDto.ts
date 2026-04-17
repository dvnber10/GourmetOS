export interface ProductRequestDto {
    id: number,
    name: string ,
    restaurantId: number,
    categoryId: number,
    price: number,
    isAvailable: boolean
}