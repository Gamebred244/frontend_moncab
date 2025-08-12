import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { nzTableFunction } from '@components/customized-ngZorro/nz-table-function/nztable';
import { DossierPatient, DossierPatientCriteria } from '@core/models';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { DossierPatientService } from '@core/services';
import { Subscription } from 'rxjs';
import { Code_Dossier_Patient_Message, Message_Dossier_Patient_Service } from '../shared/message_dossier_patient_service.service';
import { FieldSearchingDossierPatientListComponent } from './field_searching/field_searching.component';

@Component({
  selector: 'app-dossier-patient-list',
  templateUrl: './dossier-patient-list.component.html',
  styleUrls: ['./dossier-patient-list.component.scss']
})
export class DossierPatientListComponent extends nzTableFunction<DossierPatient> implements OnInit, OnDestroy {
  @ViewChild('field_searching')  field_searching:FieldSearchingDossierPatientListComponent;

  dossierPatientForm: FormGroup;
  showCompleteForm = true
  // drawer attrib
  visible_drawer: boolean;
  action_ecran:Entity_action;
  override loading: boolean;
  dossierPatientList: any[]
  dossierPatientSize : number;
  page :number = 1;
  maxResult :number = 10;
  get _action_ecran(){
    return  this.M_Dossier_Patient_S.action_ecran
  }
  // end drawer attrib

  private subscription: Subscription = new Subscription();


  nzFilterListActif = [
    { text: 'Oui', value: true },
    { text: 'Non', value: false }
  ];


  constructor(private M_Dossier_Patient_S:Message_Dossier_Patient_Service,
    private dossierPatientService: DossierPatientService,
    private cdRef: ChangeDetectorRef,
    private fb: FormBuilder
  ) {
    super(DossierPatient,'loadDossierPatientData','field_searching');
    this.component=this;
    // this.dossierPatientService.dossierPatient = null;
    this.createForm();
   }

   createForm = () => {
    this.dossierPatientForm = this.fb.group({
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
      this.field_searching.dossierPatientCriteria = this.formStore.getValueInSessionStorage_FormStore(this,null, this.field_searching.dossierPatientCriteria,this.field_searching.dossierPatientForm);
      if(this.field_searching.dossierPatientCriteria){
        this.getDossierPatient()
        this.nzInitDataTable();
        this.loadDossierPatientData();
      }else{
        this.nzSearch(this.field_searching.dossierPatientForm.value);
      }
    }

    this.messageReceived();
  }

  init() {
    this.dossierPatientSize = 0
    this.dossierPatientList = []
    this.nzInitDataTable();
    this.loadDossierPatientData();
  }

 getDossierPatient(){
//   const subscription = this.dossierPatientService
//   .getDossierPatientById(1724)
//   .subscribe(
//     (paginatedList) => {
//     },
//     (error) => {
//       this.showError(error.status, error.message);
//     }
//   );
// this.subscription.add(subscription);
 }
  // loadDossierPatientData() {
  //   const page: number = this.nzFirstItem - 1;
  //  let demandeDocumentCriteria=new DossierDossierPatientCriteria();
  //   const subscription = this.dossierPatientService
  //     .listDossierPatients(this.field_searching.dossierPatientCriteria)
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
  loadDossierPatientData() {
    // const page: number = this.nzFirstItem - 1;
    this.getPaginationParams(this.field_searching.dossierPatientCriteria, this.page-1, this.maxResult, this.nzSortFieldItem, this.nzSortOrderItem);

    //transform data to tag form
    this.nzListTagCritier = this.formStore.storeTagCritier(this.field_searching.dossierPatientForm,['dateBetweenFrom','dateBetweenTo'])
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
    this.field_searching.dossierPatientForm.patchValue(this.field_searching.dossierPatientForm.value)
    this.field_searching.dossierPatientCriteria.sortField = "nom";
    this.field_searching.dossierPatientCriteria.sortOrder = "asc";
    this.field_searching.dossierPatientCriteria.orderByAsc = ["nom","prenom"];
    const subscription = this.dossierPatientService.listDossierPatients(this.field_searching.dossierPatientCriteria)
      .subscribe(paginatedList => {
        this.dossierPatientList = paginatedList.list
        this.dossierPatientSize = paginatedList.dataSize
        this.nzPopulateData(paginatedList);
        this.loading =false
      }, error => {this.showError(error.status, error.message)});
    this.subscription.add(subscription);
  }

  reset() {
    this.field_searching.dossierPatientForm.reset({ actif: '', autoChargee: '' });
    this.field_searching.dossierPatientCriteria=new DossierPatientCriteria()
    this.field_searching.resetCheckBox()
    this.init();
  }



  //action
  closeDossierPatient(){
    this.M_Dossier_Patient_S.action_ecran = Entity_action.NONE
    this.visible_drawer = false
  }

  viewPatient(event: any) {
    if(this.M_Dossier_Patient_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/dossierPatient/view', event.id]);
    }else{
      this.M_Dossier_Patient_S.action_ecran = Entity_action.VIEW
      this.M_Dossier_Patient_S.params = event
      this.visible_drawer = true
    }
  }
  viewDossierPatient(event: any){
    this.dossierPatientService.dossierPatient = event;
    this.router.navigate(['/dashboard/patient/dossier_patient/'+event.id+'/daignostic']);

  }
  editPatient(event: any) {
    if(this.M_Dossier_Patient_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/dossierPatient/edit', event.id]);
    }else{
      this.M_Dossier_Patient_S.action_ecran = Entity_action.EDIT
      this.M_Dossier_Patient_S.params=event;
      this.visible_drawer = true
    }
  }
  addDossierPatient(){
    if(this.M_Dossier_Patient_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/dossierPatient/add'])
    }else{
      this.M_Dossier_Patient_S.action_ecran = Entity_action.ADD
      this.visible_drawer = true
    }
  }
   //drawer action all notification of action in entity you will get in here
   messageReceived(){
    this.M_Dossier_Patient_S.lisner_brodcast_observable
      .subscribe(message => {

        switch (message.code) {
          case Code_Dossier_Patient_Message.ADD_Dossier_Patient:
            this.init();
            this.closeDossierPatient()
            break;
          case Code_Dossier_Patient_Message.EDIT_Dossier_Patient:
            this.init();
            this.closeDossierPatient()
            break;
          case Code_Dossier_Patient_Message.DEL_Dossier_Patient:
            this.init();
            this.closeDossierPatient()
            break;
          case Code_Dossier_Patient_Message.VIEW_Dossier_Patient:
            this.closeDossierPatient()
            break;
          case Code_Dossier_Patient_Message.CLOSE_Dossier_Patient:
            this.closeDossierPatient()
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
         this.dossierPatientService.deleteDossierPatient(this.nzSelectedList)
         .subscribe(() => {
           this.nzInitDataTable();
           this.loadDossierPatientData();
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
  this.loadDossierPatientData();
}
  override nzExport(id, fileType) {
  const columns: any[] = this.getTableColumns(id);
  if (columns && columns.length > 0) {
    this.addBusy();
    this.field_searching.formToCriteria(this.field_searching.dossierPatientForm.value);
    this.field_searching.dossierPatientCriteria.exportModel = { 'columnModels': columns, 'fileType': fileType };
    const subscription = this.dossierPatientService.exportDossierPatients(this.field_searching.dossierPatientCriteria)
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

  onPageIndexChange(event) {
    this.page = event;
    this.loadDossierPatientData()
  }

  onPageSizeChange(event) {
    this.maxResult = event
    this.loadDossierPatientData()
  }
}

