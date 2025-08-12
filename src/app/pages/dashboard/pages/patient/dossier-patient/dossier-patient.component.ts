import { Component, OnInit } from '@angular/core';
import { BaseComponent } from '@components/base-component';
import { DossierPatientService } from '@core/services';


@Component({
  selector: 'app-dossier-patient-',
  templateUrl: './dossier-patient.component.html',
  styleUrls: ['./dossier-patient.component.scss']
})
export class DossierPatientComponent extends BaseComponent implements OnInit{
  dossier_patient_id:number;
  dossierPatient: any;
  constructor(  private dossierPatientService:DossierPatientService  ) {
    super()
  }
  ngOnInit(): void {
    const paramIds = this.getParams(this.router.routerState.snapshot.root)
    this.dossier_patient_id =(paramIds && paramIds['id']) ? paramIds['id'] : null;
    this.getDossierPatient();
  }
  getDossierPatient() {
    if(+this.dossier_patient_id>0)
    this.dossierPatientService.getDossierPatient(+this.dossier_patient_id).subscribe((data) => {
      this.dossierPatient= data;
      this.dossierPatientService.dossierPatient= this.dossierPatient;
    });
  }
}
