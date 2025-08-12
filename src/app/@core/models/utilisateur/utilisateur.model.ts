import { BaseModel } from "../base-models/base-model";
import { Profil } from "../profil/profil.model";

 
export class Utilisateur extends BaseModel{

	nom: string;
	prenom: string;
	cin: string;
	adresse: string;
	email: string;
	username: string;
	password?: string;	
	enabled: boolean;
	resetPassword: boolean;
	oldPassword: string;
	newPassword: string;
	selectedObject: boolean;
	nomComplet: string;
	profil: Profil; 
    changeDefaultPassword: boolean;

    constructor( id?: number ) {
        super( id );
    }

    override toString() { return JSON.stringify( this ); }


}