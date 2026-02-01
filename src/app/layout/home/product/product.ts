import { Component, Input } from '@angular/core';
import { IProduct } from '../../../core/models/product.model';
import { Environment } from '../../../../environment/environment';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  @Input() myProducts!: IProduct;
  staticURL = Environment.STATIC_URL;
}
