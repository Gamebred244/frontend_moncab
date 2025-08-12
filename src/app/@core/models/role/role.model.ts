import { BaseModel } from "../base-models/base-model";
import { CategorieRole } from "../categorie-role/categorie-role.model";


export class Role extends BaseModel{

	libelle: string;
	description: string;
	domaine: number;
	actif: boolean;
	selectedObject: boolean;
	categorieRole: CategorieRole;

    constructor( id?: number ) {
        super( id );
    }

    override toString() { return JSON.stringify( this ); }


}
