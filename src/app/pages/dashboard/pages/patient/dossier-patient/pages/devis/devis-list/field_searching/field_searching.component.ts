import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { ActeCriteria, DevisCriteria } from '@core/models';
import { DossierPatientService } from '@core/services';
import { ActeService } from '@core/services/acte/acte.service';
import * as moment from 'moment';

@Component({
  selector: 'app-field-searching',
  templateUrl: './field_searching.component.html'
})
export class FieldSearchingDevisListComponent extends BaseComponent implements OnInit {

  @ViewChild('form_search') form_search //do not remove important !

  @ViewChild('dateDevis') dateDevis;
  @ViewChild('acte') acte;

  @Output() search: EventEmitter<any> = new EventEmitter();
  // eslint-disable-next-line @angular-eslint/no-output-native
  @Output() reset: EventEmitter<any> = new EventEmitter();


  public devisForm: FormGroup;
  public devisCriteria: DevisCriteria;


  public showMoreForm=false;
  listNameCheckBoxGroup: string[] =[];
  listNameDateRange: string[] = [];
  acteList: any[];
  collapsedInfo=false;
  isActeLoading: boolean;
  constructor(private fb: FormBuilder ,
    private dossierPatientService: DossierPatientService, private acteService: ActeService) {
    super();
    this.createForm();

   }

  ngOnInit() {
    this.initData()
  }
  initData() {
    //this.getSexe()
    this.acteList=[];
    this.loadActeList()
  }

  createForm() {
    this.listNameDateRange= ['dateDevis']
    this.devisForm = this.fb.group({
      dateDevis: [null, null],
      dateDevisFrom: [null],
      dateDevisTo: [null],
      acte: [null],
    });

  }
  formToCriteria(devisForm: any) {
    this.devisCriteria = new DevisCriteria();
    if (devisForm) {
      Object.assign(this.devisCriteria, devisForm);
      // delete this.devisCriteria.dateDevisFrom, delete this.devisCriteria.dateDevisTo
      delete this.devisCriteria.dateDevisFrom, delete this.devisCriteria.dateDevisTo

      const arrayDate=[];
      if(!this.devisCriteria.dateDevisFrom){
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const dateDevisFrom: any = (this.devisForm.controls['dateDevisFrom'].value && this.devisForm.controls['dateDevisFrom'].value) ? this.devisForm.controls['dateDevisFrom'].value : null;
        if (dateDevisFrom && typeof dateDevisFrom !== 'string') {
          this.devisCriteria.dateDevisFrom = moment(dateDevisFrom).format('MM-DD-YYYY')//.concat(' 00:00');
          arrayDate.push(dateDevisFrom)
        }else if(dateDevisFrom){
          arrayDate.push(dateDevisFrom)
        }

      }
      if(!this.devisCriteria.dateDevisTo){
        const dateDevisTo: unknown = (this.devisForm.controls['dateDevisTo'].value && this.devisForm.controls['dateDevisTo'].value) ? this.devisForm.controls['dateDevisTo'].value : null;
        if (dateDevisTo && typeof dateDevisTo !== 'string') {
          this.devisCriteria.dateDevisTo = moment(dateDevisTo).format('MM-DD-YYYY');
          arrayDate.push(dateDevisTo)
          if(arrayDate.length>0 && arrayDate.length<=1)
          arrayDate.push(arrayDate[0])
        }if(dateDevisTo){
          arrayDate.push(dateDevisTo)
        }else{
          if(arrayDate.length>0)
           arrayDate.push(arrayDate[0])
        }
      }

      if(arrayDate.length>0){
        this.devisForm.controls['dateDevis'].setValue(arrayDate)
        this.devisForm.controls['dateDevisTo'].setValue(this.devisForm.controls['dateDevisTo'].value )
        this.devisForm.controls['dateDevisTo'].updateValueAndValidity()
        this.devisForm.controls['dateDevisFrom'].setValue( this.devisForm.controls['dateDevisFrom'].value )
        this.devisForm.controls['dateDevisFrom'].updateValueAndValidity()
      }else{
        this.devisForm.controls['dateDevis'].setValue(null)
        this.devisForm.controls['dateDevisTo'].setValue(this.devisForm.controls['dateDevisTo'].value )
        this.devisForm.controls['dateDevisTo'].updateValueAndValidity()
        this.devisForm.controls['dateDevisFrom'].setValue( this.devisForm.controls['dateDevisFrom'].value )
        this.devisForm.controls['dateDevisFrom'].updateValueAndValidity()
      }

      if (this.devisForm.controls['acte'].value) {
        this.devisCriteria.acteIn = this.devisForm.controls['acte'].value.map(a=>a.id);
      }
      if(this.dossierPatientService.dossierPatient)
      this.devisCriteria.dossierPatientId=this.dossierPatientService.dossierPatient.id
    }


  }

  resetCheckBox=()=>{
      // if(!this.devisForm.controls['specialite'].value) {
      //   let list = [...this.parametresList ]
      //   list=this.convertToFormaCheckbox( list,'id','libelle')
      //   this.devisForm.controls['specialite'].setValue( list )
      // }
  }

  loadActeList(value?) {
    const acteCriteria = new ActeCriteria();
    acteCriteria.actif = 'true';
    acteCriteria.filterGlobal = (value) ? value : '';
    acteCriteria.maxResults = 20;
    this.isActeLoading = true;

    this.acteService.findActesByCriteria(acteCriteria).subscribe(acteList => {
        this.populateList(this.acteList, acteList);
        // this.acteList = acteList;
        // if (this.devisForm.controls['acte'].hasError('required') &&
        //     this.acteList && this.acteList.length === 1) {
        //     this.devisForm.controls['acte'].setValue(this.acteList[0]);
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
