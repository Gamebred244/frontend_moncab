import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DentelModule } from '@components/dentel/dentel.module';
import { SharedModule } from '@core/shared.module';
import { ActeDentAddComponent } from './acte-dent-add/acte-dent-add.component';
import { ActeDentEditComponent } from './acte-dent-edit/acte-dent-edit.component';
import { ActeDentListComponent } from './acte-dent-list/acte-dent-list.component';
import { FieldSearchingActeDentListComponent } from './acte-dent-list/field_searching/field_searching.component';
import { ActeDentViewComponent } from './acte-dent-view/acte-dent-view.component';
import { ActionActeDentModule } from './action-acte-dent/action-acte-dent.module';
import { EncaissementModule } from './encaissement/encaissement.module';
import { Message_ActeDent_Service } from './shared/message_acte-dent_service.service';
import { TranslatePipe } from './translate/translate.pipe';
import { TranslateService } from './translate/translate.service';

const Routes = [
  { path: 'add', component: ActeDentAddComponent },
  { path: 'edit/:id', component: ActeDentEditComponent },
  { path: 'list', component: ActeDentListComponent },
  { path: 'view/:id', component: ActeDentViewComponent }
]
@NgModule({
  declarations: [
    ActeDentAddComponent,
    ActeDentEditComponent,
    ActeDentViewComponent,
    ActeDentListComponent,
    FieldSearchingActeDentListComponent,
    TranslatePipe
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(Routes),
    SharedModule,
    FormsModule,
    DentelModule,
    EncaissementModule,
    ActionActeDentModule
  ],
  exports: [RouterModule],
  providers: [
    TranslateService,
    Message_ActeDent_Service
  ],
})
export class ActeDentModule {

 }
