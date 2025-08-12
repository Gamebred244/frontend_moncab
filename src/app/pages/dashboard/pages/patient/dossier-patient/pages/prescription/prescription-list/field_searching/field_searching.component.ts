import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { MedicamentCriteria, PrescriptionCriteria } from '@core/models';
import { DossierPatientService } from '@core/services';
import { MedicamentService } from '@core/services/medicament/medicament.service';
import * as moment from 'moment';

@Component({
  selector: 'app-field-searching',
  templateUrl: './field_searching.component.html'
})
export class FieldSearchingPrescriptionListComponent extends BaseComponent implements OnInit {

  @ViewChild('form_search') form_search //do not remove important !

  @ViewChild('datePrescription') datePrescription;
  @ViewChild('medicament') medicament;

  @Output() search: EventEmitter<any> = new EventEmitter();
  // eslint-disable-next-line @angular-eslint/no-output-native
  @Output() reset: EventEmitter<any> = new EventEmitter();


  public prescriptionForm: FormGroup;
  public prescriptionCriteria: PrescriptionCriteria;


  public showMoreForm=false;
  listNameCheckBoxGroup: string[] =[];
  listNameDateRange: string[] = [];
  medicamentList: any[];
  collapsedInfo=false;
  isMedicamentLoading: boolean;
  constructor(private fb: FormBuilder ,
    private dossierPatientService: DossierPatientService, private medicamentService: MedicamentService) {
    super();
    this.createForm();

   }

  ngOnInit() {
    this.initData()
  }
  initData() {
    //this.getSexe()
    this.medicamentList=[];
    this.loadMedicamentList()
  }

  createForm() {
    this.listNameDateRange= ['datePrescription']
    this.prescriptionForm = this.fb.group({
      datePrescription: [null, null],
      datePrescriptionFrom: [null],
      datePrescriptionTo: [null],
      medicament: [null],
    });

  }
  formToCriteria(prescriptionForm: any) {
    this.prescriptionCriteria = new PrescriptionCriteria();
    if (prescriptionForm) {
      Object.assign(this.prescriptionCriteria, prescriptionForm);
      // delete this.prescriptionCriteria.datePrescriptionFrom, delete this.prescriptionCriteria.datePrescriptionTo
      delete this.prescriptionCriteria.datePrescriptionFrom, delete this.prescriptionCriteria.datePrescriptionTo

      const arrayDate=[];
      if(!this.prescriptionCriteria.datePrescriptionFrom){
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const datePrescriptionFrom: any = (this.prescriptionForm.controls['datePrescriptionFrom'].value && this.prescriptionForm.controls['datePrescriptionFrom'].value) ? this.prescriptionForm.controls['datePrescriptionFrom'].value : null;
        if (datePrescriptionFrom && typeof datePrescriptionFrom !== 'string') {
          this.prescriptionCriteria.datePrescriptionFrom = moment(datePrescriptionFrom).format('MM-DD-YYYY')//.concat(' 00:00');
          arrayDate.push(datePrescriptionFrom)
        }else if(datePrescriptionFrom){
          arrayDate.push(datePrescriptionFrom)
        }

      }
      if(!this.prescriptionCriteria.datePrescriptionTo){
        const datePrescriptionTo: unknown = (this.prescriptionForm.controls['datePrescriptionTo'].value && this.prescriptionForm.controls['datePrescriptionTo'].value) ? this.prescriptionForm.controls['datePrescriptionTo'].value : null;
        if (datePrescriptionTo && typeof datePrescriptionTo !== 'string') {
          this.prescriptionCriteria.datePrescriptionTo = moment(datePrescriptionTo).format('MM-DD-YYYY');
          arrayDate.push(datePrescriptionTo)
          if(arrayDate.length>0 && arrayDate.length<=1)
          arrayDate.push(arrayDate[0])
        }if(datePrescriptionTo){
          arrayDate.push(datePrescriptionTo)
        }else{
          if(arrayDate.length>0)
           arrayDate.push(arrayDate[0])
        }
      }

      if(arrayDate.length>0){
        this.prescriptionForm.controls['datePrescription'].setValue(arrayDate)
        this.prescriptionForm.controls['datePrescriptionTo'].setValue(this.prescriptionForm.controls['datePrescriptionTo'].value )
        this.prescriptionForm.controls['datePrescriptionTo'].updateValueAndValidity()
        this.prescriptionForm.controls['datePrescriptionFrom'].setValue( this.prescriptionForm.controls['datePrescriptionFrom'].value )
        this.prescriptionForm.controls['datePrescriptionFrom'].updateValueAndValidity()
      }else{
        this.prescriptionForm.controls['datePrescription'].setValue(null)
        this.prescriptionForm.controls['datePrescriptionTo'].setValue(this.prescriptionForm.controls['datePrescriptionTo'].value )
        this.prescriptionForm.controls['datePrescriptionTo'].updateValueAndValidity()
        this.prescriptionForm.controls['datePrescriptionFrom'].setValue( this.prescriptionForm.controls['datePrescriptionFrom'].value )
        this.prescriptionForm.controls['datePrescriptionFrom'].updateValueAndValidity()
      }

      if (this.prescriptionForm.controls['medicament'].value) {
        this.prescriptionCriteria.medicamentIn = this.prescriptionForm.controls['medicament'].value.map(a=>a.id);
      }
      if(this.dossierPatientService.dossierPatient)
      this.prescriptionCriteria.dossierPatientId=this.dossierPatientService.dossierPatient.id
    }


  }

  resetCheckBox=()=>{
      // if(!this.prescriptionForm.controls['specialite'].value) {
      //   let list = [...this.parametresList ]
      //   list=this.convertToFormaCheckbox( list,'id','libelle')
      //   this.prescriptionForm.controls['specialite'].setValue( list )
      // }
  }

  loadMedicamentList(value?) {
    const medicamentCriteria = new MedicamentCriteria();
    medicamentCriteria.actif = 'true';
    medicamentCriteria.libelleLike = (value) ? value : '';
    medicamentCriteria.maxResults = 20;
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
}
