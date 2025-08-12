import { Injectable } from "@angular/core";
import { AuthHttpService } from "@core/guards/auth-http.service";
import { HandleError, HttpErrorHandler } from "@core/guards/http-error-handler.service";
import { Acte, ActeCriteria, BusinessModel, PaginatedList } from "@core/models";
import { environment } from "@env/environment";
import { Observable } from "rxjs";
import { catchError } from 'rxjs/operators';


@Injectable({
	providedIn: 'root',
})
export class ActeService {

	private handleError: HandleError;

    constructor(
                private httpErrorHandler: HttpErrorHandler,
                private authHttp: AuthHttpService) {
                this.handleError = httpErrorHandler.createHandleError('ActeService');
    }

    saveActe(acte: Acte): Observable<Acte> {
        return this.authHttp.post<Acte>(environment.settings.apiUrl + `/acte`, JSON.stringify(acte))
        .pipe(
        catchError(this.handleError('saveActe', acte))
      );
    }

    updateActe(acte: Acte): Observable<Acte> {
        return this.authHttp.put<Acte>(environment.settings.apiUrl + `/acte`, JSON.stringify(acte))
        .pipe(
        catchError(this.handleError('updateActe', acte))
      );
    }

    getActe( id: number, includes?: Array<string>, excludes?: Array<string> ): Observable<any> {
        const p_includes: string = includes ? '?includes=' + includes : '';
        const p_excludes: string = excludes ? '&excludes=' + excludes : '';
        const params = p_includes + p_excludes;
        return this.authHttp.get<Acte>( environment.settings.apiUrl + `/acte/${id}` + params )
       .pipe(
        catchError(this.handleError('getActe'))
      );
    }

    deleteActe(acteListForDelete: Array<Acte>): any {
      const body = JSON.stringify(acteListForDelete);
        return this.authHttp.delete(environment.settings.apiUrl + `/acte/delete`, body)
		.pipe(
	        catchError(this.handleError('deleteActe'))
	      );
    }

    findActesByCriteria(acteCriteria: ActeCriteria): Observable<any> {
        return this.authHttp.post<Acte[]>(environment.settings.apiUrl + `/acte/listByCriteria`, JSON.stringify(acteCriteria))
		.pipe(
	        catchError(this.handleError('findActesByCriteria'))
	      );
    }

    listActes(acteCriteria: ActeCriteria): Observable<any> {
        return this.authHttp.post<PaginatedList>(environment.settings.apiUrl + `/acte/paginatedListByCriteria`, JSON.stringify(acteCriteria))
		.pipe(
	        catchError(this.handleError('listActes'))
	      );
    }

    getActesDataSize(acteCriteria: ActeCriteria): Observable<any> {
        return this.authHttp.post<any>(environment.settings.apiUrl + `/acte/getActesDataSize`, JSON.stringify(acteCriteria))
		.pipe(
	        catchError(this.handleError('getActesDataSize'))
	      );
    }

    exportActes( acteCriteria: ActeCriteria ): Observable<any> {

        return this.authHttp.postFile( environment.settings.apiUrl + `/acte/exportActes/`, JSON.stringify( acteCriteria ), { responseType: 'blob' })
		.pipe(
	        catchError(this.handleError('exportActes'))
	      );
    }


    getCategorieActeList(): Observable<any> {
        return this.authHttp.get<BusinessModel[]>(environment.settings.apiUrl + `/acte/getCategorieActeList`)
		.pipe(
	        catchError(this.handleError('getCategorieActeList', []))
	      );
    }



}
