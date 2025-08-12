import { BaseCriteria } from "../base-models/base-criteria";

export class EncaissementCriteria extends BaseCriteria{

  	dateEncaissementFrom: any;
  	dateEncaissementTo: any;
  	factureId: number;
    acteDentId: number;
    constructor( order?: string, sortNameList?: Array<string> ) {
        super( order, sortNameList );
    }

}
