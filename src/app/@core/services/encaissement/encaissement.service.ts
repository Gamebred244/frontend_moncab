import { Injectable } from "@angular/core";
import { AuthHttpService } from "@core/guards/auth-http.service";
import { HandleError, HttpErrorHandler } from "@core/guards/http-error-handler.service";
import { Encaissement, EncaissementCriteria, PaginatedList } from "@core/models";
import { environment } from "@env/environment";
import { Observable } from "rxjs";
import { catchError } from 'rxjs/operators';


@Injectable({
	providedIn: 'root',
})
export class EncaissementService {


	private handleError: HandleError;

    constructor(
                private httpErrorHandler: HttpErrorHandler,
                private authHttp: AuthHttpService) {
                this.handleError = httpErrorHandler.createHandleError('EncaissementService');
    }

    saveEncaissement(encaissement: Encaissement): Observable<Encaissement> {
        return this.authHttp.post<Encaissement>(environment.settings.apiUrl + `/encaissement`, JSON.stringify(encaissement))
        .pipe(
        catchError(this.handleError('saveEncaissement', encaissement))
      );
    }

    updateEncaissement(encaissement: Encaissement): Observable<Encaissement> {
        return this.authHttp.put<Encaissement>(environment.settings.apiUrl + `/encaissement`, JSON.stringify(encaissement))
        .pipe(
        catchError(this.handleError('updateEncaissement', encaissement))
      );
    }

    getEncaissement( id: number, includes?: Array<string>, excludes?: Array<string> ): Observable<any> {
        const p_includes: string = includes ? '?includes=' + includes : '';
        const p_excludes: string = excludes ? '&excludes=' + excludes : '';
        const params = p_includes + p_excludes;
        return this.authHttp.get<Encaissement>( environment.settings.apiUrl + `/encaissement/${id}` + params )
       .pipe(
        catchError(this.handleError('getEncaissement'))
      );
    }

    deleteEncaissement(encaissementListForDelete: Array<Encaissement>): any {
        let body = JSON.stringify(encaissementListForDelete);
        return this.authHttp.delete(environment.settings.apiUrl + `/encaissement/delete`, body)
		.pipe(
	        catchError(this.handleError('deleteEncaissement'))
	      );
    }

    findEncaissementsByCriteria(encaissementCriteria: EncaissementCriteria): Observable<any> {
        return this.authHttp.post<Encaissement[]>(environment.settings.apiUrl + `/encaissement/listByCriteria`, JSON.stringify(encaissementCriteria))
		.pipe(
	        catchError(this.handleError('findEncaissementsByCriteria'))
	      );
    }

    listEncaissements(encaissementCriteria: EncaissementCriteria): Observable<any> {
        return this.authHttp.post<PaginatedList>(environment.settings.apiUrl + `/encaissement/paginatedListByCriteria`, JSON.stringify(encaissementCriteria))
		.pipe(
	        catchError(this.handleError('listEncaissements'))
	      );
    }

    getEncaissementsDataSize(encaissementCriteria: EncaissementCriteria): Observable<any> {
        return this.authHttp.post<any>(environment.settings.apiUrl + `/encaissement/getEncaissementsDataSize`, JSON.stringify(encaissementCriteria))
		.pipe(
	        catchError(this.handleError('getEncaissementsDataSize'))
	      );
    }

    exportEncaissements( encaissementCriteria: EncaissementCriteria ): Observable<any> {

        return this.authHttp.postFile( environment.settings.apiUrl + `/encaissement/exportEncaissements/`, JSON.stringify( encaissementCriteria ), { responseType: 'blob' })
		.pipe(
	        catchError(this.handleError('exportEncaissements'))
	      );
    }
  
}
