import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SharedModule } from '@core/shared.module';
import { MedicamentAddComponent } from './medicament-add/medicament-add.component';
import { MedicamentEditComponent } from './medicament-edit/medicament-edit.component';
import { FieldSearchingMedicamentListComponent } from './medicament-list/field_searching/field_searching.component';
import { MedicamentListComponent } from './medicament-list/medicament-list.component';
import { MedicamentViewComponent } from './medicament-view/medicament-view.component';
import { Message_Medicament_Service } from './shared/message_medicament_service.service';
import { TranslatePipe } from './translate/translate.pipe';
import { TranslateService } from './translate/translate.service';

const Routes = [
  { path: 'add', component: MedicamentAddComponent },
  { path: 'edit/:id', component: MedicamentEditComponent },
  { path: 'list', component: MedicamentListComponent },
  { path: 'view/:id', component: MedicamentViewComponent }
]
@NgModule({
  declarations: [
    MedicamentAddComponent,
    MedicamentEditComponent,
    MedicamentViewComponent,
    MedicamentListComponent,
    FieldSearchingMedicamentListComponent,
    TranslatePipe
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
    Message_Medicament_Service
  ],
})
export class MedicamentModule {

 }
