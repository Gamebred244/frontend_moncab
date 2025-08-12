import { ChangeDetectorRef, Component, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { nzTableFunction } from '@components/customized-ngZorro/nz-table-function/nztable';
import { Encaissement, EncaissementCriteria, Facture } from '@core/models';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { EncaissementService } from '@core/services';
import { Subscription } from 'rxjs';
import { Message_Facture_Service } from '../../shared/message_facture_service.service';
import { Code_Encaissement_Message, Message_Encaissement_Service } from '../shared/message_encaissement_service.service';
import { FieldSearchingEncaissementListComponent } from './field_searching/field_searching.component';

@Component({
  selector: 'app-encaissement-list',
  templateUrl: './encaissement-list.component.html',
  styleUrls: ['./encaissement-list.component.scss']
})
export class EncaissementListComponent extends nzTableFunction<Encaissement> implements OnInit, OnDestroy {
  @Input()
     set facture_(value){
     this.facture = value;
  }
  @ViewChild('field_searching')  field_searching:FieldSearchingEncaissementListComponent;
  encaissementForm: FormGroup;
  showCompleteForm = false
  facture : Facture;
  factureid : number
  // drawer attrib
  visible_drawer: boolean;
  action_ecran:Entity_action;
  override loading: boolean;
  get _action_ecran(){
    return  this.M_Encaissement_S.action_ecran
  }
  // end drawer attrib

  private subscription: Subscription = new Subscription();


  nzFilterListActif = [
    { text: 'Oui', value: true },
    { text: 'Non', value: false }
  ];


  constructor(private route: ActivatedRoute,
    private M_Encaissement_S:Message_Encaissement_Service,
    private encaissementService: EncaissementService,
    private M_Facture_S:Message_Facture_Service,
    private cdRef: ChangeDetectorRef,
    private fb: FormBuilder
  ) {
    super(Encaissement,'loadEncaissementData','field_searching');
    this.component=this;
    this.createForm();
   }

   createForm = () => {
    this.encaissementForm = this.fb.group({
      dateActe: [ new Date()],
      dents:[null],
      natureActe : ['']
    });
  };
  ngOnInit() {
    console.log("liste des encaissement")
    // if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_READ')) {
  //     this.nzInitDataTable();
  const paramIds = this.getParams(this.router.routerState.snapshot.root)
  this.factureid=(this.M_Facture_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id'] : this.M_Facture_S.params.id
  this.cdRef.detectChanges();
    if(this.field_searching){
      this.field_searching.encaissementCriteria = this.formStore.getValueInSessionStorage_FormStore(this,null, this.field_searching.encaissementCriteria,this.field_searching.encaissementForm);
      this.field_searching.encaissementCriteria.factureId = this.factureid ? this.factureid : 0;
      if(this.field_searching.encaissementCriteria){
        this.nzInitDataTable();
        // this.loadEncaissementData();
      }else{
        this.nzSearch(this.field_searching.encaissementForm.value);
      }
    }

    this.messageReceived();
    this.init()
  }

  init() {
    this.nzInitDataTable();
    this.loadEncaissementData();
  }


  loadEncaissementData() {
    const page: number = this.nzFirstItem - 1;
    this.getPaginationParams(this.field_searching.encaissementCriteria, page, this.nzRowsItem, this.nzSortFieldItem, this.nzSortOrderItem);

    //transform data to tag form
    this.nzListTagCritier = this.formStore.storeTagCritier(this.field_searching.encaissementForm,['dateEncaissementFrom','dateEncaissementTo'])

    //cas of checkbox exclud if don't have any checked element
    this.nzListTagCritier=this.nzListTagCritier.filter((a)=>{
      if(this.field_searching.listNameCheckBoxGroup.indexOf(a.key)!=-1 && a.list){
        return (a.list.findIndex(b=>b.checked==true)!=-1)
      }else{
        return true;
      }
    })

    this.loading =true
    //update data in all field searching
    this.field_searching.encaissementForm.patchValue(this.field_searching.encaissementForm.value)
    this.field_searching.encaissementCriteria.factureId = this.factureid ? this.factureid : 0;
    this.field_searching.encaissementCriteria.sortField = "dateEncaissement";
    this.field_searching.encaissementCriteria.sortOrder = "desc";
    const subscription = this.encaissementService.listEncaissements(this.field_searching.encaissementCriteria)
      .subscribe(paginatedList => {
        this.nzPopulateData(paginatedList);
        this.loading =false
      }, error => {this.showError(error.status, error.message)});
    this.subscription.add(subscription);
  }

  reset() {
    this.field_searching.encaissementForm.reset();
    this.field_searching.encaissementCriteria=new EncaissementCriteria()
    this.field_searching.resetCheckBox()
    this.init();
  }



  //action
  closeEncaissement(){
    this.M_Encaissement_S.action_ecran = Entity_action.NONE
    this.visible_drawer = false
  }

  viewEncaissement(event: any) {
    if(this.M_Encaissement_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/encaissement/view', event.id], { queryParams: { b_: 1 } });
    }else{
      this.M_Encaissement_S.action_ecran = Entity_action.VIEW
      this.M_Encaissement_S.params = event
      this.visible_drawer = true
    }
  }
  editEncaissement(event: any) {
    if(this.M_Encaissement_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/encaissement/edit', event.id], { queryParams: { b_: 1 } });
    }else{
      this.M_Encaissement_S.action_ecran = Entity_action.EDIT
      this.M_Encaissement_S.params=event;
      this.visible_drawer = true
    }
  }
  addEncaissement(){
    if(this.M_Encaissement_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/encaissement/add'])
    }else{
      this.M_Encaissement_S.action_ecran = Entity_action.ADD
      this.visible_drawer = true
      this.M_Facture_S.params=this.facture;

    }
  }

  deleteEncaissement(item) {

    const modalParams = new ModalParams()

     this.nzConfimModalService.confirmation(modalParams); // Modal callback
     this.nzConfimModalService.responseConfirm.subscribe(data=>{
       if ( data == USER_CHOICE.YES){ // When the user presses yes
         this.encaissementService.deleteEncaissement([item])
         .subscribe(() => {
           this.nzInitDataTable();
           this.loadEncaissementData();
           this.showInfo('common.message.create.info');
           this.nzConfimModalService.reset(); // important
         }, error => this.handleError(error));
       }else if(data == USER_CHOICE.NO){// When the user presses no
         this.nzConfimModalService.reset(); // important
       }
     })
    
  }
   //drawer action all notification of action in entity you will get in here
   messageReceived(){
    this.M_Encaissement_S.lisner_brodcast_observable
      .subscribe(message => {

        switch (message.code) {
          case Code_Encaissement_Message.ADD_Encaissement:
            this.init();
            this.closeEncaissement()
            break;
          case Code_Encaissement_Message.EDIT_Encaissement:
            this.init();
            this.closeEncaissement()
            break;
          case Code_Encaissement_Message.DEL_Encaissement:
            this.init();
            this.closeEncaissement()
            break;
          case Code_Encaissement_Message.VIEW_Encaissement:
            this.closeEncaissement()
            break;
          case Code_Encaissement_Message.CLOSE_Encaissement:
            this.closeEncaissement()
            break;
          default:
            break;
        }
      });
  }
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }
  override nzDeleteItem() {
    if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
   /**
      * @author Amine nargis
      * @note : Usage of the modal example
     */
     const modalParams = new ModalParams()

     this.nzConfimModalService.confirmation(modalParams); // Modal callback
     this.nzConfimModalService.responseConfirm.subscribe(data=>{
       if ( data == USER_CHOICE.YES){ // When the user presses yes
         this.encaissementService.deleteEncaissement(this.nzSelectedList)
         .subscribe(() => {
           this.nzInitDataTable();
           this.loadEncaissementData();
           this.showInfo('common.message.create.info');
           this.nzConfimModalService.reset(); // important
         }, error => this.handleError(error));
       }else if(data == USER_CHOICE.NO){// When the user presses no
         this.nzConfimModalService.reset(); // important
       }
     })
    } else {
    this.showUnauthorizedError();
    }
 }
 override nzHandleReset(key,formGroup,criteria){
  super.nzHandleReset(key,formGroup,criteria)
  //if is date check if has date fom and to
  const hasDateInterval = this.field_searching.listNameDateRange.indexOf(key)!=-1
  if(hasDateInterval && formGroup.controls[key+'To'])  formGroup.controls[key+'To'].setValue(null)
  if(hasDateInterval && formGroup.controls[key+'From'])  formGroup.controls[key+'From'].setValue(null)
  //if group of checkbox reset with unit list
  const hasGroupCheckBox = this.field_searching.listNameCheckBoxGroup.indexOf(key)!=-1;
  if(hasGroupCheckBox){
      let list = [...this.field_searching[key+"List"] ]
      list=this.convertToFormaCheckbox( list,'id','libelle')
      formGroup.controls[key].setValue( list )
  }
  this.loadEncaissementData();
}
  override nzExport(id, fileType) {
  const columns: any[] = this.getTableColumns(id);
  if (columns && columns.length > 0) {
    this.addBusy();
    this.field_searching.formToCriteria(this.field_searching.encaissementForm.value);
    this.field_searching.encaissementCriteria.exportModel = { 'columnModels': columns, 'fileType': fileType };
    const subscription = this.encaissementService.exportEncaissements(this.field_searching.encaissementCriteria)
      .subscribe(response => {
        this.downloadFile(response);
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }
}
  override nzIsActiveControl(key,formgroup:FormGroup){
   const isActive = super.nzIsActiveControl(key,formgroup);
   //put all logic when custom dropdow active
   //cas of check if formcontrol has checkbox value
   if(isActive && this.field_searching.listNameCheckBoxGroup.length>0 && this.field_searching.listNameCheckBoxGroup.indexOf(key)!=-1 && formgroup.controls[key].value.findIndex(a=> a.checked==true)!=-1)
    {
      return true
    }else if(isActive && this.field_searching.listNameCheckBoxGroup.length>0 && this.field_searching.listNameCheckBoxGroup.indexOf(key)==-1){
      return isActive
    }
}
}

