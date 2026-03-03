import { Component } from '@angular/core';
import { ApiService, Product } from '../../../core/sevices/api.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule,RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent {
  productId !: number;
  product?: Product;

  constructor(private api: ApiService , private route: ActivatedRoute){
    this.route.paramMap.subscribe(param=> {
      const idStr = param.get('id');
      this.productId = idStr ? Number(idStr) : NaN;

      this.product= Number.isFinite(this.productId)? this.api.getProductById(this.productId): undefined
    })

  }

}

// localhost:4200/product/
