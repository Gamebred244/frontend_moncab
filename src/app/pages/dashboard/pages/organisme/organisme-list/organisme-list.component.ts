import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { nzTableFunction } from '@components/customized-ngZorro/nz-table-function/nztable';
import { Organisme, OrganismeCriteria } from '@core/models';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { OrganismeService } from '@core/services';
import { Subscription } from 'rxjs';
import { Code_Organisme_Message, Message_Organisme_Service } from '../shared/message_organisme_service.service';
import { FieldSearchingOrganismeListComponent } from './field_searching/field_searching.component';

@Component({
  selector: 'app-organisme-list',
  templateUrl: './organisme-list.component.html',
  styleUrls: ['./organisme-list.component.scss']
})
export class OrganismeListComponent extends nzTableFunction<Organisme> implements OnInit, OnDestroy {
  @ViewChild('field_searching')  field_searching:FieldSearchingOrganismeListComponent;

  organismeForm: FormGroup;
  showCompleteForm = false
  // drawer attrib
  visible_drawer: boolean;
  action_ecran:Entity_action;
  override loading: boolean;
  get _action_ecran(){
    return  this.M_Organisme_S.action_ecran
  }
  // end drawer attrib

  private subscription: Subscription = new Subscription();


  nzFilterListActif = [
    { text: 'Oui', value: true },
    { text: 'Non', value: false }
  ];


  constructor(private M_Organisme_S:Message_Organisme_Service,
    private organismeService: OrganismeService,
    private cdRef: ChangeDetectorRef,
    private fb: FormBuilder
  ) {
    super(Organisme,'loadOrganismeData','field_searching');
    this.component=this;
    this.createForm();
   }

   createForm = () => {
    this.organismeForm = this.fb.group({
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
      this.field_searching.organismeCriteria = this.formStore.getValueInSessionStorage_FormStore(this,null, this.field_searching.organismeCriteria,this.field_searching.organismeForm);
      if(this.field_searching.organismeCriteria){
        this.getOrganisme()
        this.nzInitDataTable();
        this.loadOrganismeData();
      }else{
        this.nzSearch(this.field_searching.organismeForm.value);
      }
    }

    this.messageReceived();
  }

  init() {
    this.nzInitDataTable();
    this.loadOrganismeData();
  }

 getOrganisme(){
//   const subscription = this.organismeService
//   .getOrganismeById(1724)
//   .subscribe(
//     (paginatedList) => {
//     },
//     (error) => {
//       this.showError(error.status, error.message);
//     }
//   );
// this.subscription.add(subscription);
 }
  // loadOrganismeData() {
  //   const page: number = this.nzFirstItem - 1;
  //  let demandeDocumentCriteria=new OrganismeCriteria();
  //   const subscription = this.organismeService
  //     .listOrganismes(this.field_searching.organismeCriteria)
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
  loadOrganismeData() {
    const page: number = this.nzFirstItem - 1;
    this.getPaginationParams(this.field_searching.organismeCriteria, page, this.nzRowsItem, this.nzSortFieldItem, this.nzSortOrderItem);

    //transform data to tag form
    this.nzListTagCritier = this.formStore.storeTagCritier(this.field_searching.organismeForm,['dateBetweenFrom','dateBetweenTo'])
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
    this.field_searching.organismeForm.patchValue(this.field_searching.organismeForm.value)
    const subscription = this.organismeService.paginatedListOrganismes(this.field_searching.organismeCriteria)
      .subscribe(paginatedList => {
        this.nzPopulateData(paginatedList);
        this.loading =false
      }, error => {this.showError(error.status, error.message)});
    this.subscription.add(subscription);
  }

  reset() {
    this.field_searching.organismeForm.reset({ actif: '', autoChargee: '' });
    this.field_searching.organismeCriteria=new OrganismeCriteria()
    this.field_searching.resetCheckBox()
    this.init();
  }



  //action
  closeOrganisme(){
    this.M_Organisme_S.action_ecran = Entity_action.NONE
    this.visible_drawer = false
  }

  viewOrganisme(event: any) {
    if(this.M_Organisme_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/organisme/view', event.id], { queryParams: { b_: 1 } });
    }else{
      this.M_Organisme_S.action_ecran = Entity_action.VIEW
      this.M_Organisme_S.params = event
      this.visible_drawer = true
    }
  }
  editOrganisme(event: any) {
    if(this.M_Organisme_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/organisme/edit', event.id], { queryParams: { b_: 1 } });
    }else{
      this.M_Organisme_S.action_ecran = Entity_action.EDIT
      this.M_Organisme_S.params=event;
      this.visible_drawer = true
    }
  }
  addOrganisme(){
    if(this.M_Organisme_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/organisme/add'])
    }else{
      this.M_Organisme_S.action_ecran = Entity_action.ADD
      this.visible_drawer = true
    }
  }
   //drawer action all notification of action in entity you will get in here
   messageReceived(){
    this.M_Organisme_S.lisner_brodcast_observable
      .subscribe(message => {

        switch (message.code) {
          case Code_Organisme_Message.ADD_Organisme:
            this.init();
            this.closeOrganisme()
            break;
          case Code_Organisme_Message.EDIT_Organisme:
            this.init();
            this.closeOrganisme()
            break;
          case Code_Organisme_Message.DEL_Organisme:
            this.init();
            this.closeOrganisme()
            break;
          case Code_Organisme_Message.VIEW_Organisme:
            this.closeOrganisme()
            break;
          case Code_Organisme_Message.CLOSE_Organisme:
            this.closeOrganisme()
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
         this.organismeService.deleteOrganisme(this.nzSelectedList)
         .subscribe(() => {
           this.nzInitDataTable();
           this.loadOrganismeData();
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
  this.loadOrganismeData();
}
  override nzExport(id, fileType) {
  const columns: any[] = this.getTableColumns(id);
  if (columns && columns.length > 0) {
    this.addBusy();
    this.field_searching.formToCriteria(this.field_searching.organismeForm.value);
    this.field_searching.organismeCriteria.exportModel = { 'columnModels': columns, 'fileType': fileType };
    const subscription = this.organismeService.exportOrganismes(this.field_searching.organismeCriteria)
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

