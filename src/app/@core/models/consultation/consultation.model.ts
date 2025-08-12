import { BaseModel } from "../base-models/base-model";
import { DossierPatient } from "../dossier-patient/dossier-patient.model";

export class Consultation extends BaseModel{

	observation: string;
	diabetes: string;
	maladie: string;
	dossierPatient: DossierPatient;
	maladieDiabetique: boolean;
	maladieHta: boolean;
	maladieCardiaque: boolean;
	autreMaladie: boolean;
	selectedObject: boolean;

    constructor( id?: number ) {
        super( id );
    }

    override toString() { return JSON.stringify( this ); }


}
