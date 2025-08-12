import { Injectable } from '@angular/core';
import { DossierPatient } from '@core/models';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { Mode_ecran } from '@core/models/enum/mode_ecran.enum';
import { Observable, Subject } from "rxjs";

@Injectable( )
export class Message_Dossier_Patient_Service {
  addDossierPatient(dossierPatient: DossierPatient) {
    throw new Error('Method not implemented.');
  }
  closeActionDossierPatient(arg0: boolean) {
    throw new Error('Method not implemented.');
  }

  modeEcran = Mode_ecran.DRAWER
  action_ecran = Entity_action.NONE

  brodcast: Subject<Send_Dossier_Patient_Message>;
  lisner_brodcast_observable:Observable<Send_Dossier_Patient_Message>;
  params: any;
  constructor( ) {
    this.brodcast = new Subject<Send_Dossier_Patient_Message>();
    this.lisner_brodcast_observable = this.brodcast.asObservable();
  }

  add_Dossier_Patient(object){
    const send :Send_Dossier_Patient_Message =new Send_Dossier_Patient_Message();
    send.code = Code_Dossier_Patient_Message.ADD_Dossier_Patient;
    send.object =object
    this.brodcast.next(send);
  }
  edit_Dossier_Patient(object){
    const send :Send_Dossier_Patient_Message =new Send_Dossier_Patient_Message();
    send.code = Code_Dossier_Patient_Message.EDIT_Dossier_Patient;
    send.object =object
    this.brodcast.next(send);
  }
  del_Dossier_Patient(object){
    const send :Send_Dossier_Patient_Message =new Send_Dossier_Patient_Message();
    send.code = Code_Dossier_Patient_Message.DEL_Dossier_Patient;
    send.object =object
    this.brodcast.next(send);
  }
  closeAction_Dossier_Patient(bool){
    const send :Send_Dossier_Patient_Message =new Send_Dossier_Patient_Message();
    send.code = Code_Dossier_Patient_Message.CLOSE_Dossier_Patient;
    send.object =bool
    this.brodcast.next(send);
  }
}

export class Send_Dossier_Patient_Message{
  code : string;
  object :any;
}
export enum Code_Dossier_Patient_Message{
  //analyse
  ADD_Dossier_Patient="ADD_Dossier_Patient",
  DEL_Dossier_Patient="DEL_Dossier_Patient",
  EDIT_Dossier_Patient="EDIT_Dossier_Patient",
  VIEW_Dossier_Patient="VIEW_Dossier_Patient",
  CLOSE_Dossier_Patient="CLOSE_Dossier_Patient",
}
