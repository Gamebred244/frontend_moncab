import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { DossierPatient, MedicamentCriteria, Prescription, PrescriptionLine } from '@core/models';
import { DossierPatientService, PrescriptionService } from '@core/services';
import { MedicamentService } from '@core/services/medicament/medicament.service';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { Message_Prescription_Service } from '../shared/message_prescription_service.service';

@Component({
  selector: 'app-prescription-edit',
  templateUrl: './prescription-edit.component.html',
  styleUrls: ['./prescription-edit.component.scss']
})
export class PrescriptionEditComponent extends BaseComponent implements OnInit {


  private subscription: Subscription = new Subscription();
  prescription: Prescription;
  get _mode_ecran(){
    return  this.M_Prescription_S.modeEcran
  }
  sexeList: any[];
  upDownIcon:boolean;
 //start declaration list
 radioList: { name: string; displayText: string; }[];
 medicamentList: any[];
 isMedicamentLoading:boolean;

 prescriptionLineListToAdd: any[] = [];
 prescritpionLineListToRemove: any[] = [];

 //end declaration list
 //start declaration form
 prescriptionForm: FormGroup;
 createForm() {
   this.prescriptionForm = this.fb.group({
    datePrescription: [ null],
    recommendation:[''],
    medicament:[null],
    medicamentList:[null],
   });
 }
 //end declaration form
  constructor(private fb: FormBuilder,
    private route: ActivatedRoute,
    private M_Prescription_S:Message_Prescription_Service,
    private prescriptionService: PrescriptionService,
    private medicamentService: MedicamentService,
    private dossierPatientService: DossierPatientService,
    ) {
    super();
    this.createForm();
  }

  ngOnInit() {
    if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
      this.initData()
      this.loadPrescription();
    } else {
      this.showUnauthorizedError(true);
    }
  }

  init() {
  //  this.initData();
  }

  initData() {
    this.prescription = new Prescription();
    this.prescriptionsSelected=[]
    this.medicamentList=[];
    this.loadMedicamentList()
  }


  loadPrescription() {
    const id=(this.M_Prescription_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id']: this.M_Prescription_S.params.id
    const subscription = this.prescriptionService.getPrescription(id)
      .subscribe(prescription => {
        this.init();
        this.prescription = prescription;
        this.patchValues();
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }

  patchValues() {
    if (this.prescription) {
      if(this.prescription.datePrescription)
      this.prescription.datePrescription = this.toDate(this.prescription.datePrescription);
      this.prescriptionForm.patchValue(this.prescription);
      if (this.prescription.medicamentList) {

         this.medicamentList = this.prescription.medicamentList;
         // this.organeOpereList.push(this.prescription.organeAOpereList)
         this.prescriptionForm.controls['medicamentList'].setValue(this.prescription.medicamentList);
       } else {
         this.prescriptionForm.controls['medicamentList'].setValue(null);
      }
    }

  }
  public override toDate(date){
    const parts = date.split('/');

    const dateFormat = new Date(parseInt(parts[2], 10),parseInt(parts[1], 10) - 1,parseInt(parts[0], 10));
    return dateFormat;
  }

  updatePrescription() {

    this.validateFormprescription(this.prescriptionForm);
    if (this.prescriptionForm.valid) {
       if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.prescription, this.prescriptionForm.value);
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
        this.prescription.prescritpionLineListToRemove = this.prescritpionLineListToRemove
        this.prescription.dossierPatient = new DossierPatient(this.dossierPatientService.dossierPatient.id);
        const subscription = this.prescriptionService.updatePrescription(this.prescription)
          .subscribe(() => {
            this.showInfo('common.message.update.info');
            if(this.M_Prescription_S.modeEcran==this.mode_ecran.ECRAN){
              this.router.navigate(['/referentiel/prescription/view', this.prescription.id]);
            }else{
              this.M_Prescription_S.addPrescription(this.prescription)
            }
          }, error => this.handleError(error));
        this.subscription.add(subscription);
       } else {
         this.showUnauthorizedError();
       }
    }
  }

  validateFormprescription(form) {
    this.detectInvalideFormControle(form);
  }
  /* start list multiple interaction */
  prescriptionsSelected: Array<any> = [];
  putPrescriptionsList(prescriptionsListSelected: Array<Prescription>) {
    this.prescriptionsSelected = prescriptionsListSelected;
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
        this.populateList(this.medicamentList, medicamentList);
        // this.medicamentList = medicamentList;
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
  updatePrescriptionsList(receivedData: any) {
    // const domaineId = this.prescriptionsSelected[index].id;
    // this.prescriptionsSelected.splice(receivedData.index, 1);
    this.prescriptionsSelected = receivedData.list;
  //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  retour(){
    if(this.M_Prescription_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/prescription/list"]);
    }else{
      this.M_Prescription_S.closeActionPrescription(true)
    }
  }
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  addPrescriptionLine() {

    const prescriptionLine = new PrescriptionLine();
    prescriptionLine.medicament = this.prescriptionForm.controls["medicament"].value
    prescriptionLine.recommendation = this.prescriptionForm.controls["recommendation"].value

    this.prescriptionLineListToAdd = [...this.prescriptionLineListToAdd,prescriptionLine];
    this.prescription.prescritpionLineList = [...this.prescription.prescritpionLineList,prescriptionLine];

    this.prescriptionForm.controls["medicament"].reset()
    this.prescriptionForm.controls["recommendation"].reset()
  }

  deletePrescriptionLine(event: any) {
    this.prescritpionLineListToRemove = [...this.prescritpionLineListToRemove,event];
    this.prescription.prescritpionLineList = this.prescription.prescritpionLineList.filter(item => item !== event);
  }
}
