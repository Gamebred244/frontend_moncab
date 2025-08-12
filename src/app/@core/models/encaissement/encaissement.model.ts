import { ActeDent } from "../acte-dent/acte-dent.model";
import { BaseModel } from "../base-models/base-model";
import { DossierPatient } from "../dossier-patient/dossier-patient.model";
import { Facture } from "../facture/facture.model";


export class Encaissement extends BaseModel {

  dateEncaissement?: unknown;
	montantPayer?:number;
	montantReste ?:number;
  facture?:Facture;
  dossierPatient?:  DossierPatient;
  acteDent?: ActeDent;

  constructor(id?: number) {
    super(id);
  }

  override toString() {
    return JSON.stringify(this);
  }
}
