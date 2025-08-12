import { BaseModel } from "../base-models/base-model";

export class CategorieRole extends BaseModel{

	code: string;
	libelle: string;
	actif: boolean;
	selectedObject: boolean;
	parent: CategorieRole;

    constructor( id?: number ) {
        super( id );
    }

    override toString() { return JSON.stringify( this ); }


}
