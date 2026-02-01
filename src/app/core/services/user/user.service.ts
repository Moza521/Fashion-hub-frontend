import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Environment } from '../../../../environment/environment';
import { IUserProfileRes, IUsersProfileRes } from '../../models/auth.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  apiURL = Environment.API_URL + 'user';
  constructor(private _http: HttpClient) {}

  getUser(id: string) {
    return this._http.get<IUserProfileRes>(this.apiURL + `/${id}`);
  }

  createAdmin(data: any) {
    return this._http.post(this.apiURL + '/admin', data);
  }

  updateUser(id: string, data: any) {
    return this._http.put(this.apiURL + `/${id}`, data);
  }

  updateAdmin(id: string, data: any) {
    return this._http.put(this.apiURL + `/admin/${id}`, data);
  }

  changePassword(data: any) {
    return this._http.put(this.apiURL + `/change-password`, data);
  }

  deletedUser(userId: string) {
    return this._http.delete(this.apiURL + `/${userId}`);
  }

  getUsers() {
    return this._http.get<IUsersProfileRes>(this.apiURL);
  }

  addAddress(id: string, payload: any) {
    console.log(payload);

    return this._http.post(this.apiURL + `/${id}`, payload);
  }

  deleteAddress(userId: string, addressId: string) {
    return this._http.delete(`${this.apiURL}/${userId}/address/${addressId}`);
  }

  updateAddress(userId: string, body: any) {
    return this._http.put(`${this.apiURL}/${userId}`, body);
  }

  private selectedAddressSource = new BehaviorSubject<any>(null);
  selectedAddress$ = this.selectedAddressSource.asObservable();

  setAddress(address: any) {
    this.selectedAddressSource.next(address);
  }
}
