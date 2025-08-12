import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ModalParams } from '@components/customized-ngZorro/nz-confim-modal/modal-params.model';
import { USER_CHOICE } from '@components/customized-ngZorro/nz-confim-modal/user-choice.enum';
import { nzTableFunction } from '@components/customized-ngZorro/nz-table-function/nztable';
import { Facture, FactureCriteria } from '@core/models';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { FactureService } from '@core/services';
import { Subscription } from 'rxjs';
import { Code_Facture_Message, Message_Facture_Service } from '../shared/message_facture_service.service';
import { FieldSearchingFactureListComponent } from './field_searching/field_searching.component';

@Component({
  selector: 'app-facture-list',
  templateUrl: './facture-list.component.html',
  styleUrls: ['./facture-list.component.scss']
})
export class FactureListComponent extends nzTableFunction<Facture> implements OnInit, OnDestroy {
  @ViewChild('field_searching')  field_searching:FieldSearchingFactureListComponent;

  factureForm: FormGroup;
  showCompleteForm = false
  // drawer attrib
  visible_drawer: boolean;
  action_ecran:Entity_action;
  override loading: boolean;
  factureSelected: any;
  get _action_ecran(){
    return  this.M_Facture_S.action_ecran
  }
  // end drawer attrib

  private subscription: Subscription = new Subscription();
  dossier_patient_id: number

  nzFilterListActif = [
    { text: 'Oui', value: true },
    { text: 'Non', value: false }
  ];


  constructor(private M_Facture_S:Message_Facture_Service,
    private factureService: FactureService,
    private cdRef: ChangeDetectorRef,
    private fb: FormBuilder
  ) {
    super(Facture,'loadFactureData','field_searching');
    this.component=this;
    this.createForm();
   }

   createForm = () => {
    this.factureForm = this.fb.group({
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
      this.field_searching.factureCriteria = this.formStore.getValueInSessionStorage_FormStore(this,null, this.field_searching.factureCriteria,this.field_searching.factureForm);
      this.field_searching.factureCriteria.dossierPatientId = this.dossier_patient_id;
      if(this.field_searching.factureCriteria){
        this.nzInitDataTable();
        // this.loadFactureData();
      }else{
        this.nzSearch(this.field_searching.factureForm.value);
      }
    }

    this.messageReceived();
    this.init()
  }

  init() {
    this.nzInitDataTable();

    this.loadFactureData();
  }


  loadFactureData() {
    const page: number = this.nzFirstItem - 1;
    this.getPaginationParams(this.field_searching.factureCriteria, page, this.nzRowsItem, this.nzSortFieldItem, this.nzSortOrderItem);

    //transform data to tag form
    this.nzListTagCritier = this.formStore.storeTagCritier(this.field_searching.factureForm,['dateFactureFrom','dateFactureTo'])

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
    this.field_searching.factureForm.patchValue(this.field_searching.factureForm.value)
    const subscription = this.factureService.listFactures(this.field_searching.factureCriteria)
      .subscribe(paginatedList => {
        this.nzPopulateData(paginatedList);
        this.loading =false
      }, error => {this.showError(error.status, error.message)});
    this.subscription.add(subscription);
  }

  reset() {
    this.field_searching.factureForm.reset();
    this.field_searching.factureCriteria=new FactureCriteria()
    this.field_searching.factureCriteria.dossierPatientId = this.dossier_patient_id;
    this.field_searching.resetCheckBox()
    this.init();
  }



  //action
  closeFacture(){
    this.M_Facture_S.action_ecran = Entity_action.NONE
    this.visible_drawer = false
  }

  viewFacture(event: any) {
    if(this.M_Facture_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/facture/view', event.id], { queryParams: { b_: 1 } });
    }else{
      this.M_Facture_S.action_ecran = Entity_action.VIEW
      this.M_Facture_S.params = event
      this.visible_drawer = true
    }
  }
  encaisse(event: any) {
    // if(this.M_Facture_S.modeEcran==this.mode_ecran.ECRAN){
    //   this.router.navigate(['/referentiel/facture/edit', event.id], { queryParams: { b_: 1 } });
    // }else{
      this.M_Facture_S.action_ecran = Entity_action.ENCAISSEMENT_ADD
      this.M_Facture_S.params=event;
      this.visible_drawer = true;
      this.factureSelected= event;
    // }
  }
  addFacture(){
    if(this.M_Facture_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(['/referentiel/facture/add'])
    }else{
      this.M_Facture_S.action_ecran = Entity_action.ADD
      this.visible_drawer = true
    }
  }
   //drawer action all notification of action in entity you will get in here
   messageReceived(){
    this.M_Facture_S.lisner_brodcast_observable
      .subscribe(message => {

        switch (message.code) {
          case Code_Facture_Message.ADD_Facture:
            this.init();
            this.closeFacture()
            break;
          case Code_Facture_Message.EDIT_Facture:
            this.init();
            this.closeFacture()
            break;
          case Code_Facture_Message.DEL_Facture:
            this.init();
            this.closeFacture()
            break;
          case Code_Facture_Message.VIEW_Facture:
            this.closeFacture()
            break;
          case Code_Facture_Message.CLOSE_Facture:
            this.closeFacture()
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
         this.factureService.deleteFacture(this.nzSelectedList)
         .subscribe(() => {
           this.nzInitDataTable();
           this.loadFactureData();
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
  this.loadFactureData();
}
  override nzExport(id, fileType) {
  const columns: any[] = this.getTableColumns(id);
  if (columns && columns.length > 0) {
    this.addBusy();
    this.field_searching.formToCriteria(this.field_searching.factureForm.value);
    this.field_searching.factureCriteria.exportModel = { 'columnModels': columns, 'fileType': fileType };
    const subscription = this.factureService.exportFactures(this.field_searching.factureCriteria)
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
public generateFacture(id) {
  this.addBusy();
  const subscription = this.factureService.generateFacture(id).subscribe(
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

reload() {
  this.init()
}
}

