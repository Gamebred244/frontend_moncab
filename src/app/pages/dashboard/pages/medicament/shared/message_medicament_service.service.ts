import { Injectable } from '@angular/core';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { Mode_ecran } from '@core/models/enum/mode_ecran.enum';
import { Observable, Subject } from "rxjs";

@Injectable( )
export class Message_Medicament_Service {

  modeEcran = Mode_ecran.DRAWER
  action_ecran = Entity_action.NONE

  brodcast: Subject<Send_Medicament_Message>;
  lisner_brodcast_observable:Observable<Send_Medicament_Message>;
  params: any;
  constructor( ) {
    this.brodcast = new Subject<Send_Medicament_Message>();
    this.lisner_brodcast_observable = this.brodcast.asObservable();
  }

  addMedicament(object){
    const send :Send_Medicament_Message =new Send_Medicament_Message();
    send.code = Code_Medicament_Message.ADD_Medicament;
    send.object =object
    this.brodcast.next(send);
  }
  editMedicament(object){
    const send :Send_Medicament_Message =new Send_Medicament_Message();
    send.code = Code_Medicament_Message.EDIT_Medicament;
    send.object =object
    this.brodcast.next(send);
  }
  delMedicament(object){
    const send :Send_Medicament_Message =new Send_Medicament_Message();
    send.code = Code_Medicament_Message.DEL_Medicament;
    send.object =object
    this.brodcast.next(send);
  }
  closeActionMedicament(bool){
    const send :Send_Medicament_Message =new Send_Medicament_Message();
    send.code = Code_Medicament_Message.CLOSE_Medicament;
    send.object =bool
    this.brodcast.next(send);
  }
}

export class Send_Medicament_Message{
  code : string;
  object :any;
}
export enum Code_Medicament_Message{
  //analyse
  ADD_Medicament="ADD_Medicament",
  DEL_Medicament="DEL_Medicament",
  EDIT_Medicament="EDIT_Medicament",
  VIEW_Medicament="VIEW_Medicament",
  CLOSE_Medicament="CLOSE_Medicament",
}
