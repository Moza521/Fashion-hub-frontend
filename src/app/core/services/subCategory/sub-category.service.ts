import { Injectable } from '@angular/core';
import { Environment } from '../../../../environment/environment';
import { HttpClient } from '@angular/common/http';
import { ISubCategoriesRes, ISubCategoryRes } from '../../models/subCategory.model';

@Injectable({
  providedIn: 'root',
})
export class SubCategoryService {
  private apiURL = Environment.API_URL + 'subCategory';
  constructor(private _http: HttpClient) {}

  getSubCategory(id: string) {
    return this._http.get<ISubCategoriesRes>(this.apiURL + `/${id}/subCategories`);
  }

  getSubCategoryBySlug(slug: string) {
    return this._http.get<ISubCategoryRes>(this.apiURL + `/${slug}`);
  }

  deleteSubCategory(slug: string) {
    return this._http.delete(this.apiURL + `/${slug}`);
  }

  editSubCategory(slug: string, body: any) {
    return this._http.put(this.apiURL + `/${slug}`, body);
  }

  addSubCategory(data: any) {
    return this._http.post(this.apiURL, data);
  }
}
