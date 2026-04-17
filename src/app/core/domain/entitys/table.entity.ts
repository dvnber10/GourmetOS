export interface TableEntity {
    id: number;
    restaurantId: number;
    tableNumber: number;
    status: 'FREE' | 'OCCUPIED' | 'RESERVED';
    createdAt: string; 
  }
