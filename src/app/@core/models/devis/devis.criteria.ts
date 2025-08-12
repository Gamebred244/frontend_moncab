import { BaseCriteria } from "../base-models/base-criteria";

export class DevisCriteria extends BaseCriteria{

  dossierPatientId: any;
  libelleLike: any;
  dateDevisFrom: any;
  dateDevisTo: any;
  acteIn: any;

    constructor( order?: string, sortNameList?: Array<string> ) {
        super( order, sortNameList );
    }

}
