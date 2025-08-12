import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { OrganismeCriteria } from '@core/models';
import { OrganismeService } from '@core/services';

@Component({
  selector: 'app-field-searching',
  templateUrl: './field_searching.component.html'
})
export class FieldSearchingOrganismeListComponent extends BaseComponent implements OnInit {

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



  public organismeForm: FormGroup;
  public organismeCriteria: OrganismeCriteria;


  public showMoreForm=false;
  listNameCheckBoxGroup: string[] =[];
  listNameDateRange: string[] = [];
  sexeList: any[];
  collapsedInfo=false;
  constructor(private fb: FormBuilder , private organismeService: OrganismeService) {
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
    this.organismeForm = this.fb.group({
      libelleLike: [''],
      codeLike:[''],
      telephoneLike: [''],
      sexe: [''],
      dateNaissance: [''],
      numPieceIdentiteLike:[''],
      cotationLike:['']
    });

  }
  formToCriteria(organismeForm: any) {
    this.organismeCriteria = new OrganismeCriteria();
    if (organismeForm) {
      Object.assign(this.organismeCriteria, organismeForm);
      // delete this.organismeCriteria.dateBetweenFrom, delete this.organismeCriteria.dateBetweenTo

      if (this.organismeForm.controls['libelleLike'].value) {
        this.organismeCriteria.libelleLike = this.organismeForm.controls['libelleLike'].value;
      }
      if (this.organismeForm.controls['codeLike'].value) {
        this.organismeCriteria.codeLike = this.organismeForm.controls['codeLike'].value;
      }

    }


  }

  resetCheckBox=()=>{
      // if(!this.organismeForm.controls['specialite'].value) {
      //   let list = [...this.parametresList ]
      //   list=this.convertToFormaCheckbox( list,'id','libelle')
      //   this.organismeForm.controls['specialite'].setValue( list )
      // }
  }


}
