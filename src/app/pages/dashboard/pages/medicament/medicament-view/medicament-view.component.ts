import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { Medicament } from '@core/models';
import { MedicamentService } from '@core/services';
import { Subscription } from 'rxjs';
import { Message_Medicament_Service } from '../shared/message_medicament_service.service';

@Component({
  selector: 'app-medicament-view',
  templateUrl: './medicament-view.component.html',
  styleUrls: ['./medicament-view.component.scss']
})
export class MedicamentViewComponent extends BaseComponent implements OnInit, OnDestroy {


  private subscription: Subscription = new Subscription();
  medicament: Medicament;
  typeValeurGraphes: any =[];
  parametresList: any[];
  get _mode_ecran(){
    return  this.M_Medicament_S.modeEcran
  }
  upDownIcon:boolean;
  constructor(private route: ActivatedRoute,
    private M_Medicament_S:Message_Medicament_Service,
    private medicamentService: MedicamentService) {
    super();
  }

  ngOnInit() {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_READ')) {
      this.init();
      this.loadMedicament();
     } else {
       this.showUnauthorizedError(true);
     }
  }

  init() {
    this.initData();
  }

  initData() {
    this.medicament = new Medicament();
  }

  loadMedicament() {

    const id=(this.M_Medicament_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id'] : this.M_Medicament_S.params.id
    const subscription = this.medicamentService.getMedicamentById(id)
      .subscribe(medicament => {
        this.medicament = medicament;
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }
  editMedicament(item){
    if(this.M_Medicament_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/medicament/list",item.id]);
    }else{
      this.M_Medicament_S.params=item;
      this.M_Medicament_S.action_ecran=this.entity_action.EDIT
    }
  }
  deleteMedicament(id) {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {

      const body = new Medicament()
      body.id = id
      const modalParams = new ModalParams()

      this.nzConfimModalService.confirmation(modalParams); // Modal callback
      this.nzConfimModalService.responseConfirm.subscribe(data=>{
        if ( data == USER_CHOICE.YES){ // When the user presses yes
            const subscription = this.medicamentService.deleteMedicament([body])
              .subscribe(() => {
                  this.showInfo('common.message.delete.info');
                if(this.M_Medicament_S.modeEcran==this.mode_ecran.ECRAN){
                  this.router.navigate(["/referentiel/medicament/list"]);
                }else{
                  this.M_Medicament_S.delMedicament(body)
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
    if(this.M_Medicament_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/medicament/list"]);
    }else{
      this.M_Medicament_S.closeActionMedicament(true)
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
