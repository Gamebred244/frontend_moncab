import { BaseModel } from "../base-models/base-model";


export class ActeRdv extends BaseModel {
  code?: string;
  libelle?: string;
  descritption?: string;
  actif?: string;
  tarification? : number
  cotation? : string 
  constructor(id?: number) {
    super(id);
  }

  override toString() {
    return JSON.stringify(this);
  }
}
