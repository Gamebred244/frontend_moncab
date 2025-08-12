import { Injectable } from "@angular/core";
import { AuthHttpService } from "@core/guards/auth-http.service";
import { HandleError, HttpErrorHandler } from "@core/guards/http-error-handler.service";
import { BusinessModel, Organisme, OrganismeCriteria, PaginatedList } from "@core/models";
import { environment } from "@env/environment";
import { Observable } from "rxjs";
import { catchError } from 'rxjs/operators';


@Injectable({
	providedIn: 'root',
})
export class OrganismeService {

	private handleError: HandleError;

    constructor(
                private httpErrorHandler: HttpErrorHandler,
                private authHttp: AuthHttpService) {
                this.handleError = httpErrorHandler.createHandleError('OrganismeService');
    }

    saveOrganisme(organisme: Organisme): Observable<Organisme> {
        return this.authHttp.post<Organisme>(environment.settings.apiUrl + `/organisme`, JSON.stringify(organisme))
        .pipe(
        catchError(this.handleError('saveOrganisme', organisme))
      );
    }

    updateOrganisme(organisme: Organisme): Observable<Organisme> {
        return this.authHttp.put<Organisme>(environment.settings.apiUrl + `/organisme`, JSON.stringify(organisme))
        .pipe(
        catchError(this.handleError('updateOrganisme', organisme))
      );
    }

    getOrganismeById( id: number, includes?: Array<string>, excludes?: Array<string> ): Observable<any> {
        const p_includes: string = includes ? '?includes=' + includes : '';
        const p_excludes: string = excludes ? '&excludes=' + excludes : '';
        const params = p_includes + p_excludes;
        return this.authHttp.get<Organisme>( environment.settings.apiUrl + `/organisme/${id}` + params )
       .pipe(
        catchError(this.handleError('getOrganisme'))
      );
    }

    deleteOrganisme(organismeListForDelete: Array<Organisme>): any {
      const body = JSON.stringify(organismeListForDelete);
        return this.authHttp.delete(environment.settings.apiUrl + `/organisme/delete`, body)
		.pipe(
	        catchError(this.handleError('deleteOrganisme'))
	      );
    }

    findOrganismesByCriteria(organismeCriteria: OrganismeCriteria): Observable<any> {
        return this.authHttp.post<Organisme[]>(environment.settings.apiUrl + `/organisme/listByCriteria`, JSON.stringify(organismeCriteria))
		.pipe(
	        catchError(this.handleError('findOrganismesByCriteria'))
	      );
    }

    paginatedListOrganismes(organismeCriteria: OrganismeCriteria): Observable<any> {
        return this.authHttp.post<PaginatedList>(environment.settings.apiUrl + `/organisme/paginatedListByCriteria`, JSON.stringify(organismeCriteria))
		.pipe(
	        catchError(this.handleError('listOrganismes'))
	      );
    }

    getOrganismesDataSize(organismeCriteria: OrganismeCriteria): Observable<any> {
        return this.authHttp.post<any>(environment.settings.apiUrl + `/organisme/getOrganismesDataSize`, JSON.stringify(organismeCriteria))
		.pipe(
	        catchError(this.handleError('getOrganismesDataSize'))
	      );
    }

    exportOrganismes( organismeCriteria: OrganismeCriteria ): Observable<any> {

        return this.authHttp.postFile( environment.settings.apiUrl + `/organisme/exportOrganismes/`, JSON.stringify( organismeCriteria ), { responseType: 'blob' })
		.pipe(
	        catchError(this.handleError('exportOrganismes'))
	      );
    }


    getCategorieOrganismeList(): Observable<any> {
        return this.authHttp.get<BusinessModel[]>(environment.settings.apiUrl + `/organisme/getCategorieOrganismeList`)
		.pipe(
	        catchError(this.handleError('getCategorieOrganismeList', []))
	      );
    }



}
