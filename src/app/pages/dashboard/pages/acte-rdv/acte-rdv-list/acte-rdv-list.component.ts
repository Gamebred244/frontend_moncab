import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { nzTableFunction } from '@components/customized-ngZorro/nz-table-function/nztable';
import { ActeRdv, ActeRdvCriteria } from '@core/models';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { ActeRdvService } from '@core/services';
import { Subscription } from 'rxjs';
import { Code_ActeRdv_Message, Message_ActeRdv_Service } from '../shared/message_acte-rdv_service.service';
import { FieldSearchingActeRdvListComponent } from './field_searching/field_searching.component';

@Component({
  selector: 'app-acte-rdv-list',
  templateUrl: './acte-rdv-list.component.html',
  styleUrls: ['./acte-rdv-list.component.scss']
})
export class ActeRdvListComponent extends nzTableFunction<ActeRdv> implements OnInit, OnDestroy {
  @ViewChild('field_searching')  field_searching:FieldSearchingActeRdvListComponent;

  acteRdvForm: FormGroup;
  showCompleteForm = false
  // drawer attrib
  visible_drawer: boolean;
  action_ecran:Entity_action;
  override loading: boolean;
  get _action_ecran(){
    return  this.M_ActeRdv_S.action_ecran
  }
  // end drawer attrib

  private subscription: Subscription = new Subscription();


  nzFilterListActif = [
    { text: 'Oui', value: true },
    { text: 'Non', value: false }
  ];


  constructor(private M_ActeRdv_S:Message_ActeRdv_Service,
    private acteRdvService: ActeRdvService,
    private cdRef: ChangeDetectorRef,
    private fb: FormBuilder
  ) {
    super(ActeRdv,'loadActeRdvData','field_searching');
    this.component=this;
    this.createForm();
   }

   createForm = () => {
    this.acteRdvForm = this.fb.group({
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
    this.cdRef.detectChanges();
    if(this.field_searching){
      this.field_searching.acteRdvCriteria = this.formStore.getValueInSessionStorage_FormStore(this,null, this.field_searching.acteRdvCriteria,this.field_searching.acteRdvForm);
      if(this.field_searching.acteRdvCriteria){
        this.getActeRdv()
        this.nzInitDataTable();
        this.loadActeRdvData();
      }else{
        this.nzSearch(this.field_searching.acteRdvForm.value);
      }
    }

    this.messageReceived();
  }

  init() {
    this.nzInitDataTable();
    this.loadActeRdvData();
  }

 getActeRdv(){
//   const subscription = this.acteRdvService
//   .getActeRdvById(1724)
//   .subscribe(
//     (paginatedList) => {
//     },
//     (error) => {
//       this.showError(error.status, error.message);
//     }
//   );
// this.subscription.add(subscription);
 }
  // loadActeRdvData() {
  //   const page: number = this.nzFirstItem - 1;
  //  let demandeDocumentCriteria=new ActeRdvCriteria();
  //   const subscription = this.acteRdvService
  //     .listActeRdvs(this.field_searching.acteRdvCriteria)
  //     .subscribe(
  //       (paginatedList) => {
  //        console.log(paginatedList)
  //       },
  //       (error) => {
  //         this.showError(error.status, error.message);
  //       }
  //     );
  //   this.subscription.add(subscription);
  // }
  loadActeRdvData() {
    const page: number = this.nzFirstItem - 1;
    this.getPaginationParams(this.field_searching.acteRdvCriteria, page, this.nzRowsItem, this.nzSortFieldItem, this.nzSortOrderItem);

    //transform data to tag form
    this.nzListTagCritier = this.formStore.storeTagCritier(this.field_searching.acteRdvForm,['dateBetweenFrom','dateBetweenTo'])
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
    this.field_searching.acteRdvForm.patchValue(this.field_searching.acteRdvForm.value)
    const subscription = this.acteRdvService.paginatedListActeRdvs(this.field_searching.acteRdvCriteria)
      .subscribe(paginatedList => {
        this.nzPopulateData(paginatedList);
        this.loading =false
      }, error => {this.showError(error.status, error.message)});
    this.subscription.add(subscription);
  }

  reset() {
    this.field_searching.acteRdvForm.reset({ actif: '', autoChargee: '' });
    this.field_searching.acteRdvCriteria=new ActeRdvCriteria()
    this.field_searching.resetCheckBox()
    this.init();
  }



  //action
  closeActeRdv(){
    this.M_ActeRdv_S.action_ecran = Entity_action.NONE
    this.visible_drawer = false
  }

  viewActeRdv(event: any) {
    if(this.M_ActeRdv_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/acteRdv/view', event.id], { queryParams: { b_: 1 } });
    }else{
      this.M_ActeRdv_S.action_ecran = Entity_action.VIEW
      this.M_ActeRdv_S.params = event
      this.visible_drawer = true
    }
  }
  editActeRdv(event: any) {
    if(this.M_ActeRdv_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/acteRdv/edit', event.id], { queryParams: { b_: 1 } });
    }else{
      this.M_ActeRdv_S.action_ecran = Entity_action.EDIT
      this.M_ActeRdv_S.params=event;
      this.visible_drawer = true
    }
  }
  addActeRdv(){
    if(this.M_ActeRdv_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/acteRdv/add'])
    }else{
      this.M_ActeRdv_S.action_ecran = Entity_action.ADD
      this.visible_drawer = true
    }
  }
   //drawer action all notification of action in entity you will get in here
   messageReceived(){
    this.M_ActeRdv_S.lisner_brodcast_observable
      .subscribe(message => {

        switch (message.code) {
          case Code_ActeRdv_Message.ADD_ActeRdv:
            this.init();
            this.closeActeRdv()
            break;
          case Code_ActeRdv_Message.EDIT_ActeRdv:
            this.init();
            this.closeActeRdv()
            break;
          case Code_ActeRdv_Message.DEL_ActeRdv:
            this.init();
            this.closeActeRdv()
            break;
          case Code_ActeRdv_Message.VIEW_ActeRdv:
            this.closeActeRdv()
            break;
          case Code_ActeRdv_Message.CLOSE_ActeRdv:
            this.closeActeRdv()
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
         this.acteRdvService.deleteActeRdv(this.nzSelectedList)
         .subscribe(() => {
           this.nzInitDataTable();
           this.loadActeRdvData();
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
  this.loadActeRdvData();
}
  override nzExport(id, fileType) {
  const columns: any[] = this.getTableColumns(id);
  if (columns && columns.length > 0) {
    this.addBusy();
    this.field_searching.formToCriteria(this.field_searching.acteRdvForm.value);
    this.field_searching.acteRdvCriteria.exportModel = { 'columnModels': columns, 'fileType': fileType };
    const subscription = this.acteRdvService.exportActeRdvs(this.field_searching.acteRdvCriteria)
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

reload() {
  this.init()
}
}

