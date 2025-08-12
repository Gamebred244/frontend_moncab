import { ChangeDetectorRef, Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { ActeCriteria, Devis, Facture, LigneDevis } from '@core/models';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { DossierPatientService, LigneDevisService } from '@core/services';
import { ActeService } from '@core/services/acte/acte.service';
import { Subscription } from 'rxjs';
import { Message_Devis_Service } from '../../shared/message_devis_service.service';
import { Message_LigneDevis_Service } from '../shared/message_action_acte_dent_service.service';


@Component({
  selector: 'app-ligne-devis-add',
  templateUrl: './ligne-devis-add.component.html',
  styleUrls: ['./ligne-devis-add.component.scss']
})
export class LigneDevisAddComponent extends BaseComponent implements OnInit {

  @Output() ligneDevisToAdd :EventEmitter<LigneDevis> =new EventEmitter<LigneDevis>(); 

  facture:Facture;
  devis:Devis;
  toDay = new Date();

  private subscription: Subscription = new Subscription();
  private ligneDevis: LigneDevis;
  saveAndQuit: boolean;
  dossierPatientId  :number;

  acteList: any[];
  isActeLoading:boolean;

  get _mode_ecran(){
    return  this.M_LigneDevis_S.modeEcran
  }
  upDownIcon:boolean;
  //start declaration list
  radioList: { name: string; displayText: string; }[];
  medicamentList: any[];
  isMedicamentLoading:boolean;

  //end declaration list
  //start declaration form
  ligneDevisForm: FormGroup;
  createForm= () => {
    this.ligneDevisForm = this.fb.group({
      acte: [null],
      actes: [null],
      dents:[null],
      prix : [null]
    });

  }
  //end declaration form

  constructor(private fb: FormBuilder,

    private ligneDevisService: LigneDevisService,
    private cdRef: ChangeDetectorRef,
    private M_LigneDevis_S:Message_LigneDevis_Service,
    private M_Devis_S:Message_Devis_Service,
    private dossierPatientService:DossierPatientService,
    private acteService: ActeService
   ) {
    super();
    this.createForm();
    this.changeFormInvalide(this.ligneDevisForm);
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
    this.ligneDevis = new LigneDevis();
    this.initData();
    this.saveAndQuit = true;
  }

  initData() {
    this.ligneDevissSelected=[];
    if(!this.devis)
      this.devis = this.M_LigneDevis_S.params
  }

  
  calculReset(){
      this.ligneDevisForm.controls['montantReste'].setValue(
        this.facture.montantRestant - this.ligneDevisForm.controls['montantPayer'].value
      );
  }
  saveLigneDevis(ligneDevisForm: any, saveAndQuit?: boolean) {

    this.validateFormLigneDevis(this.ligneDevisForm);
    if (this.ligneDevisForm.valid) {
      if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.ligneDevis, this.ligneDevisForm.getRawValue());

        this.ligneDevis.actes = [this.ligneDevisForm.controls["acte"].value]
        this.ligneDevis.actesAsString = this.ligneDevisForm.controls["acte"].value.libelle
        //this.ligneDevis.devis = this.devis ? new Devis(this.devis.id) : null;

        this.ligneDevisToAdd.emit(this.ligneDevis)
        this.M_LigneDevis_S.addLigneDevis(this.ligneDevis)
       
        this.reset()
       } else {
         this.showUnauthorizedError();
       }
    }
  }

  validateFormLigneDevis(form) {
    this.detectInvalideFormControle(form);
  }

  reset() {

    this.ligneDevisForm.reset({
      acte: [null],
      actes: [null],
      dents:[null],
      prix : [null]
    });
    this.resetValidateForm(this.ligneDevisForm);
    this.init();
  }
  retour(){
    if(this.M_LigneDevis_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/facture/list"]);
    }else{
      this.M_LigneDevis_S.closeActionLigneDevis(true)
      if(this.devis)
        this.M_Devis_S.action_ecran = Entity_action.EDIT
      else
        this.M_Devis_S.action_ecran = Entity_action.ADD
      this.M_Devis_S.params = this.devis
    }

  }


  /* start list multiple interaction */
  ligneDevissSelected: Array<any> = [];
  putLigneDevissList(ligneDevissListSelected: Array<LigneDevis>) {
    this.ligneDevissSelected = ligneDevissListSelected;
  }
  //table of billing

  editId: LigneDevis | null = null;
  listOfLigneDevis: LigneDevis[] = [];

  startEdit(data: LigneDevis): void {
    this.editId = data;
  }



  deleteRow(id: number): void {
    this.listOfLigneDevis = this.listOfLigneDevis.filter(d => d.id !== id);
  }


  updateLigneDevissList(receivedData: any) {
    // const domaineId = this.ligneDevissSelected[index].id;
    // this.ligneDevissSelected.splice(receivedData.index, 1);
    this.ligneDevissSelected = receivedData.list;
  //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  setDentel(event){
    this.ligneDevisForm.controls['dents'].setValue(event)
  }

  setPrix(acte){
    this.ligneDevisForm.controls["prix"].setValue((acte) ? acte.tarification  : 0);
  }

  loadActeList(value?) {
    const acteCriteria = new ActeCriteria();
    acteCriteria.actif = 'true';
    acteCriteria.filterGlobal = (value) ? value : '';
    acteCriteria.maxResults = 20;
    acteCriteria.sortField = 'libelle'
    acteCriteria.sortField = 'sortOrder'
    this.isActeLoading = true;

    this.acteService.findActesByCriteria(acteCriteria).subscribe(acteList => {
        // this.populateList(this.acteList, acteList);
        this.acteList = acteList;
        // if (this.devisForm.controls['acte'].hasError('required') &&
        //     this.acteList && this.acteList.length === 1) {
        //     this.devisForm.controls['acte'].setValue(this.acteList[0]);
        // }
        const itemsdiv = (<any>document.getElementsByClassName('ant-select-dropdown-menu'))
        if (itemsdiv[0])
            itemsdiv[0].scrollTo(0, 0);
    }, error => {
        if (error) { this.handleError(error) }
    },
        () => this.isActeLoading = false
    );

}
}
interface ItemData {
  id: string;
  name: string;
  age: string;
  address: string;
}
