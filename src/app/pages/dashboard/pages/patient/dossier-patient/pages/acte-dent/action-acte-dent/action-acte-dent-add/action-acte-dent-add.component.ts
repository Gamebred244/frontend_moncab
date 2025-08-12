import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { ActeDent, ActionActeDent, Facture } from '@core/models';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { ActionActeDentService, DossierPatientService } from '@core/services';
import { MedicamentService } from '@core/services/medicament/medicament.service';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { Message_ActeDent_Service } from '../../shared/message_acte-dent_service.service';
import { Message_ActionActeDent_Service } from '../shared/message_action_acte_dent_service.service';


@Component({
  selector: 'app-action-acte-dent-add',
  templateUrl: './action-acte-dent-add.component.html',
  styleUrls: ['./action-acte-dent-add.component.scss']
})
export class ActionActeDentAddComponent extends BaseComponent implements OnInit {

  @Input()
   set acteDent_(value){
     this.acteDent = value;
     this.patchValues()
   }
  facture:Facture;
  acteDent:ActeDent;
  toDay = new Date();

  private subscription: Subscription = new Subscription();
  private actionActeDent: ActionActeDent;
  saveAndQuit: boolean;
  dossierPatientId  :number;

  get _mode_ecran(){
    return  this.M_ActionActeDent_S.modeEcran
  }
  upDownIcon:boolean;
  //start declaration list
  radioList: { name: string; displayText: string; }[];
  medicamentList: any[];
  isMedicamentLoading:boolean;

  //end declaration list
  //start declaration form
  actionActeDentForm: FormGroup;
  createForm= () => {
    this.actionActeDentForm = this.fb.group({
      dateActe: [ new Date()],
      dents:[null],
      natureActe : ['']
    });

  }
  //end declaration form

  constructor(private fb: FormBuilder,

    private actionActeDentService: ActionActeDentService,
    private cdRef: ChangeDetectorRef,
    private M_ActionActeDent_S:Message_ActionActeDent_Service,
    private M_ActeDent_S:Message_ActeDent_Service,
    private dossierPatientService:DossierPatientService,
    private medicamentService: MedicamentService,
   ) {
    super();
    this.createForm();
    this.changeFormInvalide(this.actionActeDentForm);
  }

  ngOnInit() {
    const paramIds = this.getParams(this.router.routerState.snapshot.root)
    this.dossierPatientId =(paramIds && paramIds['id']) ? paramIds['id'] : null;
    if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
      this.init();
    } else {
       this.showUnauthorizedError(true);
     }
  }

  init() {
    this.actionActeDent = new ActionActeDent();
    this.initData();
    this.saveAndQuit = true;
  }

  initData() {
    this.actionActeDentsSelected=[];
    this.acteDent = this.M_ActionActeDent_S.params
  }

  patchValues() {
    if (this.acteDent) {
      // this.actionActeDentForm.controls['totalActionActeDent'].setValue(this.facture.totalFacture);
      // this.actionActeDentForm.controls['montantReste'].setValue(this.facture.montantRestant);
      // this.actionActeDentForm.controls['montantPayer'].valueChanges.subscribe((a)=>{
      //   this.calculReset()
      // })
    }
  }
  
  calculReset(){
      this.actionActeDentForm.controls['montantReste'].setValue(
        this.facture.montantRestant - this.actionActeDentForm.controls['montantPayer'].value
      );
  }
  saveActionActeDent(actionActeDentForm: any, saveAndQuit?: boolean) {

    this.validateFormActionActeDent(this.actionActeDentForm);
    if (this.actionActeDentForm.valid) {
      if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.actionActeDent, this.actionActeDentForm.getRawValue());
        if (this.actionActeDentForm.controls["dateActe"].value instanceof Date) {
          const d: Date = this.actionActeDentForm.controls["dateActe"].value;
          if (d && typeof d != "string") {
            this.actionActeDent.dateActe = moment(d).format(
              this.nzDateConfig.dateTimeBackEnd
            );
          }
        }
        // this.actionActeDent.facture=this.facture;
        // this.actionActeDent.actionActeDentListToAdd= this.listOfActionActeDent;
        // if (this.actionActeDentForm.controls['medicament'].value && this.actionActeDentForm.controls['medicament'].value.length > 0) {
        //   this.actionActeDent.medicament = this.actionActeDentForm.controls['medicament'].value;
        // } else {
        //     this.actionActeDent.medicament = null;
        // }
        this.actionActeDent.acteDent = new ActeDent(this.acteDent.id);
        const subscription = this.actionActeDentService.saveActionActeDent(this.actionActeDent)
          .subscribe(success => {
            this.showInfo('common.message.create.info');
            if (saveAndQuit) {
              const id = success;
              if(this.M_ActionActeDent_S.modeEcran==this.mode_ecran.ECRAN){
                this.router.navigate(['/referentiel/actionActeDent/view', id]);
              }else{
                this.M_ActionActeDent_S.addActionActeDent(success)
                this.M_ActeDent_S.action_ecran = Entity_action.VIEW
                this.M_ActeDent_S.params.id = this.acteDent.id
                this.M_ActeDent_S.params.tabs = 1
              }

            }
            this.reset();
          }, error => this.handleError(error));
        this.subscription.add(subscription);
       } else {
         this.showUnauthorizedError();
       }
    }
  }

  validateFormActionActeDent(form) {
    this.detectInvalideFormControle(form);
  }

  reset() {

    this.actionActeDentForm.reset({
      dateActionActeDent: [ null],
      totalActionActeDent:[0],
      montantPayer:[0],
      montantReste:[0],
    });
    this.resetValidateForm(this.actionActeDentForm);
    this.init();
  }
  retour(){
    if(this.M_ActionActeDent_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/facture/list"]);
    }else{
      this.M_ActionActeDent_S.closeActionActionActeDent(true)
      this.M_ActeDent_S.action_ecran = Entity_action.VIEW
      this.M_ActeDent_S.params.id = this.acteDent.id
    }

  }


  /* start list multiple interaction */
  actionActeDentsSelected: Array<any> = [];
  putActionActeDentsList(actionActeDentsListSelected: Array<ActionActeDent>) {
    this.actionActeDentsSelected = actionActeDentsListSelected;
  }
  //table of billing

  editId: ActionActeDent | null = null;
  listOfActionActeDent: ActionActeDent[] = [];

  startEdit(data: ActionActeDent): void {
    this.editId = data;
  }



  deleteRow(id: number): void {
    this.listOfActionActeDent = this.listOfActionActeDent.filter(d => d.id !== id);
  }


  updateActionActeDentsList(receivedData: any) {
    // const domaineId = this.actionActeDentsSelected[index].id;
    // this.actionActeDentsSelected.splice(receivedData.index, 1);
    this.actionActeDentsSelected = receivedData.list;
  //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  setDentel(event){
    this.actionActeDentForm.controls['dents'].setValue(event)
  }
}
interface ItemData {
  id: string;
  name: string;
  age: string;
  address: string;
}
