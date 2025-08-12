import { Injectable } from "@angular/core";
import { AuthHttpService } from "@core/guards/auth-http.service";
import { HandleError, HttpErrorHandler } from "@core/guards/http-error-handler.service";
import { BusinessModel, Devis, DevisCriteria, PaginatedList } from "@core/models";
import { environment } from "@env/environment";
import { Observable } from "rxjs";
import { catchError } from 'rxjs/operators';


@Injectable({
	providedIn: 'root',
})
export class DevisService {



	private handleError: HandleError;

    constructor(
                private httpErrorHandler: HttpErrorHandler,
                private authHttp: AuthHttpService) {
                this.handleError = httpErrorHandler.createHandleError('DevisService');
    }

    saveDevis(devis: Devis): Observable<Devis> {
        return this.authHttp.post<Devis>(environment.settings.apiUrl + `/devis`, JSON.stringify(devis))
        .pipe(
        catchError(this.handleError('saveDevis', devis))
      );
    }

    updateDevis(devis: Devis): Observable<Devis> {
        return this.authHttp.put<Devis>(environment.settings.apiUrl + `/devis`, JSON.stringify(devis))
        .pipe(
        catchError(this.handleError('updateDevis', devis))
      );
    }

    getDevis( id: number, includes?: Array<string>, excludes?: Array<string> ): Observable<any> {
        const p_includes: string = includes ? '?includes=' + includes : '';
        const p_excludes: string = excludes ? '&excludes=' + excludes : '';
        const params = p_includes + p_excludes;
        return this.authHttp.get<Devis>( environment.settings.apiUrl + `/devis/${id}` + params )
       .pipe(
        catchError(this.handleError('getDevis'))
      );
    }

    deleteDevis(devisListForDelete: Array<Devis>): any {
        const body = JSON.stringify(devisListForDelete);
        return this.authHttp.delete(environment.settings.apiUrl + `/devis/delete`, body)
		.pipe(
	        catchError(this.handleError('deleteDevis'))
	      );
    }

    findDevissByCriteria(devisCriteria: DevisCriteria): Observable<any> {
        return this.authHttp.post<Devis[]>(environment.settings.apiUrl + `/devis/listByCriteria`, JSON.stringify(devisCriteria))
		.pipe(
	        catchError(this.handleError('findDevissByCriteria'))
	      );
    }

    listDeviss(devisCriteria: DevisCriteria): Observable<any> {
        return this.authHttp.post<PaginatedList>(environment.settings.apiUrl + `/devis/paginatedListByCriteria`, JSON.stringify(devisCriteria))
		.pipe(
	        catchError(this.handleError('listDeviss'))
	      );
    }

    getDevissDataSize(devisCriteria: DevisCriteria): Observable<any> {
        return this.authHttp.post<any>(environment.settings.apiUrl + `/devis/getDevissDataSize`, JSON.stringify(devisCriteria))
		.pipe(
	        catchError(this.handleError('getDevissDataSize'))
	      );
    }

    exportDeviss( devisCriteria: DevisCriteria ): Observable<any> {

        return this.authHttp.postFile( environment.settings.apiUrl + `/devis/exportDeviss/`, JSON.stringify( devisCriteria ), { responseType: 'blob' })
		.pipe(
	        catchError(this.handleError('exportDeviss'))
	      );
    }


    getCategorieDevisList(): Observable<any> {
        return this.authHttp.get<BusinessModel[]>(environment.settings.apiUrl + `/devis/getCategorieDevisList`)
		.pipe(
	        catchError(this.handleError('getCategorieDevisList', []))
	      );
    }

    getDevisByDossierPatient( dossierPatientId: number): Observable<any> {

      return this.authHttp.get<Devis>( environment.settings.apiUrl + `/devis/getDevisByDossierPatient/${dossierPatientId}` )
     .pipe(
      catchError(this.handleError('getDevis'))
    );
  }
  generateDevis(id: number): Observable<any> {
    return this.authHttp.getFile( environment.settings.apiUrl + `/devis/generateDevis/${id}`, {responseType: 'blob'})
      .pipe(
        catchError(this.handleError('generateDevis'))
      );
  }
  getDevisById(id: any, includes?: Array<string>, excludes?: Array<string>): Observable<any>  {
    const p_includes: string = includes ? '?includes=' + includes : '';
        const p_excludes: string = excludes ? '&excludes=' + excludes : '';
        const params = p_includes + p_excludes;
        return this.authHttp.get<Devis>( environment.settings.apiUrl + `/devis/${id}` + params )
       .pipe(
        catchError(this.handleError('getDevisById'))
      );
  }
  paginatedListDeviss(devisCriteria: DevisCriteria): Observable<any> {
    return this.authHttp.post<PaginatedList>(environment.settings.apiUrl + `/devis/paginatedListByCriteria`, JSON.stringify(devisCriteria))
		.pipe(
	        catchError(this.handleError('paginatedListDeviss'))
	      );
  }

  getNumeroDevis(): Observable<any> {
    return this.authHttp.get<any>(environment.settings.apiUrl + `/devis/getNumeroDevis`)
      .pipe(
        catchError(this.handleError('getNumeroDevis', []))
      );
  }
}
