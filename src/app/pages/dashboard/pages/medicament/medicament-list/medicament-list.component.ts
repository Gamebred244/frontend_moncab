import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { nzTableFunction } from '@components/customized-ngZorro/nz-table-function/nztable';
import { Medicament, MedicamentCriteria } from '@core/models';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { MedicamentService } from '@core/services';
import { Subscription } from 'rxjs';
import { Code_Medicament_Message, Message_Medicament_Service } from '../shared/message_medicament_service.service';
import { FieldSearchingMedicamentListComponent } from './field_searching/field_searching.component';

@Component({
  selector: 'app-medicament-list',
  templateUrl: './medicament-list.component.html',
  styleUrls: ['./medicament-list.component.scss']
})
export class MedicamentListComponent extends nzTableFunction<Medicament> implements OnInit, OnDestroy {
  @ViewChild('field_searching')  field_searching:FieldSearchingMedicamentListComponent;

  medicamentForm: FormGroup;
  showCompleteForm = false
  // drawer attrib
  visible_drawer: boolean;
  action_ecran:Entity_action;
  override loading: boolean;
  get _action_ecran(){
    return  this.M_Medicament_S.action_ecran
  }
  // end drawer attrib

  private subscription: Subscription = new Subscription();


  nzFilterListActif = [
    { text: 'Oui', value: true },
    { text: 'Non', value: false }
  ];


  constructor(private M_Medicament_S:Message_Medicament_Service,
    private medicamentService: MedicamentService,
    private cdRef: ChangeDetectorRef,
    private fb: FormBuilder
  ) {
    super(Medicament,'loadMedicamentData','field_searching');
    this.component=this;
    this.createForm();
   }

   createForm = () => {
    this.medicamentForm = this.fb.group({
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
      this.field_searching.medicamentCriteria = this.formStore.getValueInSessionStorage_FormStore(this,null, this.field_searching.medicamentCriteria,this.field_searching.medicamentForm);
      if(this.field_searching.medicamentCriteria){
        this.getMedicament()
        this.nzInitDataTable();
        this.loadMedicamentData();
      }else{
        this.nzSearch(this.field_searching.medicamentForm.value);
      }
    }

    this.messageReceived();
  }

  init() {
    this.nzInitDataTable();
    this.loadMedicamentData();
  }

 getMedicament(){
//   const subscription = this.medicamentService
//   .getMedicamentById(1724)
//   .subscribe(
//     (paginatedList) => {
//     },
//     (error) => {
//       this.showError(error.status, error.message);
//     }
//   );
// this.subscription.add(subscription);
 }
  // loadMedicamentData() {
  //   const page: number = this.nzFirstItem - 1;
  //  let demandeDocumentCriteria=new MedicamentCriteria();
  //   const subscription = this.medicamentService
  //     .listMedicaments(this.field_searching.medicamentCriteria)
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
  loadMedicamentData() {
    const page: number = this.nzFirstItem - 1;
    this.getPaginationParams(this.field_searching.medicamentCriteria, page, this.nzRowsItem, this.nzSortFieldItem, this.nzSortOrderItem);

    //transform data to tag form
    this.nzListTagCritier = this.formStore.storeTagCritier(this.field_searching.medicamentForm,['dateBetweenFrom','dateBetweenTo'])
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
    this.field_searching.medicamentForm.patchValue(this.field_searching.medicamentForm.value)
    const subscription = this.medicamentService.paginatedListMedicaments(this.field_searching.medicamentCriteria)
      .subscribe(paginatedList => {
        this.nzPopulateData(paginatedList);
        this.loading =false
      }, error => {this.showError(error.status, error.message)});
    this.subscription.add(subscription);
  }

  reset() {
    this.field_searching.medicamentForm.reset({ actif: '', autoChargee: '' });
    this.field_searching.medicamentCriteria=new MedicamentCriteria()
    this.field_searching.resetCheckBox()
    this.init();
  }



  //action
  closeMedicament(){
    this.M_Medicament_S.action_ecran = Entity_action.NONE
    this.visible_drawer = false
  }

  viewMedicament(event: any) {
    if(this.M_Medicament_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/medicament/view', event.id], { queryParams: { b_: 1 } });
    }else{
      this.M_Medicament_S.action_ecran = Entity_action.VIEW
      this.M_Medicament_S.params = event
      this.visible_drawer = true
    }
  }
  editMedicament(event: any) {
    if(this.M_Medicament_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/medicament/edit', event.id], { queryParams: { b_: 1 } });
    }else{
      this.M_Medicament_S.action_ecran = Entity_action.EDIT
      this.M_Medicament_S.params=event;
      this.visible_drawer = true
    }
  }
  addMedicament(){
    if(this.M_Medicament_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/medicament/add'])
    }else{
      this.M_Medicament_S.action_ecran = Entity_action.ADD
      this.visible_drawer = true
    }
  }
   //drawer action all notification of action in entity you will get in here
   messageReceived(){
    this.M_Medicament_S.lisner_brodcast_observable
      .subscribe(message => {

        switch (message.code) {
          case Code_Medicament_Message.ADD_Medicament:
            this.init();
            this.closeMedicament()
            break;
          case Code_Medicament_Message.EDIT_Medicament:
            this.init();
            this.closeMedicament()
            break;
          case Code_Medicament_Message.DEL_Medicament:
            this.init();
            this.closeMedicament()
            break;
          case Code_Medicament_Message.VIEW_Medicament:
            this.closeMedicament()
            break;
          case Code_Medicament_Message.CLOSE_Medicament:
            this.closeMedicament()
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
         this.medicamentService.deleteMedicament(this.nzSelectedList)
         .subscribe(() => {
           this.nzInitDataTable();
           this.loadMedicamentData();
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
  this.loadMedicamentData();
}
  override nzExport(id, fileType) {
  const columns: any[] = this.getTableColumns(id);
  if (columns && columns.length > 0) {
    this.addBusy();
    this.field_searching.formToCriteria(this.field_searching.medicamentForm.value);
    this.field_searching.medicamentCriteria.exportModel = { 'columnModels': columns, 'fileType': fileType };
    const subscription = this.medicamentService.exportMedicaments(this.field_searching.medicamentCriteria)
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

