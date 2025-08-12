import { Acte } from "../acte/acte.model";
import { BaseModel } from "../base-models/base-model";
import { Devis } from "../devis/devis.model";


export class LigneDevis extends BaseModel {
  dents?: string;
  actes?: Acte[];
  acte?: Acte;
  prix?: number;
	devis?:Devis;
  quantite: any;
  actesAsString : string;

  constructor(id?: number) {
    super(id);
  }

  override toString() {
    return JSON.stringify(this);
  }
}
