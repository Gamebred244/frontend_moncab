import { Injectable } from "@angular/core";
import { AuthHttpService } from "@core/guards/auth-http.service";
import { HandleError, HttpErrorHandler } from "@core/guards/http-error-handler.service";
import { ActeDent, ActeDentCriteria, BusinessModel, PaginatedList } from "@core/models";
import { environment } from "@env/environment";
import { Observable } from "rxjs";
import { catchError, map } from 'rxjs/operators';


@Injectable({
	providedIn: 'root',
})
export class ActeDentService {

	private handleError: HandleError;

    constructor(
                private httpErrorHandler: HttpErrorHandler,
                private authHttp: AuthHttpService) {
                this.handleError = httpErrorHandler.createHandleError('ActeDentService');
    }

    saveActeDent(acteDent: ActeDent): Observable<ActeDent> {
        return this.authHttp.post<ActeDent>(environment.settings.apiUrl + `/acteDent`, JSON.stringify(acteDent))
        .pipe(
        catchError(this.handleError('saveActeDent', acteDent))
      );
    }

    updateActeDent(acteDent: ActeDent): Observable<ActeDent> {
        return this.authHttp.put<ActeDent>(environment.settings.apiUrl + `/acteDent`, JSON.stringify(acteDent))
        .pipe(
        catchError(this.handleError('updateActeDent', acteDent))
      );
    }

    getActeDent( id: number, includes?: Array<string>, excludes?: Array<string> ): Observable<any> {
        const p_includes: string = includes ? '?includes=' + includes : '';
        const p_excludes: string = excludes ? '&excludes=' + excludes : '';
        const params = p_includes + p_excludes;
        return this.authHttp.get<ActeDent>( environment.settings.apiUrl + `/acteDent/${id}` + params )
       .pipe(
        catchError(this.handleError('getActeDent'))
      );
    }

    deleteActeDent(acteDentListForDelete: Array<ActeDent>): any {
        let body = JSON.stringify(acteDentListForDelete);
        return this.authHttp.delete(environment.settings.apiUrl + `/acteDent/delete`, body)
		.pipe(
	        catchError(this.handleError('deleteActeDent'))
	      );
    }

    findActeDentsByCriteria(acteDentCriteria: ActeDentCriteria): Observable<any> {
    //     return this.authHttp.post<ActeDent[]>(environment.settings.apiUrl + `/acteDent/listByCriteria`, JSON.stringify(acteDentCriteria))
		// .pipe(
	  //       catchError(this.handleError('findActeDentsByCriteria'))
	  //     );
        return this.authHttp.post<PaginatedList>(environment.settings.apiUrl + `/acteDent/paginatedListByCriteria`, JSON.stringify(acteDentCriteria))
        .pipe(
            map(a=>a.list),
              catchError(this.handleError('findActeDentsByCriteria'))
            );
    }

    listActeDents(acteDentCriteria: ActeDentCriteria): Observable<any> {
        return this.authHttp.post<PaginatedList>(environment.settings.apiUrl + `/acteDent/paginatedListByCriteria`, JSON.stringify(acteDentCriteria))
		.pipe(
	        catchError(this.handleError('listActeDents'))
	      );
    }

    getActeDentsDataSize(acteDentCriteria: ActeDentCriteria): Observable<any> {
        return this.authHttp.post<any>(environment.settings.apiUrl + `/acteDent/getActeDentsDataSize`, JSON.stringify(acteDentCriteria))
		.pipe(
	        catchError(this.handleError('getActeDentsDataSize'))
	      );
    }

    exportActeDents( acteDentCriteria: ActeDentCriteria ): Observable<any> {

        return this.authHttp.postFile( environment.settings.apiUrl + `/acteDent/exportActeDents/`, JSON.stringify( acteDentCriteria ), { responseType: 'blob' })
		.pipe(
	        catchError(this.handleError('exportActeDents'))
	      );
    }


    getCategorieActeDentList(): Observable<any> {
        return this.authHttp.get<BusinessModel[]>(environment.settings.apiUrl + `/acteDent/getCategorieActeDentList`)
		.pipe(
	        catchError(this.handleError('getCategorieActeDentList', []))
	      );
    }



}
