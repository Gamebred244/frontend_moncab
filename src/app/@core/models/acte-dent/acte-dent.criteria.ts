import { BaseCriteria } from "../base-models/base-criteria";

export class ActeDentCriteria extends BaseCriteria{


	telephone: string;
	telephoneLike: string;
	nom: string;
	nomLike: string;
	prenom: string;
	prenomLike: string;
	sexe: string;
	sexeIn: Array<string>;
	sexeNotIn: Array<string>;
	dateNaissance: string;
	dateNaissanceFrom: string;
	dateNaissanceTo: string;
	actif: string;
	actifLike: string;
	numPieceIdentite: string;
	numPieceIdentiteLike: string;
  libelleLike: any;
  codeLike: any;
  dateActeFrom: any;
  dateActeTo: any;
  acteIn: any;
  dossierPatientId: any;
  factureIsNull: boolean;

    constructor( order?: string, sortNameList?: Array<string> ) {
        super( order, sortNameList );
    }

}
