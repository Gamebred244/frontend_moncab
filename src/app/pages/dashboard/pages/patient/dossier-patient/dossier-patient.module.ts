import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DentelModule } from '@components/dentel/dentel.module';
import { SharedModule } from '@core/shared.module';
import { ROUTER_UTILS } from '@core/utils/router.utils';
import { DossierPatientComponent } from './dossier-patient.component';
import { CartDossierPatientComponent } from './pages/cart-dossier-patient/cart-dossier-patient.component';
import { DaignosticComponent } from './pages/diagnostic/diagnostic.component';
import { TranslatePipe } from './translate/translate.pipe';
import { TranslateService } from './translate/translate.service';
const Routes = [
  {
    path: ":id",
    component: DossierPatientComponent,
    children: [
      {
        path: "",
        redirectTo: "/daignostic",
        pathMatch: "full",
      },
      {
        path: ROUTER_UTILS.config.dashboard.daignostic,
        component: DaignosticComponent
      },
      {
        path: ROUTER_UTILS.config.dashboard.acte_dent,
        loadChildren: async () =>
        (await import('./pages/acte-dent/acte-dent.module')).ActeDentModule
      },
      {
        path: ROUTER_UTILS.config.dashboard.prescription,
        loadChildren: async () =>
        (await import('./pages/prescription/prescription.module')).PrescriptionModule
      },
      {
        path: ROUTER_UTILS.config.dashboard.facture,
        loadChildren: async () =>
        (await import('./pages/facture/facture.module')).FactureModule
      },
      {
        path: ROUTER_UTILS.config.dashboard.devis,
        loadChildren: async () =>
        (await import('./pages/devis/devis.module')).DevisModule
      },
    ]
  }
]
@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(Routes),
    SharedModule,
    FormsModule,
    DentelModule
  ],
  declarations: [
    DossierPatientComponent,
    CartDossierPatientComponent,DaignosticComponent,
    TranslatePipe,
  ],
  exports: [RouterModule],
  providers: [
    TranslateService
  ],
})
export class DossierPatientModule { }
