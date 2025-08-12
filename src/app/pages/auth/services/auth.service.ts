/* eslint-disable @typescript-eslint/no-explicit-any */
import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AuthHttpService } from '@core/guards/auth-http.service';
import {
  HandleError as HandleErrorExp,
  HttpErrorHandler
} from '@core/guards/http-error-handler.service';
import { JwtHelper } from '@core/guards/JwtHelper';
import { getItem, removeItem, setItem, StorageItem } from '@core/utils';
import { Base64 } from '@core/utils/webtoolkit.base64';
import { environment } from '@env/environment';
import { BehaviorSubject, Observable, Subject, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isLoggedIn$ = new BehaviorSubject<boolean>(!!getItem(StorageItem.Auth));
  redirectUrl = '/dashboard';
  handleErrorExp: HandleErrorExp;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  currentUser: any;
  idelEvents = new Subject();

  get isLoggedIn(): boolean {
    return !!getItem(StorageItem.Auth);
  }

  constructor(
    private httpErrorHandler: HttpErrorHandler,
    private authHttp: AuthHttpService,
    private router: Router,
  ) {
    this.handleErrorExp = httpErrorHandler.createHandleError('AuthService');
  }

  signIn(token_?: unknown): void {
    // const token = Array(4)
    //   .fill(0)
    //   .map(() => Math.random() * 99)
    //   .join('-');

    setItem(StorageItem.Auth, token_);
    this.isLoggedIn$.next(true);
  }

  signOut(): void {
    removeItem(StorageItem.Auth);
    removeItem(StorageItem.wgt);
    removeItem(StorageItem.user);
    this.isLoggedIn$.next(false);
  }

  login(username: string, password: string): Observable<any> {
    const body = new URLSearchParams();
    body.set('username', username);
    body.set('password', password);
    body.set('grant_type', 'password');
    return this.authHttp
      .postBsicAuth(
        `${environment.settings.oauthUrl}${environment.settings.oauth.loginUrl}`,
        body,
        environment.settings.oauth.clientId,
        environment.settings.oauth.secret,
      )
      .pipe(
        map((a) => this.extractData(a)),
        catchError(this.handleError),
      );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  logoutSession(id: number): Observable<any> {
    const body = JSON.stringify({
      id: id,
    });
    return this.authHttp
      .postTypeResponse(
        environment.settings.oauthUrl + environment.settings.oauth.logoutUrl,
        body,
      )
      .pipe(
        // map(this.logout2),
        catchError(this.handleError),
      );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  loginSSO(id: any): Observable<any> {
    const body = JSON.stringify({
      id: id,
    });
    return this.authHttp
      .postTypeResponse(
        environment.settings.oauthUrl + environment.settings.oauth.loginUrl,
        body,
      )
      .pipe(map(this.extractData), catchError(this.handleErrorExp('SSO')));
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getCurrenUser(_username: string): Observable<unknown> {
    return this.authHttp
      .getTypeResponse(
        environment.settings.apiUrl + '/utilisateur/getCurrentUserByDomain/1',
      )
      .pipe(
        map((res) => {
          this.extractDataCurrentUser(res.body);
          this.checkCurrentUser();
        }),
        catchError(this.handleErrorExp('getCurrenUser')),
      );
  }

  private extractData(res: any) {
    const token = res && res.body ? res.body.access_token : null;
    if (token) {
      this.signIn(token);
      localStorage.setItem('wgt', token);
    } else {
      this.removeToken();
    }
    return true;
  }
  checkCurrentUser() {
    const currentUser = localStorage.getItem(StorageItem.user);
    if (currentUser) {
      this.currentUser = JSON.parse(Base64.decode(localStorage.getItem(StorageItem.user)));
      this.idelEvents.next( this.currentUser );
    } else {
      this.currentUser = undefined;
      this.idelEvents.next(null);
    }
  }
  private extractDataCurrentUser(res: any) {
    localStorage.setItem(StorageItem.user, Base64.encode(JSON.stringify(res)));
    return true;
  }

  private handleError(error: HttpErrorResponse | any) {
    let errMsg: string;
    switch (error.status) {
      case 401:
        errMsg = 'login.message.badCredentials';
        break;
      case 400:
        errMsg = 'login.message.badCredentials';
        break;
      case 0:
        errMsg = 'accesServeur.message.error';
        break;
      default:
        errMsg = error.message ? error.message : error.toString();
    }
    return throwError(() => error(errMsg));
  }

  removeToken(): void {
    localStorage.removeItem('wgt');
    localStorage.removeItem(StorageItem.user);
    localStorage.clear();
    sessionStorage.clear();
    this.router.navigate(['login']);
  }

  logout(): void {
    this.removeToken();
  }

  isLoggedIn_(): boolean {
    let isLogged = false;
    const token: string = localStorage.getItem('wgt');
    if (token !== null) {
      isLogged = this.tokenNotExpired(token);
      if (isLogged === false) {
        this.removeToken();
      }
    }
    return isLogged;
  }

  // logout2(): void {
  // }

  tokenNotExpired(token: string): boolean {
    const jwtHelper = new JwtHelper();
    return !jwtHelper.isTokenExpired(token);
  }
}
