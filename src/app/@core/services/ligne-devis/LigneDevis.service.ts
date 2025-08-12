import { Injectable } from "@angular/core";
import { AuthHttpService } from "@core/guards/auth-http.service";
import { HandleError, HttpErrorHandler } from "@core/guards/http-error-handler.service";
import { BusinessModel, LigneDevis, LigneDevisCriteria, PaginatedList } from "@core/models";
import { environment } from "@env/environment";
import { Observable } from "rxjs";
import { catchError } from 'rxjs/operators';
 

@Injectable({
	providedIn: 'root',
})
export class LigneDevisService {
    
	private handleError: HandleError;
        
    constructor( 
                private httpErrorHandler: HttpErrorHandler,    
                private authHttp: AuthHttpService) {
                this.handleError = httpErrorHandler.createHandleError('LigneDevisService');                
    }
    
    saveLigneDevis(ligneDevis: LigneDevis): Observable<LigneDevis> {
        return this.authHttp.post<LigneDevis>(environment.settings.apiUrl + `/ligneDevis`, JSON.stringify(ligneDevis))
        .pipe(
        catchError(this.handleError('saveLigneDevis', ligneDevis))
      );
    }
    
    updateLigneDevis(ligneDevis: LigneDevis): Observable<LigneDevis> {
        return this.authHttp.put<LigneDevis>(environment.settings.apiUrl + `/ligneDevis`, JSON.stringify(ligneDevis))
        .pipe(
        catchError(this.handleError('updateLigneDevis', ligneDevis))
      );
    }
    
    getLigneDevis( id: number, includes?: Array<string>, excludes?: Array<string> ): Observable<any> {
        var p_includes: string = includes ? '?includes=' + includes : '';
        var p_excludes: string = excludes ? '&excludes=' + excludes : '';
        var params = p_includes + p_excludes;
        return this.authHttp.get<LigneDevis>( environment.settings.apiUrl + `/ligneDevis/${id}` + params )
       .pipe(
        catchError(this.handleError('getLigneDevis'))
      );     
    }
    
    deleteLigneDevis(ligneDevisListForDelete: Array<LigneDevis>): any {
        let body = JSON.stringify(ligneDevisListForDelete);
        return this.authHttp.delete(environment.settings.apiUrl + `/ligneDevis/delete`, body)
		.pipe(
	        catchError(this.handleError('deleteLigneDevis'))
	      );
    }

    findLigneDevissByCriteria(ligneDevisCriteria: LigneDevisCriteria): Observable<any> {
        return this.authHttp.post<LigneDevis[]>(environment.settings.apiUrl + `/ligneDevis/listByCriteria`, JSON.stringify(ligneDevisCriteria))
		.pipe(
	        catchError(this.handleError('findLigneDevissByCriteria'))
	      );
    }
    
    listLigneDeviss(ligneDevisCriteria: LigneDevisCriteria): Observable<any> {
        return this.authHttp.post<PaginatedList>(environment.settings.apiUrl + `/ligneDevis/paginatedListByCriteria`, JSON.stringify(ligneDevisCriteria))
		.pipe(
	        catchError(this.handleError('listLigneDeviss'))
	      );
    }
    
    getLigneDevissDataSize(ligneDevisCriteria: LigneDevisCriteria): Observable<any> {
        return this.authHttp.post<any>(environment.settings.apiUrl + `/ligneDevis/getLigneDevissDataSize`, JSON.stringify(ligneDevisCriteria))
		.pipe(
	        catchError(this.handleError('getLigneDevissDataSize'))
	      );
    }
    
    exportLigneDeviss( ligneDevisCriteria: LigneDevisCriteria ): Observable<any> {

        return this.authHttp.postFile( environment.settings.apiUrl + `/ligneDevis/exportLigneDeviss/`, JSON.stringify( ligneDevisCriteria ), { responseType: 'blob' })
		.pipe(
	        catchError(this.handleError('exportLigneDeviss'))
	      );
    }


    getCategorieLigneDevisList(): Observable<any> {
        return this.authHttp.get<BusinessModel[]>(environment.settings.apiUrl + `/ligneDevis/getCategorieLigneDevisList`)
		.pipe(
	        catchError(this.handleError('getCategorieLigneDevisList', []))
	      );
    }

    getLigneDevisByDossierPatient( dossierPatientId: number): Observable<any> {
     
      return this.authHttp.get<LigneDevis>( environment.settings.apiUrl + `/ligneDevis/getLigneDevisByDossierPatient/${dossierPatientId}` )
     .pipe(
      catchError(this.handleError('getLigneDevis'))
    );     
  }

}
