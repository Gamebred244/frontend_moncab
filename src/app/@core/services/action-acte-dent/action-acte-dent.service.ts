import { Injectable } from "@angular/core";
import { AuthHttpService } from "@core/guards/auth-http.service";
import { HandleError, HttpErrorHandler } from "@core/guards/http-error-handler.service";
import { ActionActeDent, ActionActeDentCriteria, BusinessModel, PaginatedList } from "@core/models";
import { environment } from "@env/environment";
import { Observable } from "rxjs";
import { catchError } from 'rxjs/operators';


@Injectable({
	providedIn: 'root',
})
export class ActionActeDentService {

	private handleError: HandleError;

    constructor(
                private httpErrorHandler: HttpErrorHandler,
                private authHttp: AuthHttpService) {
                this.handleError = httpErrorHandler.createHandleError('ActionActeDentService');
    }

    saveActionActeDent(actionActeDent: ActionActeDent): Observable<ActionActeDent> {
        return this.authHttp.post<ActionActeDent>(environment.settings.apiUrl + `/actionActeDent`, JSON.stringify(actionActeDent))
        .pipe(
        catchError(this.handleError('saveActionActeDent', actionActeDent))
      );
    }

    updateActionActeDent(actionActeDent: ActionActeDent): Observable<ActionActeDent> {
        return this.authHttp.put<ActionActeDent>(environment.settings.apiUrl + `/actionActeDent`, JSON.stringify(actionActeDent))
        .pipe(
        catchError(this.handleError('updateActionActeDent', actionActeDent))
      );
    }

    getActionActeDent( id: number, includes?: Array<string>, excludes?: Array<string> ): Observable<any> {
        const p_includes: string = includes ? '?includes=' + includes : '';
        const p_excludes: string = excludes ? '&excludes=' + excludes : '';
        const params = p_includes + p_excludes;
        return this.authHttp.get<ActionActeDent>( environment.settings.apiUrl + `/actionActeDent/${id}` + params )
       .pipe(
        catchError(this.handleError('getActionActeDent'))
      );
    }

    deleteActionActeDent(actionActeDentListForDelete: Array<ActionActeDent>): any {
        let body = JSON.stringify(actionActeDentListForDelete);
        return this.authHttp.delete(environment.settings.apiUrl + `/actionActeDent/delete`, body)
		.pipe(
	        catchError(this.handleError('deleteActionActeDent'))
	      );
    }

    findActionActeDentsByCriteria(actionActeDentCriteria: ActionActeDentCriteria): Observable<any> {
         return this.authHttp.post<ActionActeDent[]>(environment.settings.apiUrl + `/actionActeDent/listByCriteria`, JSON.stringify(actionActeDentCriteria))
		 .pipe(
	         catchError(this.handleError('findActionActeDentsByCriteria'))
	       );
        // return this.authHttp.post<PaginatedList>(environment.settings.apiUrl + `/actionActeDent/paginatedListByCriteria`, JSON.stringify(actionActeDentCriteria))
        // .pipe(
        //     map(a=>a.list),
        //       catchError(this.handleError('findActionActeDentsByCriteria'))
        //     );
    }

    listActionActeDents(actionActeDentCriteria: ActionActeDentCriteria): Observable<any> {
        return this.authHttp.post<PaginatedList>(environment.settings.apiUrl + `/actionActeDent/paginatedListByCriteria`, JSON.stringify(actionActeDentCriteria))
		.pipe(
	        catchError(this.handleError('listActionActeDents'))
	      );
    }

    getActionActeDentsDataSize(actionActeDentCriteria: ActionActeDentCriteria): Observable<any> {
        return this.authHttp.post<any>(environment.settings.apiUrl + `/actionActeDent/getActionActeDentsDataSize`, JSON.stringify(actionActeDentCriteria))
		.pipe(
	        catchError(this.handleError('getActionActeDentsDataSize'))
	      );
    }

    exportActionActeDents( actionActeDentCriteria: ActionActeDentCriteria ): Observable<any> {

        return this.authHttp.postFile( environment.settings.apiUrl + `/actionActeDent/exportActionActeDents/`, JSON.stringify( actionActeDentCriteria ), { responseType: 'blob' })
		.pipe(
	        catchError(this.handleError('exportActionActeDents'))
	      );
    }


    getCategorieActionActeDentList(): Observable<any> {
        return this.authHttp.get<BusinessModel[]>(environment.settings.apiUrl + `/actionActeDent/getCategorieActionActeDentList`)
		.pipe(
	        catchError(this.handleError('getCategorieActionActeDentList', []))
	      );
    }



}
