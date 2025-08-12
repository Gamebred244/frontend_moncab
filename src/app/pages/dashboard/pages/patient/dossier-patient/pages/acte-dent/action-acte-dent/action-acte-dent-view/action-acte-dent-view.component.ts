import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { ActeDent, ActionActeDent } from '@core/models';
import { ActionActeDentService } from '@core/services';
import { Subscription } from 'rxjs';
import { Message_ActionActeDent_Service } from '../shared/message_action_acte_dent_service.service';

@Component({
  selector: 'app-action-acte-dent-view',
  templateUrl: './action-acte-dent-view.component.html',
  styleUrls: ['./action-acte-dent-view.component.scss']
})
export class ActionActeDentViewComponent extends BaseComponent implements OnInit, OnDestroy {


  private subscription: Subscription = new Subscription();
  actionActeDent: ActionActeDent;
  typeValeurGraphes: any =[];
  parametresList: any[];
  acteDent : ActeDent;
  get _mode_ecran(){
    return  this.M_ActionActeDent_S.modeEcran
  }
  upDownIcon:boolean;
  constructor(private route: ActivatedRoute,
    private M_ActionActeDent_S:Message_ActionActeDent_Service,
    private actionActeDentService: ActionActeDentService) {
    super();
  }

  ngOnInit() {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_READ')) {
      this.init();
      this.loadActionActeDent();
     } else {
       this.showUnauthorizedError(true);
     }
  }

  init() {
    this.initData();
    this.acteDent = this.M_ActionActeDent_S.params

  }

  initData() {
    this.actionActeDent = new ActionActeDent();
  }

  loadActionActeDent() {

    const id=(this.M_ActionActeDent_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id'] : this.M_ActionActeDent_S.params.id
    const subscription = this.actionActeDentService.getActionActeDent(id)
      .subscribe(actionActeDent => {
        this.actionActeDent = actionActeDent;
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }
  editActionActeDent(item){
    if(this.M_ActionActeDent_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/actionActeDent/list",item.id]);
    }else{
      this.M_ActionActeDent_S.params=item;
      this.M_ActionActeDent_S.action_ecran=this.entity_action.EDIT
    }
  }
  deleteActionActeDent(id) {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {

      const body = new ActionActeDent()
      body.id = id
      const modalParams = new ModalParams()

      this.nzConfimModalService.confirmation(modalParams); // Modal callback
      this.nzConfimModalService.responseConfirm.subscribe(data=>{
        if ( data == USER_CHOICE.YES){ // When the user presses yes
            const subscription = this.actionActeDentService.deleteActionActeDent([body])
              .subscribe(() => {
                  this.showInfo('common.message.delete.info');
                if(this.M_ActionActeDent_S.modeEcran==this.mode_ecran.ECRAN){
                  this.router.navigate(["/referentiel/actionActeDent/list"]);
                }else{
                  this.M_ActionActeDent_S.delActionActeDent(body)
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
    if(this.M_ActionActeDent_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/actionActeDent/list"]);
    }else{
      this.M_ActionActeDent_S.closeActionActionActeDent(true)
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
