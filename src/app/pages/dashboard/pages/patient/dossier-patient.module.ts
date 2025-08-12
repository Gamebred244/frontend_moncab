import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SharedModule } from '@core/shared.module';
import { ROUTER_UTILS } from '@core/utils/router.utils';
import { DossierPatientAddComponent } from './dossier-patient-add/dossier-patient-add.component';
import { DossierPatientEditComponent } from './dossier-patient-edit/dossier-patient-edit.component';
import { DossierPatientViewComponent } from './dossier-patient-view/dossier-patient-view.component';
import { DossierPatientListComponent } from './patient-list/dossier-patient-list.component';
import { FieldSearchingDossierPatientListComponent } from './patient-list/field_searching/field_searching.component';
import { Message_Dossier_Patient_Service } from './shared/message_dossier_patient_service.service';
import { TranslatePipe } from './translate/translate.pipe';
import { TranslateService } from './translate/translate.service';

const Routes = [
  {
    path: ROUTER_UTILS.config.dashboard.dossier_patient,
    loadChildren: async () =>
    (await import('./dossier-patient/dossier-patient.module')).DossierPatientModule
  },
  { path: 'add', component: DossierPatientAddComponent },
  { path: 'edit/:id', component: DossierPatientEditComponent },
  { path: 'list', component: DossierPatientListComponent },
  { path: 'view/:id', component: DossierPatientViewComponent }
]
@NgModule({
  declarations: [
    DossierPatientAddComponent,
    DossierPatientEditComponent,
    DossierPatientViewComponent,
    DossierPatientListComponent,
    TranslatePipe,
    FieldSearchingDossierPatientListComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(Routes),
    SharedModule,
    FormsModule,
  ],
  exports: [RouterModule],
  providers: [
    TranslateService,
    Message_Dossier_Patient_Service
  ],
})
export class DossierPatientMainModule {

 }
