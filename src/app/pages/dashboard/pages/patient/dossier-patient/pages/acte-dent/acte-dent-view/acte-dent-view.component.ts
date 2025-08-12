import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { ActeDent, ActionActeDent, Encaissement, EncaissementCriteria } from '@core/models';
import { ActeDentService, ActionActeDentService, EncaissementService } from '@core/services';
import { Subscription } from 'rxjs';
import { Message_ActionActeDent_Service } from '../action-acte-dent/shared/message_action_acte_dent_service.service';
import { Message_ActeDent_Service } from '../shared/message_acte-dent_service.service';

@Component({
  selector: 'app-acte-dent-view',
  templateUrl: './acte-dent-view.component.html',
  styleUrls: ['./acte-dent-view.component.scss']
})
export class ActeDentViewComponent extends BaseComponent implements OnInit, OnDestroy {


  private subscription: Subscription = new Subscription();
  acteDent: ActeDent;
  typeValeurGraphes: any =[];
  parametresList: any[];
  listOfEncaissement: Encaissement[];
  listOfActionActeDent: ActionActeDent[];
  selectedTab : number;

  get _mode_ecran(){
    return  this.M_ActeDent_S.modeEcran
  }
  upDownIcon:boolean;
  constructor(private route: ActivatedRoute,
    private M_ActeDent_S:Message_ActeDent_Service,
    private M_ActionActeDent_S:Message_ActionActeDent_Service,
    private acteDentService: ActeDentService,
    private encaissementService: EncaissementService,
    private actionActeDentService: ActionActeDentService) {
    super();
  }

  ngOnInit() {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_READ')) {
      this.init();
      this.loadActeDent();
     } else {
       this.showUnauthorizedError(true);
     }
  }

  init() {
    if(this.M_ActeDent_S.params && this.M_ActeDent_S.params.tabs)
      this.selectedTab = this.M_ActeDent_S.params.tabs
    else
    this.selectedTab = 0

    this.acteDent = new ActeDent();
    this.initData();
  }

  initData() {
    //this.loadEncaissementData()
  }

  loadActeDent() {

    const id=(this.M_ActeDent_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id'] : this.M_ActeDent_S.params.id
    const subscription = this.acteDentService.getActeDent(id)
      .subscribe(acteDent => {
        this.acteDent = acteDent;
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }

  editActeDent(item){
    if(this.M_ActeDent_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/acteDent/list",item.id]);
    }else{
      this.M_ActeDent_S.params=item;
      this.M_ActeDent_S.action_ecran=this.entity_action.EDIT
    }
  }
  // ajouterActionActeDent(item){

  //   if(this.M_ActeDent_S.modeEcran==this.mode_ecran.ECRAN){
  //     this.router.navigate(["/referentiel/actionActeDent/list",item.id]);
  //   }else{
  //     this.M_ActionActeDent_S.params=item;
  //     this.M_ActeDent_S.action_ecran=this.entity_action.ACTIONACTEDENT_ADD
  //   }
  // }

  // encaisser(item){

  //   if(this.M_ActeDent_S.modeEcran==this.mode_ecran.ECRAN){
  //     this.router.navigate(["/referentiel/acteDent/list",item.id]);
  //   }else{
  //     this.M_ActeDent_S.params=item;
  //     this.M_ActeDent_S.action_ecran=this.entity_action.ENCAISSEMENT_ADD
  //   }
  // }
  deleteActeDent(id) {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {

      const body = new ActeDent()
      body.id = id
      const modalParams = new ModalParams()

      this.nzConfimModalService.confirmation(modalParams); // Modal callback
      this.nzConfimModalService.responseConfirm.subscribe(data=>{
        if ( data == USER_CHOICE.YES){ // When the user presses yes
            const subscription = this.acteDentService.deleteActeDent([body])
              .subscribe(() => {
                  this.showInfo('common.message.delete.info');
                if(this.M_ActeDent_S.modeEcran==this.mode_ecran.ECRAN){
                  this.router.navigate(["/referentiel/acteDent/list"]);
                }else{
                  this.M_ActeDent_S.delActeDent(body)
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
    if(this.M_ActeDent_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/acteDent/list"]);
    }else{
      this.M_ActeDent_S.closeActionActeDent(true)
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

  loadEncaissementData() {
    const acteDentId=(this.M_ActeDent_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id'] : this.M_ActeDent_S.params.id

    const encaissementCriteria = new EncaissementCriteria();
    // encaissementCriteria.factureIsNull = true;
    encaissementCriteria.maxResults = 1000;
    encaissementCriteria.page = 0;
    encaissementCriteria.sortField = 'id';
    encaissementCriteria.sortOrder = 'desc';
    encaissementCriteria.acteDentId = acteDentId;
    encaissementCriteria.orderByDesc = ['dateEncaissement']
    const subscription = this.encaissementService.findEncaissementsByCriteria(encaissementCriteria)
      .subscribe({next:(list) => {

        if(list && list.length>0){
          this.listOfEncaissement = list;
        }
      }, error : (error)=> {this.showError(error.status, error.message)}});
    this.subscription.add(subscription);
  }
}
