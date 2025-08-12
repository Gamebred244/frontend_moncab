import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { ActeRdvCriteria } from '@core/models';
import { ActeRdvService } from '@core/services';

@Component({
  selector: 'app-field-searching',
  templateUrl: './field_searching.component.html'
})
export class FieldSearchingActeRdvListComponent extends BaseComponent implements OnInit {

  @ViewChild('form_search') form_search //do not remove important !
  @Output() search: EventEmitter<any> = new EventEmitter();
  // eslint-disable-next-line @angular-eslint/no-output-native
  @Output() reset: EventEmitter<any> = new EventEmitter();

  @ViewChild('libelle') libelle
  @ViewChild('code') code
  @ViewChild('telephone') telephone
  @ViewChild('sexe') sexe
  @ViewChild('dateNaissance') dateNaissance
  @ViewChild('actif') actif
  @ViewChild('numPieceIdentite') numPieceIdentite
  @ViewChild('cotation') cotation
  @ViewChild('tarification') tarification



  public acteRdvForm: FormGroup;
  public acteRdvCriteria: ActeRdvCriteria;


  public showMoreForm=false;
  listNameCheckBoxGroup: string[] =[];
  listNameDateRange: string[] = [];
  sexeList: any[];
  collapsedInfo=false;
  constructor(private fb: FormBuilder , private acteRdvService: ActeRdvService) {
    super();
    this.createForm();

   }

  ngOnInit() {
    this.initData()
  }
  initData() {
    this.sexeList= []
    //this.getSexe()
  }
  getSexe(){
    this.acteRdvService.getSexeList().subscribe(data=>{
      this.sexeList = data
    })
  }
  createForm() {
    this.acteRdvForm = this.fb.group({
      libelleLike: [''],
      codeLike:[''],
      telephoneLike: [''],
      sexe: [''],
      dateNaissance: [''],
      numPieceIdentiteLike:[''],
      cotationLike:['']
    });

  }
  formToCriteria(acteRdvForm: any) {
    this.acteRdvCriteria = new ActeRdvCriteria();
    if (acteRdvForm) {
      Object.assign(this.acteRdvCriteria, acteRdvForm);
      // delete this.acteRdvCriteria.dateBetweenFrom, delete this.acteRdvCriteria.dateBetweenTo

      if (this.acteRdvForm.controls['libelleLike'].value) {
        this.acteRdvCriteria.libelleLike = this.acteRdvForm.controls['libelleLike'].value;
      }
      if (this.acteRdvForm.controls['codeLike'].value) {
        this.acteRdvCriteria.codeLike = this.acteRdvForm.controls['codeLike'].value;
      }
      if (this.acteRdvForm.controls['cotationLike'].value) {
        this.acteRdvCriteria.cotationLike = this.acteRdvForm.controls['cotationLike'].value;
      }

      if (this.acteRdvForm.controls['tarification'].value) {
        this.acteRdvCriteria.tarification = this.acteRdvForm.controls['tarification'].value;
      }

    }


  }

  resetCheckBox=()=>{
      // if(!this.acteRdvForm.controls['specialite'].value) {
      //   let list = [...this.parametresList ]
      //   list=this.convertToFormaCheckbox( list,'id','libelle')
      //   this.acteRdvForm.controls['specialite'].setValue( list )
      // }
  }


}
