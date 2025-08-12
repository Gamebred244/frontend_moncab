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
    return this.dossierPatientService.dossierPatient
  }
  public poids : number;
  public taille : number;
  public imc : number;
  lenghthlistSelectedAllergie :unknown[]=[];
  listSelectedAllergie: any[] = [{isCheck:true,valueDescription:"allergie",label:'allergie 1 '}];

  constructor(private dossierPatientService:DossierPatientService) {
    super();
  }




}
