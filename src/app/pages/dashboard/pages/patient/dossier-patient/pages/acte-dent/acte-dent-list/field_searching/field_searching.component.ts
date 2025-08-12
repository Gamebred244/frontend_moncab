import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { ActeCriteria, ActeDentCriteria } from '@core/models';
import { DossierPatientService } from '@core/services';
import { ActeService } from '@core/services/acte/acte.service';
import * as moment from 'moment';

@Component({
  selector: 'app-field-searching',
  templateUrl: './field_searching.component.html'
})
export class FieldSearchingActeDentListComponent extends BaseComponent implements OnInit {

  @ViewChild('form_search') form_search //do not remove important !

  @ViewChild('dateActe') dateActe;
  @ViewChild('actes') actes;

  @Output() search: EventEmitter<any> = new EventEmitter();
  // eslint-disable-next-line @angular-eslint/no-output-native
  @Output() reset: EventEmitter<any> = new EventEmitter();


  public acteDentForm: FormGroup;
  public acteDentCriteria: ActeDentCriteria;


  public showMoreForm=false;
  listNameCheckBoxGroup: string[] =[];
  listNameDateRange: string[] = [];
  actesList: any[];
  isActeLoading: boolean;
  collapsedInfo=false;
  constructor(private fb: FormBuilder , private acteService: ActeService,private dossierPatientService:DossierPatientService) {
    super();
    this.createForm();

   }

  ngOnInit() {
    this.initData()
  }
  initData() {
    //this.getSexe()
    this.actesList=[];
    this.loadActeList()
  }

  createForm() {
    this.listNameDateRange= ['dateActe']
    this.acteDentForm = this.fb.group({
      dateActe: [null, null],
      dateActeFrom: [null],
      dateActeTo: [null],
      actes: [null],
    });

  }
  formToCriteria(acteDentForm: any) {
    this.acteDentCriteria = new ActeDentCriteria();
    if (acteDentForm) {
      Object.assign(this.acteDentCriteria, acteDentForm);
      // delete this.acteDentCriteria.dateActeFrom, delete this.acteDentCriteria.dateActeTo
      delete this.acteDentCriteria.dateActeFrom, delete this.acteDentCriteria.dateActeTo

      const arrayDate=[];
      if(!this.acteDentCriteria.dateActeFrom){
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const dateActeFrom: any = (this.acteDentForm.controls['dateActeFrom'].value && this.acteDentForm.controls['dateActeFrom'].value) ? this.acteDentForm.controls['dateActeFrom'].value : null;
        if (dateActeFrom && typeof dateActeFrom !== 'string') {
          this.acteDentCriteria.dateActeFrom = moment(dateActeFrom).format('MM-DD-YYYY')//.concat(' 00:00');
          arrayDate.push(dateActeFrom)
        }else if(dateActeFrom){
          arrayDate.push(dateActeFrom)
        }

      }
      if(!this.acteDentCriteria.dateActeTo){
        const dateActeTo: unknown = (this.acteDentForm.controls['dateActeTo'].value && this.acteDentForm.controls['dateActeTo'].value) ? this.acteDentForm.controls['dateActeTo'].value : null;
        if (dateActeTo && typeof dateActeTo !== 'string') {
          this.acteDentCriteria.dateActeTo = moment(dateActeTo).format('MM-DD-YYYY');
          arrayDate.push(dateActeTo)
          if(arrayDate.length>0 && arrayDate.length<=1)
          arrayDate.push(arrayDate[0])
        }if(dateActeTo){
          arrayDate.push(dateActeTo)
        }else{
          if(arrayDate.length>0)
           arrayDate.push(arrayDate[0])
        }
      }

      if(arrayDate.length>0){
        this.acteDentForm.controls['dateActe'].setValue(arrayDate)
        this.acteDentForm.controls['dateActeTo'].setValue(this.acteDentForm.controls['dateActeTo'].value )
        this.acteDentForm.controls['dateActeTo'].updateValueAndValidity()
        this.acteDentForm.controls['dateActeFrom'].setValue( this.acteDentForm.controls['dateActeFrom'].value )
        this.acteDentForm.controls['dateActeFrom'].updateValueAndValidity()
      }else{
        this.acteDentForm.controls['dateActe'].setValue(null)
        this.acteDentForm.controls['dateActeTo'].setValue(this.acteDentForm.controls['dateActeTo'].value )
        this.acteDentForm.controls['dateActeTo'].updateValueAndValidity()
        this.acteDentForm.controls['dateActeFrom'].setValue( this.acteDentForm.controls['dateActeFrom'].value )
        this.acteDentForm.controls['dateActeFrom'].updateValueAndValidity()
      }

      if (this.acteDentForm.controls['actes'].value) {
        this.acteDentCriteria.acteIn = this.acteDentForm.controls['actes'].value.map(a=>a.id);
      }
      if(this.dossierPatientService.dossierPatient)
      this.acteDentCriteria.dossierPatientId=this.dossierPatientService.dossierPatient.id
    }


  }

  resetCheckBox=()=>{
      // if(!this.acteDentForm.controls['specialite'].value) {
      //   let list = [...this.parametresList ]
      //   list=this.convertToFormaCheckbox( list,'id','libelle')
      //   this.acteDentForm.controls['specialite'].setValue( list )
      // }
  }

  loadActeList(value?) {
    const acteCriteria = new ActeCriteria();
    acteCriteria.actif = 'true';
    acteCriteria.filterGlobal = (value) ? value : '';
    acteCriteria.maxResults = 20;
    this.isActeLoading = true;

    this.acteService.findActesByCriteria(acteCriteria).subscribe(actesList => {
        this.populateList(this.actesList, actesList);
        // this.actesList = actesList;
        // if (this.acteDentForm.controls['actes'].hasError('required') &&
        //     this.actesList && this.actesList.length === 1) {
        //     this.acteDentForm.controls['actes'].setValue(this.actesList[0]);
        // }
        const itemsdiv = (<any>document.getElementsByClassName('ant-select-dropdown-menu'))
        if (itemsdiv[0])
            itemsdiv[0].scrollTo(0, 0);
    }, error => {
        if (error) { this.handleError(error) }
    },
        () => this.isActeLoading = false
    );

}
}
