import { Injectable } from "@angular/core";
import { AuthHttpService } from "@core/guards/auth-http.service";
import { HandleError, HttpErrorHandler } from "@core/guards/http-error-handler.service";
import { PaginatedList, Rdv, RdvCriteria } from "@core/models";
import { environment } from "@env/environment";
import { Observable, of, Subject } from "rxjs";
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class RdvService {


  private handleError: HandleError;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public rdvSelectedDossiersRdvs=new Subject<any>();

  constructor( private httpErrorHandler: HttpErrorHandler,
    private authHttp: AuthHttpService) {
    this.handleError = httpErrorHandler.createHandleError('RdvService');
  }


  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setSelectedRdv(user: any) {
    this.rdvSelectedDossiersRdvs.next(user);
  }

  getSelectedRdv() {
    return this.rdvSelectedDossiersRdvs.asObservable();
  }

  saveRdv(rdv: Rdv): Observable<Rdv> {
    return this.authHttp.post<Rdv>(environment.settings.apiUrl + `/rdv`, JSON.stringify(rdv))
      .pipe(
        catchError(this.handleError('saveRdv', rdv))
      );
  }

  updateRdv(rdv: Rdv): Observable<Rdv> {
    return this.authHttp.put<Rdv>(environment.settings.apiUrl + `/rdv`, JSON.stringify(rdv))
      .pipe(
        catchError(this.handleError('updateRdv', rdv))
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

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getBandeauRdv(id: number, includes?: Array<string>, excludes?: Array<string>): Observable<any> {

    return of({
      nomRdv: "Aziz Solac",
      posteRdv: "Infirmier chef",
      telephone: "RX-201-2912",
      service: "Oncologie médicale"
    });
  }

  getInfosFirstCardRdv(): Observable<any> {

    return of({
      telephone: "RX-201-2912",
      email: "aziz.solac@gmail.com",
      tel: "06830P27O37",
      adresse: "42, rue ZKT, Nador,Maroc",
      rdvDepuis: "12-12-2012"
    });
  }

  getIdentiteBancaire(id: number, includes?: Array<string>, excludes?: Array<string>): Observable<any> {
    const p_includes: string = includes ? "?includes=" + includes : "";
    const p_excludes: string = excludes ? "&excludes=" + excludes : "";
    const params = p_includes + p_excludes;

    return this.authHttp.get<Rdv>(environment.settings.apiUrl + `/rdv/${id}` + params)
      .pipe(
        catchError(this.handleError('updateRdv'))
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


  // getRdv(id: number, includes?: Array<string>, excludes?: Array<string>): Observable<any> {

  //   return of({
  //     telephone: "Email",
  //     civilite: "Monsieur",
  //     nom: "Solac",
  //     prenom: "Aziz",
  //     sexe: "Homme",
  //     date: "11/07/1991",
  //     lieuNaissance: "Grèce",
  //     pieceIdentite: "CIN",
  //     dateExpirationIdentite: "XFEJALD",
  //     numeroAffiliationCNOPS: "XFEJALD",
  //     dateAffiliationCNOPS: "11/02/2018",
  //     adresse: "33 rue de la victoire",
  //     ville: "Tata",
  //     cp: "-",
  //     pays: "Maroc",
  //     telephone: "0623522336",
  //     email: "aziza.solac@gmail.com",
  //     personne1Prevoir: "Ahmed Solac",
  //     telephoneUrgences: "068O522321",
  //     lienParente: "frère",
  //     personne2Prevoir: "Nour Salhi",
  //     telephonePersonne2: "-",
  //     lienDeParente: "-",
  //   });
  // }
  getRdv( id: number, includes?: Array<string>, excludes?: Array<string> ): Observable<any> {
    const p_includes: string = includes ? '?includes=' + includes : '';
    const p_excludes: string = excludes ? '&excludes=' + excludes : '';
    const params = p_includes + p_excludes;
    return this.authHttp.get<Rdv>( environment.settings.apiUrl + `/rdv/${id}` + params )
   .pipe(
    catchError(this.handleError('getRdv'))
  );
}

getHistoriquersRib(
  identiteCriteria: RdvCriteria
): Observable<any> {
  return this.authHttp
    .post<PaginatedList>(
      environment.settings.apiUrl + `/etablissement/paginatedListByCriteria`,
      JSON.stringify(identiteCriteria)
    )
    .pipe(catchError(this.handleError("identiteCriteria")));
}

getEnfants( id: number, includes?: Array<string>, excludes?: Array<string> ): Observable<any> {
  const p_includes: string = includes ? '?includes=' + includes : '';
  const p_excludes: string = excludes ? '&excludes=' + excludes : '';
  const params = p_includes + p_excludes;
  return this.authHttp.get<Rdv>( environment.settings.apiUrl + `/enfant/${id}` + params )
 .pipe(
  catchError(this.handleError('getEnfant'))
);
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

  getInformationsRattachement(id: number, includes?: Array<string>, excludes?: Array<string>): Observable<any> {

    return of({
      depuis: "Juin 2018 (2 ans et 1 mois)",
      entite_rattachement: "Service d'oncologie",
      unite_organisationnelle: "4ème étage",
      manager_entite: "Pr Bouzid Omari",
      poste_rattachement: "Chef Infermier",
      fonction: "Infirmier de garde",
      cycle_travail: "Soumis à planification"
    });
  }




  getInformationsHistorique(id: number, includes?: Array<string>, excludes?: Array<string>): Observable<any> {

    return of([{
      key: '1',
      deA: 'Juin 2018',
      poste_historique: "Chef infermier",
      service: 'Oncologie',
      actuel: 'OUI'
    },
    {
      key: '2',
      deA: 'Juin 2014- Mars 2018',
      poste_historique: "Infirmier polyvalent",
      service: 'Urgences',
      actuel: ''
    },
    {
      key: '3',
      deA: 'Juillet 2012- Mars 2014',
      poste_historique: "Infirmier de garde",
      service: 'Urgences',
      actuel: ''
    }]);
  }

  deleteRdv(rdvListForDelete: Array<Rdv>): any {
    const body = JSON.stringify(rdvListForDelete);
    return this.authHttp.delete(environment.settings.apiUrl + `/rdv/delete`, body)
      .pipe(
        catchError(this.handleError('deleteRdv'))
      );
  }

  // findRdvsByCriteria(rdvCriteria: RdvCriteria): Observable<any> {
  //   return this.authHttp.post<Rdv[]>(environment.settings.apiUrl + `/rdv/listByCriteria`, JSON.stringify(rdvCriteria))
  //     .pipe(
  //       catchError(this.handleError('findRdvsByCriteria'))
  //     );
    // return this.authHttp.get<any[]>(environment.settings.apiUrl + `/planningRdv/getRdvplanife`)
    // .pipe(
    //   catchError(this.handleError('findRdvsByCriteria'))
    // );
  // }
  findRdvsByCriteria(rdvCriteria: RdvCriteria): Observable<any> {
    return this.authHttp.post<any[]>(environment.settings.apiUrl + `/planningRdv/getRdvplanife`, JSON.stringify(rdvCriteria))
    .pipe(
      catchError(this.handleError('findRdvsByCriteria'))
    );
  }
  findListRdvsByCriteria(rdvCriteria: RdvCriteria): Observable<any> {
    return this.authHttp.post<any[]>(environment.settings.apiUrl + `/rdv/listByCriteria`, JSON.stringify(rdvCriteria))
    .pipe(
      catchError(this.handleError('findRdvsByCriteria'))
    );
  }
  findCycleEmployesByCriteria() :Observable<any> {
      return this.authHttp.get<any>(`assets/i18n/test_data/employes_cards_planning.json`)
    .pipe(
      catchError(this.handleError('getActeRdv'))
    );
  }

  getPlanningEmploye(id: any): Observable<any> {
      return this.authHttp.get<any>(`assets/i18n/test_data/planning_employe_test.json`)
    .pipe(
      catchError(this.handleError('getActeRdv'))
    );
  }
  paginatedListRdvs(rdvCriteria: RdvCriteria): Observable<any> {
    return this.authHttp.post<PaginatedList>(environment.settings.apiUrl + `/rdv/paginatedListByCriteria`, JSON.stringify(rdvCriteria))
      .pipe(
        catchError(this.handleError('listRdvs'))
      );
  }

  // getDossiersRdvs(etablissementCriteria: EtablissementCriteria): Observable<any> {
  //   return this.authHttp
  //   .post<PaginatedList>(
  //     environment.settings.apiUrl + `/rdv/paginatedListByCriteria`,
  //     JSON.stringify(etablissementCriteria)
  //   )
  //   .pipe(catchError(this.handleError("etablissementCriteria")));
  // }

  getDetailsCongesRdvs(): Observable<any> {

    return of(
      {
        list:
      [{
      date: "Fr 09 Avril- Th 06 May",
      duree: "20j",
      statut: "A valider",
    },
    {
      date: "Fr 09 Avril- Th 06 May",
      duree: "22j",
      statut: "Validé",
    },
    {
      date: "Fr 09 Avril- Th 06 May",
      duree: "17j",
      statut: "En attente",
    },{
      date: "Fr 09 Avril- Th 06 May",
      duree: "1j",
      statut: "En attente",
    },
    {
      date: "Fr 09 Avril- Th 06 May",
      duree: "2j",
      statut: "En attente",
    },
    {
      date: "Fr 09 Avril- Th 06 May",
      duree: "3j",
      statut: "En attente",
    },{
      date: "Fr 09 Avril- Th 06 May",
      duree: "7j",
      statut: "En attente",
    },
    {
      date: "Fr 09 Avril- Th 06 May",
      duree: "9j",
      statut: "En attente",
    }
  ]});
  }

  getRdvsDataSize(rdvCriteria: RdvCriteria): Observable<any> {
    return this.authHttp.post<any>(environment.settings.apiUrl + `/rdv/getRdvsDataSize`, JSON.stringify(rdvCriteria))
      .pipe(
        catchError(this.handleError('getRdvsDataSize'))
      );
  }

  getRdvById( id: number, includes?: Array<string>, excludes?: Array<string> ): Observable<any> {
    const p_includes: string = includes ? '?includes=' + includes : '';
    const p_excludes: string = excludes ? '&excludes=' + excludes : '';
    const params = p_includes + p_excludes;
    return this.authHttp.get<Rdv>( environment.settings.apiUrl + `/rdv/${id}` + params )
   .pipe(
    catchError(this.handleError('getRdvById'))
  );
}
  exportRdvs(rdvCriteria: RdvCriteria): Observable<any> {

    return this.authHttp.postFile(environment.settings.apiUrl + `/rdv/exportRdvs/`, JSON.stringify(rdvCriteria), { responseType: 'blob' })
      .pipe(
        catchError(this.handleError('exportRdvs'))
      );
  }


  getDossierPatientList(): Observable<any[]> {
    return this.authHttp.get<any[]>(environment.settings.apiUrl + `/rdv/getPatientList`)
      .pipe(
        catchError(this.handleError('PatientList', []))
      );
  }
  getActeRdvList(): Observable<any[]> {
    return this.authHttp.get<any[]>(environment.settings.apiUrl + `/rdv/getActeRdvList`)
      .pipe(
        catchError(this.handleError('ActeRdvList', []))
      );
  }



}
