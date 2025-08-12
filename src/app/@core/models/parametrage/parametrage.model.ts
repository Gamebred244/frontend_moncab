import { BaseModel } from "../base-models/base-model";
import { CategorieParametrage } from "../categorie-parametrage/categorie-parametrage.model";


export class Parametrage extends BaseModel{

	code: string;
	valeur: string;
	typeValeur:  unknown = 'TEXT';
	description: string;
	selectedObject: boolean;
	categorieRole: CategorieParametrage;

    constructor( id?: number ) {
        super( id );
    }

    override toString() { return JSON.stringify( this ); }


}
