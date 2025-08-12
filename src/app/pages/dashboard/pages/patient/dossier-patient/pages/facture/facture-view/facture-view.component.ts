import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { Encaissement, EncaissementCriteria, Facture } from '@core/models';
import { EncaissementService, FactureService } from '@core/services';
import { Subscription } from 'rxjs';
import { Message_Facture_Service } from '../shared/message_facture_service.service';

@Component({
  selector: 'app-facture-view',
  templateUrl: './facture-view.component.html',
  styleUrls: ['./facture-view.component.scss']
})
export class FactureViewComponent extends BaseComponent implements OnInit, OnDestroy {


  private subscription: Subscription = new Subscription();
  facture: Facture;
  typeValeurGraphes: any =[];
  parametresList: any[];
  listOfEncaissement: Encaissement[];
  selectedTab : number;

  get _mode_ecran(){
    return  this.M_Facture_S.modeEcran
  }
  upDownIcon:boolean;
  constructor(private route: ActivatedRoute,
    private M_Facture_S:Message_Facture_Service,
    private encaissementService: EncaissementService,
    private factureService: FactureService) {
    super();
  }

  ngOnInit() {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_READ')) {
      this.init();
      this.loadFacture();
     } else {
       this.showUnauthorizedError(true);
     }
  }

  init() {
    if(this.M_Facture_S.params && this.M_Facture_S.params.tabs) 
      this.selectedTab = this.M_Facture_S.params.tabs
    else
    this.selectedTab = 0
    this.initData();
  }

  initData() {
    this.facture = new Facture();
  }

  loadFacture() {

    const id=(this.M_Facture_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id'] : this.M_Facture_S.params.id
    const subscription = this.factureService.getFacture(id)
      .subscribe(facture => {
        this.facture = facture;
        this.loadEncaissementData()
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }
  editFacture(item){
    if(this.M_Facture_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/facture/list",item.id]);
    }else{
      this.M_Facture_S.params=item;
      this.M_Facture_S.action_ecran=this.entity_action.EDIT
    }
  }
  deleteFacture(id) {
     if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {

      const body = new Facture()
      body.id = id
      const modalParams = new ModalParams()

      this.nzConfimModalService.confirmation(modalParams); // Modal callback
      this.nzConfimModalService.responseConfirm.subscribe(data=>{
        if ( data == USER_CHOICE.YES){ // When the user presses yes
            const subscription = this.factureService.deleteFacture([body])
              .subscribe(() => {
                  this.showInfo('common.message.delete.info');
                if(this.M_Facture_S.modeEcran==this.mode_ecran.ECRAN){
                  this.router.navigate(["/referentiel/facture/list"]);
                }else{
                  this.M_Facture_S.delFacture(body)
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
  loadEncaissementData() {
    const encaissementCriteria = new EncaissementCriteria();
    // encaissementCriteria.factureIsNull = true;
    encaissementCriteria.maxResults = 1000;
    encaissementCriteria.page = 0;
    encaissementCriteria.sortField = 'id';
    encaissementCriteria.sortOrder = 'desc';
    encaissementCriteria.factureId = this.facture.id;
    const subscription = this.encaissementService.findEncaissementsByCriteria(encaissementCriteria)
      .subscribe({next:(list) => {

        if(list.length>0){
          this.listOfEncaissement = list;
        }
      }, error : (error)=> {this.showError(error.status, error.message)}});
    this.subscription.add(subscription);
  }
  retour(){
    if(this.M_Facture_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/facture/list"]);
    }else{
      this.M_Facture_S.closeActionFacture(true)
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
