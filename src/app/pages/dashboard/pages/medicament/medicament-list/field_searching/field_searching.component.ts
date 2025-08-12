import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { MedicamentCriteria } from '@core/models';
import { MedicamentService } from '@core/services';

@Component({
  selector: 'app-field-searching',
  templateUrl: './field_searching.component.html'
})
export class FieldSearchingMedicamentListComponent extends BaseComponent implements OnInit {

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



  public medicamentForm: FormGroup;
  public medicamentCriteria: MedicamentCriteria;


  public showMoreForm=false;
  listNameCheckBoxGroup: string[] =[];
  listNameDateRange: string[] = [];
  sexeList: any[];
  collapsedInfo=false;
  constructor(private fb: FormBuilder , private medicamentService: MedicamentService) {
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

  createForm() {
    this.medicamentForm = this.fb.group({
      libelleLike: [''],
      codeLike:[''],
      telephoneLike: [''],
      sexe: [''],
      dateNaissance: [''],
      numPieceIdentiteLike:[''],
      cotationLike:['']
    });

  }
  formToCriteria(medicamentForm: any) {
    this.medicamentCriteria = new MedicamentCriteria();
    if (medicamentForm) {
      Object.assign(this.medicamentCriteria, medicamentForm);
      // delete this.medicamentCriteria.dateBetweenFrom, delete this.medicamentCriteria.dateBetweenTo

      if (this.medicamentForm.controls['libelleLike'].value) {
        this.medicamentCriteria.libelleLike = this.medicamentForm.controls['libelleLike'].value;
      }
      if (this.medicamentForm.controls['codeLike'].value) {
        this.medicamentCriteria.codeLike = this.medicamentForm.controls['codeLike'].value;
      }

    }


  }

  resetCheckBox=()=>{
      // if(!this.medicamentForm.controls['specialite'].value) {
      //   let list = [...this.parametresList ]
      //   list=this.convertToFormaCheckbox( list,'id','libelle')
      //   this.medicamentForm.controls['specialite'].setValue( list )
      // }
  }


}
