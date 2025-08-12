import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { EncaissementCriteria, MedicamentCriteria } from '@core/models';
import { DossierPatientService } from '@core/services';
import { MedicamentService } from '@core/services/medicament/medicament.service';

@Component({
  selector: 'app-field-searching',
  templateUrl: './field_searching.component.html'
})
export class FieldSearchingEncaissementListComponent extends BaseComponent implements OnInit {

  @ViewChild('form_search') form_search //do not remove important !

  @ViewChild('dateEncaissement') dateEncaissement;
  @ViewChild('medicament') medicament;

  @Output() search: EventEmitter<any> = new EventEmitter();
  // eslint-disable-next-line @angular-eslint/no-output-native
  @Output() reset: EventEmitter<any> = new EventEmitter();


  public encaissementForm: FormGroup;
  public encaissementCriteria: EncaissementCriteria;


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
    this.listNameDateRange= ['dateEncaissement']
    this.encaissementForm = this.fb.group({
      dateEncaissement: [null, null],
      dateEncaissementFrom: [null],
      dateEncaissementTo: [null],
      medicament: [null],
    });

  }
  formToCriteria(encaissementForm: any) {
    this.encaissementCriteria = new EncaissementCriteria();
    if (encaissementForm) {
      Object.assign(this.encaissementCriteria, encaissementForm);
      // delete this.encaissementCriteria.dateEncaissementFrom, delete this.encaissementCriteria.dateEncaissementTo

      const arrayDate=[];


      if(arrayDate.length>0){
        this.encaissementForm.controls['dateEncaissement'].setValue(arrayDate)
        this.encaissementForm.controls['dateEncaissementTo'].setValue(this.encaissementForm.controls['dateEncaissementTo'].value )
        this.encaissementForm.controls['dateEncaissementTo'].updateValueAndValidity()
        this.encaissementForm.controls['dateEncaissementFrom'].setValue( this.encaissementForm.controls['dateEncaissementFrom'].value )
        this.encaissementForm.controls['dateEncaissementFrom'].updateValueAndValidity()
      }else{
        this.encaissementForm.controls['dateEncaissement'].setValue(null)
        this.encaissementForm.controls['dateEncaissementTo'].setValue(this.encaissementForm.controls['dateEncaissementTo'].value )
        this.encaissementForm.controls['dateEncaissementTo'].updateValueAndValidity()
        this.encaissementForm.controls['dateEncaissementFrom'].setValue( this.encaissementForm.controls['dateEncaissementFrom'].value )
        this.encaissementForm.controls['dateEncaissementFrom'].updateValueAndValidity()
      }

    }


  }

  resetCheckBox=()=>{
      // if(!this.encaissementForm.controls['specialite'].value) {
      //   let list = [...this.parametresList ]
      //   list=this.convertToFormaCheckbox( list,'id','libelle')
      //   this.encaissementForm.controls['specialite'].setValue( list )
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
        // if (this.encaissementForm.controls['medicament'].hasError('required') &&
        //     this.medicamentList && this.medicamentList.length === 1) {
        //     this.encaissementForm.controls['medicament'].setValue(this.medicamentList[0]);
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
