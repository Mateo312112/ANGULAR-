import { Component } from '@angular/core';
import { ProductFormComponent } from './components/product-form/product-form';
import { ProductListComponent } from './components/product-list/product-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductFormComponent, ProductListComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  products: Array<{id:number,name:string,price:number}> = [];

  addProduct(product: {id:number,name:string,price:number}) {
    // mantener inmutabilidad ayuda a detección de cambios
    this.products = [...this.products, product];
  }

  deleteProduct(id: number) {
    this.products = this.products.filter(p => p.id !== id);
  }
}
