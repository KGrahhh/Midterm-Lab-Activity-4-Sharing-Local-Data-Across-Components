import { Injectable } from '@angular/core';

export interface Product {
  id: string;
  productName: string;
  desc: string;
  price: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private products: Product[] = [
    { id: 'P-101', productName: 'Logitech Mouse', desc: '6 Button Mechanical Mouse', price: 899 },
    { id: 'P-102', productName: 'JBL BT Speaker', desc: 'Waterproof Radio 360 Surround', price: 1099 },
    { id: 'P-103', productName: 'Mechanical Keyboard', desc: 'Hot-swappable RGB Backlit', price: 2395 },
    { id: 'P-104', productName: 'Oculus Meta', desc: 'All-in-one Gaming Headset', price: 22450 }
  ];

  getProducts(): Product[] {
    return this.products;
  }
}
