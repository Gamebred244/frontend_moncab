import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SharedModule } from '@core/shared.module';
import { OrganismeAddComponent } from './organisme-add/organisme-add.component';
import { OrganismeEditComponent } from './organisme-edit/organisme-edit.component';
import { FieldSearchingOrganismeListComponent } from './organisme-list/field_searching/field_searching.component';
import { OrganismeListComponent } from './organisme-list/organisme-list.component';
import { OrganismeViewComponent } from './organisme-view/organisme-view.component';
import { Message_Organisme_Service } from './shared/message_organisme_service.service';
import { TranslatePipe } from './translate/translate.pipe';
import { TranslateService } from './translate/translate.service';

const Routes = [
  { path: 'add', component: OrganismeAddComponent },
  { path: 'edit/:id', component: OrganismeEditComponent },
  { path: 'list', component: OrganismeListComponent },
  { path: 'view/:id', component: OrganismeViewComponent }
]
@NgModule({
  declarations: [
    OrganismeAddComponent,
    OrganismeEditComponent,
    OrganismeViewComponent,
    OrganismeListComponent,
    FieldSearchingOrganismeListComponent,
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
    Message_Organisme_Service
  ],
})
export class OrganismeModule {

 }
