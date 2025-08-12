import { Injectable } from '@angular/core';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { Mode_ecran } from '@core/models/enum/mode_ecran.enum';
import { Observable, Subject } from "rxjs";

@Injectable( )
export class Message_Organisme_Service {

  modeEcran = Mode_ecran.DRAWER
  action_ecran = Entity_action.NONE

  brodcast: Subject<Send_Organisme_Message>;
  lisner_brodcast_observable:Observable<Send_Organisme_Message>;
  params: any;
  constructor( ) {
    this.brodcast = new Subject<Send_Organisme_Message>();
    this.lisner_brodcast_observable = this.brodcast.asObservable();
  }

  addOrganisme(object){
    const send :Send_Organisme_Message =new Send_Organisme_Message();
    send.code = Code_Organisme_Message.ADD_Organisme;
    send.object =object
    this.brodcast.next(send);
  }
  editOrganisme(object){
    const send :Send_Organisme_Message =new Send_Organisme_Message();
    send.code = Code_Organisme_Message.EDIT_Organisme;
    send.object =object
    this.brodcast.next(send);
  }
  delOrganisme(object){
    const send :Send_Organisme_Message =new Send_Organisme_Message();
    send.code = Code_Organisme_Message.DEL_Organisme;
    send.object =object
    this.brodcast.next(send);
  }
  closeActionOrganisme(bool){
    const send :Send_Organisme_Message =new Send_Organisme_Message();
    send.code = Code_Organisme_Message.CLOSE_Organisme;
    send.object =bool
    this.brodcast.next(send);
  }
}

export class Send_Organisme_Message{
  code : string;
  object :any;
}
export enum Code_Organisme_Message{
  //analyse
  ADD_Organisme="ADD_Organisme",
  DEL_Organisme="DEL_Organisme",
  EDIT_Organisme="EDIT_Organisme",
  VIEW_Organisme="VIEW_Organisme",
  CLOSE_Organisme="CLOSE_Organisme",
}
