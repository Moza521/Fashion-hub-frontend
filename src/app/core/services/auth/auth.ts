import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Environment } from '../../../../environment/environment';
import { BehaviorSubject, tap } from 'rxjs';
import { ILogin, ILoginRes, IUserData, IUserRegister } from '../../models/auth.model';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private apiURL = Environment.API_URL + 'auth';
  private apiURLCreateUser = Environment.API_URL + 'user';
  private loggedIn = new BehaviorSubject<IUserData | null>(null);

  constructor(
    private _http: HttpClient,
    private _router: Router,
  ) {}

  token_key = 'token';
  private setToken(token: string) {
    localStorage.setItem(this.token_key, token);
  }

  private getToken() {
    return localStorage.getItem(this.token_key);
  }

  private deleteToken() {
    localStorage.removeItem(this.token_key);
  }

  private decodeToken(token: string): IUserData | null {
    try {
      const decode = jwtDecode<IUserData>(token);
      if (decode) {
        return decode;
      }
      return null;
    } catch (err) {
      return null;
    }
  }

  checkLogin() {
    const token = this.getToken();
    if (token) {
      const decode = this.decodeToken(token);
      if (decode) {
        const expiry = decode.exp * 1000;
        if (expiry > Date.now()) {
          this.loggedIn.next(decode);
        }
      }
    }
  }

  isLoggedInWithRole(role: string) {
    const token = this.getToken();
    if (token) {
      const decode = this.decodeToken(token);
      if (decode) {
        this.loggedIn.next(decode);
        const expiry = decode.exp * 1000;
        if (expiry > Date.now() && decode.role === role) {
          return true;
        }
      }
    }
    return false;
  }

  returnDecoded() {
    const token = this.getToken();
    if (token) {
      const decode = this.decodeToken(token);
      if (decode) {
        const expiry = decode.exp * 1000;
        if (expiry > Date.now()) {
          return decode;
        }
      }
    }
    return null;
  }

  returnToken() {
    const token = this.getToken();
    if (token) {
      const decode = this.decodeToken(token);
      if (decode) {
        const expiry = decode.exp * 1000;
        if (expiry > Date.now()) {
          return token;
        }
      }
    }
    return null;
  }

  login(data: ILogin) {
    return this._http.post<ILoginRes>(this.apiURL, data).pipe(
      tap((res) => {
        this.setToken(res.token);
      }),
    );
  }

  loginData() {
    return this.loggedIn.asObservable();
  }

  logout() {
    this.deleteToken();
    this._router.navigate(['']);
    this.loggedIn.next(null);
  }

  signup(data: IUserRegister) {
    return this._http.post(this.apiURLCreateUser, data);
  }
}
