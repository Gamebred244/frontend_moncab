import { Injectable } from '@angular/core';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { Mode_ecran } from '@core/models/enum/mode_ecran.enum';
import { Observable, Subject } from "rxjs";

@Injectable( )
export class Message_LigneDevis_Service {

  modeEcran = Mode_ecran.DRAWER
  action_ecran = Entity_action.NONE

  brodcast: Subject<Send_LigneDevis_Message>;
  lisner_brodcast_observable:Observable<Send_LigneDevis_Message>;
  params: any;
  constructor( ) {
    this.brodcast = new Subject<Send_LigneDevis_Message>();
    this.lisner_brodcast_observable = this.brodcast.asObservable();
  }

  addLigneDevis(object){
    const send :Send_LigneDevis_Message =new Send_LigneDevis_Message();
    send.code = Code_LigneDevis_Message.ADD_LigneDevis;
    send.object =object
    this.brodcast.next(send);
  }
  editLigneDevis(object){
    const send :Send_LigneDevis_Message =new Send_LigneDevis_Message();
    send.code = Code_LigneDevis_Message.EDIT_LigneDevis;
    send.object =object
    this.brodcast.next(send);
  }
  delLigneDevis(object){
    const send :Send_LigneDevis_Message =new Send_LigneDevis_Message();
    send.code = Code_LigneDevis_Message.DEL_LigneDevis;
    send.object =object
    this.brodcast.next(send);
  }
  closeActionLigneDevis(bool){
    const send :Send_LigneDevis_Message =new Send_LigneDevis_Message();
    send.code = Code_LigneDevis_Message.CLOSE_LigneDevis;
    send.object =bool
    this.brodcast.next(send);
  }
}

export class Send_LigneDevis_Message{
  code : string;
  object :any;
}
export enum Code_LigneDevis_Message{
  //analyse
  ADD_LigneDevis="ADD_LigneDevis",
  DEL_LigneDevis="DEL_LigneDevis",
  EDIT_LigneDevis="EDIT_LigneDevis",
  VIEW_LigneDevis="VIEW_LigneDevis",
  CLOSE_LigneDevis="CLOSE_LigneDevis",
}
