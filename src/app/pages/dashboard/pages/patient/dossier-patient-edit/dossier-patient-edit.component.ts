import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { DossierPatient } from '@core/models';
import { DossierPatientService } from '@core/services';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { Message_Dossier_Patient_Service } from '../shared/message_dossier_patient_service.service';

@Component({
  selector: 'app-dossier-patient-edit',
  templateUrl: './dossier-patient-edit.component.html',
  styleUrls: ['./dossier-patient-edit.component.scss']
})
export class DossierPatientEditComponent extends BaseComponent implements OnInit {


  private subscription: Subscription = new Subscription();
  dossierPatient: DossierPatient;
  patientsSelected: DossierPatient[];
  get _mode_ecran(){
    return  this.M_Dossier_Patient_S.modeEcran
  }
  sexeList: any[];
  radioList: { value: boolean; displayText: string; }[];
  organismeList: any[];
  upDownIcon:boolean;
 //start declaration list
 conventionList: any[];
 parametresList: any[];
 //end declaration list
 //start declaration form
 dossierPatientForm: FormGroup;
 createForm() {
   this.dossierPatientForm = this.fb.group({
    prenom: [''],
    nom:[''],
    telephone1: [''],
    sexe: [''],
    dateNaissance: [''],
    numPieceIdentite : [''],
    actif:[false],
    assurance : [false],
    organisme : [null]
   });
 }
 //end declaration form
  constructor(private fb: FormBuilder,
    private route: ActivatedRoute,
    private M_Dossier_Patient_S:Message_Dossier_Patient_Service,
    private dossierPatientService: DossierPatientService
    ) {
    super();
    this.createForm();
  }

  ngOnInit() {
    if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
      this.initData()
      this.loadDossierPatient();
    } else {
      this.showUnauthorizedError(true);
    }
  }

  init() {
  //  this.initData();
  }

  initData() {
    this.dossierPatient = new DossierPatient();
    this.dossierPatientsSelected=[]
    this.sexeList= []
    this.getSexe();
    this.loadOrganisme();

  }


  loadDossierPatient() {
    const id=(this.M_Dossier_Patient_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id']: this.M_Dossier_Patient_S.params.id
    const subscription = this.dossierPatientService.getDossierPatientById(id)
      .subscribe(dossierPatient => {
        this.init();
        this.dossierPatient = dossierPatient;
        this.patchValues();
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }
  getSexe(){
    this.dossierPatientService.getSexeList().subscribe(data=>{
      this.sexeList = data
    })
  }

  loadOrganisme(){

    let organismeCriteria = {
      "actif" : true,
      "orderByAsc" : ["libelle"]
    };

    this.dossierPatientService.getOrganismeList(organismeCriteria).subscribe(data=>{
      this.organismeList = data
    })
  }

  patchValues() {
    if (this.dossierPatient) {
      const data = this.dossierPatient
      if(this.dossierPatient.dateNaissance)
      this.dossierPatient.dateNaissance = this.toDate(this.dossierPatient.dateNaissance);
      this.dossierPatientForm.patchValue(this.dossierPatient);

    }

  }
  public override toDate(date){
    const parts = date.split('/');

    const dateFormat = new Date(parseInt(parts[2], 10),parseInt(parts[1], 10) - 1,parseInt(parts[0], 10));
    return dateFormat;
  }

  updateDossierPatient() {

    this.validateFormdossierPatient(this.dossierPatientForm);
    if (this.dossierPatientForm.valid) {
       if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.dossierPatient, this.dossierPatientForm.value);
        // this.dossierPatient.unites = this.uniteSelected;
        if (this.dossierPatientForm.controls["dateNaissance"].value instanceof Date) {
          const d: Date = this.dossierPatientForm.controls["dateNaissance"].value;
          if (d && typeof d != "string") {
            this.dossierPatient.dateNaissance = moment(d).format("DD/MM/YYYY");
          }
        }
        const subscription = this.dossierPatientService.updateDossierPatient(this.dossierPatient)
          .subscribe(success => {
            const id = success;
            this.showInfo('common.message.update.info');
            // this.router.navigate(['/referentiel/dossierPatient/view', this.dossierPatient.id]);
            if(this.M_Dossier_Patient_S.modeEcran==this.mode_ecran.ECRAN){
              this.router.navigate(['/referentiel/dossierPatient/view', this.dossierPatient.id]);
            }else{
              this.M_Dossier_Patient_S.edit_Dossier_Patient(success)
            }
          }, error => this.handleError(error));
        this.subscription.add(subscription);
       } else {
         this.showUnauthorizedError();
       }
    }
  }
  validateFormpatient(dossierPatientForm: FormGroup) {
    throw new Error('Method not implemented.');
  }

  validateFormdossierPatient(form) {
    this.detectInvalideFormControle(form);
  }
  /* start list multiple interaction */
  dossierPatientsSelected: Array<any> = [];
  putDossierPatientsList(dossierPatientsListSelected: Array<DossierPatient>) {
    this.patientsSelected = dossierPatientsListSelected;
  }

  updateDossierPatientsList(receivedData: any) {
    // const domaineId = this.dossierPatientsSelected[index].id;
    // this.dossierPatientsSelected.splice(receivedData.index, 1);
    this.dossierPatientsSelected = receivedData.list;
  //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  retour(){
    if(this.M_Dossier_Patient_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/dossierPatient/list"]);
    }else{
      this.M_Dossier_Patient_S.closeActionDossierPatient(true)
    }
  }
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
