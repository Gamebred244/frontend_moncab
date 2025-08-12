import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { DossierPatient, Encaissement, Facture } from '@core/models';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { DossierPatientService, EncaissementService, FactureService } from '@core/services';
import { MedicamentService } from '@core/services/medicament/medicament.service';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { Message_Facture_Service } from '../../shared/message_facture_service.service';
import { Message_Encaissement_Service } from '../shared/message_encaissement_service.service';


@Component({
  selector: 'app-encaissement-add',
  templateUrl: './encaissement-add.component.html',
  styleUrls: ['./encaissement-add.component.scss']
})
export class EncaissementAddComponent extends BaseComponent implements OnInit {

  // @Input()
  // set facture_(value){
  //   this.facture = value;
  // }
  facture:Facture;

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

    private factureService: FactureService,
    private cdRef: ChangeDetectorRef,
    private M_Encaissement_S:Message_Encaissement_Service,
    private M_Facture_S:Message_Facture_Service,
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
    this.loadFacture()

  }

  loadFacture() {

    const id=this.M_Facture_S.params.id
    const subscription = this.factureService.getFacture(id)
      .subscribe(facture => {
        this.facture = facture;
        this.patchValues()
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }

  patchValues() {
    if (this.facture) {
      this.encaissementForm.controls['totalEncaissement'].setValue(this.facture.totalFacture);
      this.encaissementForm.controls['montantReste'].setValue(this.facture.montantRestant);
      this.encaissementForm.controls['montantPayer'].valueChanges.subscribe((a)=>{
        this.calculReset()
      })
    }
  }
  calculReset(){
      this.encaissementForm.controls['montantReste'].setValue(
        this.facture.montantRestant - this.encaissementForm.controls['montantPayer'].value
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
        this.encaissement.facture=this.facture;
        // this.encaissement.factureListToAdd= this.listOfFacture;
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
              if(this.M_Facture_S.modeEcran==this.mode_ecran.ECRAN){
                this.router.navigate(['/referentiel/encaissement/view', id]);
              }else{
                this.M_Encaissement_S.addEncaissement(success)
                this.M_Facture_S.action_ecran = Entity_action.VIEW
                this.M_Facture_S.params.id = this.facture.id
                this.M_Facture_S.params.tabs = 2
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
      this.router.navigate(["/referentiel/facture/list"]);
    }else{
      this.M_Encaissement_S.closeActionEncaissement(true)
      this.M_Facture_S.action_ecran = Entity_action.VIEW
      this.M_Facture_S.params.id = this.facture.id
      this.M_Facture_S.params.tabs = 2
    }

  }


  /* start list multiple interaction */
  encaissementsSelected: Array<any> = [];
  putEncaissementsList(encaissementsListSelected: Array<Encaissement>) {
    this.encaissementsSelected = encaissementsListSelected;
  }
  //table of billing

  editId: Facture | null = null;
  listOfFacture: Facture[] = [];

  startEdit(data: Facture): void {
    this.editId = data;
  }



  deleteRow(id: number): void {
    this.listOfFacture = this.listOfFacture.filter(d => d.id !== id);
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
