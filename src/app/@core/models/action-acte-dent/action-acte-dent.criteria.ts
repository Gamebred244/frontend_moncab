import { BaseCriteria } from "../base-models/base-criteria";

export class ActionActeDentCriteria extends BaseCriteria{


	acteDentId: number

    constructor( order?: string, sortNameList?: Array<string> ) {
        super( order, sortNameList );
    }

}
