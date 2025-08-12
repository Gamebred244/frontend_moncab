import { Injectable } from "@angular/core";
import { AuthHttpService } from "@core/guards/auth-http.service";
import { HandleError, HttpErrorHandler } from "@core/guards/http-error-handler.service";
import { Consultation, DossierPatient, DossierPatientCriteria, PaginatedList } from "@core/models";
import { environment } from "@env/environment";
import { Observable, of, Subject } from "rxjs";
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class DossierPatientService {


  dossierPatient: any;

  private handleError: HandleError;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public dossierPatientSelectedDossiersDossierPatients=new Subject<any>();
  currentDossierPatient: any;
  nextDossierPatient: any;

  constructor( private httpErrorHandler: HttpErrorHandler,
    private authHttp: AuthHttpService) {
    this.handleError = httpErrorHandler.createHandleError('DossierPatientService');
  }


  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setSelectedDossierPatient(user: any) {
    this.dossierPatientSelectedDossiersDossierPatients.next(user);
  }

  getSelectedDossierPatient() {
    return this.dossierPatientSelectedDossiersDossierPatients.asObservable();
  }

  saveDossierPatient(dossierPatient: DossierPatient): Observable<DossierPatient> {
    return this.authHttp.post<DossierPatient>(environment.settings.apiUrl + `/dossierPatient`, JSON.stringify(dossierPatient))
      .pipe(
        catchError(this.handleError('saveDossierPatient', dossierPatient))
      );
  }

  updateDossierPatient(dossierPatient: DossierPatient): Observable<DossierPatient> {
    return this.authHttp.put<DossierPatient>(environment.settings.apiUrl + `/dossierPatient`, JSON.stringify(dossierPatient))
      .pipe(
        catchError(this.handleError('updateDossierPatient', dossierPatient))
      );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getFamille(id: number, includes?: Array<string>, excludes?: Array<string>): Observable<any> {

    return of({
      situationFamiliale: "Marié",
      depuisLe: "11/06/2021",
      nomCompletConjoint: "Fatima Hallou"
    });
  }

  getStatistic() : Observable<any> {

    return of({
      today: 120,
      wait: 23,
      complete: 60
    });
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getBandeauDossierPatient(id: number, includes?: Array<string>, excludes?: Array<string>): Observable<any> {

    return of({
      nomDossierPatient: "Aziz Solac",
      posteDossierPatient: "Infirmier chef",
      telephone: "RX-201-2912",
      service: "Oncologie médicale"
    });
  }

  getInfosFirstCardDossierPatient(): Observable<any> {

    return of({
      telephone: "RX-201-2912",
      email: "aziz.solac@gmail.com",
      tel: "06830P27O37",
      adresse: "42, rue ZKT, Nador,Maroc",
      dossierPatientDepuis: "12-12-2012"
    });
  }

  getIdentiteBancaire(id: number, includes?: Array<string>, excludes?: Array<string>): Observable<any> {
    const p_includes: string = includes ? "?includes=" + includes : "";
    const p_excludes: string = excludes ? "&excludes=" + excludes : "";
    const params = p_includes + p_excludes;

    return this.authHttp.get<DossierPatient>(environment.settings.apiUrl + `/dossierPatient/${id}` + params)
      .pipe(
        catchError(this.handleError('updateDossierPatient'))
      );
  }


  getDataIdentiteBancaire(id: number): Observable<any> {

    return of([{
      key: '1',
      rib: '23 11000 878282782 23',
      banque: "BMCE",
      agence: 'Rabat',
      domiciliation: 'NON',
      actif: 'OUI'
    },
    {
      key: '2',
      rib: '98 11000 878282782 70',
      banque: "CIH",
      agence: 'Taza',
      domiciliation: 'NON',
      actif: ''
    },
    {
      key: '3',
      rib: '11 11000 878282782 810',
      banque: "CIH",
      agence: 'Rabat',
      domiciliation: 'NON',
      actif: ''
    }]);
  }

  getDataFamille(id: number): Observable<any> {

    return of([{
      key: '1',
      ordre: '1',
      nom: "SOLAC",
      prenom: 'Hamza',
      dateNaissance: '11/03/1990',
      sexe: 'H'
    },
    {
      key: '2',
      ordre: '2',
      nom: "SOLAC",
      prenom: 'Fatine',
      dateNaissance: '02/12/2000',
      sexe: 'F'
    },
    {
      key: '3',
      ordre: '3',
      nom: "SOLAC",
      prenom: 'Sahar',
      dateNaissance: '15/07/2007',
      sexe: 'F'
    },
    {
      key: '4',
      ordre: '4',
      nom: "SOLAC",
      prenom: 'Iyad',
      dateNaissance: '02/12/2000',
      sexe: 'F'
    },
    {
      key: '5',
      ordre: '5',
      nom: "SOLAC",
      prenom: 'Siraj',
      dateNaissance: '05/09/2005',
      sexe: 'F'
    }]);
  }


  getDossierPatient( id: number, includes?: Array<string>, excludes?: Array<string> ): Observable<any> {
    const p_includes: string = includes ? '?includes=' + includes : '';
    const p_excludes: string = excludes ? '&excludes=' + excludes : '';
    const params = p_includes + p_excludes;
    return this.authHttp.get<DossierPatient>( environment.settings.apiUrl + `/dossierPatient/${id}` + params )
   .pipe(
    catchError(this.handleError('getDossierPatient'))
  );
}

getHistoriquersRib(
  identiteCriteria: DossierPatientCriteria
): Observable<any> {
  return this.authHttp
    .post<PaginatedList>(
      environment.settings.apiUrl + `/etablissement/paginatedListByCriteria`,
      JSON.stringify(identiteCriteria)
    )
    .pipe(catchError(this.handleError("identiteCriteria")));
}


  getInformationsPriseFonction(id: number, includes?: Array<string>, excludes?: Array<string>): Observable<any> {

    return of({
      date_recrutement: "03/05/2018",
      date_prise_fonction: "15/07/2018",
      etablissement_origine: "-",
      corps: "-",
      categorie: "-",
      specialite_option: "-",
      grade: "-",
      echelon: "-",
      imputation_budgetaire: "-"
    });
  }



  deleteDossierPatient(dossierPatientListForDelete: Array<DossierPatient>): any {
    const body = JSON.stringify(dossierPatientListForDelete);
    return this.authHttp.delete(environment.settings.apiUrl + `/dossierPatient/delete`, body)
      .pipe(
        catchError(this.handleError('deleteDossierPatient'))
      );
  }

  findDossierPatientsByCriteria(dossierPatientCriteria: DossierPatientCriteria): Observable<any> {
    return this.authHttp.post<any[]>(environment.settings.apiUrl + `/dossierPatient/listByCriteria`, JSON.stringify(dossierPatientCriteria))
    .pipe(
      catchError(this.handleError('findDossierPatientsByCriteria'))
    );
  }

  listDossierPatients(dossierPatientCriteria: DossierPatientCriteria): Observable<any> {
    return this.authHttp.post<PaginatedList>(environment.settings.apiUrl + `/dossierPatient/paginatedListByCriteria`, JSON.stringify(dossierPatientCriteria))
      .pipe(
        catchError(this.handleError('listDossierPatients'))
      );
    // return of({dataSize:0,list:[]});
  }


  getDossierPatientsDataSize(dossierPatientCriteria: DossierPatientCriteria): Observable<any> {
    return this.authHttp.post<any>(environment.settings.apiUrl + `/dossierPatient/getDossierPatientsDataSize`, JSON.stringify(dossierPatientCriteria))
      .pipe(
        catchError(this.handleError('getDossierPatientsDataSize'))
      );
  }

  getDossierPatientById( id: number, includes?: Array<string>, excludes?: Array<string> ): Observable<any> {
    const p_includes: string = includes ? '?includes=' + includes : '';
    const p_excludes: string = excludes ? '&excludes=' + excludes : '';
    const params = p_includes + p_excludes;
    return this.authHttp.get<DossierPatient>( environment.settings.apiUrl + `/dossierPatient/${id}` + params )
   .pipe(
    catchError(this.handleError('getDossierPatientById'))
  );
}
  exportDossierPatients(dossierPatientCriteria: DossierPatientCriteria): Observable<any> {

    return this.authHttp.postFile(environment.settings.apiUrl + `/dossierPatient/exportDossierPatients/`, JSON.stringify(dossierPatientCriteria), { responseType: 'blob' })
      .pipe(
        catchError(this.handleError('exportDossierPatients'))
      );
  }


  getSexeList(): Observable<any[]> {
    return this.authHttp.get<any[]>(environment.settings.apiUrl + `/dossierPatient/getSexeList`)
      .pipe(
        catchError(this.handleError('sextList', []))
      );
  }

  saveConsultation(consultation: Consultation): Observable<Consultation> {
    return this.authHttp.post<Consultation>(environment.settings.apiUrl + `/consultation`, JSON.stringify(consultation))
      .pipe(
        catchError(this.handleError('saveConsultation', consultation))
      );
  }
  getConsultation( id: number ): Observable<any> {
    return this.authHttp.get<DossierPatient>( environment.settings.apiUrl + `/consultationByIdDossier/${id}`  )
   .pipe(
    catchError(this.handleError('getConsultation'))
  );
}
updateConsultation(consultation: Consultation): Observable<Consultation> {
  return this.authHttp.put<Consultation>(environment.settings.apiUrl + `/consultation`, JSON.stringify(consultation))
    .pipe(
      catchError(this.handleError('updateconsultation', consultation))
    );
}

getOrganismeList(organismeCriteria: any): Observable<any>  {
  return this.authHttp
  .post<unknown>(
    environment.settings.apiUrl + `/organisme/listByCriteria`,
    JSON.stringify(organismeCriteria)
  )
  .pipe(catchError(this.handleError("identiteCriteria")));
}
}
