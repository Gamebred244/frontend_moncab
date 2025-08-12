import { Injectable } from '@angular/core';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { Mode_ecran } from '@core/models/enum/mode_ecran.enum';
import { Observable, Subject } from "rxjs";

@Injectable( )
export class Message_Facture_Service {

  modeEcran = Mode_ecran.DRAWER
  action_ecran = Entity_action.NONE

  brodcast: Subject<Send_Facture_Message>;
  lisner_brodcast_observable:Observable<Send_Facture_Message>;
  params: any;
  constructor( ) {
    this.brodcast = new Subject<Send_Facture_Message>();
    this.lisner_brodcast_observable = this.brodcast.asObservable();
  }

  addFacture(object){
    const send :Send_Facture_Message =new Send_Facture_Message();
    send.code = Code_Facture_Message.ADD_Facture;
    send.object =object
    this.brodcast.next(send);
  }
  editFacture(object){
    const send :Send_Facture_Message =new Send_Facture_Message();
    send.code = Code_Facture_Message.EDIT_Facture;
    send.object =object
    this.brodcast.next(send);
  }
  delFacture(object){
    const send :Send_Facture_Message =new Send_Facture_Message();
    send.code = Code_Facture_Message.DEL_Facture;
    send.object =object
    this.brodcast.next(send);
  }
  closeActionFacture(bool){
    const send :Send_Facture_Message =new Send_Facture_Message();
    send.code = Code_Facture_Message.CLOSE_Facture;
    send.object =bool
    this.brodcast.next(send);
  }
}

export class Send_Facture_Message{
  code : string;
  object :any;
}
export enum Code_Facture_Message{
  //analyse
  ADD_Facture="ADD_Facture",
  DEL_Facture="DEL_Facture",
  EDIT_Facture="EDIT_Facture",
  VIEW_Facture="VIEW_Facture",
  CLOSE_Facture="CLOSE_Facture",
}
