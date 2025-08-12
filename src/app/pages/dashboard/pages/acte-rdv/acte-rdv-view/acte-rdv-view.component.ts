import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { ActeRdv } from '@core/models';
import { ActeRdvService } from '@core/services';
import { Subscription } from 'rxjs';
import { Message_ActeRdv_Service } from '../shared/message_acte-rdv_service.service';

@Component({
  selector: 'app-acte-rdv-view',
  templateUrl: './acte-rdv-view.component.html',
  styleUrls: ['./acte-rdv-view.component.scss']
})
export class ActeRdvViewComponent extends BaseComponent implements OnInit, OnDestroy {


  private subscription: Subscription = new Subscription();
  acteRdv: ActeRdv;
  typeValeurGraphes: any =[];
  parametresList: any[];
  get _mode_ecran(){
    return  this.M_ActeRdv_S.modeEcran
  }
  upDownIcon:boolean;
  constructor(private route: ActivatedRoute,
    private M_ActeRdv_S:Message_ActeRdv_Service,
    private acteRdvService: ActeRdvService) {
    super();
  }

  ngOnInit() {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_READ')) {
      this.init();
      this.loadActeRdv();
     } else {
       this.showUnauthorizedError(true);
     }
  }

  init() {
    this.initData();
  }

  initData() {
    this.acteRdv = new ActeRdv();
  }

  loadActeRdv() {

    const id=(this.M_ActeRdv_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id'] : this.M_ActeRdv_S.params.id
    const subscription = this.acteRdvService.getActeRdvById(id)
      .subscribe(acteRdv => {
        this.acteRdv = acteRdv;
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }
  editActeRdv(item){
    if(this.M_ActeRdv_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/acteRdv/list",item.id]);
    }else{
      this.M_ActeRdv_S.params=item;
      this.M_ActeRdv_S.action_ecran=this.entity_action.EDIT
    }
  }
  deleteActeRdv(id) {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {

      const body = new ActeRdv()
      body.id = id
      const modalParams = new ModalParams()

      this.nzConfimModalService.confirmation(modalParams); // Modal callback
      this.nzConfimModalService.responseConfirm.subscribe(data=>{
        if ( data == USER_CHOICE.YES){ // When the user presses yes
            const subscription = this.acteRdvService.deleteActeRdv([body])
              .subscribe(() => {
                  this.showInfo('common.message.delete.info');
                if(this.M_ActeRdv_S.modeEcran==this.mode_ecran.ECRAN){
                  this.router.navigate(["/referentiel/acteRdv/list"]);
                }else{
                  this.M_ActeRdv_S.delActeRdv(body)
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
    if(this.M_ActeRdv_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/acteRdv/list"]);
    }else{
      this.M_ActeRdv_S.closeActionActeRdv(true)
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
