import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { Prescription } from '@core/models';
import { PrescriptionService } from '@core/services';
import { Subscription } from 'rxjs';
import { Message_Prescription_Service } from '../shared/message_prescription_service.service';

@Component({
  selector: 'app-prescription-view',
  templateUrl: './prescription-view.component.html',
  styleUrls: ['./prescription-view.component.scss']
})
export class PrescriptionViewComponent extends BaseComponent implements OnInit, OnDestroy {


  private subscription: Subscription = new Subscription();
  prescription: Prescription;
  typeValeurGraphes: any =[];
  parametresList: any[];
  get _mode_ecran(){
    return  this.M_Prescription_S.modeEcran
  }
  upDownIcon:boolean;
  constructor(private route: ActivatedRoute,
    private M_Prescription_S:Message_Prescription_Service,
    private prescriptionService: PrescriptionService) {
    super();
  }

  ngOnInit() {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_READ')) {
      this.init();
      this.loadPrescription();
     } else {
       this.showUnauthorizedError(true);
     }
  }

  init() {
    this.initData();
  }

  initData() {
    this.prescription = new Prescription();
  }

  loadPrescription() {

    const id=(this.M_Prescription_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id'] : this.M_Prescription_S.params.id
    const subscription = this.prescriptionService.getPrescription(id)
      .subscribe(prescription => {
        this.prescription = prescription;
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }
  editPrescription(item){
    if(this.M_Prescription_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/prescription/list",item.id]);
    }else{
      this.M_Prescription_S.params=item;
      this.M_Prescription_S.action_ecran=this.entity_action.EDIT
    }
  }
  deletePrescription(id) {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {

      const body = new Prescription()
      body.id = id
      const modalParams = new ModalParams()

      this.nzConfimModalService.confirmation(modalParams); // Modal callback
      this.nzConfimModalService.responseConfirm.subscribe(data=>{
        if ( data == USER_CHOICE.YES){ // When the user presses yes
            const subscription = this.prescriptionService.deletePrescription([body])
              .subscribe(() => {
                  this.showInfo('common.message.delete.info');
                if(this.M_Prescription_S.modeEcran==this.mode_ecran.ECRAN){
                  this.router.navigate(["/referentiel/prescription/list"]);
                }else{
                  this.M_Prescription_S.delPrescription(body)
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
    if(this.M_Prescription_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/prescription/list"]);
    }else{
      this.M_Prescription_S.closeActionPrescription(true)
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
