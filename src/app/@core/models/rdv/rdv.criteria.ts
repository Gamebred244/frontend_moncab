import { BaseCriteria } from "../base-models/base-criteria";

export class RdvCriteria extends BaseCriteria{


	telephone: string;
	telephoneLike: string;
	nom: string;
	nomLike: string;
	dateDebut: string;
	dateDebutFrom: string;
	dossierPatient: string;
	dossierPatientIn: Array<string>;
	dossierPatientNotIn: Array<string>;
	dateNaissance: string;
	dateNaissanceFrom: string;
	dateNaissanceTo: string;
	actif: string;
	actifLike: string;
	numPieceIdentite: string;
	numPieceIdentiteLike: string;
  commentaireLike: any;
  dateDebutTo: any;
  acteIn: any;
  acteRdvIn: any;
  dossierPatientId : number

    constructor( order?: string, sortNameList?: Array<string> ) {
        super( order, sortNameList );
    }

}
