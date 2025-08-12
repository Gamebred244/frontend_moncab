import {
  Component,
  EventEmitter,
  OnInit,
  Output,
  ViewChild
} from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { ActeCriteria, DossierPatientCriteria, RdvCriteria } from '@core/models';
import { DossierPatientService, RdvService } from '@core/services';
import { ActeService } from '@core/services/acte/acte.service';
import * as moment from 'moment';

@Component({
  selector: 'app-field-searching',
  templateUrl: './field_searching.component.html',
})
export class FieldSearchingRdvListComponent
  extends BaseComponent
  implements OnInit
{
  @ViewChild('form_search') form_search; //do not remove important !
  @Output() search: EventEmitter<any> = new EventEmitter();
  // eslint-disable-next-line @angular-eslint/no-output-native
  @Output() reset: EventEmitter<any> = new EventEmitter();

  @ViewChild('commentaire') commentaire;
  @ViewChild('dossierPatient') dossierPatient;
  @ViewChild('actes') actes;
  @ViewChild('dateDebut') dateDebut;
  @ViewChild('actif') actif;

  public rdvForm: FormGroup;
  public rdvCriteria: RdvCriteria;

  public showMoreForm = false;
  listNameCheckBoxGroup: string[] = [];
  listNameDateRange: string[] = [];
  dossierPatientList: any[];
  isDossierPatientLoading: boolean;
  actesList: any[];
  isActeLoading: boolean;
  collapsedInfo = false;
  constructor(private fb: FormBuilder, private acteService: ActeService,private rdvService: RdvService,private dossierPatientService:DossierPatientService) {
    super();
    this.createForm();
  }

  ngOnInit() {
    this.initData();
  }
  initData() {
    this.dossierPatientList = [];
    this.loadDossierPatientList();
    this.actesList=[];
    this.loadActeList()
  }

  createForm() {
    this.rdvForm = this.fb.group({
      commentaireLike: [''],
      dateDebut: [],
      dateDebutFrom: [],
      dateDebutTo: [],
      actifLike: [true],
      dossierPatient: [null],
      actes: [null],
    });
  }
  formToCriteria(rdvForm: any) {
    this.rdvCriteria = new RdvCriteria();
    if (rdvForm) {
      Object.assign(this.rdvCriteria, rdvForm);
      // delete this.rdvCriteria.dateBetweenFrom, delete this.rdvCriteria.dateBetweenTo

      if (this.rdvForm.controls['commentaireLike'].value) {
        this.rdvCriteria.commentaireLike =
          this.rdvForm.controls['commentaireLike'].value;
      }
      if (this.rdvForm.controls['dossierPatient'].value) {
        this.rdvCriteria.dossierPatient = this.rdvForm.controls['dossierPatient'].value;
      }

     // delete this.rdvCriteria.dateDebutFrom, delete this.rdvCriteria.dateDebutTo
     delete this.rdvCriteria.dateDebutFrom, delete this.rdvCriteria.dateDebutTo

     const arrayDate=[];
     if(!this.rdvCriteria.dateDebutFrom){
       // eslint-disable-next-line @typescript-eslint/no-explicit-any
       const dateDebutFrom: any = (this.rdvForm.controls['dateDebutFrom'].value && this.rdvForm.controls['dateDebutFrom'].value) ? this.rdvForm.controls['dateDebutFrom'].value : null;
       if (dateDebutFrom && typeof dateDebutFrom !== 'string') {
         this.rdvCriteria.dateDebutFrom = moment(dateDebutFrom).format('MM-DD-YYYY')//.concat(' 00:00');
         arrayDate.push(dateDebutFrom)
       }else if(dateDebutFrom){
         arrayDate.push(dateDebutFrom)
       }

     }
     if(!this.rdvCriteria.dateDebutTo){
       const dateDebutTo: unknown = (this.rdvForm.controls['dateDebutTo'].value && this.rdvForm.controls['dateDebutTo'].value) ? this.rdvForm.controls['dateDebutTo'].value : null;
       if (dateDebutTo && typeof dateDebutTo !== 'string') {
         this.rdvCriteria.dateDebutTo = moment(dateDebutTo).format('MM-DD-YYYY');
         arrayDate.push(dateDebutTo)
         if(arrayDate.length>0 && arrayDate.length<=1)
         arrayDate.push(arrayDate[0])
       }if(dateDebutTo){
         arrayDate.push(dateDebutTo)
       }else{
         if(arrayDate.length>0)
          arrayDate.push(arrayDate[0])
       }
     }

     if(arrayDate.length>0){
       this.rdvForm.controls['dateDebut'].setValue(arrayDate)
       this.rdvForm.controls['dateDebutTo'].setValue(this.rdvForm.controls['dateDebutTo'].value )
       this.rdvForm.controls['dateDebutTo'].updateValueAndValidity()
       this.rdvForm.controls['dateDebutFrom'].setValue( this.rdvForm.controls['dateDebutFrom'].value )
       this.rdvForm.controls['dateDebutFrom'].updateValueAndValidity()
     }else{
       this.rdvForm.controls['dateDebut'].setValue(null)
       this.rdvForm.controls['dateDebutTo'].setValue(this.rdvForm.controls['dateDebutTo'].value )
       this.rdvForm.controls['dateDebutTo'].updateValueAndValidity()
       this.rdvForm.controls['dateDebutFrom'].setValue( this.rdvForm.controls['dateDebutFrom'].value )
       this.rdvForm.controls['dateDebutFrom'].updateValueAndValidity()
     }
     if (this.rdvForm.controls['dossierPatient'].value) {
        this.rdvCriteria.dossierPatientId = this.rdvForm.controls['dossierPatient'].value.id;
      }
      if (this.rdvForm.controls['actes'].value) {
        this.rdvCriteria.acteIn = this.rdvForm.controls['actes'].value.map(a=>a.id);
      }
    }
  }
  loadDossierPatientList(value?) {
    const dossierPatientCriteria = new DossierPatientCriteria();
    dossierPatientCriteria.actif = 'true';
    dossierPatientCriteria.nomLike = (value) ? value : '';
    dossierPatientCriteria.maxResults = 20;
    this.isDossierPatientLoading = true;

    this.dossierPatientService.findDossierPatientsByCriteria(dossierPatientCriteria).subscribe(dossierPatientList => {
        this.populateList(this.dossierPatientList, dossierPatientList);
        // this.dossierPatientList = dossierPatientList;
        // if (this.dossierPatientDentForm.controls['dossierPatient'].hasError('required') &&
        //     this.dossierPatientList && this.dossierPatientList.length === 1) {
        //     this.dossierPatientDentForm.controls['dossierPatient'].setValue(this.dossierPatientList[0]);
        // }
        const itemsdiv = (<any>document.getElementsByClassName('ant-select-dropdown-menu'))
        if (itemsdiv[0])
            itemsdiv[0].scrollTo(0, 0);
    }, error => {
        if (error) { this.handleError(error) }
    },
        () => this.isDossierPatientLoading = false
    );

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
  resetCheckBox = () => {
    // if(!this.rdvForm.controls['specialite'].value) {
    //   let list = [...this.parametresList ]
    //   list=this.convertToFormaCheckbox( list,'id','libelle')
    //   this.rdvForm.controls['specialite'].setValue( list )
    // }
  };
}
