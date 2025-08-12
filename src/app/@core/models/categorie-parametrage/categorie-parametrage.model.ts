import { BaseModel } from "../base-models/base-model";

export class CategorieParametrage extends BaseModel{

	code: string;
	libelle: string;
	description: string;
	selectedObject: boolean;

    constructor( id?: number ) {
        super( id );
    }

    override toString() { return JSON.stringify( this ); }


}
