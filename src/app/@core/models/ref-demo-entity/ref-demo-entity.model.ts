import { BaseModel } from "../base-models/base-model";


export class RefDemoEntity extends BaseModel {
  libelle: string;
  code: string;
  actif: boolean;
  color: string;
  selectedObject: boolean;
  etablissement: unknown;
  date: unknown;
  radio: unknown;
  textarea: string;
  //list
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  convention: any;
  //checkbox
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  parametres: any[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  timer: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  summernote: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  refDemoEntitysSelected: any[];
  add: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  id_: any;
  checkSum: string;
  fileName: string;
  urlFile: string;
  constructor(id?: number) {
    super(id);
  }

  override toString() {
    return JSON.stringify(this);
  }
}
