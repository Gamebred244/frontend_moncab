import { Acte } from "../acte/acte.model";
import { BaseModel } from "../base-models/base-model";
import { DossierPatient } from "../dossier-patient/dossier-patient.model";


export class Rdv extends BaseModel {
  dossierPatient?: DossierPatient;
  actes?: Acte[];
  dateDebut?: any;
  actif?: string;
  commentaire?: string;
  selectedObject?: boolean;
  actesAsString?:string;
  constructor(id?: number) {
    super(id);
  }

  override toString() {
    return JSON.stringify(this);
  }
}
