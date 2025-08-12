import { Injectable } from "@angular/core";
import { AuthHttpService } from "@core/guards/auth-http.service";
import { HandleError, HttpErrorHandler } from "@core/guards/http-error-handler.service";
import { CategorieParametrage, CategorieParametrageCriteria, PaginatedList } from "@core/models";
import { environment } from "@env/environment";
import { Observable } from "rxjs";
import { catchError } from 'rxjs/operators';

@Injectable({
	providedIn: 'root',
})
export class CategorieParametrageService {
    
	private handleError: HandleError;
        
    constructor( 
                private httpErrorHandler: HttpErrorHandler,    
                private authHttp: AuthHttpService) {
                this.handleError = httpErrorHandler.createHandleError('CategorieParametrageService');                
    }
    
    saveCategorieParametrage(categorieParametrage: CategorieParametrage): Observable<CategorieParametrage> {
        return this.authHttp.post<CategorieParametrage>(environment.settings.apiUrl + `/categorieParametrage`, JSON.stringify(categorieParametrage))
        .pipe(
        catchError(this.handleError('saveCategorieParametrage', categorieParametrage))
      );
    }
    
    updateCategorieParametrage(categorieParametrage: CategorieParametrage): Observable<CategorieParametrage> {
        return this.authHttp.put<CategorieParametrage>(environment.settings.apiUrl + `/categorieParametrage`, JSON.stringify(categorieParametrage))
        .pipe(
        catchError(this.handleError('updateCategorieParametrage', categorieParametrage))
      );
    }
    
    getCategorieParametrage( id: number, includes?: Array<string>, excludes?: Array<string> ): Observable<any> {
        var p_includes: string = includes ? '?includes=' + includes : '';
        var p_excludes: string = excludes ? '&excludes=' + excludes : '';
        var params = p_includes + p_excludes;
        return this.authHttp.get<CategorieParametrage>( environment.settings.apiUrl + `/categorieParametrage/${id}` + params )
       .pipe(
        catchError(this.handleError('getCategorieParametrage'))
      );     
    }
    
    deleteCategorieParametrage(categorieParametrageListForDelete: Array<CategorieParametrage>): any {
        let body = JSON.stringify(categorieParametrageListForDelete);
        return this.authHttp.delete(environment.settings.apiUrl + `/categorieParametrage/delete`, body)
		.pipe(
	        catchError(this.handleError('deleteCategorieParametrage'))
	      );
    }

    findCategorieParametragesByCriteria(categorieParametrageCriteria: CategorieParametrageCriteria): Observable<any> {
        return this.authHttp.post<CategorieParametrage[]>(environment.settings.apiUrl + `/categorieParametrage/listByCriteria`, JSON.stringify(categorieParametrageCriteria))
		.pipe(
	        catchError(this.handleError('findCategorieParametragesByCriteria'))
	      );
    }
    
    listCategorieParametrages(categorieParametrageCriteria: CategorieParametrageCriteria): Observable<any> {
        return this.authHttp.post<PaginatedList>(environment.settings.apiUrl + `/categorieParametrage/paginatedListByCriteria`, JSON.stringify(categorieParametrageCriteria))
		.pipe(
	        catchError(this.handleError('listCategorieParametrages'))
	      );
    }
    
    getCategorieParametragesDataSize(categorieParametrageCriteria: CategorieParametrageCriteria): Observable<any> {
        return this.authHttp.post<any>(environment.settings.apiUrl + `/categorieParametrage/getCategorieParametragesDataSize`, JSON.stringify(categorieParametrageCriteria))
		.pipe(
	        catchError(this.handleError('getCategorieParametragesDataSize'))
	      );
    }
    
    exportCategorieParametrages( categorieParametrageCriteria: CategorieParametrageCriteria ): Observable<any> {

        return this.authHttp.postFile( environment.settings.apiUrl + `/categorieParametrage/exportCategorieParametrages/`, JSON.stringify( categorieParametrageCriteria ), { responseType: 'blob' })
		.pipe(
	        catchError(this.handleError('exportCategorieParametrages'))
	      );
    }




}
