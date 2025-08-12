import { BaseCriteria } from "../base-models/base-criteria";

export class LigneDevisCriteria extends BaseCriteria{

  devisId: any;

    constructor( order?: string, sortNameList?: Array<string> ) {
        super( order, sortNameList );
    }

}
