import { ActeDent } from "../acte-dent/acte-dent.model";
import { BaseModel } from "../base-models/base-model";


export class ActionActeDent extends BaseModel {
  
  dateActe? : unknown;
	dents? : string;
	acteDent? : ActeDent;
	natureActe?: string
  dentsAsString?: string;

  constructor(id?: number) {
    super(id);
  }

  override toString() {
    return JSON.stringify(this);
  }
}
