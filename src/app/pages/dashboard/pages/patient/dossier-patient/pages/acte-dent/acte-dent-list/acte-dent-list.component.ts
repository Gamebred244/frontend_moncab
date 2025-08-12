import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { nzTableFunction } from '@components/customized-ngZorro/nz-table-function/nztable';
import { ActeDent, ActeDentCriteria } from '@core/models';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { ActeDentService } from '@core/services';
import { Subscription } from 'rxjs';
import { Code_ActeDent_Message, Message_ActeDent_Service } from '../shared/message_acte-dent_service.service';
import { FieldSearchingActeDentListComponent } from './field_searching/field_searching.component';

@Component({
  selector: 'app-acte-dent-list',
  templateUrl: './acte-dent-list.component.html',
  styleUrls: ['./acte-dent-list.component.scss']
})
export class ActeDentListComponent extends nzTableFunction<ActeDent> implements OnInit, OnDestroy {
  @ViewChild('field_searching')  field_searching:FieldSearchingActeDentListComponent;

  acteDentForm: FormGroup;
  showCompleteForm = false
  // drawer attrib
  visible_drawer: boolean;
  action_ecran:Entity_action;
  override loading: boolean;
  dossier_patient_id : number
  acteDentSelected: any;

  get _action_ecran(){
    return  this.M_ActeDent_S.action_ecran
  }
  // end drawer attrib

  private subscription: Subscription = new Subscription();


  nzFilterListActif = [
    { text: 'Oui', value: true },
    { text: 'Non', value: false }
  ];


  constructor(private M_ActeDent_S:Message_ActeDent_Service,
    private acteDentService: ActeDentService,
    private cdRef: ChangeDetectorRef,
    private fb: FormBuilder
  ) {
    super(ActeDent,'loadActeDentData','field_searching');
    this.component=this;
    this.createForm();
   }

   createForm = () => {
    this.acteDentForm = this.fb.group({
      id: [null],
      motif: [""],
      typeConge: [null],
      date: [null],
      fichier: [null],
      reponse: [null],
      detail:[null]
    });
  };
  ngOnInit() {
    // if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_READ')) {
  //     this.nzInitDataTable();
  const paramIds = this.getParams(this.router.routerState.snapshot.root)
  this.dossier_patient_id =(paramIds && paramIds['id']) ? paramIds['id'] : null;
    this.cdRef.detectChanges();
    if(this.field_searching){
      this.field_searching.acteDentCriteria = this.formStore.getValueInSessionStorage_FormStore(this,null, this.field_searching.acteDentCriteria,this.field_searching.acteDentForm);
      this.field_searching.acteDentCriteria.dossierPatientId = this.dossier_patient_id;
      if(this.field_searching.acteDentCriteria){
        this.nzInitDataTable();
        // this.loadActeDentData();
      }else{
        this.nzSearch(this.field_searching.acteDentForm.value);
      }
    }

    this.messageReceived();
    this.init()
  }

  init() {
    this.nzInitDataTable();

    this.loadActeDentData();
  }


  loadActeDentData() {
    const page: number = this.nzFirstItem - 1;
    this.getPaginationParams(this.field_searching.acteDentCriteria, page, this.nzRowsItem, this.nzSortFieldItem, this.nzSortOrderItem);

    //transform data to tag form
    this.nzListTagCritier = this.formStore.storeTagCritier(this.field_searching.acteDentForm,['dateActeFrom','dateActeTo'])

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
    this.field_searching.acteDentForm.patchValue(this.field_searching.acteDentForm.value)
    const subscription = this.acteDentService.listActeDents(this.field_searching.acteDentCriteria)
      .subscribe(paginatedList => {
        this.nzPopulateData(paginatedList);
        this.loading =false
      }, error => {this.showError(error.status, error.message)});
    this.subscription.add(subscription);
  }

  reset() {
    this.field_searching.acteDentForm.reset();
    this.field_searching.acteDentCriteria=new ActeDentCriteria()
    this.field_searching.acteDentCriteria.dossierPatientId = this.dossier_patient_id;
    this.field_searching.resetCheckBox()
    this.init();
  }



  //action
  closeActeDent(){
    this.M_ActeDent_S.action_ecran = Entity_action.NONE
    this.visible_drawer = false
  }

  viewActeDent(event: any) {
    if(this.M_ActeDent_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/acteDent/view', event.id], { queryParams: { b_: 1 } });
    }else{
      this.M_ActeDent_S.action_ecran = Entity_action.VIEW
      this.M_ActeDent_S.params = event
      this.visible_drawer = true
      this.M_ActeDent_S.params.tabs = 0

    }
  }
  editActeDent(event: any) {
    if(this.M_ActeDent_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/acteDent/edit', event.id], { queryParams: { b_: 1 } });
    }else{
      this.M_ActeDent_S.action_ecran = Entity_action.EDIT
      this.M_ActeDent_S.params=event;
      this.visible_drawer = true
    }
  }
  addActeDent(){
    if(this.M_ActeDent_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/acteDent/add'])
    }else{
      this.M_ActeDent_S.action_ecran = Entity_action.ADD
      this.visible_drawer = true
    }
  }

  ajouterActionActeDent(event : any){

    this.M_ActeDent_S.action_ecran = Entity_action.ACTIONACTEDENT_ADD
      this.M_ActeDent_S.params=event;
      this.visible_drawer = true;
      this.acteDentSelected= event;
  }
   //drawer action all notification of action in entity you will get in here
   messageReceived(){
    this.M_ActeDent_S.lisner_brodcast_observable
      .subscribe(message => {

        switch (message.code) {
          case Code_ActeDent_Message.ADD_ActeDent:
            this.init();
            this.closeActeDent()
            break;
          case Code_ActeDent_Message.EDIT_ActeDent:
            this.init();
            this.closeActeDent()
            break;
          case Code_ActeDent_Message.DEL_ActeDent:
            this.init();
            this.closeActeDent()
            break;
          case Code_ActeDent_Message.VIEW_ActeDent:
            this.closeActeDent()
            break;
          case Code_ActeDent_Message.CLOSE_ActeDent:
            this.closeActeDent()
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
         this.acteDentService.deleteActeDent(this.nzSelectedList)
         .subscribe(() => {
           this.nzInitDataTable();
           this.loadActeDentData();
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
  this.loadActeDentData();
}
  override nzExport(id, fileType) {
  const columns: any[] = this.getTableColumns(id);
  if (columns && columns.length > 0) {
    this.addBusy();
    this.field_searching.formToCriteria(this.field_searching.acteDentForm.value);
    this.field_searching.acteDentCriteria.exportModel = { 'columnModels': columns, 'fileType': fileType };
    const subscription = this.acteDentService.exportActeDents(this.field_searching.acteDentCriteria)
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

  encaisse(event: any) {
    // if(this.M_Facture_S.modeEcran==this.mode_ecran.ECRAN){
    //   this.router.navigate(['/referentiel/facture/edit', event.id], { queryParams: { b_: 1 } });
    // }else{
      this.M_ActeDent_S.action_ecran = Entity_action.ENCAISSEMENT_ADD
      this.M_ActeDent_S.params=event;
      this.visible_drawer = true;
      this.acteDentSelected= event;
    // }
  }

  reload() {
    this.init()
  }
}

