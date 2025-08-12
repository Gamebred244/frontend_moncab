import { BaseCriteria } from "../base-models/base-criteria";


export class RefDemoEntityCriteria extends BaseCriteria{


	libelle: string;
	libelleLike: string;
	code: string;
	codeLike: string;
	actif: string;
	etablissementId: number;
  datebetweenFrom: string;

  conventionId: unknown;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  convention: any;
  dateBetweenFrom: unknown;
  dateBetweenTo: string;
  dateBetween: unknown;
  parametres: unknown;
    constructor( order?: string, sortNameList?: Array<string> ) {
        super( order, sortNameList );
    }

}
