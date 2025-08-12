import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DentelModule } from '@components/dentel/dentel.module';
import { SharedModule } from '@core/shared.module';
import { DevisAddComponent } from './devis-add/devis-add.component';
import { DevisEditComponent } from './devis-edit/devis-edit.component';
import { DevisListComponent } from './devis-list/devis-list.component';
import { FieldSearchingDevisListComponent } from './devis-list/field_searching/field_searching.component';
import { DevisViewComponent } from './devis-view/devis-view.component';
import { LigneDevisModule } from './ligne-devis/ligne-devis.module';
import { Message_Devis_Service } from './shared/message_devis_service.service';
import { TranslatePipe } from './translate/translate.pipe';
import { TranslateService } from './translate/translate.service';

const Routes = [
  { path: 'add', component: DevisAddComponent },
  { path: 'edit/:id', component: DevisEditComponent },
  { path: 'list', component: DevisListComponent },
  { path: 'view/:id', component: DevisViewComponent }
]
@NgModule({
  declarations: [
    DevisAddComponent,
    DevisEditComponent,
    DevisViewComponent,
    DevisListComponent,
    FieldSearchingDevisListComponent,
    TranslatePipe
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(Routes),
    SharedModule,
    FormsModule,
    DentelModule,
    LigneDevisModule
  ],
  exports: [RouterModule],
  providers: [
    TranslateService,
    Message_Devis_Service
  ],
})
export class DevisModule {

 }
