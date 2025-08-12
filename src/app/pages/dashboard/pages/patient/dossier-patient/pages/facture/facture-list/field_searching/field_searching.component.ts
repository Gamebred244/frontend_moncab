import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { FactureCriteria, MedicamentCriteria } from '@core/models';
import { DossierPatientService, FactureService } from '@core/services';
import { MedicamentService } from '@core/services/medicament/medicament.service';
import * as moment from 'moment';

@Component({
  selector: 'app-field-searching',
  templateUrl: './field_searching.component.html'
})
export class FieldSearchingFactureListComponent extends BaseComponent implements OnInit {

  @ViewChild('form_search') form_search //do not remove important !

  @ViewChild('dateFacture') dateFacture;
  @ViewChild('medicament') medicament;

  @Output() search: EventEmitter<any> = new EventEmitter();
  // eslint-disable-next-line @angular-eslint/no-output-native
  @Output() reset: EventEmitter<any> = new EventEmitter();


  public factureForm: FormGroup;
  public factureCriteria: FactureCriteria;


  public showMoreForm=false;
  listNameCheckBoxGroup: string[] =[];
  listNameDateRange: string[] = [];
  medicamentList: any[];
  collapsedInfo=false;
  isMedicamentLoading: boolean;
  statutFactureList: any[];
  constructor(private fb: FormBuilder ,
    private dossierPatientService: DossierPatientService,private factureService: FactureService, private medicamentService: MedicamentService) {
    super();
    this.createForm();

   }

  ngOnInit() {
    this.initData()
  }
  initData() {
    this.getStatutFactureList()
    this.medicamentList=[];
    this.loadMedicamentList()
  }

  createForm() {
    this.listNameDateRange= ['dateFacture']
    this.factureForm = this.fb.group({
      dateFacture: [null, null],
      dateFactureFrom: [null],
      dateFactureTo: [null],
      statutFacture: [null],
      numero : [null]
    });

  }
  formToCriteria(factureForm: any) {
    this.factureCriteria = new FactureCriteria();
    if (factureForm) {
      Object.assign(this.factureCriteria, factureForm);
      // delete this.factureCriteria.dateFactureFrom, delete this.factureCriteria.dateFactureTo
      delete this.factureCriteria.dateFactureFrom, delete this.factureCriteria.dateFactureTo

      const arrayDate=[];
      if(!this.factureCriteria.dateFactureFrom){
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const dateFactureFrom: any = (this.factureForm.controls['dateFactureFrom'].value && this.factureForm.controls['dateFactureFrom'].value) ? this.factureForm.controls['dateFactureFrom'].value : null;
        if (dateFactureFrom && typeof dateFactureFrom !== 'string') {
          this.factureCriteria.dateFactureFrom = moment(dateFactureFrom).format('MM-DD-YYYY')//.concat(' 00:00');
          arrayDate.push(dateFactureFrom)
        }else if(dateFactureFrom){
          arrayDate.push(dateFactureFrom)
        }

      }
      if(!this.factureCriteria.dateFactureTo){
        const dateFactureTo: unknown = (this.factureForm.controls['dateFactureTo'].value && this.factureForm.controls['dateFactureTo'].value) ? this.factureForm.controls['dateFactureTo'].value : null;
        if (dateFactureTo && typeof dateFactureTo !== 'string') {
          this.factureCriteria.dateFactureTo = moment(dateFactureTo).format('MM-DD-YYYY');
          arrayDate.push(dateFactureTo)
          if(arrayDate.length>0 && arrayDate.length<=1)
          arrayDate.push(arrayDate[0])
        }if(dateFactureTo){
          arrayDate.push(dateFactureTo)
        }else{
          if(arrayDate.length>0)
           arrayDate.push(arrayDate[0])
        }
      }

      if(arrayDate.length>0){
        this.factureForm.controls['dateFacture'].setValue(arrayDate)
        this.factureForm.controls['dateFactureTo'].setValue(this.factureForm.controls['dateFactureTo'].value )
        this.factureForm.controls['dateFactureTo'].updateValueAndValidity()
        this.factureForm.controls['dateFactureFrom'].setValue( this.factureForm.controls['dateFactureFrom'].value )
        this.factureForm.controls['dateFactureFrom'].updateValueAndValidity()
      }else{
        this.factureForm.controls['dateFacture'].setValue(null)
        this.factureForm.controls['dateFactureTo'].setValue(this.factureForm.controls['dateFactureTo'].value )
        this.factureForm.controls['dateFactureTo'].updateValueAndValidity()
        this.factureForm.controls['dateFactureFrom'].setValue( this.factureForm.controls['dateFactureFrom'].value )
        this.factureForm.controls['dateFactureFrom'].updateValueAndValidity()
      }

      if (this.factureForm.controls['statutFacture'].value) {
        this.factureCriteria.statutFacture = this.factureForm.controls['statutFacture'].value;
      }

      if (this.factureForm.controls['numero'].value) {
        this.factureCriteria.numeroLike = this.factureForm.controls['numero'].value;
      }
      if(this.dossierPatientService.dossierPatient)
      this.factureCriteria.dossierPatientId=this.dossierPatientService.dossierPatient.id
    }


  }

  resetCheckBox=()=>{
      // if(!this.factureForm.controls['specialite'].value) {
      //   let list = [...this.parametresList ]
      //   list=this.convertToFormaCheckbox( list,'id','libelle')
      //   this.factureForm.controls['specialite'].setValue( list )
      // }
  }

  getStatutFactureList(){
    this.factureService.getStatutFactureList().subscribe(data=>{
      this.statutFactureList = data
    })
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
        // if (this.factureForm.controls['medicament'].hasError('required') &&
        //     this.medicamentList && this.medicamentList.length === 1) {
        //     this.factureForm.controls['medicament'].setValue(this.medicamentList[0]);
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
