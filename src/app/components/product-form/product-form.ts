import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './product-form.html',
  styleUrls: ['./product-form.css']
})
export class ProductFormComponent {
  name: string = '';
  price: number | null = null;

  @Output() productCreated = new EventEmitter<{id:number,name:string,price:number}>();

  addProduct() {
    if (!this.name || this.price === null || this.price <= 0) return;

    const product = {
      id: Date.now(),
      name: this.name.trim(),
      price: this.price
    };

    this.productCreated.emit(product);

    // limpiar formulario
    this.name = '';
    this.price = null;
  }
}
