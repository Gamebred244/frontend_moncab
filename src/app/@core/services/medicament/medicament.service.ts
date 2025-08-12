import { Injectable } from "@angular/core";
import { AuthHttpService } from "@core/guards/auth-http.service";
import { HandleError, HttpErrorHandler } from "@core/guards/http-error-handler.service";
import { BusinessModel, Medicament, MedicamentCriteria, PaginatedList } from "@core/models";
import { environment } from "@env/environment";
import { Observable } from "rxjs";
import { catchError } from 'rxjs/operators';


@Injectable({
	providedIn: 'root',
})
export class MedicamentService {

	private handleError: HandleError;

    constructor(
                private httpErrorHandler: HttpErrorHandler,
                private authHttp: AuthHttpService) {
                this.handleError = httpErrorHandler.createHandleError('MedicamentService');
    }

    saveMedicament(medicament: Medicament): Observable<Medicament> {
        return this.authHttp.post<Medicament>(environment.settings.apiUrl + `/medicament`, JSON.stringify(medicament))
        .pipe(
        catchError(this.handleError('saveMedicament', medicament))
      );
    }

    updateMedicament(medicament: Medicament): Observable<Medicament> {
        return this.authHttp.put<Medicament>(environment.settings.apiUrl + `/medicament`, JSON.stringify(medicament))
        .pipe(
        catchError(this.handleError('updateMedicament', medicament))
      );
    }

    getMedicamentById( id: number, includes?: Array<string>, excludes?: Array<string> ): Observable<any> {
        const p_includes: string = includes ? '?includes=' + includes : '';
        const p_excludes: string = excludes ? '&excludes=' + excludes : '';
        const params = p_includes + p_excludes;
        return this.authHttp.get<Medicament>( environment.settings.apiUrl + `/medicament/${id}` + params )
       .pipe(
        catchError(this.handleError('getMedicament'))
      );
    }

    deleteMedicament(medicamentListForDelete: Array<Medicament>): any {
        const body = JSON.stringify(medicamentListForDelete);
        return this.authHttp.delete(environment.settings.apiUrl + `/medicament/delete`, body)
		.pipe(
	        catchError(this.handleError('deleteMedicament'))
	      );
    }

    findMedicamentsByCriteria(medicamentCriteria: MedicamentCriteria): Observable<any> {
        return this.authHttp.post<Medicament[]>(environment.settings.apiUrl + `/medicament/listByCriteria`, JSON.stringify(medicamentCriteria))
		.pipe(
	        catchError(this.handleError('findMedicamentsByCriteria'))
	      );
    }

    paginatedListMedicaments(medicamentCriteria: MedicamentCriteria): Observable<any> {
        return this.authHttp.post<PaginatedList>(environment.settings.apiUrl + `/medicament/paginatedListByCriteria`, JSON.stringify(medicamentCriteria))
		.pipe(
	        catchError(this.handleError('listMedicaments'))
	      );
    }

    getMedicamentsDataSize(medicamentCriteria: MedicamentCriteria): Observable<any> {
        return this.authHttp.post<any>(environment.settings.apiUrl + `/medicament/getMedicamentsDataSize`, JSON.stringify(medicamentCriteria))
		.pipe(
	        catchError(this.handleError('getMedicamentsDataSize'))
	      );
    }

    exportMedicaments( medicamentCriteria: MedicamentCriteria ): Observable<any> {

        return this.authHttp.postFile( environment.settings.apiUrl + `/medicament/exportMedicaments/`, JSON.stringify( medicamentCriteria ), { responseType: 'blob' })
		.pipe(
	        catchError(this.handleError('exportMedicaments'))
	      );
    }


    getCategorieMedicamentList(): Observable<any> {
        return this.authHttp.get<BusinessModel[]>(environment.settings.apiUrl + `/medicament/getCategorieMedicamentList`)
		.pipe(
	        catchError(this.handleError('getCategorieMedicamentList', []))
	      );
    }



}
