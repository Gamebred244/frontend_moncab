import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { Consultation, DossierPatient } from '@core/models';
import { ConsultationService, DossierPatientService } from '@core/services';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-diagnostic',
  templateUrl: './diagnostic.component.html',
  styleUrls: ['./diagnostic.component.sass']
})
export class DaignosticComponent extends BaseComponent implements OnInit {
  private consultation: Consultation;
  saveAndQuit: boolean;
  private subscription: Subscription = new Subscription();
    //start declaration form
    daignosticForm: FormGroup;
    createForm = () => {
      this.daignosticForm = this.fb.group({
        diabetes: [''],
        maladieDiabetique: [false],
        observation: [''],
        maladieHta: [false],
        maladieCardiaque: [false],
        autreMaladie: [false],
        maladie: [''],
        htaSousMedicament: [false],
        cardiaqueSousMedicament: [false]
      });
    };
  dossier_patient_id: number;
  dossierPatient: any;
    //end declaration form
  constructor(
    private fb: FormBuilder,
    private dossierPatientService: DossierPatientService,
    private consultationService: ConsultationService,
  ) {
    super();
    this.createForm();
    this.changeFormInvalide(this.daignosticForm);
  }
  ngOnInit(): void {
    // if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
      const paramIds = this.getParams(this.router.routerState.snapshot.root)
      this.dossier_patient_id =(paramIds && paramIds['id']) ? paramIds['id'] : null;
      this.init();
    // } else {
    //   this.showUnauthorizedError(true);
    // }
  }
  init() {
    this.initData();
    this.saveAndQuit = true;
  }
  initData() {
    this.getConsultation();
  }
  saveDaignostic(daignosticForm: any) {
    this.validateFormDaignostic(this.daignosticForm);
    if (this.daignosticForm.valid) {
        this.addBusy();
        if(!this.consultation.id){
          Object.assign(this.consultation, daignosticForm);
          this.consultation.dossierPatient = new DossierPatient(this.dossier_patient_id);
          const subscription = this.dossierPatientService.saveConsultation(this.consultation).subscribe(
            (success) => {
              this.showInfo('common.message.create.info');
            },
            (error) => this.handleError(error),
          );
          this.subscription.add(subscription);this.daignosticForm.controls[''].value
        }else{
          Object.assign(this.consultation, daignosticForm);
          this.consultation.dossierPatient = new DossierPatient(this.dossier_patient_id);
          const subscription = this.dossierPatientService.updateConsultation(this.consultation).subscribe(
            (success) => {
              this.showInfo('common.message.update.info');
            },
            (error) => this.handleError(error),
          );
          this.subscription.add(subscription);
        }
    }
  }

  validateFormDaignostic(form) {
    this.detectInvalideFormControle(form);
  }

  reset() {
    this.daignosticForm.reset({
      ordre: 1,
      actif: true,
    });
    this.resetValidateForm(this.daignosticForm);
    this.init();
  }

  getConsultation() {
    this.consultationService.getConsultationByDossierPatient(this.dossier_patient_id).subscribe((data) => {
      this.consultation = data ?  data : new Consultation();
      this.patchValues()
    });
  }
  patchValues() {
    if (this.consultation) {
      this.daignosticForm.patchValue(this.consultation);

    }

  }
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    // this.saveDaignostic(this.daignosticForm)
    this.subscription.unsubscribe();
  }
}
