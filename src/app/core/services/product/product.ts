import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Environment } from '../../../../environment/environment';
import {
  IHomeDataRes,
  IProduct,
  IProductRes,
  IProductsRes,
  IProductsWithPaginationRes,
} from '../../models/product.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Product {
  private productSource = new BehaviorSubject<IProduct | null>(null);
  selectedProduct$ = this.productSource.asObservable();
  constructor(private _http: HttpClient) {}
  private apiURL = Environment.API_URL + 'product';

  getProduct() {
    return this._http.get<IHomeDataRes>(this.apiURL);
  }

  getAllProductsWithPagination(page: number = 1) {
    return this._http.get<IProductsWithPaginationRes>(`${this.apiURL}/all-products?page=${page}`);
  }

  getUnActiveProducts(page: number = 1) {
    return this._http.get<IProductsWithPaginationRes>(
      `${this.apiURL}/unActive-products?page=${page}`,
    );
  }

  updateSeason(slug: string) {
    return this._http.put(`${this.apiURL}/season/${slug}`, {});
  }

  updateBulkSeason(slugs: string[]) {
    return this._http.put(`${this.apiURL}/season/bulk/all`, { slugs });
  }

  updateAllSeason() {
    return this._http.put(`${this.apiURL}/updateAllSeason`, {});
  }

  getProductBySlug(slug: string) {
    return this._http.get<IProductRes>(this.apiURL + `/${slug}`);
  }

  getRelatedProducts(id: string) {
    return this._http.get<IProductsRes>(this.apiURL + `/related/${id}`);
  }

  getCollectionProducts(id: string, page: number = 1) {
    return this._http.get<IProductsWithPaginationRes>(this.apiURL + `/${id}/products?page=${page}`);
  }

  deleteProduct(slug: string) {
    return this._http.delete(this.apiURL + `/${slug}`);
  }

  editProduct(slug: string, body: FormData) {
    return this._http.put(this.apiURL + `/${slug}`, body);
  }

  editProductImage(slug: string, body: FormData) {
    return this._http.put(this.apiURL + `/image/${slug}`, body);
  }

  addProduct(data: FormData) {
    return this._http.post(this.apiURL, data);
  }

  getProductBySubCategory(subCategoryId: string) {
    return this._http.get<IProductsRes>(this.apiURL + `/subCategory/${subCategoryId}/products`);
  }

  searchProducts(name: string) {
    return this._http.get<IProduct[]>(this.apiURL + `/search?name=${name}`);
  }
}
