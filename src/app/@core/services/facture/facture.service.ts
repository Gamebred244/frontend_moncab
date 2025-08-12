import { Injectable } from "@angular/core";
import { AuthHttpService } from "@core/guards/auth-http.service";
import { HandleError, HttpErrorHandler } from "@core/guards/http-error-handler.service";
import { BusinessModel, Facture, FactureCriteria, PaginatedList } from "@core/models";
import { environment } from "@env/environment";
import { Observable } from "rxjs";
import { catchError } from 'rxjs/operators';


@Injectable({
	providedIn: 'root',
})
export class FactureService {


	private handleError: HandleError;

    constructor(
                private httpErrorHandler: HttpErrorHandler,
                private authHttp: AuthHttpService) {
                this.handleError = httpErrorHandler.createHandleError('FactureService');
    }

    saveFacture(facture: Facture): Observable<Facture> {
        return this.authHttp.post<Facture>(environment.settings.apiUrl + `/facture`, JSON.stringify(facture))
        .pipe(
        catchError(this.handleError('saveFacture', facture))
      );
    }

    updateFacture(facture: Facture): Observable<Facture> {
        return this.authHttp.put<Facture>(environment.settings.apiUrl + `/facture`, JSON.stringify(facture))
        .pipe(
        catchError(this.handleError('updateFacture', facture))
      );
    }

    getFacture( id: number, includes?: Array<string>, excludes?: Array<string> ): Observable<any> {
        const p_includes: string = includes ? '?includes=' + includes : '';
        const p_excludes: string = excludes ? '&excludes=' + excludes : '';
        const params = p_includes + p_excludes;
        return this.authHttp.get<Facture>( environment.settings.apiUrl + `/facture/${id}` + params )
       .pipe(
        catchError(this.handleError('getFacture'))
      );
    }

    deleteFacture(factureListForDelete: Array<Facture>): any {
        let body = JSON.stringify(factureListForDelete);
        return this.authHttp.delete(environment.settings.apiUrl + `/facture/delete`, body)
		.pipe(
	        catchError(this.handleError('deleteFacture'))
	      );
    }

    findFacturesByCriteria(factureCriteria: FactureCriteria): Observable<any> {
        return this.authHttp.post<Facture[]>(environment.settings.apiUrl + `/facture/listByCriteria`, JSON.stringify(factureCriteria))
		.pipe(
	        catchError(this.handleError('findFacturesByCriteria'))
	      );
    }

    listFactures(factureCriteria: FactureCriteria): Observable<any> {
        return this.authHttp.post<PaginatedList>(environment.settings.apiUrl + `/facture/paginatedListByCriteria`, JSON.stringify(factureCriteria))
		.pipe(
	        catchError(this.handleError('listFactures'))
	      );
    }

    getFacturesDataSize(factureCriteria: FactureCriteria): Observable<any> {
        return this.authHttp.post<any>(environment.settings.apiUrl + `/facture/getFacturesDataSize`, JSON.stringify(factureCriteria))
		.pipe(
	        catchError(this.handleError('getFacturesDataSize'))
	      );
    }

    exportFactures( factureCriteria: FactureCriteria ): Observable<any> {

        return this.authHttp.postFile( environment.settings.apiUrl + `/facture/exportFactures/`, JSON.stringify( factureCriteria ), { responseType: 'blob' })
		.pipe(
	        catchError(this.handleError('exportFactures'))
	      );
    }


    getCategorieFactureList(): Observable<any> {
        return this.authHttp.get<BusinessModel[]>(environment.settings.apiUrl + `/facture/getCategorieFactureList`)
		.pipe(
	        catchError(this.handleError('getCategorieFactureList', []))
	      );
    }

    getFactureByDossierPatient( dossierPatientId: number): Observable<any> {

      return this.authHttp.get<Facture>( environment.settings.apiUrl + `/facture/getFactureByDossierPatient/${dossierPatientId}` )
     .pipe(
      catchError(this.handleError('getFacture'))
    );
  }
  generateFacture(id: number): Observable<any> {
    return this.authHttp.getFile( environment.settings.apiUrl + `/facture/generateFacture/${id}`, {responseType: 'blob'})
      .pipe(
        catchError(this.handleError('generateFacture'))
      );
  }

  getStatutFactureList(): Observable<any[]> {
    return this.authHttp.get<any[]>(environment.settings.apiUrl + `/facture/getStatutFactureList`)
      .pipe(
        catchError(this.handleError('getStatutFactureList', []))
      );
  }

  getNumeroFacture(): Observable<any> {
    return this.authHttp.get<any>(environment.settings.apiUrl + `/facture/getNumeroFacture`)
      .pipe(
        catchError(this.handleError('getNumeroFacture', []))
      );
  }
}

