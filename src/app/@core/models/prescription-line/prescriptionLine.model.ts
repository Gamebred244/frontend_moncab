import { BaseModel } from "../base-models/base-model";
import { Medicament } from "../medicament/medicament.model";
import { Prescription } from "../prescription/prescription.model";


export class PrescriptionLine extends BaseModel {
  
  prescription?: Prescription;
  medicament?: Medicament;
  recommendation?: string;


  constructor(id?: number) {
    super(id);
  }

  override toString() {
    return JSON.stringify(this);
  }
}
