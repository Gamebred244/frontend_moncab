import { Injectable } from "@angular/core";
import { AuthHttpService } from "@core/guards/auth-http.service";
import { HandleError, HttpErrorHandler } from "@core/guards/http-error-handler.service";
import { RefDemoEntityCriteria } from "@core/models/ref-demo-entity/ref-demo-entity.criteria";
import { RefDemoEntity } from "@core/models/ref-demo-entity/ref-demo-entity.model";
import { environment } from "@env/environment";
import { Observable, of } from "rxjs";
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: "root",
})
export class RefDemoEntityService {
  private handleError: HandleError;

  constructor(
    private httpErrorHandler: HttpErrorHandler,
    private authHttp: AuthHttpService
  ) {
    this.handleError = httpErrorHandler.createHandleError(
      "RefDemoEntityService"
    );
  }

  saveRefDemoEntity(
    refRefDemoEntity: RefDemoEntity
  ): Observable<RefDemoEntity> {
    return this.authHttp
      .post<RefDemoEntity>(
        environment.settings.apiUrl + `/parametrage`,
        JSON.stringify(refRefDemoEntity)
      )
      .pipe(
        catchError(this.handleError("saveRefDemoEntity", refRefDemoEntity))
      );
  }

  updateRefDemoEntity(
    refRefDemoEntity: RefDemoEntity
  ): Observable<RefDemoEntity> {
    return this.authHttp
      .put<RefDemoEntity>(
        environment.settings.apiUrl + `/parametrage`,
        JSON.stringify(refRefDemoEntity)
      )
      .pipe(
        catchError(this.handleError("updateRefDemoEntity", refRefDemoEntity))
      );
  }

  getRefDemoEntity(
    id: number,
    includes?: Array<string>,
    excludes?: Array<string>
  ): Observable<any> {
    const p_includes: string = includes ? "?includes=" + includes : "";
    const p_excludes: string = excludes ? "&excludes=" + excludes : "";
    const params = p_includes + p_excludes;
    return this.authHttp
      .get<RefDemoEntity>(
        environment.settings.apiUrl + `/parametrage/${id}` + params
      )
      .pipe(catchError(this.handleError("getRefDemoEntity")));
  }

  deleteRefDemoEntity(
    refRefDemoEntityListForDelete: Array<RefDemoEntity>
  ): any {
    const body = JSON.stringify(refRefDemoEntityListForDelete);
    return this.authHttp
      .delete(environment.settings.apiUrl + `/parametrage/delete`, body)
      .pipe(catchError(this.handleError("deleteRefDemoEntity")));
  }

  findRefDemoEntitysByCriteria(
    refRefDemoEntityCriteria: RefDemoEntityCriteria
  ): Observable<any> {
    return this.authHttp
      .post<RefDemoEntity[]>(
        environment.settings.apiUrl + `/parametrage/listByCriteria`,
        JSON.stringify(refRefDemoEntityCriteria)
      )
      .pipe(catchError(this.handleError("findRefDemoEntitysByCriteria")));
  }

  listRefDemoEntitys(
    refRefDemoEntityCriteria: RefDemoEntityCriteria
  ): Observable<any> {
    // return this.authHttp
    //   .post<PaginatedList>(
    //     environment.settings.apiUrl + `/utilisateur/paginatedListByCriteria`,
    //     JSON.stringify(refRefDemoEntityCriteria)
    //   )
    //   .pipe(catchError(this.handleError("listRefDemoEntitys")));
    return of({dataSize:0,list:[]});
  }

  getRefDemoEntitysDataSize(
    refRefDemoEntityCriteria: RefDemoEntityCriteria
  ): Observable<any> {
    return this.authHttp
      .post<any>(
        environment.settings.apiUrl + `/parametrage/getRefDemoEntitysDataSize`,
        JSON.stringify(refRefDemoEntityCriteria)
      )
      .pipe(catchError(this.handleError("getRefDemoEntitysDataSize")));
  }

  exportRefDemoEntitys(
    refRefDemoEntityCriteria: RefDemoEntityCriteria
  ): Observable<any> {
    return this.authHttp
      .postFile(
        environment.settings.apiUrl + `/parametrage/exportRefDemoEntitys/`,
        JSON.stringify(refRefDemoEntityCriteria),
        { responseType: "blob" }
      )
      .pipe(catchError(this.handleError("exportRefDemoEntitys")));
  }
  downLoadFile(id: number): Observable<any> {
    return this.authHttp
      .getFile(environment.settings.apiUrl + `/parametrage/downloadCr/${id}`, {
        responseType: "blob",
      })
      .pipe(catchError(this.handleError("downloadCr")));
  }

  getList(criteria: any): Observable<any> {
    return this.authHttp
      .get("/assets/i18n/data.json")
      .pipe(catchError(this.handleError("getList")));
  }
}
