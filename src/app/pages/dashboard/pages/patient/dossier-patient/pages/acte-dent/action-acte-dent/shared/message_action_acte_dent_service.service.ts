import { Injectable } from '@angular/core';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { Mode_ecran } from '@core/models/enum/mode_ecran.enum';
import { Observable, Subject } from "rxjs";

@Injectable( )
export class Message_ActionActeDent_Service {

  modeEcran = Mode_ecran.DRAWER
  action_ecran = Entity_action.NONE

  brodcast: Subject<Send_ActionActeDent_Message>;
  lisner_brodcast_observable:Observable<Send_ActionActeDent_Message>;
  params: any;
  constructor( ) {
    this.brodcast = new Subject<Send_ActionActeDent_Message>();
    this.lisner_brodcast_observable = this.brodcast.asObservable();
  }

  addActionActeDent(object){
    const send :Send_ActionActeDent_Message =new Send_ActionActeDent_Message();
    send.code = Code_ActionActeDent_Message.ADD_ActionActeDent;
    send.object =object
    this.brodcast.next(send);
  }
  editActionActeDent(object){
    const send :Send_ActionActeDent_Message =new Send_ActionActeDent_Message();
    send.code = Code_ActionActeDent_Message.EDIT_ActionActeDent;
    send.object =object
    this.brodcast.next(send);
  }
  delActionActeDent(object){
    const send :Send_ActionActeDent_Message =new Send_ActionActeDent_Message();
    send.code = Code_ActionActeDent_Message.DEL_ActionActeDent;
    send.object =object
    this.brodcast.next(send);
  }
  closeActionActionActeDent(bool){
    const send :Send_ActionActeDent_Message =new Send_ActionActeDent_Message();
    send.code = Code_ActionActeDent_Message.CLOSE_ActionActeDent;
    send.object =bool
    this.brodcast.next(send);
  }
}

export class Send_ActionActeDent_Message{
  code : string;
  object :any;
}
export enum Code_ActionActeDent_Message{
  //analyse
  ADD_ActionActeDent="ADD_ActionActeDent",
  DEL_ActionActeDent="DEL_ActionActeDent",
  EDIT_ActionActeDent="EDIT_ActionActeDent",
  VIEW_ActionActeDent="VIEW_ActionActeDent",
  CLOSE_ActionActeDent="CLOSE_ActionActeDent",
}
