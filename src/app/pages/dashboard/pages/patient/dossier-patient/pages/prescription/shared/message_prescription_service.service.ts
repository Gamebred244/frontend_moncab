import { Injectable } from '@angular/core';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { Mode_ecran } from '@core/models/enum/mode_ecran.enum';
import { Observable, Subject } from "rxjs";

@Injectable( )
export class Message_Prescription_Service {

  modeEcran = Mode_ecran.DRAWER
  action_ecran = Entity_action.NONE

  brodcast: Subject<Send_Prescription_Message>;
  lisner_brodcast_observable:Observable<Send_Prescription_Message>;
  params: any;
  constructor( ) {
    this.brodcast = new Subject<Send_Prescription_Message>();
    this.lisner_brodcast_observable = this.brodcast.asObservable();
  }

  addPrescription(object){
    const send :Send_Prescription_Message =new Send_Prescription_Message();
    send.code = Code_Prescription_Message.ADD_Prescription;
    send.object =object
    this.brodcast.next(send);
  }
  editPrescription(object){
    const send :Send_Prescription_Message =new Send_Prescription_Message();
    send.code = Code_Prescription_Message.EDIT_Prescription;
    send.object =object
    this.brodcast.next(send);
  }
  delPrescription(object){
    const send :Send_Prescription_Message =new Send_Prescription_Message();
    send.code = Code_Prescription_Message.DEL_Prescription;
    send.object =object
    this.brodcast.next(send);
  }
  closeActionPrescription(bool){
    const send :Send_Prescription_Message =new Send_Prescription_Message();
    send.code = Code_Prescription_Message.CLOSE_Prescription;
    send.object =bool
    this.brodcast.next(send);
  }
}

export class Send_Prescription_Message{
  code : string;
  object :any;
}
export enum Code_Prescription_Message{
  //analyse
  ADD_Prescription="ADD_Prescription",
  DEL_Prescription="DEL_Prescription",
  EDIT_Prescription="EDIT_Prescription",
  VIEW_Prescription="VIEW_Prescription",
  CLOSE_Prescription="CLOSE_Prescription",
}
