import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { Organisme } from '@core/models';
import { OrganismeService } from '@core/services';
import { Subscription } from 'rxjs';
import { Message_Organisme_Service } from '../shared/message_organisme_service.service';

@Component({
  selector: 'app-organisme-view',
  templateUrl: './organisme-view.component.html',
  styleUrls: ['./organisme-view.component.scss']
})
export class OrganismeViewComponent extends BaseComponent implements OnInit, OnDestroy {


  private subscription: Subscription = new Subscription();
  organisme: Organisme;
  typeValeurGraphes: any =[];
  parametresList: any[];
  get _mode_ecran(){
    return  this.M_Organisme_S.modeEcran
  }
  upDownIcon:boolean;
  constructor(private route: ActivatedRoute,
    private M_Organisme_S:Message_Organisme_Service,
    private organismeService: OrganismeService) {
    super();
  }

  ngOnInit() {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_READ')) {
      this.init();
      this.loadOrganisme();
     } else {
       this.showUnauthorizedError(true);
     }
  }

  init() {
    this.initData();
  }

  initData() {
    this.organisme = new Organisme();
  }

  loadOrganisme() {

    const id=(this.M_Organisme_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id'] : this.M_Organisme_S.params.id
    const subscription = this.organismeService.getOrganismeById(id)
      .subscribe(organisme => {
        this.organisme = organisme;
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }
  editOrganisme(item){
    if(this.M_Organisme_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/organisme/list",item.id]);
    }else{
      this.M_Organisme_S.params=item;
      this.M_Organisme_S.action_ecran=this.entity_action.EDIT
    }
  }
  deleteOrganisme(id) {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {

      const body = new Organisme()
      body.id = id
      const modalParams = new ModalParams()

      this.nzConfimModalService.confirmation(modalParams); // Modal callback
      this.nzConfimModalService.responseConfirm.subscribe(data=>{
        if ( data == USER_CHOICE.YES){ // When the user presses yes
            const subscription = this.organismeService.deleteOrganisme([body])
              .subscribe(() => {
                  this.showInfo('common.message.delete.info');
                if(this.M_Organisme_S.modeEcran==this.mode_ecran.ECRAN){
                  this.router.navigate(["/referentiel/organisme/list"]);
                }else{
                  this.M_Organisme_S.delOrganisme(body)
                }
              }, error => this.handleError(error));
            this.subscription.add(subscription);
          } else {
            this.nzConfimModalService.reset()
          }
        });

     } else {
     this.showUnauthorizedError();
     }
  }

  retour(){
    if(this.M_Organisme_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/organisme/list"]);
    }else{
      this.M_Organisme_S.closeActionOrganisme(true)
    }

  }
  transformToList(str) {
    if (str)
      return str.replace(/_/g, ',');
    else
      return str
  }
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
