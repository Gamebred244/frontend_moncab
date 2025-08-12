import { Injectable } from '@angular/core';
import { AuthHttpService } from '@core/guards/auth-http.service';
import {
  HandleError,
  HttpErrorHandler,
} from '@core/guards/http-error-handler.service';
import { environment } from '@env/environment';
import { catchError, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UtilityService {
  uploadUrl = environment.settings.apiUrl + `/utility/uploadFile`;

  private handleError: HandleError;
  constructor(
    private httpErrorHandler: HttpErrorHandler,
    private authHttp: AuthHttpService,
  ) {
    this.handleError = httpErrorHandler.createHandleError('UtilityService');
  }

  getUploadHeaders() {
    return { Authorization: 'Bearer ' + localStorage.getItem('wgt') };
  }

  getCurrentDate(): Observable<any> {
    return this.authHttp
      .get(environment.settings.apiUrl + `/utility/getCurrentDate`)
      .pipe(catchError(this.handleError('getCurrentDate', [])));
  }

  getMyDate(): Observable<any> {
    return this.authHttp
      .get(environment.settings.apiUrl + `/utility/getMyDate`)
      .pipe(catchError(this.handleError('getMyDate', [])));
  }
}
