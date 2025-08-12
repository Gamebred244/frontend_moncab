import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DentelModule } from '@components/dentel/dentel.module';
import { SharedModule } from '@core/shared.module';
import { LigneDevisAddComponent } from './ligne-devis-add/ligne-devis-add.component';
import { Message_LigneDevis_Service } from './shared/message_action_acte_dent_service.service';
import { TranslatePipe } from './translate/translate.pipe';
import { TranslateService } from './translate/translate.service';

const Routes = [
  //{ path: 'add', component: LigneDevisAddComponent },
  //{ path: 'edit/:id', component: LigneDevisEditComponent },
  //{ path: 'list', component: LigneDevisListComponent },
  //{ path: 'view/:id', component: LigneDevisViewComponent }
]
@NgModule({
  declarations: [
    LigneDevisAddComponent,
    TranslatePipe
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(Routes),
    SharedModule,
    FormsModule,
    DentelModule
  ],
  exports: [RouterModule,LigneDevisAddComponent],
  providers: [
    TranslateService,
    Message_LigneDevis_Service
  ],
})
export class LigneDevisModule {

 }
