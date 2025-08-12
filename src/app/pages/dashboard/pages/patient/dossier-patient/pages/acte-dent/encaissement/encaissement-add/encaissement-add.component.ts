import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { ActeDent, DossierPatient, Encaissement } from '@core/models';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { ActeDentService, DossierPatientService, EncaissementService } from '@core/services';
import { MedicamentService } from '@core/services/medicament/medicament.service';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { Message_ActeDent_Service } from '../../shared/message_acte-dent_service.service';
import { Message_Encaissement_Service } from '../shared/message_encaissement_service.service';


@Component({
  selector: 'app-encaissement-add',
  templateUrl: './encaissement-add.component.html',
  styleUrls: ['./encaissement-add.component.scss']
})
export class EncaissementAddComponent extends BaseComponent implements OnInit {

  // @Input()
  // set acteDent_(value){
  //   this.acteDent = value;
  // }
  acteDent:ActeDent;

  private subscription: Subscription = new Subscription();
  private encaissement: Encaissement;
  saveAndQuit: boolean;
  dossierPatientId  :number;

  get _mode_ecran(){
    return  this.M_Encaissement_S.modeEcran
  }
  upDownIcon:boolean;
  //start declaration list
  radioList: { name: string; displayText: string; }[];
  medicamentList: any[];
  isMedicamentLoading:boolean;

  //end declaration list
  //start declaration form
  encaissementForm: FormGroup;
  createForm= () => {
    this.encaissementForm = this.fb.group({
      dateEncaissement: [ new Date()],
      totalEncaissement:[{value: 0, disabled: true}],
      montantPayer:[0],
      montantReste:[{value: 0, disabled: true}],
    });

  }
  //end declaration form

  constructor(private fb: FormBuilder,

    private acteDentService: ActeDentService,
    private cdRef: ChangeDetectorRef,
    private M_Encaissement_S:Message_Encaissement_Service,
    private M_ActeDent_S:Message_ActeDent_Service,
    private dossierPatientService:DossierPatientService,
    private encaissementService: EncaissementService,
    private medicamentService: MedicamentService,
   ) {
    super();
    this.createForm();
    this.changeFormInvalide(this.encaissementForm);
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
    this.encaissement = new Encaissement();
    this.initData();
    this.saveAndQuit = true;
  }

  initData() {
    this.encaissementsSelected=[];
    this.loadActeDent()
  }

  patchValues() {
    console.log(this.acteDent)
    if (this.acteDent) {
      this.encaissementForm.controls['totalEncaissement'].setValue(this.acteDent.aPayer);
      this.encaissementForm.controls['montantReste'].setValue(this.acteDent.reste);
      this.encaissementForm.controls['montantPayer'].valueChanges.subscribe((a)=>{
        this.calculReset()
      })
    }
  }
  calculReset(){
      this.encaissementForm.controls['montantReste'].setValue(
        this.acteDent.reste - this.encaissementForm.controls['montantPayer'].value
      );
  }
  saveEncaissement(encaissementForm: any, saveAndQuit?: boolean) {

    this.validateFormEncaissement(this.encaissementForm);
    if (this.encaissementForm.valid) {
      if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.encaissement, this.encaissementForm.getRawValue());
        if (this.encaissementForm.controls["dateEncaissement"].value instanceof Date) {
          const d: Date = this.encaissementForm.controls["dateEncaissement"].value;
          if (d && typeof d != "string") {
            this.encaissement.dateEncaissement = moment(d).format(
              this.nzDateConfig.dateTimeBackEnd
            );
          }
        }
        this.encaissement.acteDent=this.acteDent;
        // this.encaissement.acteDentListToAdd= this.listOfActeDent;
        // if (this.encaissementForm.controls['medicament'].value && this.encaissementForm.controls['medicament'].value.length > 0) {
        //   this.encaissement.medicament = this.encaissementForm.controls['medicament'].value;
        // } else {
        //     this.encaissement.medicament = null;
        // }
        this.encaissement.dossierPatient = new DossierPatient(this.dossierPatientService.dossierPatient.id);
        const subscription = this.encaissementService.saveEncaissement(this.encaissement)
          .subscribe(success => {
            this.showInfo('common.message.create.info');
            if (saveAndQuit) {
              const id = success;
              if(this.M_ActeDent_S.modeEcran==this.mode_ecran.ECRAN){
                this.router.navigate(['/referentiel/encaissement/view', id]);
              }else{
                this.M_Encaissement_S.addEncaissement(success)
                this.M_ActeDent_S.action_ecran = Entity_action.VIEW
                this.M_ActeDent_S.params.id = this.acteDent.id
                this.M_ActeDent_S.params.tabs = 2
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

  validateFormEncaissement(form) {
    this.detectInvalideFormControle(form);
  }

  reset() {

    this.encaissementForm.reset({
      dateEncaissement: [ null],
      totalEncaissement:[0],
      montantPayer:[0],
      montantReste:[0],
    });
    this.resetValidateForm(this.encaissementForm);
    this.init();
  }
  retour(){
    if(this.M_Encaissement_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/acteDent/list"]);
    }else{
      this.M_Encaissement_S.closeActionEncaissement(true)
      this.M_ActeDent_S.action_ecran = Entity_action.VIEW
      this.M_ActeDent_S.params.id = this.acteDent.id
      this.M_ActeDent_S.params.tabs = 2
    }

  }


  /* start list multiple interaction */
  encaissementsSelected: Array<any> = [];
  putEncaissementsList(encaissementsListSelected: Array<Encaissement>) {
    this.encaissementsSelected = encaissementsListSelected;
  }
  //table of billing

  editId: ActeDent | null = null;
  listOfActeDent: ActeDent[] = [];

  startEdit(data: ActeDent): void {
    this.editId = data;
  }



  deleteRow(id: number): void {
    this.listOfActeDent = this.listOfActeDent.filter(d => d.id !== id);
  }

  loadActeDent() {

    const id=this.M_ActeDent_S.params.id
    const subscription = this.acteDentService.getActeDent(id)
      .subscribe(acteDent => {
        this.acteDent = acteDent;
        this.patchValues()
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }

  updateEncaissementsList(receivedData: any) {
    // const domaineId = this.encaissementsSelected[index].id;
    // this.encaissementsSelected.splice(receivedData.index, 1);
    this.encaissementsSelected = receivedData.list;
  //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
interface ItemData {
  id: string;
  name: string;
  age: string;
  address: string;
}
