import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SharedModule } from '@core/shared.module';
import { ActeRdvAddComponent } from './acte-rdv-add/acte-rdv-add.component';
import { ActeRdvEditComponent } from './acte-rdv-edit/acte-rdv-edit.component';
import { ActeRdvListComponent } from './acte-rdv-list/acte-rdv-list.component';
import { FieldSearchingActeRdvListComponent } from './acte-rdv-list/field_searching/field_searching.component';
import { ActeRdvViewComponent } from './acte-rdv-view/acte-rdv-view.component';
import { Message_ActeRdv_Service } from './shared/message_acte-rdv_service.service';
import { TranslatePipe } from './translate/translate.pipe';
import { TranslateService } from './translate/translate.service';

const Routes = [
  { path: 'add', component: ActeRdvAddComponent },
  { path: 'edit/:id', component: ActeRdvEditComponent },
  { path: 'list', component: ActeRdvListComponent },
  { path: 'view/:id', component: ActeRdvViewComponent }
]
@NgModule({
  declarations: [
    ActeRdvAddComponent,
    ActeRdvEditComponent,
    ActeRdvViewComponent,
    ActeRdvListComponent,
    FieldSearchingActeRdvListComponent,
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
    Message_ActeRdv_Service
  ],
})
export class ActeRdvModule {

 }
