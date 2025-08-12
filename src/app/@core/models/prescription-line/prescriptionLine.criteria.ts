import { BaseCriteria } from "../base-models/base-criteria";

export class PrescriptionLineCriteria extends BaseCriteria{

  	medicamentIn: any[];
  	prescriptionId: any;

    constructor( order?: string, sortNameList?: Array<string> ) {
        super( order, sortNameList );
    }

}
