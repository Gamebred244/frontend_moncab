import { DragDropModule } from '@angular/cdk/drag-drop';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '@core/shared.module';
import { CartDossierPatientComponent } from './cart-dossier-patient/cart-dossier-patient.component';
import { PatientAddComponent } from './patient-add/patient-add.component';
import { PatientTabouComponent } from './patient-tabou/patient-tabou.component';
import { SalleAttentePageComponent } from './salle-attente.component';
import { TranslatePipe } from './translate/translate.pipe';
import { TranslateService } from './translate/translate.service';

@NgModule({
  declarations: [
    SalleAttentePageComponent,
    PatientTabouComponent,
    CartDossierPatientComponent,
    PatientAddComponent,
    TranslatePipe
  ],
  imports: [
    SharedModule,
    FormsModule,
    DragDropModule
  ],
  exports: [SalleAttentePageComponent],
  providers: [
    TranslateService,
  ]
})
export class SalleAttenteModule {

 }
