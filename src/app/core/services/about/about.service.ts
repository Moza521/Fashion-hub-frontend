import { Injectable } from '@angular/core';
import { Environment } from '../../../../environment/environment';
import { HttpClient } from '@angular/common/http';
import { IAboutRes } from '../../models/about.model';

@Injectable({
  providedIn: 'root',
})
export class AboutService {
  private apiURL = Environment.API_URL + 'about';
  constructor(private _http: HttpClient) {}

  getAbout() {
    return this._http.get<IAboutRes>(this.apiURL);
  }

  editAbout(id: string, body: any) {
    return this._http.put(this.apiURL + `/${id}`, body);
  }

  addAbout(data: FormData) {
    return this._http.post(this.apiURL, data);
  }

  editAboutImage(id: string, body: FormData) {
    return this._http.put(this.apiURL + `/image/${id}`, body);
  }
}
