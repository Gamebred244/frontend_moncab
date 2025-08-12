import { BaseModel } from "../base-models/base-model";


export class Organisme extends BaseModel {

  libelle?: string;
  code?: string;
  actif?: string;

  constructor(id?: number) {
    super(id);
  }

  override toString() {
    return JSON.stringify(this);
  }
}
