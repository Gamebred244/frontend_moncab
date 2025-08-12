import { Injectable } from "@angular/core";
import { AuthHttpService } from "@core/guards/auth-http.service";
import { HandleError, HttpErrorHandler } from "@core/guards/http-error-handler.service";
import { BusinessModel, PaginatedList, Prescription, PrescriptionCriteria } from "@core/models";
import { environment } from "@env/environment";
import { Observable } from "rxjs";
import { catchError } from 'rxjs/operators';
 

@Injectable({
	providedIn: 'root',
})
export class PrescriptionService {
    
	private handleError: HandleError;
        
    constructor( 
                private httpErrorHandler: HttpErrorHandler,    
                private authHttp: AuthHttpService) {
                this.handleError = httpErrorHandler.createHandleError('PrescriptionService');                
    }
    
    savePrescription(prescription: Prescription): Observable<Prescription> {
        return this.authHttp.post<Prescription>(environment.settings.apiUrl + `/prescription`, JSON.stringify(prescription))
        .pipe(
        catchError(this.handleError('savePrescription', prescription))
      );
    }
    
    updatePrescription(prescription: Prescription): Observable<Prescription> {
        return this.authHttp.put<Prescription>(environment.settings.apiUrl + `/prescription`, JSON.stringify(prescription))
        .pipe(
        catchError(this.handleError('updatePrescription', prescription))
      );
    }
    
    getPrescription( id: number, includes?: Array<string>, excludes?: Array<string> ): Observable<any> {
        var p_includes: string = includes ? '?includes=' + includes : '';
        var p_excludes: string = excludes ? '&excludes=' + excludes : '';
        var params = p_includes + p_excludes;
        return this.authHttp.get<Prescription>( environment.settings.apiUrl + `/prescription/${id}` + params )
       .pipe(
        catchError(this.handleError('getPrescription'))
      );     
    }
    
    deletePrescription(prescriptionListForDelete: Array<Prescription>): any {
        let body = JSON.stringify(prescriptionListForDelete);
        return this.authHttp.delete(environment.settings.apiUrl + `/prescription/delete`, body)
		.pipe(
	        catchError(this.handleError('deletePrescription'))
	      );
    }

    findPrescriptionsByCriteria(prescriptionCriteria: PrescriptionCriteria): Observable<any> {
        return this.authHttp.post<Prescription[]>(environment.settings.apiUrl + `/prescription/listByCriteria`, JSON.stringify(prescriptionCriteria))
		.pipe(
	        catchError(this.handleError('findPrescriptionsByCriteria'))
	      );
    }
    
    listPrescriptions(prescriptionCriteria: PrescriptionCriteria): Observable<any> {
        return this.authHttp.post<PaginatedList>(environment.settings.apiUrl + `/prescription/paginatedListByCriteria`, JSON.stringify(prescriptionCriteria))
		.pipe(
	        catchError(this.handleError('listPrescriptions'))
	      );
    }
    
    getPrescriptionsDataSize(prescriptionCriteria: PrescriptionCriteria): Observable<any> {
        return this.authHttp.post<any>(environment.settings.apiUrl + `/prescription/getPrescriptionsDataSize`, JSON.stringify(prescriptionCriteria))
		.pipe(
	        catchError(this.handleError('getPrescriptionsDataSize'))
	      );
    }
    
    exportPrescriptions( prescriptionCriteria: PrescriptionCriteria ): Observable<any> {

        return this.authHttp.postFile( environment.settings.apiUrl + `/prescription/exportPrescriptions/`, JSON.stringify( prescriptionCriteria ), { responseType: 'blob' })
		.pipe(
	        catchError(this.handleError('exportPrescriptions'))
	      );
    }


    getCategoriePrescriptionList(): Observable<any> {
        return this.authHttp.get<BusinessModel[]>(environment.settings.apiUrl + `/prescription/getCategoriePrescriptionList`)
		.pipe(
	        catchError(this.handleError('getCategoriePrescriptionList', []))
	      );
    }

    generateOrdonnace(id: number): Observable<any> {
      return this.authHttp.getFile( environment.settings.apiUrl + `/prescription/generateOrdonnance/${id}`, {responseType: 'blob'})
        .pipe(
          catchError(this.handleError('generateOrdonnace'))
        );
    }

}
