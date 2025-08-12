import { BaseModel } from "../base-models/base-model";


export class Medicament extends BaseModel {

  nomCommerciale?: string;
  code?: string; 
  actif?: string; 

  constructor(id?: number) {
    super(id);
  }

  override toString() {
    return JSON.stringify(this);
  }
}
