import { Component } from '@angular/core';
import { BaseComponent } from '@components/base-component';
import { DossierPatientService } from '@core/services/dossier-patient/dossier-patient.service';

@Component({
  selector: 'app-cart-dossier-patient',
  templateUrl: './cart-dossier-patient.component.html',
  styleUrls: ['./cart-dossier-patient.component.scss']
})
export class CartDossierPatientComponent extends BaseComponent {


  get dossierPatient(){
    return this.dossierPatientService.currentDossierPatient
  }
  get dossierPatientNext(){
    return this.dossierPatientService.nextDossierPatient
  }
  get dossierPatientPrv(){
    return this.dossierPatientService.currentDossierPatient
  }
  public poids : number;
  public taille : number;
  public imc : number;
  lenghthlistSelectedAllergie :unknown[]=[];
  listSelectedAllergie: any[] = [{isCheck:true,valueDescription:"allergie",label:'allergie 1 '}];

  constructor(private dossierPatientService:DossierPatientService) {
    super();
  }

  isLoadingTwo = false;
  loadTwo(): void {
    this.isLoadingTwo = true;
    setTimeout(() => {
      this.isLoadingTwo = false;
    }, 5000);
  }
  patientEntrent(dossierPatient){
    this.dossierPatientService.dossierPatient = dossierPatient;
    this.router.navigate(['/dashboard/patient/dossier_patient/'+dossierPatient.id+'/daignostic']);
  }

}
