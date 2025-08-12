import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SharedModule } from '@core/shared.module';
import { ActeRdvAgendaComponent } from './acte-rdv-agenda/acte-rdv-agenda.component';
import { RdvAddComponent } from './rdv-add/rdv-add.component';
import { RdvEditComponent } from './rdv-edit/rdv-edit.component';
import { FieldSearchingRdvListComponent } from './rdv-list/field_searching/field_searching.component';
import { RdvListComponent } from './rdv-list/rdv-list.component';
import { RdvViewComponent } from './rdv-view/rdv-view.component';
import { Message_Rdv_Service } from './shared/message_rdv_service.service';
import { TranslatePipe } from './translate/translate.pipe';
import { TranslateService } from './translate/translate.service';

const Routes = [
  { path: 'add', component: RdvAddComponent },
  { path: 'edit/:id', component: RdvEditComponent },
  { path: 'list', component: RdvListComponent },
  { path: 'view/:id', component: RdvViewComponent }
]
@NgModule({
  declarations: [
    RdvAddComponent,
    RdvEditComponent,
    RdvViewComponent,
    RdvListComponent,
    ActeRdvAgendaComponent,
    FieldSearchingRdvListComponent,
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
    Message_Rdv_Service
  ],
})
export class RdvModule {

 }
