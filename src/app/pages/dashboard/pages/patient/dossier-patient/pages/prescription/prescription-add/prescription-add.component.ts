import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { DossierPatient, MedicamentCriteria, Prescription, PrescriptionLine } from '@core/models';
import { DossierPatientService, PrescriptionService } from '@core/services';
import { MedicamentService } from '@core/services/medicament/medicament.service';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { Message_Prescription_Service } from '../shared/message_prescription_service.service';


@Component({
  selector: 'app-prescription-add',
  templateUrl: './prescription-add.component.html',
  styleUrls: ['./prescription-add.component.scss']
})
export class PrescriptionAddComponent extends BaseComponent implements OnInit {

  toDay = new Date();
  private subscription: Subscription = new Subscription();
  private prescription: Prescription;
  saveAndQuit: boolean;

  get _mode_ecran(){
    return  this.M_Prescription_S.modeEcran
  }
  upDownIcon:boolean;
  //start declaration list
  radioList: { name: string; displayText: string; }[];
  medicamentList: any[];
  isMedicamentLoading:boolean;
	prescriptionLineListToAdd: any[] = [];


  //end declaration list
  //start declaration form
  prescriptionForm: FormGroup;
  createForm= () => {
    this.prescriptionForm = this.fb.group({
      datePrescription: [ null],
      recommendation:[''],
      medicamentList:[null],
      medicament:[null]
    });

  }
  //end declaration form

  constructor(private fb: FormBuilder,
    private cdRef: ChangeDetectorRef,
    private M_Prescription_S:Message_Prescription_Service,
    private dossierPatientService:DossierPatientService,
    private prescriptionService: PrescriptionService,
    private medicamentService: MedicamentService,
   ) {
    super();
    this.createForm();
    this.changeFormInvalide(this.prescriptionForm);
  }

  ngOnInit() {
    if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
      this.init();
    } else {
       this.showUnauthorizedError(true);
     }
  }

  init() {
    this.prescription = new Prescription();
    this.initData();
    this.saveAndQuit = true;
  }

  initData() {
    this.prescriptionsSelected=[];
    this.medicamentList=[];
    this.loadMedicamentList()
  }


  savePrescription(prescriptionForm: any, saveAndQuit?: boolean) {

    this.validateFormPrescription(this.prescriptionForm);
    if (this.prescriptionForm.valid) {
      if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.prescription, prescriptionForm);
        if (this.prescriptionForm.controls["datePrescription"].value instanceof Date) {
          const d: Date = this.prescriptionForm.controls["datePrescription"].value;
          if (d && typeof d != "string") {
            this.prescription.datePrescription = moment(d).format(
              this.nzDateConfig.dateTimeBackEnd
            );
          }
        }
        // if (this.prescriptionForm.controls['medicament'].value && this.prescriptionForm.controls['medicament'].value.length > 0) {
        //   this.prescription.medicament = this.prescriptionForm.controls['medicament'].value;
        // } else {
        //     this.prescription.medicament = null;
        // }
        this.prescription.prescritpionLineListToAdd = this.prescriptionLineListToAdd
        this.prescription.dossierPatient = new DossierPatient(this.dossierPatientService.dossierPatient.id);
        const subscription = this.prescriptionService.savePrescription(this.prescription)
          .subscribe(success => {
            this.showInfo('common.message.create.info');
            if (saveAndQuit) {
              const id = success;
              if(this.M_Prescription_S.modeEcran==this.mode_ecran.ECRAN){
                this.router.navigate(['/referentiel/prescription/view', id]);
              }else{
                this.M_Prescription_S.addPrescription(success)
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

  validateFormPrescription(form) {
    this.detectInvalideFormControle(form);
  }

  reset() {

    this.prescriptionForm.reset({
      ordre: 1,
      actif: true
    });
    this.resetValidateForm(this.prescriptionForm);
    this.init();
  }
  retour(){
    if(this.M_Prescription_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/prescription/list"]);
    }else{
      this.M_Prescription_S.closeActionPrescription(true)
    }

  }
  loadMedicamentList(value?) {
      const medicamentCriteria = new MedicamentCriteria();
      medicamentCriteria.actif = 'true';
      medicamentCriteria.libelleLike = (value) ? value : '';
      medicamentCriteria.maxResults = 20;
      medicamentCriteria.sortField = 'nomCommerciale'
      medicamentCriteria.sortField = 'sortOrder'
      this.isMedicamentLoading = true;

      this.medicamentService.findMedicamentsByCriteria(medicamentCriteria).subscribe(medicamentList => {
          // this.populateList(this.medicamentList, medicamentList);
          this.medicamentList = medicamentList;
          // if (this.prescriptionForm.controls['medicament'].hasError('required') &&
          //     this.medicamentList && this.medicamentList.length === 1) {
          //     this.prescriptionForm.controls['medicament'].setValue(this.medicamentList[0]);
          // }
          const itemsdiv = (<any>document.getElementsByClassName('ant-select-dropdown-menu'))
          if (itemsdiv[0])
              itemsdiv[0].scrollTo(0, 0);
      }, error => {
          if (error) { this.handleError(error) }
      },
          () => this.isMedicamentLoading = false
      );

  }

  /* start list multiple interaction */
  prescriptionsSelected: Array<any> = [];
  putPrescriptionsList(prescriptionsListSelected: Array<Prescription>) {
    this.prescriptionsSelected = prescriptionsListSelected;
  }

  updatePrescriptionsList(receivedData: any) {
    // const domaineId = this.prescriptionsSelected[index].id;
    // this.prescriptionsSelected.splice(receivedData.index, 1);
    this.prescriptionsSelected = receivedData.list;
  //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  addPrescriptionLine() {

    const prescriptionLine = new PrescriptionLine();
    prescriptionLine.medicament = this.prescriptionForm.controls["medicament"].value
    prescriptionLine.recommendation = this.prescriptionForm.controls["recommendation"].value

    this.prescriptionLineListToAdd = [...this.prescriptionLineListToAdd,prescriptionLine];

    this.prescriptionForm.controls["medicament"].reset()
    this.prescriptionForm.controls["recommendation"].reset()
  }

  deletePrescriptionLine(event: any) {
    this.prescriptionLineListToAdd = this.prescriptionLineListToAdd.filter(item => item !== event);
  }
}
