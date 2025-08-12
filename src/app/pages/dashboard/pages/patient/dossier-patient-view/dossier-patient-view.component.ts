import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { DossierPatient } from '@core/models';
import { DossierPatientService } from '@core/services';
import { Subscription } from 'rxjs';
import { Message_Dossier_Patient_Service } from '../shared/message_dossier_patient_service.service';

@Component({
  selector: 'app-dossier-patient-view',
  templateUrl: './dossier-patient-view.component.html',
  styleUrls: ['./dossier-patient-view.component.scss']
})
export class DossierPatientViewComponent extends BaseComponent implements OnInit, OnDestroy {


  private subscription: Subscription = new Subscription();
  dossierPatient: DossierPatient;
  typeValeurGraphes: any =[];
  parametresList: any[];
  get _mode_ecran(){
    return  this.M_Dossier_Patient_S.modeEcran
  }
  upDownIcon:boolean;
  constructor(private route: ActivatedRoute,
    private M_Dossier_Patient_S:Message_Dossier_Patient_Service,
    private dossierPatientService: DossierPatientService) {
    super();
  }

  ngOnInit() {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_READ')) {
      this.init();
      this.loadDossierPatient();
     } else {
       this.showUnauthorizedError(true);
     }
  }

  init() {
    this.initData();
  }

  initData() {
    this.dossierPatient = new DossierPatient();
  }

  loadDossierPatient() {

    const id=(this.M_Dossier_Patient_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id'] : this.M_Dossier_Patient_S.params.id
    const subscription = this.dossierPatientService.getDossierPatientById(id)
      .subscribe(dossierPatient => {
        this.dossierPatient = dossierPatient;
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }
  editDossierPatient(item){
    if(this.M_Dossier_Patient_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/dossierPatient/list",item.id]);
    }else{
      this.M_Dossier_Patient_S.params=item;
      this.M_Dossier_Patient_S.action_ecran=this.entity_action.EDIT
    }
  }
  deleteDossierPatient(id) {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {

      const body = new DossierPatient()
      body.id = id
      const modalParams = new ModalParams()

      this.nzConfimModalService.confirmation(modalParams); // Modal callback
      this.nzConfimModalService.responseConfirm.subscribe(data=>{
        if ( data == USER_CHOICE.YES){ // When the user presses yes
            const subscription = this.dossierPatientService.deleteDossierPatient([body])
              .subscribe(() => {
                  this.showInfo('common.message.delete.info');
                if(this.M_Dossier_Patient_S.modeEcran==this.mode_ecran.ECRAN){
                  this.router.navigate(["/referentiel/dossierPatient/list"]);
                }else{
                  this.M_Dossier_Patient_S.del_Dossier_Patient(body)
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
    if(this.M_Dossier_Patient_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/dossierPatient/list"]);
    }else{
      this.M_Dossier_Patient_S.closeActionDossierPatient(true)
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
