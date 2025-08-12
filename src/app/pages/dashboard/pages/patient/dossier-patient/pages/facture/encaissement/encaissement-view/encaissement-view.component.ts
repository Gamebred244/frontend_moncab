import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { ActeDent, Encaissement } from '@core/models';
import { EncaissementService } from '@core/services';
import { Subscription } from 'rxjs';
import { Message_Encaissement_Service } from '../shared/message_encaissement_service.service';

@Component({
  selector: 'app-encaissement-view',
  templateUrl: './encaissement-view.component.html',
  styleUrls: ['./encaissement-view.component.scss']
})
export class EncaissementViewComponent extends BaseComponent implements OnInit, OnDestroy {


  private subscription: Subscription = new Subscription();
  encaissement: Encaissement;
  typeValeurGraphes: any =[];
  parametresList: any[];
  acteDent : ActeDent;
  get _mode_ecran(){
    return  this.M_Encaissement_S.modeEcran
  }
  upDownIcon:boolean;
  constructor(private route: ActivatedRoute,
    private M_Encaissement_S:Message_Encaissement_Service,
    private encaissementService: EncaissementService) {
    super();
  }

  ngOnInit() {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_READ')) {
      this.init();
      this.loadEncaissement();
     } else {
       this.showUnauthorizedError(true);
     }
  }

  init() {
    this.initData();
    this.acteDent = this.M_Encaissement_S.params

  }

  initData() {
    this.encaissement = new Encaissement();
  }

  loadEncaissement() {

    const id=(this.M_Encaissement_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id'] : this.M_Encaissement_S.params.id
    const subscription = this.encaissementService.getEncaissement(id)
      .subscribe(encaissement => {
        this.encaissement = encaissement;
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }
  editEncaissement(item){
    if(this.M_Encaissement_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/encaissement/list",item.id]);
    }else{
      this.M_Encaissement_S.params=item;
      this.M_Encaissement_S.action_ecran=this.entity_action.EDIT
    }
  }
  deleteEncaissement(id) {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {

      const body = new Encaissement()
      body.id = id
      const modalParams = new ModalParams()

      this.nzConfimModalService.confirmation(modalParams); // Modal callback
      this.nzConfimModalService.responseConfirm.subscribe(data=>{
        if ( data == USER_CHOICE.YES){ // When the user presses yes
            const subscription = this.encaissementService.deleteEncaissement([body])
              .subscribe(() => {
                  this.showInfo('common.message.delete.info');
                if(this.M_Encaissement_S.modeEcran==this.mode_ecran.ECRAN){
                  this.router.navigate(["/referentiel/encaissement/list"]);
                }else{
                  this.M_Encaissement_S.delEncaissement(body)
                }
              }, error => this.handleError(error));
            this.subscription.add(subscription);
          } else {
            this.nzConfimModalService.reset()
          }
        });

     } else {
     this.showUnauthorizedError();
     }
  }

  retour(){
    if(this.M_Encaissement_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/encaissement/list"]);
    }else{
      this.M_Encaissement_S.closeActionEncaissement(true)
    }

  }
  transformToList(str) {
    if (str)
      return str.replace(/_/g, ',');
    else
      return str
  }
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
