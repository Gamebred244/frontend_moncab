import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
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
  selector: 'app-devis-edit',
  templateUrl: './devis-edit.component.html',
  styleUrls: ['./devis-edit.component.scss']
})
export class DevisEditComponent extends BaseComponent implements OnInit {


  private subscription: Subscription = new Subscription();
  devis: Devis;
  get _mode_ecran(){
    return  this.M_Devis_S.modeEcran
  }
  get _action_ecran(){
    return  this.M_Ligne_Devis_S.action_ecran
  }
  sexeList: any[];
  upDownIcon:boolean;
 //start declaration list
 radioList: { name: string; displayText: string; }[];
 acteList: any[];
 isActeLoading:boolean;

 ligneDevisListToAdd: any[] = [];
 ligneDevisListToRemove: any[] = [];
 isModalVisible = false;
 visible_drawer: boolean;

 //end declaration list
 //start declaration form
 devisForm: FormGroup;
 createForm() {
   this.devisForm = this.fb.group({
    dateDevis: [ null],
    prix:[''],
    quantite:[1],
    acte:[null],
    acteList:[null],
    numero:['',Validators.required],
    totalDevis:[{value: 0, disabled: true}]
   });
 }
 //end declaration form
  constructor(private fb: FormBuilder,
    private route: ActivatedRoute,
    private M_Devis_S:Message_Devis_Service,
    private M_Ligne_Devis_S:Message_LigneDevis_Service,
    private devisService: DevisService,
    private acteService: ActeService,
    private dossierPatientService: DossierPatientService,
    ) {
    super();
    this.createForm();
  }

  ngOnInit() {
    if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
      this.initData()
      this.loadDevis();
    } else {
      this.showUnauthorizedError(true);
    }
  }

  init() {
  //  this.initData();
  }

  initData() {
    this.devis = new Devis();
    this.devissSelected=[]
    this.acteList=[];
  }


  loadDevis() {
    const id=(this.M_Devis_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id']: this.M_Devis_S.params.id
    const subscription = this.devisService.getDevis(id)
      .subscribe(devis => {
        this.init();
        this.devis = devis;
        this.patchValues();
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }

  patchValues() {
    if (this.devis) {
      if(this.devis.dateDevis)
      this.devis.dateDevis = this.toDate(this.devis.dateDevis);
      this.devisForm.patchValue(this.devis);
      // this.ligneDevisListToAdd = this.devis.ligneDevisListToAdd;
      // if(this.ligneDevisListToAdd && this.ligneDevisListToAdd.length>0)
      // this.ligneDevisListToAdd.forEach(a=>{
      //   a.acte = a.actes ? a.actes[0] : null;
      // })
      // if (this.devis.acteList) {

      //    this.acteList = this.devis.acteList;
      //    // this.organeOpereList.push(this.devis.organeAOpereList)
      //    this.devisForm.controls['acteList'].setValue(this.devis.acteList);
      //  } else {
      //    this.devisForm.controls['acteList'].setValue(null);
      // }
    }

  }
  public override toDate(date){
    const parts = date.split('/');

    const dateFormat = new Date(parseInt(parts[2], 10),parseInt(parts[1], 10) - 1,parseInt(parts[0], 10));
    return dateFormat;
  }

  updateDevis() {

    this.validateFormdevis(this.devisForm);
    if (this.devisForm.valid) {
       if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.devis, this.devisForm.getRawValue());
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
        this.devis.ligneDevisListToRemove = this.ligneDevisListToRemove
        this.devis.dossierPatient = new DossierPatient(this.dossierPatientService.dossierPatient.id);
        const subscription = this.devisService.updateDevis(this.devis)
          .subscribe(() => {
            this.showInfo('common.message.update.info');
            if(this.M_Devis_S.modeEcran==this.mode_ecran.ECRAN){
              this.router.navigate(['/referentiel/devis/view', this.devis.id]);
            }else{
              this.M_Devis_S.addDevis(this.devis)
            }
          }, error => this.handleError(error));
        this.subscription.add(subscription);
       } else {
         this.showUnauthorizedError();
       }
    }
  }

  validateFormdevis(form) {
    this.detectInvalideFormControle(form);
  }
  /* start list multiple interaction */
  devissSelected: Array<any> = [];
  putDevissList(devissListSelected: Array<Devis>) {
    this.devissSelected = devissListSelected;
  }

showModal(): void {
  this.isModalVisible = true;
}

handleCancel(): void {
  this.isModalVisible = false;
}
  updateDevissList(receivedData: any) {
    // const domaineId = this.devissSelected[index].id;
    // this.devissSelected.splice(receivedData.index, 1);
    this.devissSelected = receivedData.list;
  //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  retour(){
    if(this.M_Devis_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/devis/list"]);
    }else{
      this.M_Devis_S.closeActionDevis(true)
    }
  }

  recuLigneDevis(ligneDevis){
    this.ligneDevisListToAdd = [...this.ligneDevisListToAdd,ligneDevis];
    this.devis.ligneDevisList = [...this.devis.ligneDevisList,ligneDevis];
    const total = this.devis.ligneDevisList.reduce( ( sum, { prix} ) => sum + (+prix)  , 0)
    this.devisForm.controls["totalDevis"].setValue(total)
    this.closeDevis()
  }

  closeDevis(){
    this.M_Devis_S.action_ecran = Entity_action.EDIT
    this.visible_drawer = false
  }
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
    this.ligneDevisListToRemove = [...this.ligneDevisListToRemove,event];
    this.devis.ligneDevisList = this.devis.ligneDevisList.filter(item => item.id !== event.id);
    const total = this.devis.ligneDevisList.reduce( ( sum, { prix,quantite } ) => sum + (+prix) * ((quantite)? quantite : 1)  , 0)
    this.devisForm.controls["totalDevis"].setValue(total)
  }
}
