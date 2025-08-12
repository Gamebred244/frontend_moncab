import { BaseCriteria } from "../base-models/base-criteria";

export class FactureCriteria extends BaseCriteria{

  dossierPatientId: any;
  dateFactureFrom: any;
  dateFactureTo: any;
  medicamentIn: any;
  statutFacture : string
  numeroLike : string
    constructor( order?: string, sortNameList?: Array<string> ) {
        super( order, sortNameList );
    }

}
