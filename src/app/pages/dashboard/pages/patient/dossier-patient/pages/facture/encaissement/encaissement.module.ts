import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DentelModule } from '@components/dentel/dentel.module';
import { SharedModule } from '@core/shared.module';
import { EncaissementAddComponent } from './encaissement-add/encaissement-add.component';
import { EncaissementEditComponent } from './encaissement-edit/encaissement-edit.component';
import { EncaissementListComponent } from './encaissement-list/encaissement-list.component';
import { FieldSearchingEncaissementListComponent } from './encaissement-list/field_searching/field_searching.component';
// import { EncaissementEditComponent } from './encaissement-edit/encaissement-edit.component';
// import { EncaissementListComponent } from './encaissement-list/encaissement-list.component';
// import { FieldSearchingEncaissementListComponent } from './encaissement-list/field_searching/field_searching.component';
import { Message_Encaissement_Service } from './shared/message_encaissement_service.service';
import { TranslatePipe } from './translate/translate.pipe';
import { TranslateService } from './translate/translate.service';

const Routes = [
  //{ path: 'add', component: EncaissementAddComponent },
  // { path: 'edit/:id', component: EncaissementEditComponent },
  // { path: 'list', component: EncaissementListComponent },
  // { path: 'view/:id', component: EncaissementViewComponent }
]
@NgModule({
  declarations: [
    EncaissementAddComponent,
    EncaissementEditComponent,
    //EncaissementViewComponent,
    EncaissementListComponent,
    FieldSearchingEncaissementListComponent,
    TranslatePipe
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(Routes),
    SharedModule,
    FormsModule,
    DentelModule
  ],
  exports: [RouterModule,EncaissementAddComponent,EncaissementListComponent],
  providers: [
    TranslateService,
    Message_Encaissement_Service
  ],
})
export class EncaissementModule {

 }
