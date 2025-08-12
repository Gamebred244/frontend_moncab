import { BaseModel } from "../base-models/base-model";
import { DossierPatient } from "../dossier-patient/dossier-patient.model";
import { LigneDevis } from "../ligne-devis/ligneDevis.model";


export class Devis extends BaseModel {
  numero?: string;
  dateDevis?: unknown;
  ligneDevisList?: LigneDevis[];
  ligneDevisListToAdd?: LigneDevis[];
  ligneDevisListToRemove?: LigneDevis[];
  totalDevis?: number;
	dossierPatient?:DossierPatient;
  prescritpionLineListToAdd: any[];

  constructor(id?: number) {
    super(id);
  }

  override toString() {
    return JSON.stringify(this);
  }
}
