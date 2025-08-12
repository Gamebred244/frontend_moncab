import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DentelModule } from '@components/dentel/dentel.module';
import { SharedModule } from '@core/shared.module';
import { PrescriptionAddComponent } from './prescription-add/prescription-add.component';
import { PrescriptionEditComponent } from './prescription-edit/prescription-edit.component';
import { FieldSearchingPrescriptionListComponent } from './prescription-list/field_searching/field_searching.component';
import { PrescriptionListComponent } from './prescription-list/prescription-list.component';
import { PrescriptionViewComponent } from './prescription-view/prescription-view.component';
import { Message_Prescription_Service } from './shared/message_prescription_service.service';
import { TranslatePipe } from './translate/translate.pipe';
import { TranslateService } from './translate/translate.service';

const Routes = [
  { path: 'add', component: PrescriptionAddComponent },
  { path: 'edit/:id', component: PrescriptionEditComponent },
  { path: 'list', component: PrescriptionListComponent },
  { path: 'view/:id', component: PrescriptionViewComponent }
]
@NgModule({
  declarations: [
    PrescriptionAddComponent,
    PrescriptionEditComponent,
    PrescriptionViewComponent,
    PrescriptionListComponent,
    FieldSearchingPrescriptionListComponent,
    TranslatePipe
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(Routes),
    SharedModule,
    FormsModule,
    DentelModule
  ],
  exports: [RouterModule],
  providers: [
    TranslateService,
    Message_Prescription_Service
  ],
})
export class PrescriptionModule {

 }
