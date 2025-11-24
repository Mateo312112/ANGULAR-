import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css']
})
export class ProductListComponent {
  @Input() products: Array<{id:number,name:string,price:number}> = [];
  @Output() deleteProduct = new EventEmitter<number>();

  onDelete(id: number) {
    this.deleteProduct.emit(id);
  }

  trackById(index: number, item: {id:number}) {
    return item.id;
  }
}
