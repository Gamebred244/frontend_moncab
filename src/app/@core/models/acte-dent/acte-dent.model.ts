import { Acte } from "../acte/acte.model";
import { ActionActeDent } from "../action-acte-dent/action-acte-dent.model";
import { BaseModel } from "../base-models/base-model";
import { DossierPatient } from "../dossier-patient/dossier-patient.model";
import { Facture } from "../facture/facture.model";


export class ActeDent extends BaseModel {
  code?: string;
  dateActe?: unknown;
  descritption?: string;
  actif?: string;
  dents?: string;
	actes:	Acte[];
	aPayer?:number;
  montantEncaisser?:number;
	avance?:number;

	reste ?:number;

	assuranceRempli?:boolean;

	dossierPatient?:DossierPatient;
  facture?:Facture;


	commentaire?:string;
  actesAsString?:string;
  codeAsString?:string
  isFacture: boolean;
  actionActeDentToAdd? : ActionActeDent

  constructor(id?: number) {
    super(id);
  }

  override toString() {
    return JSON.stringify(this);
  }
}
