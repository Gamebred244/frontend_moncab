import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { ActeDent, ActeDentCriteria, DossierPatient, Facture } from '@core/models';
import { ActeDentService, DossierPatientService, FactureService } from '@core/services';
import { MedicamentService } from '@core/services/medicament/medicament.service';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { Message_Facture_Service } from '../shared/message_facture_service.service';


@Component({
  selector: 'app-facture-add',
  templateUrl: './facture-add.component.html',
  styleUrls: ['./facture-add.component.scss']
})
export class FactureAddComponent extends BaseComponent implements OnInit {

  private subscription: Subscription = new Subscription();
  private facture: Facture;
  saveAndQuit: boolean;
  dossierPatientId  :number;

  get _mode_ecran(){
    return  this.M_Facture_S.modeEcran
  }
  upDownIcon:boolean;
  //start declaration list
  radioList: { name: string; displayText: string; }[];
  medicamentList: any[];
  isMedicamentLoading:boolean;

  //end declaration list
  //start declaration form
  factureForm: FormGroup;
  createForm= () => {
    this.factureForm = this.fb.group({
      dateFacture: [ new Date()],
      totalFacture:[{value: 0, disabled: true}],
      montantPayer:[{value: 0, disabled: true}],
      montantRestant:[{value: '', disabled: true}],
      medicamentList:[null],
      numero:['',Validators.required]
    });

  }
  //end declaration form

  constructor(private fb: FormBuilder,

    private acteDentService: ActeDentService,
    private cdRef: ChangeDetectorRef,
    private M_Facture_S:Message_Facture_Service,
    private dossierPatientService:DossierPatientService,
    private factureService: FactureService,
    private medicamentService: MedicamentService,
   ) {
    super();
    this.createForm();
    this.changeFormInvalide(this.factureForm);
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
    this.facture = new Facture();
    this.initData();
    this.saveAndQuit = true;
    this.loadActeDentData()
    this.getNumeroFacture()
  }

  initData() {
    this.facturesSelected=[];
  }


  saveFacture(factureForm: any, saveAndQuit?: boolean) {

    this.validateFormFacture(this.factureForm);
    if (this.factureForm.valid) {
      if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.facture, this.factureForm.getRawValue());
        debugger;
        if (this.factureForm.controls["dateFacture"].value instanceof Date) {
          const d: Date = this.factureForm.controls["dateFacture"].value;
          if (d && typeof d != "string") {
            this.facture.dateFacture = moment(d).format(
              this.nzDateConfig.dateTimeBackEnd
            );
          }
        }
        this.facture.acteDentListToAdd= this.listOfActeDent.filter(a=>a.isFacture);
        // if (this.factureForm.controls['medicament'].value && this.factureForm.controls['medicament'].value.length > 0) {
        //   this.facture.medicament = this.factureForm.controls['medicament'].value;
        // } else {
        //     this.facture.medicament = null;
        // }
        this.facture.dossierPatient = new DossierPatient(this.dossierPatientService.dossierPatient.id);
        const subscription = this.factureService.saveFacture(this.facture)
          .subscribe(success => {
            this.showInfo('common.message.create.info');
            if (saveAndQuit) {
              const id = success;
              if(this.M_Facture_S.modeEcran==this.mode_ecran.ECRAN){
                this.router.navigate(['/referentiel/facture/view', id]);
              }else{
                this.M_Facture_S.addFacture(success)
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
  loadActeDentData() {
    const acteDentCriteria = new ActeDentCriteria();
    // acteDentCriteria.factureIsNull = true;
    acteDentCriteria.maxResults = 1000;
    acteDentCriteria.page = 0;
    acteDentCriteria.sortField = 'id';
    acteDentCriteria.sortOrder = 'desc';
    acteDentCriteria.dossierPatientId = this.dossierPatientId
    acteDentCriteria.factureIsNull = true
    const subscription = this.acteDentService.findActeDentsByCriteria(acteDentCriteria)
      .subscribe({next:(list) => {

        if(list.length>0){
          this.listOfActeDent = list;
          this.listOfActeDent.forEach(a=>{
            a.isFacture = true;
          })
          this._selectAllisFacture = true
          this.calculTotal()
          // this.factureForm.controls['montantPayer'].valueChanges.subscribe((a)=>{
          // this.calculTotal()
          // });
        }
      }, error : (error)=> {this.showError(error.status, error.message)}});
    this.subscription.add(subscription);
  }
  validateFormFacture(form) {
    this.detectInvalideFormControle(form);
  }

  reset() {

    this.factureForm.reset({
      ordre: 1,
      actif: true
    });
    this.resetValidateForm(this.factureForm);
    this.init();
  }
  retour(){
    if(this.M_Facture_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/facture/list"]);
    }else{
      this.M_Facture_S.closeActionFacture(true)
    }

  }


  /* start list multiple interaction */
  facturesSelected: Array<any> = [];
  putFacturesList(facturesListSelected: Array<Facture>) {
    this.facturesSelected = facturesListSelected;
  }
  //table of billing

  editId: ActeDent | null = null;
  listOfActeDent: ActeDent[] = [];

  startEdit(data: ActeDent): void {
    this.editId = data;
  }

  updateListActeDent(): void {
      const dataList = [...this.listOfActeDent]
      this.listOfActeDent=[];
      this.listOfActeDent=[...dataList]
      this.calculTotal();
  }

  deleteRow(id: number): void {
    this.listOfActeDent = this.listOfActeDent.filter(d => d.id !== id);
  }

  calculTotal(){
    if(this.listOfActeDent.length>0){
      const acteFacture =  this.listOfActeDent.filter(a=>a.isFacture);

      const aPayer = (acteFacture.length>0)  ? acteFacture.map(a=>a.aPayer).reduce((x, y) => x + y) : 0;
      this.factureForm.controls['totalFacture'].setValue(aPayer)

      const montantEncaisser = (acteFacture.length>0)  ? acteFacture.map(a=>a.montantEncaisser).reduce((x, y) => x + y) : 0;
      this.factureForm.controls['montantPayer'].setValue(montantEncaisser)

      const montantRestant =  aPayer - montantEncaisser
      this.factureForm.controls['montantRestant'].setValue(montantRestant)
      
    }
  }
  isFacture(acte:ActeDent){
    acte.isFacture= !acte.isFacture;
    const index = this.listOfActeDent.findIndex(a=>a.id==acte.id)
    if(index!=-1){
      this.listOfActeDent[index]=acte;
    }
    const indexIsFactureAll = this.listOfActeDent.findIndex(a=>!a.isFacture);

      this._selectAllisFacture =(indexIsFactureAll==-1)

    this.updateListActeDent();
  }
  _selectAllisFacture:boolean;
  selectAllisFacture(){
    this.listOfActeDent.forEach(a=>{
      a.isFacture=!a.isFacture;
    })
    this._selectAllisFacture = !this._selectAllisFacture
  }
  updateFacturesList(receivedData: any) {
    // const domaineId = this.facturesSelected[index].id;
    // this.facturesSelected.splice(receivedData.index, 1);
    this.facturesSelected = receivedData.list;
  //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  getNumeroFacture() {

    const subscription = this.factureService.getNumeroFacture()
      .subscribe(data => {
        this.factureForm.controls['numero'].setValue(data.numero)
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }
}
interface ItemData {
  id: string;
  name: string;
  age: string;
  address: string;
}
