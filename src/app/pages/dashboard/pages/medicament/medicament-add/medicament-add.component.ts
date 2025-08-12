import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { Medicament } from '@core/models';
import { MedicamentService } from '@core/services';
import { Subscription } from 'rxjs';
import { Message_Medicament_Service } from '../shared/message_medicament_service.service';


@Component({
  selector: 'app-medicament-add',
  templateUrl: './medicament-add.component.html',
  styleUrls: ['./medicament-add.component.scss']
})
export class MedicamentAddComponent extends BaseComponent implements OnInit {

  private subscription: Subscription = new Subscription();
  private medicament: Medicament;
  saveAndQuit: boolean;

  get _mode_ecran(){
    return  this.M_Medicament_S.modeEcran
  }
  upDownIcon:boolean;
  //start declaration list
  radioList: { name: string; displayText: string; }[];
  conventionList: any[];
  sexeList: any[];



  //end declaration list
  //start declaration form
  medicamentForm: FormGroup;
  createForm= () => {
    this.medicamentForm = this.fb.group({
      nomCommerciale: ['' , Validators.required],
      code:['' , Validators.required],
      actif:[true]
    });

  }
  //end declaration form

  constructor(private fb: FormBuilder,
    private cdRef: ChangeDetectorRef,
    private M_Medicament_S:Message_Medicament_Service,
    private medicamentService: MedicamentService,
   ) {
    super();
    this.createForm();
    this.changeFormInvalide(this.medicamentForm);
  }

  ngOnInit() {
    if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
      this.init();
      // this.getSexe();
    } else {
       this.showUnauthorizedError(true);
     }
  }

  init() {
    this.medicament = new Medicament();
    this.initData();
    this.saveAndQuit = true;
  }

  initData() {
    this.sexeList = [];
    this.medicamentsSelected=[];
  }


  saveMedicament(medicamentForm: any, saveAndQuit?: boolean) {

    this.validateFormMedicament(this.medicamentForm);
    if (this.medicamentForm.valid) {
      if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.medicament, medicamentForm);

        const subscription = this.medicamentService.saveMedicament(this.medicament)
          .subscribe(success => {
            this.showInfo('common.message.create.info');
            if (saveAndQuit) {
              const id = success;
              if(this.M_Medicament_S.modeEcran==this.mode_ecran.ECRAN){
                this.router.navigate(['/referentiel/medicament/view', id]);
              }else{
                this.M_Medicament_S.addMedicament(success)
              }

            }
            this.reset();
          }, error => this.handleError(error));
        this.subscription.add(subscription);
       } else {
         this.showUnauthorizedError();
       }
    }
  }

  validateFormMedicament(form) {
    this.detectInvalideFormControle(form);
  }

  reset() {

    this.medicamentForm.reset({
      ordre: 1,
      actif: true
    });
    this.resetValidateForm(this.medicamentForm);
    this.init();
  }
  retour(){
    if(this.M_Medicament_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/medicament/list"]);
    }else{
      this.M_Medicament_S.closeActionMedicament(true)
    }

  }
  /* start list multiple interaction */
  medicamentsSelected: Array<any> = [];
  putMedicamentsList(medicamentsListSelected: Array<Medicament>) {
    this.medicamentsSelected = medicamentsListSelected;
  }

  updateMedicamentsList(receivedData: any) {
    // const domaineId = this.medicamentsSelected[index].id;
    // this.medicamentsSelected.splice(receivedData.index, 1);
    this.medicamentsSelected = receivedData.list;
  //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
