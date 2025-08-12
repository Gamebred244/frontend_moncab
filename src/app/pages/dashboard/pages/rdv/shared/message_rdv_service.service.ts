import { Injectable } from '@angular/core';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { Mode_ecran } from '@core/models/enum/mode_ecran.enum';
import { Observable, Subject } from "rxjs";

@Injectable( )
export class Message_Rdv_Service {

  modeEcran = Mode_ecran.DRAWER
  action_ecran = Entity_action.NONE

  brodcast: Subject<Send_Rdv_Message>;
  lisner_brodcast_observable:Observable<Send_Rdv_Message>;
  params: any;
  constructor( ) {
    this.brodcast = new Subject<Send_Rdv_Message>();
    this.lisner_brodcast_observable = this.brodcast.asObservable();
  }

  addRdv(object){
    const send :Send_Rdv_Message =new Send_Rdv_Message();
    send.code = Code_Rdv_Message.ADD_Rdv;
    send.object =object
    this.brodcast.next(send);
  }
  editRdv(object){
    const send :Send_Rdv_Message =new Send_Rdv_Message();
    send.code = Code_Rdv_Message.EDIT_Rdv;
    send.object =object
    this.brodcast.next(send);
  }
  delRdv(object){
    const send :Send_Rdv_Message =new Send_Rdv_Message();
    send.code = Code_Rdv_Message.DEL_Rdv;
    send.object =object
    this.brodcast.next(send);
  }
  closeActionRdv(bool){
    const send :Send_Rdv_Message =new Send_Rdv_Message();
    send.code = Code_Rdv_Message.CLOSE_Rdv;
    send.object =bool
    this.brodcast.next(send);
  }
}

export class Send_Rdv_Message{
  code : string;
  object :any;
}
export enum Code_Rdv_Message{
  //analyse
  ADD_Rdv="ADD_Rdv",
  DEL_Rdv="DEL_Rdv",
  EDIT_Rdv="EDIT_Rdv",
  VIEW_Rdv="VIEW_Rdv",
  CLOSE_Rdv="CLOSE_Rdv",
}
