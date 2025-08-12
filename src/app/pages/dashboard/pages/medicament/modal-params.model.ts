import { BaseModel } from "@core/models";


export class filterModel extends BaseModel {


	input: string


	constructor(id?: number) {
		super(id);
	}

	override toString() { return JSON.stringify(this); }


}
