import { Injectable } from '@angular/core';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { Mode_ecran } from '@core/models/enum/mode_ecran.enum';
import { Observable, Subject } from "rxjs";

@Injectable( )
export class Message_ActeRdv_Service {

  modeEcran = Mode_ecran.DRAWER
  action_ecran = Entity_action.NONE

  brodcast: Subject<Send_ActeRdv_Message>;
  lisner_brodcast_observable:Observable<Send_ActeRdv_Message>;
  params: any;
  constructor( ) {
    this.brodcast = new Subject<Send_ActeRdv_Message>();
    this.lisner_brodcast_observable = this.brodcast.asObservable();
  }

  addActeRdv(object){
    const send :Send_ActeRdv_Message =new Send_ActeRdv_Message();
    send.code = Code_ActeRdv_Message.ADD_ActeRdv;
    send.object =object
    this.brodcast.next(send);
  }
  editActeRdv(object){
    const send :Send_ActeRdv_Message =new Send_ActeRdv_Message();
    send.code = Code_ActeRdv_Message.EDIT_ActeRdv;
    send.object =object
    this.brodcast.next(send);
  }
  delActeRdv(object){
    const send :Send_ActeRdv_Message =new Send_ActeRdv_Message();
    send.code = Code_ActeRdv_Message.DEL_ActeRdv;
    send.object =object
    this.brodcast.next(send);
  }
  closeActionActeRdv(bool){
    const send :Send_ActeRdv_Message =new Send_ActeRdv_Message();
    send.code = Code_ActeRdv_Message.CLOSE_ActeRdv;
    send.object =bool
    this.brodcast.next(send);
  }
}

export class Send_ActeRdv_Message{
  code : string;
  object :any;
}
export enum Code_ActeRdv_Message{
  //analyse
  ADD_ActeRdv="ADD_ActeRdv",
  DEL_ActeRdv="DEL_ActeRdv",
  EDIT_ActeRdv="EDIT_ActeRdv",
  VIEW_ActeRdv="VIEW_ActeRdv",
  CLOSE_ActeRdv="CLOSE_ActeRdv",
}
