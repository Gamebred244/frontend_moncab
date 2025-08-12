import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DentelModule } from '@components/dentel/dentel.module';
import { SharedModule } from '@core/shared.module';
import { EncaissementModule } from './encaissement/encaissement.module';
import { FactureAddComponent } from './facture-add/facture-add.component';
import { FactureEditComponent } from './facture-edit/facture-edit.component';
import { FactureListComponent } from './facture-list/facture-list.component';
import { FieldSearchingFactureListComponent } from './facture-list/field_searching/field_searching.component';
import { FactureViewComponent } from './facture-view/facture-view.component';
import { Message_Facture_Service } from './shared/message_facture_service.service';
import { TranslatePipe } from './translate/translate.pipe';
import { TranslateService } from './translate/translate.service';

const Routes = [
  { path: 'add', component: FactureAddComponent },
  { path: 'edit/:id', component: FactureEditComponent },
  { path: 'list', component: FactureListComponent },
  { path: 'view/:id', component: FactureViewComponent }
]
@NgModule({
  declarations: [
    FactureAddComponent,
    FactureEditComponent,
    FactureViewComponent,
    FactureListComponent,
    FieldSearchingFactureListComponent,
    TranslatePipe
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(Routes),
    SharedModule,
    FormsModule,
    DentelModule,
    EncaissementModule
  ],
  exports: [RouterModule],
  providers: [
    TranslateService,
    Message_Facture_Service
  ],
})
export class FactureModule {

 }
