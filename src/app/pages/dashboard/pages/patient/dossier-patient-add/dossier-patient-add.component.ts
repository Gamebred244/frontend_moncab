import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { DossierPatient } from '@core/models';
import { DossierPatientService } from '@core/services';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { Message_Dossier_Patient_Service } from '../shared/message_dossier_patient_service.service';


@Component({
  selector: 'app-dossier-patient-add',
  templateUrl: './dossier-patient-add.component.html',
  styleUrls: ['./dossier-patient-add.component.scss']
})
export class DossierPatientAddComponent extends BaseComponent implements OnInit {

  private subscription: Subscription = new Subscription();
  private dossierPatient: DossierPatient;
  saveAndQuit: boolean;

  get _mode_ecran(){
    return  this.M_Dossier_Patient_S.modeEcran
  }
  upDownIcon:boolean;
  //start declaration list
  radioList: { value: boolean; displayText: string; }[];
  conventionList: any[];
  sexeList: any[];
  organismeList: any[];



  //end declaration list
  //start declaration form
  dossierPatientForm: FormGroup;
  createForm= () => {
    this.dossierPatientForm = this.fb.group({
      prenom: ['',Validators.required],
      nom:['',Validators.required],
      telephone1: ['',Validators.pattern("[0-9]+")],
      sexe: ['',Validators.required],
      dateNaissance: [''],
      numPieceIdentite:[''],
      actif:[true],
      assurance : [false],
      organisme : [null]
    });

  }
  //end declaration form

  constructor(private fb: FormBuilder,
    private cdRef: ChangeDetectorRef,
    private M_Dossier_Patient_S:Message_Dossier_Patient_Service,
    private dossierDossierPatientService: DossierPatientService,
   ) {
    super();
    this.createForm();
    this.changeFormInvalide(this.dossierPatientForm);
  }

  ngOnInit() {
    if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
      this.init();
      this.getSexe();
      this.loadOrganisme();
    } else {
       this.showUnauthorizedError(true);
     }
  }

  init() {
    this.dossierPatient = new DossierPatient();
    this.initData();
    this.saveAndQuit = true;
  }

  getSexe(){
    this.dossierDossierPatientService.getSexeList().subscribe(data=>{
      this.sexeList = data
    })
  }

  loadOrganisme(){

    let organismeCriteria = {
      "actif" : true,
      "orderByAsc" : ["libelle"]
    };

    this.dossierDossierPatientService.getOrganismeList(organismeCriteria).subscribe(data=>{
      this.organismeList = data
    })
  }

  initData() {
    this.sexeList = [];
    this.dossierPatientsSelected=[];
    this.radioList = [
      { value: true, displayText: "Oui" },
      { value: false , displayText: "Non" }
    ];
  }


  saveDossierPatient(dossierPatientForm: any, saveAndQuit?: boolean) {
    console.log('test')
    this.validateFormDossierPatient(this.dossierPatientForm);
    if (this.dossierPatientForm.valid) {
      if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.dossierPatient, dossierPatientForm);
        if (this.dossierPatientForm.controls['dateNaissance'].value instanceof Date) {
          const d: Date = this.dossierPatientForm.controls['dateNaissance'].value;
          if (d && typeof d != 'string') {
            this.dossierPatient.dateNaissance = moment(d).format(this.nzDateConfig.dateBackEnd);
          }
        }
        const subscription = this.dossierDossierPatientService.saveDossierPatient(this.dossierPatient)
          .subscribe(success => {
            this.showInfo('common.message.create.info');
            if (saveAndQuit) {
              const id = success;
              if(this.M_Dossier_Patient_S.modeEcran==this.mode_ecran.ECRAN){
                this.router.navigate(['/referentiel/dossierPatient/view', id]);
              }else{
                this.M_Dossier_Patient_S.add_Dossier_Patient(success)
              }

            }
            this.reset();
          }, error => this.handleError(error));
        this.subscription.add(subscription);
       } else {
         this.showUnauthorizedError();
       }
    }
  }

  validateFormDossierPatient(form) {
    this.detectInvalideFormControle(form);
  }

  reset() {

    this.dossierPatientForm.reset({
      ordre: 1,
      actif: true
    });
    this.resetValidateForm(this.dossierPatientForm);
    this.init();
  }
  retour(){
    if(this.M_Dossier_Patient_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/dossierPatient/list"]);
    }else{
      this.M_Dossier_Patient_S.closeAction_Dossier_Patient(true)
    }

  }
  /* start list multiple interaction */
  dossierPatientsSelected: Array<any> = [];
  putDossierPatientsList(dossierPatientsListSelected: Array<DossierPatient>) {
    this.dossierPatientsSelected = dossierPatientsListSelected;
  }

  updateDossierPatientsList(receivedData: any) {
    // const domaineId = this.dossierPatientsSelected[index].id;
    // this.dossierPatientsSelected.splice(receivedData.index, 1);
    this.dossierPatientsSelected = receivedData.list;
  //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  onKeypressEvent(event) {
    return event.target.value.length < 10
  }
}
