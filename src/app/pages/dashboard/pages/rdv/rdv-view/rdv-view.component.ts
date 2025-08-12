import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { Rdv } from '@core/models';
import { RdvService } from '@core/services';
import { Subscription } from 'rxjs';
import { Message_Rdv_Service } from '../shared/message_rdv_service.service';

@Component({
  selector: 'app-rdv-view',
  templateUrl: './rdv-view.component.html',
  styleUrls: ['./rdv-view.component.scss']
})
export class RdvViewComponent extends BaseComponent implements OnInit, OnDestroy {


  private subscription: Subscription = new Subscription();
  rdv: Rdv;
  typeValeurGraphes: any =[];
  parametresList: any[];
  get _mode_ecran(){
    return  this.M_Rdv_S.modeEcran
  }
  upDownIcon:boolean;
  constructor(private route: ActivatedRoute,
    private M_Rdv_S:Message_Rdv_Service,
    private rdvService: RdvService) {
    super();
  }

  ngOnInit() {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_READ')) {
      this.init();
      this.loadRdv();
     } else {
       this.showUnauthorizedError(true);
     }
  }

  init() {
    this.initData();
  }

  initData() {
    this.rdv = new Rdv();
  }

  loadRdv() {

    const id=(this.M_Rdv_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id'] : this.M_Rdv_S.params.id
    const subscription = this.rdvService.getRdvById(id)
      .subscribe(rdv => {
        this.rdv = rdv;
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }
  editRdv(item){
    if(this.M_Rdv_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/rdv/list",item.id]);
    }else{
      this.M_Rdv_S.params=item;
      this.M_Rdv_S.action_ecran=this.entity_action.EDIT
    }
  }
  deleteRdv(id) {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {

      const body = new Rdv()
      body.id = id
      const modalParams = new ModalParams()

      this.nzConfimModalService.confirmation(modalParams); // Modal callback
      this.nzConfimModalService.responseConfirm.subscribe(data=>{
        if ( data == USER_CHOICE.YES){ // When the user presses yes
            const subscription = this.rdvService.deleteRdv([body])
              .subscribe(() => {
                  this.showInfo('common.message.delete.info');
                if(this.M_Rdv_S.modeEcran==this.mode_ecran.ECRAN){
                  this.router.navigate(["/referentiel/rdv/list"]);
                }else{
                  this.M_Rdv_S.delRdv(body)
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
    if(this.M_Rdv_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/rdv/list"]);
    }else{
      this.M_Rdv_S.closeActionRdv(true)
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
