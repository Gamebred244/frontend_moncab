import { BaseModel } from "../base-models/base-model";


export class DossierPatient extends BaseModel {
  telephone1?: string;
  nom?: string;
  prenom?: string;
  nomPrenom?: string;
  specailite?: string;
  telephone2?: string;
  photo?: string;
  ipp?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  sexe?: any = {name:"M",displayTex:"m"};
  dateNaissance?: any;
  numeroDeClassement?: any;
  statutPatient?: any = {name:'SUIVI',displayTex:'Suivi'};
  actif?: string;
  numPieceIdentite?: string;
  selectedObject?: boolean;
  absent: boolean;
  enceinte: boolean;
  allaitante: boolean;
  assurance?: boolean;
  organisme? : any;
  age? : number;
  nomComplet? : string

  montantTotalPaye? : number
	montantTotalAPaye? : number
	montantTotalRestant? : number

  constructor(id?: number) {
    super(id);
  }

  override toString() {
    return JSON.stringify(this);
  }
}
