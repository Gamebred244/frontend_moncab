import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ROUTER_UTILS } from '@core/utils/router.utils';
import { DashboardPage } from './dashboard.page';
import { SalleAttenteModule } from './pages/salle-attente/salle-attente.module';
const routes: Routes = [
  {
    path: '',
    component: DashboardPage,
    data: {
      title: 'Dashboard',
      robots: 'noindex, nofollow',
    },
  },
  {
    path: ROUTER_UTILS.config.dashboard.patient,
    loadChildren: async () =>
    (await import('./pages/patient/dossier-patient.module')).DossierPatientMainModule,
  },
  {
    path: ROUTER_UTILS.config.dashboard.rdv,
    loadChildren: async () =>
      (await import('./pages/rdv/rdv.module')).RdvModule,
  },
  {
    path: ROUTER_UTILS.config.dashboard.acteRdv,
    loadChildren: async () =>
    (await import('./pages/acte-rdv/acte-rdv.module')).ActeRdvModule,
  },
  {
    path: ROUTER_UTILS.config.dashboard.organisme,
    loadChildren: async () =>
    (await import('./pages/organisme/organisme.module')).OrganismeModule,
  },
  {
    path: ROUTER_UTILS.config.dashboard.medicament,
    loadChildren: async () =>
    (await import('./pages/medicament/medicament.module')).MedicamentModule,
  }
];
@NgModule({
  declarations: [
    DashboardPage,

  ],
  imports: [
    CommonModule,
    SalleAttenteModule,
    RouterModule.forChild(routes),
  ],
})
export class DashboardModule {}
