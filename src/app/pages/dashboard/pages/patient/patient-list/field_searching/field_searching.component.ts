import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { DossierPatientCriteria } from '@core/models';
import { DossierPatientService } from '@core/services';
import * as moment from 'moment';

@Component({
  selector: 'app-field-searching',
  templateUrl: './field_searching.component.html'
})
export class FieldSearchingDossierPatientListComponent extends BaseComponent implements OnInit {

  @ViewChild('form_search') form_search //do not remove important !
  @Output() search: EventEmitter<any> = new EventEmitter();
  // eslint-disable-next-line @angular-eslint/no-output-native
  @Output() reset: EventEmitter<any> = new EventEmitter();

  @ViewChild('prenom') prenom
  @ViewChild('nom') nom
  @ViewChild('telephone') telephone
  @ViewChild('sexe') sexe
  @ViewChild('dateNaissance') dateNaissance
  @ViewChild('actif') actif
  @ViewChild('numPieceIdentite') numPieceIdentite
  @ViewChild('organisme') organisme

  public dossierPatientForm: FormGroup;
  public dossierPatientCriteria: DossierPatientCriteria;


  public showMoreForm=false;
  listNameCheckBoxGroup: string[] =[];
  listNameDateRange: string[] = [];
  sexeList: any[];
  organismeList: any[];

  collapsedInfo=false;
  constructor(private fb: FormBuilder , private dossierPatientService: DossierPatientService) {
    super();
    this.createForm();

   }

  ngOnInit() {
    this.initData()
  }
  initData() {
    this.sexeList= []
    this.organismeList = []
    this.getSexe()
    this.getOrganisme()
  }
  getSexe(){
    this.dossierPatientService.getSexeList().subscribe(data=>{
      this.sexeList = data
    })
  }

  getOrganisme() {
    let organismeCriteria = {
      "actif" : true,
      "orderByAsc" : ["libelle"]
    };

    this.dossierPatientService.getOrganismeList(organismeCriteria).subscribe(data=>{
      this.organismeList = data
    })
  }
  createForm() {
    this.dossierPatientForm = this.fb.group({
      prenomLike: [''],
      nomLike:[''],
      telephoneLike: [''],
      sexe: [''],
      dateNaissance: [''],
      numPieceIdentiteLike:[''],
      organisme: [null]

    });

  }
  formToCriteria(dossierPatientForm: any) {
    this.dossierPatientCriteria = new DossierPatientCriteria();
    if (dossierPatientForm) {
      Object.assign(this.dossierPatientCriteria, dossierPatientForm);
      // delete this.dossierPatientCriteria.dateBetweenFrom, delete this.dossierPatientCriteria.dateBetweenTo

       const arrayDate=[];

      if (this.dossierPatientForm.controls['prenomLike'].value) {
        this.dossierPatientCriteria.prenomLike = this.dossierPatientForm.controls['prenomLike'].value;
      }
      if (this.dossierPatientForm.controls['nomLike'].value) {
        this.dossierPatientCriteria.nomLike = this.dossierPatientForm.controls['nomLike'].value;
      }
      if (this.dossierPatientForm.controls['sexe'].value) {
        this.dossierPatientCriteria.sexe = this.dossierPatientForm.controls['sexe'].value;
      }
      if (this.dossierPatientForm.controls['numPieceIdentiteLike'].value) {
        this.dossierPatientCriteria.numPieceIdentiteLike = this.dossierPatientForm.controls['numPieceIdentiteLike'].value;
      }
      if (this.dossierPatientForm.controls['telephoneLike'].value) {
        this.dossierPatientCriteria.telephoneLike = this.dossierPatientForm.controls['telephoneLike'].value;
      }
      if (this.dossierPatientForm.controls['organisme'].value) {
        this.dossierPatientCriteria.organismeId = this.dossierPatientForm.controls['organisme'].value;
      }
      if(this.dossierPatientForm.controls['dateNaissance'].value){
        const date: any = (this.dossierPatientForm.controls['dateNaissance'].value && this.dossierPatientForm.controls['dateNaissance'].value) ? this.dossierPatientForm.controls['dateNaissance'].value : null;
        if (date && typeof date !== 'string') {
          this.dossierPatientCriteria.dateNaissance = moment(date).format('DD/MM/YYYY').concat(' 00:00');
          arrayDate.push(date)
        }else if(date){
          arrayDate.push(date)
        }

      }
    }


  }

  resetCheckBox=()=>{
      // if(!this.dossierPatientForm.controls['specialite'].value) {
      //   let list = [...this.parametresList ]
      //   list=this.convertToFormaCheckbox( list,'id','libelle')
      //   this.dossierPatientForm.controls['specialite'].setValue( list )
      // }
  }


}
