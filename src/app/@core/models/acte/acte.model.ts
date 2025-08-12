import { BaseModel } from "../base-models/base-model";


export class Acte extends BaseModel {

  libelle?: string;
  code?: string;
  prix?: number;
  actif?: string;
  couleur?: string;
  cotation?: string;
  tarification? : number

  constructor(id?: number) {
    super(id);
  }

  override toString() {
    return JSON.stringify(this);
  }
}
