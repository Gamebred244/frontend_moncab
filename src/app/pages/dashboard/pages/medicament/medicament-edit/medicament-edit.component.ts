import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { Medicament } from '@core/models';
import { MedicamentService } from '@core/services';
import { Subscription } from 'rxjs';
import { Message_Medicament_Service } from '../shared/message_medicament_service.service';

@Component({
  selector: 'app-medicament-edit',
  templateUrl: './medicament-edit.component.html',
  styleUrls: ['./medicament-edit.component.scss']
})
export class MedicamentEditComponent extends BaseComponent implements OnInit {


  private subscription: Subscription = new Subscription();
  medicament: Medicament;
  get _mode_ecran(){
    return  this.M_Medicament_S.modeEcran
  }
  sexeList: any[];
  upDownIcon:boolean;
 //start declaration list
 radioList: { name: string; displayText: string; }[];
 conventionList: any[];
 parametresList: any[];
 //end declaration list
 //start declaration form
 medicamentForm: FormGroup;
 createForm() {
   this.medicamentForm = this.fb.group({
    nomCommerciale: ['' , Validators.required],
    code:['' , Validators.required],
    telephone: [''],
    sexe: [''],
    dateNaissance: [''],
    numPieceIdentite : [''],
    actif:[false],
    tarification : [],
    cotation : ['']
   });
 }
 //end declaration form
  constructor(private fb: FormBuilder,
    private route: ActivatedRoute,
    private M_Medicament_S:Message_Medicament_Service,
    private medicamentService: MedicamentService
    ) {
    super();
    this.createForm();
  }

  ngOnInit() {
    if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
      this.initData()
      this.loadMedicament();
    } else {
      this.showUnauthorizedError(true);
    }
  }

  init() {
  //  this.initData();
  }

  initData() {
    this.medicament = new Medicament();
    this.medicamentsSelected=[]
  }


  loadMedicament() {
    const id=(this.M_Medicament_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id']: this.M_Medicament_S.params.id
    const subscription = this.medicamentService.getMedicamentById(id)
      .subscribe(medicament => {
        this.init();
        this.medicament = medicament;
        this.patchValues();
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }

  patchValues() {
    if (this.medicament) {
      this.medicamentForm.patchValue(this.medicament);
    }

  }
  public override toDate(date){
    const parts = date.split('/');

    const dateFormat = new Date(parseInt(parts[2], 10),parseInt(parts[1], 10) - 1,parseInt(parts[0], 10));
    return dateFormat;
  }

  updateMedicament() {

    this.validateFormmedicament(this.medicamentForm);
    if (this.medicamentForm.valid) {
       if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.medicament, this.medicamentForm.value);

        const subscription = this.medicamentService.updateMedicament(this.medicament)
          .subscribe(() => {
            this.showInfo('common.message.update.info');
            if(this.M_Medicament_S.modeEcran==this.mode_ecran.ECRAN){
              this.router.navigate(['/referentiel/medicament/view', this.medicament.id]);
            }else{
              this.M_Medicament_S.addMedicament(this.medicament)
            }
          }, error => this.handleError(error));
        this.subscription.add(subscription);
       } else {
         this.showUnauthorizedError();
       }
    }
  }

  validateFormmedicament(form) {
    this.detectInvalideFormControle(form);
  }
  /* start list multiple interaction */
  medicamentsSelected: Array<any> = [];
  putMedicamentsList(medicamentsListSelected: Array<Medicament>) {
    this.medicamentsSelected = medicamentsListSelected;
  }

  updateMedicamentsList(receivedData: any) {
    // const domaineId = this.medicamentsSelected[index].id;
    // this.medicamentsSelected.splice(receivedData.index, 1);
    this.medicamentsSelected = receivedData.list;
  //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  retour(){
    if(this.M_Medicament_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/medicament/list"]);
    }else{
      this.M_Medicament_S.closeActionMedicament(true)
    }
  }
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
