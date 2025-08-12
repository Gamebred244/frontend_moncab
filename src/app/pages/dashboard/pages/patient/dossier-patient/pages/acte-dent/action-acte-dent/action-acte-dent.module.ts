import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DentelModule } from '@components/dentel/dentel.module';
import { SharedModule } from '@core/shared.module';
import { ActionActeDentAddComponent } from './action-acte-dent-add/action-acte-dent-add.component';
import { ActionActeDentEditComponent } from './action-acte-dent-edit/action-acte-dent-edit.component';
import { ActionActeDentListComponent } from './action-acte-dent-list/action-acte-dent-list.component';
import { FieldSearchingActionActeDentListComponent } from './action-acte-dent-list/field_searching/field_searching.component';
import { ActionActeDentViewComponent } from './action-acte-dent-view/action-acte-dent-view.component';
import { Message_ActionActeDent_Service } from './shared/message_action_acte_dent_service.service';
import { TranslatePipe } from './translate/translate.pipe';
import { TranslateService } from './translate/translate.service';

const Routes = [
  //{ path: 'add', component: ActionActeDentAddComponent },
  //{ path: 'edit/:id', component: ActionActeDentEditComponent },
  //{ path: 'list', component: ActionActeDentListComponent },
  //{ path: 'view/:id', component: ActionActeDentViewComponent }
]
@NgModule({
  declarations: [
    ActionActeDentAddComponent,
    ActionActeDentEditComponent,
    ActionActeDentViewComponent,
    ActionActeDentListComponent,
    FieldSearchingActionActeDentListComponent,
    TranslatePipe
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(Routes),
    SharedModule,
    FormsModule,
    DentelModule
  ],
  exports: [RouterModule,ActionActeDentAddComponent,ActionActeDentListComponent],
  providers: [
    TranslateService,
    Message_ActionActeDent_Service
  ],
})
export class ActionActeDentModule {

 }
