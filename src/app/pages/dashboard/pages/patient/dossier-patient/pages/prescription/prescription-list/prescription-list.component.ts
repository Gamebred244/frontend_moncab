import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { nzTableFunction } from '@components/customized-ngZorro/nz-table-function/nztable';
import { Prescription, PrescriptionCriteria } from '@core/models';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { PrescriptionService } from '@core/services';
import { Subscription } from 'rxjs';
import { Code_Prescription_Message, Message_Prescription_Service } from '../shared/message_prescription_service.service';
import { FieldSearchingPrescriptionListComponent } from './field_searching/field_searching.component';

@Component({
  selector: 'app-prescription-list',
  templateUrl: './prescription-list.component.html',
  styleUrls: ['./prescription-list.component.scss']
})
export class PrescriptionListComponent extends nzTableFunction<Prescription> implements OnInit, OnDestroy {
  @ViewChild('field_searching')  field_searching:FieldSearchingPrescriptionListComponent;

  prescriptionForm: FormGroup;
  showCompleteForm = false
  // drawer attrib
  visible_drawer: boolean;
  action_ecran:Entity_action;
  override loading: boolean;
  get _action_ecran(){
    return  this.M_Prescription_S.action_ecran
  }
  // end drawer attrib

  private subscription: Subscription = new Subscription();
  dossier_patient_id: number

  nzFilterListActif = [
    { text: 'Oui', value: true },
    { text: 'Non', value: false }
  ];


  constructor(private M_Prescription_S:Message_Prescription_Service,
    private prescriptionService: PrescriptionService,
    private cdRef: ChangeDetectorRef,
    private fb: FormBuilder
  ) {
    super(Prescription,'loadPrescriptionData','field_searching');
    this.component=this;
    this.createForm();
   }

   createForm = () => {
    this.prescriptionForm = this.fb.group({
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
      this.field_searching.prescriptionCriteria = this.formStore.getValueInSessionStorage_FormStore(this,null, this.field_searching.prescriptionCriteria,this.field_searching.prescriptionForm);
      this.field_searching.prescriptionCriteria.dossierPatientId = this.dossier_patient_id;
      if(this.field_searching.prescriptionCriteria){
        this.nzInitDataTable();
        // this.loadPrescriptionData();
      }else{
        this.nzSearch(this.field_searching.prescriptionForm.value);
      }
    }

    this.messageReceived();
    this.init()
  }

  init() {
    this.nzInitDataTable();

    this.loadPrescriptionData();
  }


  loadPrescriptionData() {
    const page: number = this.nzFirstItem - 1;
    this.getPaginationParams(this.field_searching.prescriptionCriteria, page, this.nzRowsItem, this.nzSortFieldItem, this.nzSortOrderItem);

    //transform data to tag form
    this.nzListTagCritier = this.formStore.storeTagCritier(this.field_searching.prescriptionForm,['datePrescriptionFrom','datePrescriptionTo'])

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
    this.field_searching.prescriptionForm.patchValue(this.field_searching.prescriptionForm.value)
    const subscription = this.prescriptionService.listPrescriptions(this.field_searching.prescriptionCriteria)
      .subscribe(paginatedList => {
        this.nzPopulateData(paginatedList);
        this.loading =false
      }, error => {this.showError(error.status, error.message)});
    this.subscription.add(subscription);
  }

  reset() {
    this.field_searching.prescriptionForm.reset();
    this.field_searching.prescriptionCriteria=new PrescriptionCriteria()
    this.field_searching.prescriptionCriteria.dossierPatientId = this.dossier_patient_id;
    this.field_searching.resetCheckBox()
    this.init();
  }



  //action
  closePrescription(){
    this.M_Prescription_S.action_ecran = Entity_action.NONE
    this.visible_drawer = false
  }

  viewPrescription(event: any) {
    if(this.M_Prescription_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/prescription/view', event.id], { queryParams: { b_: 1 } });
    }else{
      this.M_Prescription_S.action_ecran = Entity_action.VIEW
      this.M_Prescription_S.params = event
      this.visible_drawer = true
    }
  }
  editPrescription(event: any) {
    if(this.M_Prescription_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/prescription/edit', event.id], { queryParams: { b_: 1 } });
    }else{
      this.M_Prescription_S.action_ecran = Entity_action.EDIT
      this.M_Prescription_S.params=event;
      this.visible_drawer = true
    }
  }
  addPrescription(){
    if(this.M_Prescription_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/prescription/add'])
    }else{
      this.M_Prescription_S.action_ecran = Entity_action.ADD
      this.visible_drawer = true
    }
  }

  generateOrdonnace(id){
    
    this.addBusy();
    const subscription = this.prescriptionService.generateOrdonnace(id).subscribe(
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
    this.M_Prescription_S.lisner_brodcast_observable
      .subscribe(message => {

        switch (message.code) {
          case Code_Prescription_Message.ADD_Prescription:
            this.init();
            this.closePrescription()
            break;
          case Code_Prescription_Message.EDIT_Prescription:
            this.init();
            this.closePrescription()
            break;
          case Code_Prescription_Message.DEL_Prescription:
            this.init();
            this.closePrescription()
            break;
          case Code_Prescription_Message.VIEW_Prescription:
            this.closePrescription()
            break;
          case Code_Prescription_Message.CLOSE_Prescription:
            this.closePrescription()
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
         this.prescriptionService.deletePrescription(this.nzSelectedList)
         .subscribe(() => {
           this.nzInitDataTable();
           this.loadPrescriptionData();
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
  this.loadPrescriptionData();
}
  override nzExport(id, fileType) {
  const columns: any[] = this.getTableColumns(id);
  if (columns && columns.length > 0) {
    this.addBusy();
    this.field_searching.formToCriteria(this.field_searching.prescriptionForm.value);
    this.field_searching.prescriptionCriteria.exportModel = { 'columnModels': columns, 'fileType': fileType };
    const subscription = this.prescriptionService.exportPrescriptions(this.field_searching.prescriptionCriteria)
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

