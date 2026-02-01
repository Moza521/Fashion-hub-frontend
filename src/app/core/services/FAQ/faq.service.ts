import { Injectable } from '@angular/core';
import { Environment } from '../../../../environment/environment';
import { HttpClient } from '@angular/common/http';
import { IFAQ, IFAQRes, IFAQsRes } from '../../models/FAQ.model';

@Injectable({
  providedIn: 'root',
})
export class FAQService {
  private apiURL = Environment.API_URL + 'FAQ';
  constructor(private _http: HttpClient) {}

  getFaq() {
    return this._http.get<IFAQsRes>(this.apiURL);
  }

  getOneFaq(id: string) {
    return this._http.get<IFAQRes>(this.apiURL + `/${id}`);
  }

  editFaq(id: string, body: any) {
    return this._http.put(this.apiURL + `/${id}`, body);
  }

  addFaq(data: any) {
    return this._http.post(this.apiURL, data);
  }

  deleteFaq(id: string) {
    return this._http.delete(this.apiURL + `/${id}`);
  }
}
