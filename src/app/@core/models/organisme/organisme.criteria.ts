import { BaseCriteria } from "../base-models/base-criteria";

export class OrganismeCriteria extends BaseCriteria{

  	libelleLike: string;
 	codeLike: string;
  	filterGlobal: string;
	
    constructor( order?: string, sortNameList?: Array<string> ) {
        super( order, sortNameList );
    }

}
