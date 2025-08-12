import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { Devis, DossierPatient } from '@core/models';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { DevisService, DossierPatientService } from '@core/services';
import { ActeService } from '@core/services/acte/acte.service';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { Message_LigneDevis_Service } from '../ligne-devis/shared/message_action_acte_dent_service.service';
import { Message_Devis_Service } from '../shared/message_devis_service.service';


@Component({
  selector: 'app-devis-add',
  templateUrl: './devis-add.component.html',
  styleUrls: ['./devis-add.component.scss']
})
export class DevisAddComponent extends BaseComponent implements OnInit {

  toDay = new Date();
  private subscription: Subscription = new Subscription();
  private devis: Devis;
  saveAndQuit: boolean;
  visible_drawer: boolean;
  isModalVisible = false;


  get _mode_ecran(){
    return  this.M_Devis_S.modeEcran
  }

  get _action_ecran(){
    return  this.M_Ligne_Devis_S.action_ecran
  }
  upDownIcon:boolean;
  //start declaration list
  radioList: { name: string; displayText: string; }[];
  acteList: any[];
  isActeLoading:boolean;
	ligneDevisListToAdd: any[] = [];


  //end declaration list
  //start declaration form
  devisForm: FormGroup;
  createForm= () => {
    this.devisForm = this.fb.group({
      dateDevis: [ null],
      prix:[''],
      quantite:[1],
      acteList:[null],
      acte:[null],
      numero:['',Validators.required],
      totalDevis:[{value: 0, disabled: true}]
    });

  }
  //end declaration form

  constructor(private fb: FormBuilder,
    private cdRef: ChangeDetectorRef,
    private M_Devis_S:Message_Devis_Service,
    private M_Ligne_Devis_S:Message_LigneDevis_Service,
    private dossierPatientService:DossierPatientService,
    private devisService: DevisService,
    private acteService: ActeService,
   ) {
    super();
    this.createForm();
    this.changeFormInvalide(this.devisForm);
  }

  ngOnInit() {
    if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
      this.init();
    } else {
       this.showUnauthorizedError(true);
     }
  }

  init() {
    this.devis = new Devis();
    this.initData();
    this.saveAndQuit = true;
  }

  initData() {
    this.devissSelected=[];
    this.acteList=[];
    this.getNumeroDevis()
  }


  saveDevis(devisForm: any, saveAndQuit?: boolean) {

    this.validateFormDevis(this.devisForm);
    if (this.devisForm.valid) {
      if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.devis,this.devisForm.getRawValue());
        if (this.devisForm.controls["dateDevis"].value instanceof Date) {
          const d: Date = this.devisForm.controls["dateDevis"].value;
          if (d && typeof d != "string") {
            this.devis.dateDevis = moment(d).format(
              this.nzDateConfig.dateTimeBackEnd
            );
          }
        }

        // if (this.devisForm.controls['acte'].value && this.devisForm.controls['acte'].value.length > 0) {
        //   this.devis.acte = this.devisForm.controls['acte'].value;
        // } else {
        //     this.devis.acte = null;
        // }
        this.devis.ligneDevisListToAdd = this.ligneDevisListToAdd
        this.devis.dossierPatient = new DossierPatient(this.dossierPatientService.dossierPatient.id);
        const subscription = this.devisService.saveDevis(this.devis)
          .subscribe(success => {
            this.showInfo('common.message.create.info');
            if (saveAndQuit) {
              const id = success;
              if(this.M_Devis_S.modeEcran==this.mode_ecran.ECRAN){
                this.router.navigate(['/referentiel/devis/view', id]);
              }else{
                this.M_Devis_S.addDevis(success)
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

  validateFormDevis(form) {
    this.detectInvalideFormControle(form);
  }

  showModal(): void {
    this.isModalVisible = true;
  }

  handleCancel(): void {
    this.isModalVisible = false;
  }
  reset() {

    this.devisForm.reset({
      ordre: 1,
      actif: true
    });
    this.resetValidateForm(this.devisForm);
    this.init();
  }
  retour(){
    if(this.M_Devis_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/devis/list"]);
    }else{
      this.M_Devis_S.closeActionDevis(true)
    }

  }

  /* start list multiple interaction */
  devissSelected: Array<any> = [];
  putDevissList(devissListSelected: Array<Devis>) {
    this.devissSelected = devissListSelected;
  }

  updateDevissList(receivedData: any) {
    // const domaineId = this.devissSelected[index].id;
    // this.devissSelected.splice(receivedData.index, 1);
    this.devissSelected = receivedData.list;
  //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  addLigneDevis() {

    this.M_Ligne_Devis_S.action_ecran = Entity_action.ADD
    this.M_Devis_S.params = this.devis
    this.visible_drawer = true
    
  }
  setPrix(acte){
      this.devisForm.controls["prix"].setValue((acte) ? acte.tarification  : 0);
  }
  deleteLigneDevis(event: any) {
    this.ligneDevisListToAdd = this.ligneDevisListToAdd.filter(item => item !== event);
    const total = this.ligneDevisListToAdd.reduce( ( sum, { prix,quantite } ) => sum + (+prix) * ((quantite)? quantite : 1)  , 0)
    this.devisForm.controls["totalDevis"].setValue(total)
  }

  recuLigneDevis(ligneDevis){
    this.ligneDevisListToAdd = [...this.ligneDevisListToAdd,ligneDevis];
    const total = this.ligneDevisListToAdd.reduce( ( sum, { prix,quantite } ) => sum + (+prix) * ((quantite)? quantite : 1)  , 0)
    this.devisForm.controls["totalDevis"].setValue(total)
    this.closeDevis()
  }

  closeDevis(){
    this.M_Devis_S.action_ecran = Entity_action.ADD
    this.visible_drawer = false
  }

  getNumeroDevis() {

    const subscription = this.devisService.getNumeroDevis()
      .subscribe(data => {
        this.devisForm.controls['numero'].setValue(data.numero)
      }, error => this.handleError(error));
	  this.subscription.add(subscription);
  }
}
