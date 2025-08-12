import { Injectable } from '@angular/core';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { Mode_ecran } from '@core/models/enum/mode_ecran.enum';
import { Observable, Subject } from "rxjs";

@Injectable( )
export class Message_Encaissement_Service {

  modeEcran = Mode_ecran.DRAWER
  action_ecran = Entity_action.NONE

  brodcast: Subject<Send_Encaissement_Message>;
  lisner_brodcast_observable:Observable<Send_Encaissement_Message>;
  params: any;
  constructor( ) {
    this.brodcast = new Subject<Send_Encaissement_Message>();
    this.lisner_brodcast_observable = this.brodcast.asObservable();
  }

  addEncaissement(object){
    const send :Send_Encaissement_Message =new Send_Encaissement_Message();
    send.code = Code_Encaissement_Message.ADD_Encaissement;
    send.object =object
    this.brodcast.next(send);
  }
  editEncaissement(object){
    const send :Send_Encaissement_Message =new Send_Encaissement_Message();
    send.code = Code_Encaissement_Message.EDIT_Encaissement;
    send.object =object
    this.brodcast.next(send);
  }
  delEncaissement(object){
    const send :Send_Encaissement_Message =new Send_Encaissement_Message();
    send.code = Code_Encaissement_Message.DEL_Encaissement;
    send.object =object
    this.brodcast.next(send);
  }
  closeActionEncaissement(bool){
    const send :Send_Encaissement_Message =new Send_Encaissement_Message();
    send.code = Code_Encaissement_Message.CLOSE_Encaissement;
    send.object =bool
    this.brodcast.next(send);
  }
}

export class Send_Encaissement_Message{
  code : string;
  object :any;
}
export enum Code_Encaissement_Message{
  //analyse
  ADD_Encaissement="ADD_Encaissement",
  DEL_Encaissement="DEL_Encaissement",
  EDIT_Encaissement="EDIT_Encaissement",
  VIEW_Encaissement="VIEW_Encaissement",
  CLOSE_Encaissement="CLOSE_Encaissement",
}
