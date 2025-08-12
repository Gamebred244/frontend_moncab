import { BaseModel } from "../base-models/base-model";
import { DossierPatient } from "../dossier-patient/dossier-patient.model";
import { Medicament } from "../medicament/medicament.model";
import { PrescriptionLine } from "../prescription-line/prescriptionLine.model";


export class Prescription extends BaseModel {
  code?: string;
  datePrescription?: unknown;
  medicamentList?: Medicament[];
  recommendation?: string;
	dossierPatient?:DossierPatient;
  medicamentsAsString? : string

  prescritpionLineListToAdd?: PrescriptionLine[];
	prescritpionLineListToRemove?: PrescriptionLine[];

	prescritpionLineList?: PrescriptionLine[];

  constructor(id?: number) {
    super(id);
  }

  override toString() {
    return JSON.stringify(this);
  }
}
