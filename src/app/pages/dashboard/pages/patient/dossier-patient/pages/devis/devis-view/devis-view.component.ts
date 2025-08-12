import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { Devis } from '@core/models';
import { DevisService } from '@core/services';
import { Subscription } from 'rxjs';
import { Message_Devis_Service } from '../shared/message_devis_service.service';

@Component({
  selector: 'app-devis-view',
  templateUrl: './devis-view.component.html',
  styleUrls: ['./devis-view.component.scss']
})
export class DevisViewComponent extends BaseComponent implements OnInit, OnDestroy {


  private subscription: Subscription = new Subscription();
  devis: Devis;
  typeValeurGraphes: any =[];
  parametresList: any[];
  isModalVisible = false;

  get _mode_ecran(){
    return  this.M_Devis_S.modeEcran
  }
  upDownIcon:boolean;
  constructor(private route: ActivatedRoute,
    private M_Devis_S:Message_Devis_Service,
    private devisService: DevisService) {
    super();
  }

  ngOnInit() {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_READ')) {
      this.init();
      this.loadDevis();
     } else {
       this.showUnauthorizedError(true);
     }
  }

  init() {
    this.initData();
  }

  initData() {
    this.devis = new Devis();
  }

  loadDevis() {

    const id=(this.M_Devis_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id'] : this.M_Devis_S.params.id
    const subscription = this.devisService.getDevis(id)
      .subscribe(devis => {
        this.devis = devis;
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }
  editDevis(item){
    if(this.M_Devis_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/devis/list",item.id]);
    }else{
      this.M_Devis_S.params=item;
      this.M_Devis_S.action_ecran=this.entity_action.EDIT
    }
  }
  deleteDevis(id) {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {

      const body = new Devis()
      body.id = id
      const modalParams = new ModalParams()

      this.nzConfimModalService.confirmation(modalParams); // Modal callback
      this.nzConfimModalService.responseConfirm.subscribe(data=>{
        if ( data == USER_CHOICE.YES){ // When the user presses yes
            const subscription = this.devisService.deleteDevis([body])
              .subscribe(() => {
                  this.showInfo('common.message.delete.info');
                if(this.M_Devis_S.modeEcran==this.mode_ecran.ECRAN){
                  this.router.navigate(["/referentiel/devis/list"]);
                }else{
                  this.M_Devis_S.delDevis(body)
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
    if(this.M_Devis_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/devis/list"]);
    }else{
      this.M_Devis_S.closeActionDevis(true)
    }

  }

  showModal(): void {
    this.isModalVisible = true;
  }

  handleCancel(): void {
    this.isModalVisible = false;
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
