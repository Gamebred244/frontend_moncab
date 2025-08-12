import { Injectable } from "@angular/core";
import { AuthHttpService } from "@core/guards/auth-http.service";
import { HandleError, HttpErrorHandler } from "@core/guards/http-error-handler.service";
import { ActeRdv, ActeRdvCriteria, PaginatedList } from "@core/models";
import { environment } from "@env/environment";
import { Observable, of, Subject } from "rxjs";
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class ActeRdvService {

  private handleError: HandleError;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public acteRdvSelectedDossiersActeRdvs=new Subject<any>();

  constructor( private httpErrorHandler: HttpErrorHandler,
    private authHttp: AuthHttpService) {
    this.handleError = httpErrorHandler.createHandleError('ActeRdvService');
  }


  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setSelectedActeRdv(user: any) {
    this.acteRdvSelectedDossiersActeRdvs.next(user);
  }

  getSelectedActeRdv() {
    return this.acteRdvSelectedDossiersActeRdvs.asObservable();
  }

  saveActeRdv(acteRdv: ActeRdv): Observable<ActeRdv> {
    return this.authHttp.post<ActeRdv>(environment.settings.apiUrl + `/acte`, JSON.stringify(acteRdv))
      .pipe(
        catchError(this.handleError('saveActeRdv', acteRdv))
      );
  }

  updateActeRdv(acteRdv: ActeRdv): Observable<ActeRdv> {
    return this.authHttp.put<ActeRdv>(environment.settings.apiUrl + `/acte`, JSON.stringify(acteRdv))
      .pipe(
        catchError(this.handleError('updateActeRdv', acteRdv))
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
  getBandeauActeRdv(id: number, includes?: Array<string>, excludes?: Array<string>): Observable<any> {

    return of({
      nomActeRdv: "Aziz Solac",
      posteActeRdv: "Infirmier chef",
      telephone: "RX-201-2912",
      service: "Oncologie médicale"
    });
  }

  getInfosFirstCardActeRdv(): Observable<any> {

    return of({
      telephone: "RX-201-2912",
      email: "aziz.solac@gmail.com",
      tel: "06830P27O37",
      adresse: "42, rue ZKT, Nador,Maroc",
      acteRdvDepuis: "12-12-2012"
    });
  }

  getIdentiteBancaire(id: number, includes?: Array<string>, excludes?: Array<string>): Observable<any> {
    const p_includes: string = includes ? "?includes=" + includes : "";
    const p_excludes: string = excludes ? "&excludes=" + excludes : "";
    const params = p_includes + p_excludes;

    return this.authHttp.get<ActeRdv>(environment.settings.apiUrl + `/acte/${id}` + params)
      .pipe(
        catchError(this.handleError('updateActeRdv'))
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


  // getActeRdv(id: number, includes?: Array<string>, excludes?: Array<string>): Observable<any> {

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
  getActeRdv( id: number, includes?: Array<string>, excludes?: Array<string> ): Observable<any> {
    const p_includes: string = includes ? '?includes=' + includes : '';
    const p_excludes: string = excludes ? '&excludes=' + excludes : '';
    const params = p_includes + p_excludes;
    return this.authHttp.get<ActeRdv>( environment.settings.apiUrl + `/acte/${id}` + params )
   .pipe(
    catchError(this.handleError('getActeRdv'))
  );
}

getHistoriquersRib(
  identiteCriteria: ActeRdvCriteria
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
  return this.authHttp.get<ActeRdv>( environment.settings.apiUrl + `/enfant/${id}` + params )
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

  deleteActeRdv(acteRdvListForDelete: Array<ActeRdv>): any {
    const body = JSON.stringify(acteRdvListForDelete);
    return this.authHttp.delete(environment.settings.apiUrl + `/acte/delete`, body)
      .pipe(
        catchError(this.handleError('deleteActeRdv'))
      );
  }

  // findActeRdvsByCriteria(acteRdvCriteria: ActeRdvCriteria): Observable<any> {
  //   return this.authHttp.post<ActeRdv[]>(environment.settings.apiUrl + `/acte/listByCriteria`, JSON.stringify(acteRdvCriteria))
  //     .pipe(
  //       catchError(this.handleError('findActeRdvsByCriteria'))
  //     );
    // return this.authHttp.get<any[]>(environment.settings.apiUrl + `/planningActeRdv/getActeRdvplanife`)
    // .pipe(
    //   catchError(this.handleError('findActeRdvsByCriteria'))
    // );
  // }
  findActeRdvsByCriteria(acteRdvCriteria: ActeRdvCriteria): Observable<any> {
    return this.authHttp.post<any[]>(environment.settings.apiUrl + `/planningActeRdv/getActeRdvplanife`, JSON.stringify(acteRdvCriteria))
    .pipe(
      catchError(this.handleError('findActeRdvsByCriteria'))
    );
  }

  paginatedListActeRdvs(acteRdvCriteria: ActeRdvCriteria): Observable<any> {
    return this.authHttp.post<PaginatedList>(environment.settings.apiUrl + `/acte/paginatedListByCriteria`, JSON.stringify(acteRdvCriteria))
      .pipe(
        catchError(this.handleError('listActeRdvs'))
      );
  }

  // getDossiersActeRdvs(etablissementCriteria: EtablissementCriteria): Observable<any> {
  //   return this.authHttp
  //   .post<PaginatedList>(
  //     environment.settings.apiUrl + `/acte/paginatedListByCriteria`,
  //     JSON.stringify(etablissementCriteria)
  //   )
  //   .pipe(catchError(this.handleError("etablissementCriteria")));
  // }

  getDetailsCongesActeRdvs(): Observable<any> {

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

  getActeRdvsDataSize(acteRdvCriteria: ActeRdvCriteria): Observable<any> {
    return this.authHttp.post<any>(environment.settings.apiUrl + `/acte/getActeRdvsDataSize`, JSON.stringify(acteRdvCriteria))
      .pipe(
        catchError(this.handleError('getActeRdvsDataSize'))
      );
  }

  getActeRdvById( id: number, includes?: Array<string>, excludes?: Array<string> ): Observable<any> {
    const p_includes: string = includes ? '?includes=' + includes : '';
    const p_excludes: string = excludes ? '&excludes=' + excludes : '';
    const params = p_includes + p_excludes;
    return this.authHttp.get<ActeRdv>( environment.settings.apiUrl + `/acte/${id}` + params )
   .pipe(
    catchError(this.handleError('getActeRdvById'))
  );
}
  exportActeRdvs(acteRdvCriteria: ActeRdvCriteria): Observable<any> {

    return this.authHttp.postFile(environment.settings.apiUrl + `/acte/exportActeRdvs/`, JSON.stringify(acteRdvCriteria), { responseType: 'blob' })
      .pipe(
        catchError(this.handleError('exportActeRdvs'))
      );
  }


  getSexeList(): Observable<any[]> {
    return this.authHttp.get<any[]>(environment.settings.apiUrl + `/acte/getSexeList`)
      .pipe(
        catchError(this.handleError('sextList', []))
      );
  }



}
