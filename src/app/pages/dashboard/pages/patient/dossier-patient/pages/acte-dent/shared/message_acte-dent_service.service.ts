import { Injectable } from '@angular/core';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { Mode_ecran } from '@core/models/enum/mode_ecran.enum';
import { Observable, Subject } from "rxjs";

@Injectable( )
export class Message_ActeDent_Service {

  modeEcran = Mode_ecran.DRAWER
  action_ecran = Entity_action.NONE

  brodcast: Subject<Send_ActeDent_Message>;
  lisner_brodcast_observable:Observable<Send_ActeDent_Message>;
  params: any;
  constructor( ) {
    this.brodcast = new Subject<Send_ActeDent_Message>();
    this.lisner_brodcast_observable = this.brodcast.asObservable();
  }

  addActeDent(object){
    const send :Send_ActeDent_Message =new Send_ActeDent_Message();
    send.code = Code_ActeDent_Message.ADD_ActeDent;
    send.object =object
    this.brodcast.next(send);
  }
  editActeDent(object){
    const send :Send_ActeDent_Message =new Send_ActeDent_Message();
    send.code = Code_ActeDent_Message.EDIT_ActeDent;
    send.object =object
    this.brodcast.next(send);
  }
  delActeDent(object){
    const send :Send_ActeDent_Message =new Send_ActeDent_Message();
    send.code = Code_ActeDent_Message.DEL_ActeDent;
    send.object =object
    this.brodcast.next(send);
  }
  closeActionActeDent(bool){
    const send :Send_ActeDent_Message =new Send_ActeDent_Message();
    send.code = Code_ActeDent_Message.CLOSE_ActeDent;
    send.object =bool
    this.brodcast.next(send);
  }
}

export class Send_ActeDent_Message{
  code : string;
  object :any;
}
export enum Code_ActeDent_Message{
  //analyse
  ADD_ActeDent="ADD_ActeDent",
  DEL_ActeDent="DEL_ActeDent",
  EDIT_ActeDent="EDIT_ActeDent",
  VIEW_ActeDent="VIEW_ActeDent",
  CLOSE_ActeDent="CLOSE_ActeDent",
}
