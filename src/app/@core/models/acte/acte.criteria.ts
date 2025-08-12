import { BaseCriteria } from "../base-models/base-criteria";

export class ActeCriteria extends BaseCriteria{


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
  	libelleLike: string;
 	codeLike: string;
  	filterGlobal: string;
    constructor( order?: string, sortNameList?: Array<string> ) {
        super( order, sortNameList );
    }

}
