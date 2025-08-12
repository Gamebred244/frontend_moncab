import { ActeDent } from "../acte-dent/acte-dent.model";
import { BaseModel } from "../base-models/base-model";
import { DossierPatient } from "../dossier-patient/dossier-patient.model";


export class Facture extends BaseModel {
  numero?: string;
  dateFacture?: unknown;
  acteDentListToAdd?: ActeDent[];
  acteDentListToRemove?: ActeDent[];
  acteDentList? : ActeDent[];
  totalFacture?: number;
  montantPayer?:number;
  montantRestant?:number;
	dossierPatient?:DossierPatient;

  recommendation?:any;
  medicamentsAsString?:any;
  codeSAsString?: number;
  statutFacture? : any;
  constructor(id?: number) {
    super(id);
  }

  override toString() {
    return JSON.stringify(this);
  }
}
