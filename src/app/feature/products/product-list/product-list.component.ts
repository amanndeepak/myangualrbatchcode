import { Component } from '@angular/core';
import { ApiService, Product } from '../../../core/sevices/api.service';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  imports: [RouterLink,CommonModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {

  product:Product[]=[];

  constructor(private api :ApiService){
    this.product = this.api.getProcuct()
  }


}
