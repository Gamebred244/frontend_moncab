import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { ActionActeDentCriteria, MedicamentCriteria } from '@core/models';
import { DossierPatientService } from '@core/services';
import { MedicamentService } from '@core/services/medicament/medicament.service';

@Component({
  selector: 'app-field-searching',
  templateUrl: './field_searching.component.html'
})
export class FieldSearchingActionActeDentListComponent extends BaseComponent implements OnInit {

  @ViewChild('form_search') form_search //do not remove important !

  @ViewChild('dateActionActeDent') dateActionActeDent;
  @ViewChild('medicament') medicament;

  @Output() search: EventEmitter<any> = new EventEmitter();
  // eslint-disable-next-line @angular-eslint/no-output-native
  @Output() reset: EventEmitter<any> = new EventEmitter();


  public actionActeDentForm: FormGroup;
  public actionActeDentCriteria: ActionActeDentCriteria;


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
    this.listNameDateRange= ['dateActionActeDent']
    this.actionActeDentForm = this.fb.group({
      dateActionActeDent: [null, null],
      dateActionActeDentFrom: [null],
      dateActionActeDentTo: [null],
      medicament: [null],
    });

  }
  formToCriteria(actionActeDentForm: any) {
    this.actionActeDentCriteria = new ActionActeDentCriteria();
    if (actionActeDentForm) {
      Object.assign(this.actionActeDentCriteria, actionActeDentForm);
      // delete this.actionActeDentCriteria.dateActionActeDentFrom, delete this.actionActeDentCriteria.dateActionActeDentTo

      const arrayDate=[];


      if(arrayDate.length>0){
        this.actionActeDentForm.controls['dateActionActeDent'].setValue(arrayDate)
        this.actionActeDentForm.controls['dateActionActeDentTo'].setValue(this.actionActeDentForm.controls['dateActionActeDentTo'].value )
        this.actionActeDentForm.controls['dateActionActeDentTo'].updateValueAndValidity()
        this.actionActeDentForm.controls['dateActionActeDentFrom'].setValue( this.actionActeDentForm.controls['dateActionActeDentFrom'].value )
        this.actionActeDentForm.controls['dateActionActeDentFrom'].updateValueAndValidity()
      }else{
        this.actionActeDentForm.controls['dateActionActeDent'].setValue(null)
        this.actionActeDentForm.controls['dateActionActeDentTo'].setValue(this.actionActeDentForm.controls['dateActionActeDentTo'].value )
        this.actionActeDentForm.controls['dateActionActeDentTo'].updateValueAndValidity()
        this.actionActeDentForm.controls['dateActionActeDentFrom'].setValue( this.actionActeDentForm.controls['dateActionActeDentFrom'].value )
        this.actionActeDentForm.controls['dateActionActeDentFrom'].updateValueAndValidity()
      }

    }


  }

  resetCheckBox=()=>{
      // if(!this.actionActeDentForm.controls['specialite'].value) {
      //   let list = [...this.parametresList ]
      //   list=this.convertToFormaCheckbox( list,'id','libelle')
      //   this.actionActeDentForm.controls['specialite'].setValue( list )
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
        // if (this.actionActeDentForm.controls['medicament'].hasError('required') &&
        //     this.medicamentList && this.medicamentList.length === 1) {
        //     this.actionActeDentForm.controls['medicament'].setValue(this.medicamentList[0]);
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
