import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { nzTableFunction } from '@components/customized-ngZorro/nz-table-function/nztable';
import { Devis, DevisCriteria } from '@core/models';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { DevisService } from '@core/services';
import { Subscription } from 'rxjs';
import { Code_Devis_Message, Message_Devis_Service } from '../shared/message_devis_service.service';
import { FieldSearchingDevisListComponent } from './field_searching/field_searching.component';

@Component({
  selector: 'app-devis-list',
  templateUrl: './devis-list.component.html',
  styleUrls: ['./devis-list.component.scss']
})
export class DevisListComponent extends nzTableFunction<Devis> implements OnInit, OnDestroy {
  @ViewChild('field_searching')  field_searching:FieldSearchingDevisListComponent;

  devisForm: FormGroup;
  showCompleteForm = false
  // drawer attrib
  visible_drawer: boolean;
  action_ecran:Entity_action;
  override loading: boolean;
  get _action_ecran(){
    return  this.M_Devis_S.action_ecran
  }
  // end drawer attrib

  private subscription: Subscription = new Subscription();
  dossier_patient_id: number

  nzFilterListActif = [
    { text: 'Oui', value: true },
    { text: 'Non', value: false }
  ];


  constructor(private M_Devis_S:Message_Devis_Service,
    private devisService: DevisService,
    private cdRef: ChangeDetectorRef,
    private fb: FormBuilder
  ) {
    super(Devis,'loadDevisData','field_searching');
    this.component=this;
    this.createForm();
   }

   createForm = () => {
    this.devisForm = this.fb.group({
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
      this.field_searching.devisCriteria = this.formStore.getValueInSessionStorage_FormStore(this,null, this.field_searching.devisCriteria,this.field_searching.devisForm);
      this.field_searching.devisCriteria.dossierPatientId = this.dossier_patient_id;
      if(this.field_searching.devisCriteria){
        this.nzInitDataTable();
        // this.loadDevisData();
      }else{
        this.nzSearch(this.field_searching.devisForm.value);
      }
    }

    this.messageReceived();
    this.init()
  }

  init() {
    this.nzInitDataTable();

    this.loadDevisData();
  }


  loadDevisData() {
    const page: number = this.nzFirstItem - 1;
    this.getPaginationParams(this.field_searching.devisCriteria, page, this.nzRowsItem, this.nzSortFieldItem, this.nzSortOrderItem);

    //transform data to tag form
    this.nzListTagCritier = this.formStore.storeTagCritier(this.field_searching.devisForm,['dateDevisFrom','dateDevisTo'])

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
    this.field_searching.devisForm.patchValue(this.field_searching.devisForm.value)
    const subscription = this.devisService.listDeviss(this.field_searching.devisCriteria)
      .subscribe(paginatedList => {
        this.nzPopulateData(paginatedList);
        this.loading =false
      }, error => {this.showError(error.status, error.message)});
    this.subscription.add(subscription);
  }

  reset() {
    this.field_searching.devisForm.reset();
    this.field_searching.devisCriteria=new DevisCriteria()
    this.field_searching.devisCriteria.dossierPatientId = this.dossier_patient_id;
    this.field_searching.resetCheckBox()
    this.init();
  }



  //action
  closeDevis(){
    this.M_Devis_S.action_ecran = Entity_action.NONE
    this.visible_drawer = false
  }

  viewDevis(event: any) {
    if(this.M_Devis_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/devis/view', event.id], { queryParams: { b_: 1 } });
    }else{
      this.M_Devis_S.action_ecran = Entity_action.VIEW
      this.M_Devis_S.params = event
      this.visible_drawer = true
    }
  }
  editDevis(event: any) {
    if(this.M_Devis_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/devis/edit', event.id], { queryParams: { b_: 1 } });
    }else{
      this.M_Devis_S.action_ecran = Entity_action.EDIT
      this.M_Devis_S.params=event;
      this.visible_drawer = true
    }
  }
  addDevis(){
    if(this.M_Devis_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/devis/add'])
    }else{
      this.M_Devis_S.action_ecran = Entity_action.ADD
      this.visible_drawer = true
    }
  }

  generateDevis(id){

    this.addBusy();
    const subscription = this.devisService.generateDevis(id).subscribe(
      response => {
        this.downloadFile(response);
      },
      error => {
        this.showFileError(error.status);
        this.removeBusy();
      }
    );
    this.subscription.add(subscription);

  }
   //drawer action all notification of action in entity you will get in here
   messageReceived(){
    this.M_Devis_S.lisner_brodcast_observable
      .subscribe(message => {

        switch (message.code) {
          case Code_Devis_Message.ADD_Devis:
            this.init();
            this.closeDevis()
            break;
          case Code_Devis_Message.EDIT_Devis:
            this.init();
            this.closeDevis()
            break;
          case Code_Devis_Message.DEL_Devis:
            this.init();
            this.closeDevis()
            break;
          case Code_Devis_Message.VIEW_Devis:
            this.closeDevis()
            break;
          case Code_Devis_Message.CLOSE_Devis:
            this.closeDevis()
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
         this.devisService.deleteDevis(this.nzSelectedList)
         .subscribe(() => {
           this.nzInitDataTable();
           this.loadDevisData();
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
  this.loadDevisData();
}
  override nzExport(id, fileType) {
  const columns: any[] = this.getTableColumns(id);
  if (columns && columns.length > 0) {
    this.addBusy();
    this.field_searching.formToCriteria(this.field_searching.devisForm.value);
    this.field_searching.devisCriteria.exportModel = { 'columnModels': columns, 'fileType': fileType };
    const subscription = this.devisService.exportDeviss(this.field_searching.devisCriteria)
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

