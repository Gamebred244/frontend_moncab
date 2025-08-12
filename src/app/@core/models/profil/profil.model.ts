import { BaseModel } from "../base-models/base-model";
import { Role } from "../role/role.model";

export class Profil extends BaseModel{

	code: string;
	libelle: string;
	description: string;
	selectedObject: boolean;
	rolesList: Array<Role>;
	actif:string;

    constructor( id?: number ) {
        super( id );
    }

    override toString() { return JSON.stringify( this ); }


}
