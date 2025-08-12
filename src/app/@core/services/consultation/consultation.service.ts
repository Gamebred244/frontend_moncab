import { Injectable } from "@angular/core";
import { AuthHttpService } from "@core/guards/auth-http.service";
import { HandleError, HttpErrorHandler } from "@core/guards/http-error-handler.service";
import { BusinessModel, Consultation, ConsultationCriteria, PaginatedList } from "@core/models";
import { environment } from "@env/environment";
import { Observable } from "rxjs";
import { catchError } from 'rxjs/operators';
 

@Injectable({
	providedIn: 'root',
})
export class ConsultationService {
    
	private handleError: HandleError;
        
    constructor( 
                private httpErrorHandler: HttpErrorHandler,    
                private authHttp: AuthHttpService) {
                this.handleError = httpErrorHandler.createHandleError('ConsultationService');                
    }
    
    saveConsultation(consultation: Consultation): Observable<Consultation> {
        return this.authHttp.post<Consultation>(environment.settings.apiUrl + `/consultation`, JSON.stringify(consultation))
        .pipe(
        catchError(this.handleError('saveConsultation', consultation))
      );
    }
    
    updateConsultation(consultation: Consultation): Observable<Consultation> {
        return this.authHttp.put<Consultation>(environment.settings.apiUrl + `/consultation`, JSON.stringify(consultation))
        .pipe(
        catchError(this.handleError('updateConsultation', consultation))
      );
    }
    
    getConsultation( id: number, includes?: Array<string>, excludes?: Array<string> ): Observable<any> {
        var p_includes: string = includes ? '?includes=' + includes : '';
        var p_excludes: string = excludes ? '&excludes=' + excludes : '';
        var params = p_includes + p_excludes;
        return this.authHttp.get<Consultation>( environment.settings.apiUrl + `/consultation/${id}` + params )
       .pipe(
        catchError(this.handleError('getConsultation'))
      );     
    }
    
    deleteConsultation(consultationListForDelete: Array<Consultation>): any {
        let body = JSON.stringify(consultationListForDelete);
        return this.authHttp.delete(environment.settings.apiUrl + `/consultation/delete`, body)
		.pipe(
	        catchError(this.handleError('deleteConsultation'))
	      );
    }

    findConsultationsByCriteria(consultationCriteria: ConsultationCriteria): Observable<any> {
        return this.authHttp.post<Consultation[]>(environment.settings.apiUrl + `/consultation/listByCriteria`, JSON.stringify(consultationCriteria))
		.pipe(
	        catchError(this.handleError('findConsultationsByCriteria'))
	      );
    }
    
    listConsultations(consultationCriteria: ConsultationCriteria): Observable<any> {
        return this.authHttp.post<PaginatedList>(environment.settings.apiUrl + `/consultation/paginatedListByCriteria`, JSON.stringify(consultationCriteria))
		.pipe(
	        catchError(this.handleError('listConsultations'))
	      );
    }
    
    getConsultationsDataSize(consultationCriteria: ConsultationCriteria): Observable<any> {
        return this.authHttp.post<any>(environment.settings.apiUrl + `/consultation/getConsultationsDataSize`, JSON.stringify(consultationCriteria))
		.pipe(
	        catchError(this.handleError('getConsultationsDataSize'))
	      );
    }
    
    exportConsultations( consultationCriteria: ConsultationCriteria ): Observable<any> {

        return this.authHttp.postFile( environment.settings.apiUrl + `/consultation/exportConsultations/`, JSON.stringify( consultationCriteria ), { responseType: 'blob' })
		.pipe(
	        catchError(this.handleError('exportConsultations'))
	      );
    }


    getCategorieConsultationList(): Observable<any> {
        return this.authHttp.get<BusinessModel[]>(environment.settings.apiUrl + `/consultation/getCategorieConsultationList`)
		.pipe(
	        catchError(this.handleError('getCategorieConsultationList', []))
	      );
    }

    getConsultationByDossierPatient( dossierPatientId: number): Observable<any> {
     
      return this.authHttp.get<Consultation>( environment.settings.apiUrl + `/consultation/getConsultationByDossierPatient/${dossierPatientId}` )
     .pipe(
      catchError(this.handleError('getConsultation'))
    );     
  }

}
