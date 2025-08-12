import { Injectable } from "@angular/core";
import { AuthHttpService } from "@core/guards/auth-http.service";
import { HandleError, HttpErrorHandler } from "@core/guards/http-error-handler.service";
import { PaginatedList, PrescriptionLine, PrescriptionLineCriteria } from "@core/models";
import { environment } from "@env/environment";
import { Observable } from "rxjs";
import { catchError } from 'rxjs/operators';
 

@Injectable({
	providedIn: 'root',
})
export class PrescriptionLineService {
    
	private handleError: HandleError;
        
    constructor( 
                private httpErrorHandler: HttpErrorHandler,    
                private authHttp: AuthHttpService) {
                this.handleError = httpErrorHandler.createHandleError('PrescriptionLineService');                
    }
    
    savePrescriptionLine(prescriptionLine: PrescriptionLine): Observable<PrescriptionLine> {
        return this.authHttp.post<PrescriptionLine>(environment.settings.apiUrl + `/prescriptionLine`, JSON.stringify(prescriptionLine))
        .pipe(
        catchError(this.handleError('savePrescriptionLine', prescriptionLine))
      );
    }
    
    updatePrescriptionLine(prescriptionLine: PrescriptionLine): Observable<PrescriptionLine> {
        return this.authHttp.put<PrescriptionLine>(environment.settings.apiUrl + `/prescriptionLine`, JSON.stringify(prescriptionLine))
        .pipe(
        catchError(this.handleError('updatePrescriptionLine', prescriptionLine))
      );
    }
    
    getPrescriptionLine( id: number, includes?: Array<string>, excludes?: Array<string> ): Observable<any> {
        var p_includes: string = includes ? '?includes=' + includes : '';
        var p_excludes: string = excludes ? '&excludes=' + excludes : '';
        var params = p_includes + p_excludes;
        return this.authHttp.get<PrescriptionLine>( environment.settings.apiUrl + `/prescriptionLine/${id}` + params )
       .pipe(
        catchError(this.handleError('getPrescriptionLine'))
      );     
    }
    
    deletePrescriptionLine(prescriptionLineListForDelete: Array<PrescriptionLine>): any {
        let body = JSON.stringify(prescriptionLineListForDelete);
        return this.authHttp.delete(environment.settings.apiUrl + `/prescriptionLine/delete`, body)
		.pipe(
	        catchError(this.handleError('deletePrescriptionLine'))
	      );
    }

    findPrescriptionLinesByCriteria(prescriptionLineCriteria: PrescriptionLineCriteria): Observable<any> {
        return this.authHttp.post<PrescriptionLine[]>(environment.settings.apiUrl + `/prescriptionLine/listByCriteria`, JSON.stringify(prescriptionLineCriteria))
		.pipe(
	        catchError(this.handleError('findPrescriptionLinesByCriteria'))
	      );
    }
    
    listPrescriptionLines(prescriptionLineCriteria: PrescriptionLineCriteria): Observable<any> {
        return this.authHttp.post<PaginatedList>(environment.settings.apiUrl + `/prescriptionLine/paginatedListByCriteria`, JSON.stringify(prescriptionLineCriteria))
		.pipe(
	        catchError(this.handleError('listPrescriptionLines'))
	      );
    }
    
    getPrescriptionLinesDataSize(prescriptionLineCriteria: PrescriptionLineCriteria): Observable<any> {
        return this.authHttp.post<any>(environment.settings.apiUrl + `/prescriptionLine/getPrescriptionLinesDataSize`, JSON.stringify(prescriptionLineCriteria))
		.pipe(
	        catchError(this.handleError('getPrescriptionLinesDataSize'))
	      );
    }
    
    exportPrescriptionLines( prescriptionLineCriteria: PrescriptionLineCriteria ): Observable<any> {

        return this.authHttp.postFile( environment.settings.apiUrl + `/prescriptionLine/exportPrescriptionLines/`, JSON.stringify( prescriptionLineCriteria ), { responseType: 'blob' })
		.pipe(
	        catchError(this.handleError('exportPrescriptionLines'))
	      );
    }

}
