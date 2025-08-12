import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { nzTableFunction } from '@components/customized-ngZorro/nz-table-function/nztable';
import { Rdv, RdvCriteria } from '@core/models';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { DossierPatientService, RdvService } from '@core/services';
import { Subscription } from 'rxjs';
import { Code_Rdv_Message, Message_Rdv_Service } from '../shared/message_rdv_service.service';
import { FieldSearchingRdvListComponent } from './field_searching/field_searching.component';

@Component({
  selector: 'app-rdv-list',
  templateUrl: './rdv-list.component.html',
  styleUrls: ['./rdv-list.component.scss']
})
export class RdvListComponent extends nzTableFunction<Rdv> implements OnInit, OnDestroy {
  @ViewChild('field_searching')  field_searching:FieldSearchingRdvListComponent;

  rdvForm: FormGroup;
  showCompleteForm = false
  // drawer attrib
  visible_drawer: boolean;
  action_ecran:Entity_action;
  override loading: boolean;
  get _action_ecran(){
    return  this.M_Rdv_S.action_ecran
  }
  // end drawer attrib

  private subscription: Subscription = new Subscription();


  nzFilterListActif = [
    { text: 'Oui', value: true },
    { text: 'Non', value: false }
  ];


  constructor(private M_Rdv_S:Message_Rdv_Service,
    private rdvService: RdvService,
    private cdRef: ChangeDetectorRef,
    private dossierPatientService:DossierPatientService,
    private fb: FormBuilder
  ) {
    super(Rdv,'loadRdvData','field_searching');
    this.component=this;
    this.createForm();
   }

   createForm = () => {
    this.rdvForm = this.fb.group({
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
      this.field_searching.rdvCriteria = this.formStore.getValueInSessionStorage_FormStore(this,null, this.field_searching.rdvCriteria,this.field_searching.rdvForm);
      if(this.field_searching.rdvCriteria){
        this.getRdv()
        this.nzInitDataTable();
        this.nzSortFieldItem = 'dateDebut';
        this.loadRdvData();
      }else{
        this.nzSearch(this.field_searching.rdvForm.value);
      }
    }

    this.messageReceived();
  }

  init() {
    this.nzInitDataTable();
    this.nzSortFieldItem = 'dateDebut';
    this.loadRdvData();
  }
  isModeTable=true;
  modeAffichage(event){
    this.isModeTable = !this.isModeTable
  }
 getRdv(){
//   const subscription = this.rdvService
//   .getRdvById(1724)
//   .subscribe(
//     (paginatedList) => {
//     },
//     (error) => {
//       this.showError(error.status, error.message);
//     }
//   );
// this.subscription.add(subscription);
 }
  // loadRdvData() {
  //   const page: number = this.nzFirstItem - 1;
  //  let demandeDocumentCriteria=new RdvCriteria();
  //   const subscription = this.rdvService
  //     .listRdvs(this.field_searching.rdvCriteria)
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
  loadRdvData() {
    console.log(this.nzSortFieldItem)
    const page: number = this.nzFirstItem - 1;
    this.getPaginationParams(this.field_searching.rdvCriteria, page, this.nzRowsItem, this.nzSortFieldItem, this.nzSortOrderItem);

    //transform data to tag form
    this.nzListTagCritier = this.formStore.storeTagCritier(this.field_searching.rdvForm,['dateBetweenFrom','dateBetweenTo'])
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
    this.field_searching.rdvForm.patchValue(this.field_searching.rdvForm.value)
    const subscription = this.rdvService.paginatedListRdvs(this.field_searching.rdvCriteria)
      .subscribe(paginatedList => {
        this.nzPopulateData(paginatedList);
        this.loading =false
      }, error => {this.showError(error.status, error.message)});
    this.subscription.add(subscription);
  }

  reset() {
    this.field_searching.rdvForm.reset({ actif: '', autoChargee: '' });
    this.field_searching.rdvCriteria=new RdvCriteria()
    this.field_searching.resetCheckBox()
    this.init();
  }



  //action
  closeRdv(){
    this.M_Rdv_S.action_ecran = Entity_action.NONE
    this.visible_drawer = false
  }

  viewRdv(event: any) {
    if(this.M_Rdv_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/rdv/view', event.id], { queryParams: { b_: 1 } });
    }else{
      this.M_Rdv_S.action_ecran = Entity_action.VIEW
      this.M_Rdv_S.params = event
      this.visible_drawer = true
    }
  }
  editRdv(event: any) {
    if(this.M_Rdv_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/rdv/edit', event.id], { queryParams: { b_: 1 } });
    }else{
      this.M_Rdv_S.action_ecran = Entity_action.EDIT
      this.M_Rdv_S.params=event;
      this.visible_drawer = true
    }
  }
  addRdv(){
    if(this.M_Rdv_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/rdv/add'])
    }else{
      this.M_Rdv_S.action_ecran = Entity_action.ADD
      this.visible_drawer = true
    }
  }
   //drawer action all notification of action in entity you will get in here
   messageReceived(){
    this.M_Rdv_S.lisner_brodcast_observable
      .subscribe(message => {

        switch (message.code) {
          case Code_Rdv_Message.ADD_Rdv:
            this.init();
            this.closeRdv()
            break;
          case Code_Rdv_Message.EDIT_Rdv:
            this.init();
            this.closeRdv()
            break;
          case Code_Rdv_Message.DEL_Rdv:
            this.init();
            this.closeRdv()
            break;
          case Code_Rdv_Message.VIEW_Rdv:
            this.closeRdv()
            break;
          case Code_Rdv_Message.CLOSE_Rdv:
            this.closeRdv()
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
         this.rdvService.deleteRdv(this.nzSelectedList)
         .subscribe(() => {
           this.nzInitDataTable();
           this.loadRdvData();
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
  this.loadRdvData();
}
  override nzExport(id, fileType) {
  const columns: any[] = this.getTableColumns(id);
  if (columns && columns.length > 0) {
    this.addBusy();
    this.field_searching.formToCriteria(this.field_searching.rdvForm.value);
    this.field_searching.rdvCriteria.exportModel = { 'columnModels': columns, 'fileType': fileType };
    const subscription = this.rdvService.exportRdvs(this.field_searching.rdvCriteria)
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

