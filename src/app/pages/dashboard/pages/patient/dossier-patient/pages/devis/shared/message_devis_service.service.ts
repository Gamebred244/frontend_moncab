import { Injectable } from '@angular/core';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { Mode_ecran } from '@core/models/enum/mode_ecran.enum';
import { Observable, Subject } from "rxjs";

@Injectable( )
export class Message_Devis_Service {

  modeEcran = Mode_ecran.DRAWER
  action_ecran = Entity_action.NONE

  brodcast: Subject<Send_Devis_Message>;
  lisner_brodcast_observable:Observable<Send_Devis_Message>;
  params: any;
  constructor( ) {
    this.brodcast = new Subject<Send_Devis_Message>();
    this.lisner_brodcast_observable = this.brodcast.asObservable();
  }

  addDevis(object){
    const send :Send_Devis_Message =new Send_Devis_Message();
    send.code = Code_Devis_Message.ADD_Devis;
    send.object =object
    this.brodcast.next(send);
  }
  editDevis(object){
    const send :Send_Devis_Message =new Send_Devis_Message();
    send.code = Code_Devis_Message.EDIT_Devis;
    send.object =object
    this.brodcast.next(send);
  }
  delDevis(object){
    const send :Send_Devis_Message =new Send_Devis_Message();
    send.code = Code_Devis_Message.DEL_Devis;
    send.object =object
    this.brodcast.next(send);
  }
  closeActionDevis(bool){
    const send :Send_Devis_Message =new Send_Devis_Message();
    send.code = Code_Devis_Message.CLOSE_Devis;
    send.object =bool
    this.brodcast.next(send);
  }
}

export class Send_Devis_Message{
  code : string;
  object :any;
}
export enum Code_Devis_Message{
  //analyse
  ADD_Devis="ADD_Devis",
  DEL_Devis="DEL_Devis",
  EDIT_Devis="EDIT_Devis",
  VIEW_Devis="VIEW_Devis",
  CLOSE_Devis="CLOSE_Devis",
}
