import { Injectable } from '@angular/core';
import { Environment } from '../../../../environment/environment';
import { HttpClient } from '@angular/common/http';
import { ICategoriesRes, ICategoryRes } from '../../models/category.model';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private apiURL = Environment.API_URL + 'category';
  constructor(private _http: HttpClient) {}

  getCategory() {
    return this._http.get<ICategoriesRes>(this.apiURL);
  }

  getCategoryBySlug(slug: string) {
    return this._http.get<ICategoryRes>(this.apiURL + `/${slug}`);
  }

  deleteCategory(id: string) {
    return this._http.delete(this.apiURL + `/${id}`);
  }

  editCategory(slug: string, body: any) {
    return this._http.put(this.apiURL + `/${slug}`, body);
  }

  editCategoryImage(slug: string, body: FormData) {
    return this._http.put(this.apiURL + `/image/${slug}`, body);
  }

  addCategory(data: FormData) {
    return this._http.post(this.apiURL, data);
  }

}
