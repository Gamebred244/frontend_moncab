import { ChangeDetectorRef, Component, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { nzTableFunction } from '@components/customized-ngZorro/nz-table-function/nztable';
import { ActeDent, ActionActeDent, ActionActeDentCriteria } from '@core/models';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { ActionActeDentService } from '@core/services';
import { Subscription } from 'rxjs';
import { Message_ActeDent_Service } from '../../shared/message_acte-dent_service.service';
import { Code_ActionActeDent_Message, Message_ActionActeDent_Service } from '../shared/message_action_acte_dent_service.service';
import { FieldSearchingActionActeDentListComponent } from './field_searching/field_searching.component';

@Component({
  selector: 'app-action-acte-dent-list',
  templateUrl: './action-acte-dent-list.component.html',
  styleUrls: ['./action-acte-dent-list.component.scss']
})
export class ActionActeDentListComponent extends nzTableFunction<ActionActeDent> implements OnInit, OnDestroy {
  @Input()
     set acteDent_(value){
     this.acteDent = value;
  }
  @ViewChild('field_searching')  field_searching:FieldSearchingActionActeDentListComponent;
  actionActeDentForm: FormGroup;
  showCompleteForm = false
  acteDent : ActeDent;
  acteDentid : number
  // drawer attrib
  visible_drawer: boolean;
  action_ecran:Entity_action;
  override loading: boolean;
  get _action_ecran(){
    return  this.M_ActionActeDent_S.action_ecran
  }
  // end drawer attrib

  private subscription: Subscription = new Subscription();


  nzFilterListActif = [
    { text: 'Oui', value: true },
    { text: 'Non', value: false }
  ];


  constructor(private route: ActivatedRoute,
    private M_ActionActeDent_S:Message_ActionActeDent_Service,
    private actionActeDentService: ActionActeDentService,
    private M_ActeDent_S:Message_ActeDent_Service,
    private cdRef: ChangeDetectorRef,
    private fb: FormBuilder
  ) {
    super(ActionActeDent,'loadActionActeDentData','field_searching');
    this.component=this;
    this.createForm();
   }

   createForm = () => {
    this.actionActeDentForm = this.fb.group({
      dateActe: [ new Date()],
      dents:[null],
      natureActe : ['']
    });
  };
  ngOnInit() {
    // if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_READ')) {
  //     this.nzInitDataTable();
  const paramIds = this.getParams(this.router.routerState.snapshot.root)
  this.acteDentid=(this.M_ActeDent_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id'] : this.M_ActeDent_S.params.id
  this.cdRef.detectChanges();
    if(this.field_searching){
      this.field_searching.actionActeDentCriteria = this.formStore.getValueInSessionStorage_FormStore(this,null, this.field_searching.actionActeDentCriteria,this.field_searching.actionActeDentForm);
      this.field_searching.actionActeDentCriteria.acteDentId = this.acteDentid ? this.acteDentid : 0;
      if(this.field_searching.actionActeDentCriteria){
        this.nzInitDataTable();
        // this.loadActionActeDentData();
      }else{
        this.nzSearch(this.field_searching.actionActeDentForm.value);
      }
    }

    this.messageReceived();
    this.init()
  }

  init() {
    this.nzInitDataTable();
    this.loadActionActeDentData();
  }


  loadActionActeDentData() {
    const page: number = this.nzFirstItem - 1;
    this.getPaginationParams(this.field_searching.actionActeDentCriteria, page, this.nzRowsItem, this.nzSortFieldItem, this.nzSortOrderItem);

    //transform data to tag form
    this.nzListTagCritier = this.formStore.storeTagCritier(this.field_searching.actionActeDentForm,['dateActionActeDentFrom','dateActionActeDentTo'])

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
    this.field_searching.actionActeDentForm.patchValue(this.field_searching.actionActeDentForm.value)
    this.field_searching.actionActeDentCriteria.acteDentId = this.acteDentid ? this.acteDentid : 0;
    const subscription = this.actionActeDentService.listActionActeDents(this.field_searching.actionActeDentCriteria)
      .subscribe(paginatedList => {
        this.nzPopulateData(paginatedList);
        this.loading =false
      }, error => {this.showError(error.status, error.message)});
    this.subscription.add(subscription);
  }

  reset() {
    this.field_searching.actionActeDentForm.reset();
    this.field_searching.actionActeDentCriteria=new ActionActeDentCriteria()
    this.field_searching.resetCheckBox()
    this.init();
  }



  //action
  closeActionActeDent(){
    this.M_ActionActeDent_S.action_ecran = Entity_action.NONE
    this.visible_drawer = false
  }

  viewActionActeDent(event: any) {
    if(this.M_ActionActeDent_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/actionActeDent/view', event.id], { queryParams: { b_: 1 } });
    }else{
      this.M_ActionActeDent_S.action_ecran = Entity_action.VIEW
      this.M_ActionActeDent_S.params = event
      this.visible_drawer = true
    }
  }
  editActionActeDent(event: any) {
    if(this.M_ActionActeDent_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/actionActeDent/edit', event.id], { queryParams: { b_: 1 } });
    }else{
      this.M_ActionActeDent_S.action_ecran = Entity_action.EDIT
      this.M_ActionActeDent_S.params=event;
      this.visible_drawer = true
    }
  }
  addActionActeDent(){
    if(this.M_ActionActeDent_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/actionActeDent/add'])
    }else{
      this.M_ActionActeDent_S.action_ecran = Entity_action.ADD
      this.visible_drawer = true
      this.M_ActionActeDent_S.params=this.acteDent;

    }
  }
   //drawer action all notification of action in entity you will get in here
   messageReceived(){
    this.M_ActionActeDent_S.lisner_brodcast_observable
      .subscribe(message => {

        switch (message.code) {
          case Code_ActionActeDent_Message.ADD_ActionActeDent:
            this.init();
            this.closeActionActeDent()
            break;
          case Code_ActionActeDent_Message.EDIT_ActionActeDent:
            this.init();
            this.closeActionActeDent()
            break;
          case Code_ActionActeDent_Message.DEL_ActionActeDent:
            this.init();
            this.closeActionActeDent()
            break;
          case Code_ActionActeDent_Message.VIEW_ActionActeDent:
            this.closeActionActeDent()
            break;
          case Code_ActionActeDent_Message.CLOSE_ActionActeDent:
            this.closeActionActeDent()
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
         this.actionActeDentService.deleteActionActeDent(this.nzSelectedList)
         .subscribe(() => {
           this.nzInitDataTable();
           this.loadActionActeDentData();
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
  this.loadActionActeDentData();
}
  override nzExport(id, fileType) {
  const columns: any[] = this.getTableColumns(id);
  if (columns && columns.length > 0) {
    this.addBusy();
    this.field_searching.formToCriteria(this.field_searching.actionActeDentForm.value);
    this.field_searching.actionActeDentCriteria.exportModel = { 'columnModels': columns, 'fileType': fileType };
    const subscription = this.actionActeDentService.exportActionActeDents(this.field_searching.actionActeDentCriteria)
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

