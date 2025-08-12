import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { DossierPatient, Facture, MedicamentCriteria } from '@core/models';
import { DossierPatientService, FactureService } from '@core/services';
import { MedicamentService } from '@core/services/medicament/medicament.service';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { Message_Facture_Service } from '../shared/message_facture_service.service';

@Component({
  selector: 'app-facture-edit',
  templateUrl: './facture-edit.component.html',
  styleUrls: ['./facture-edit.component.scss']
})
export class FactureEditComponent extends BaseComponent implements OnInit {


  private subscription: Subscription = new Subscription();
  facture: Facture;
  get _mode_ecran(){
    return  this.M_Facture_S.modeEcran
  }
  sexeList: any[];
  upDownIcon:boolean;
 //start declaration list
 radioList: { name: string; displayText: string; }[];
 medicamentList: any[];
 isMedicamentLoading:boolean;
 //end declaration list
 //start declaration form
 factureForm: FormGroup;
 createForm() {
   this.factureForm = this.fb.group({
    dateFacture: [ null],
    recommendation:[''],

    medicamentList:[null],
   });
 }
 //end declaration form
  constructor(private fb: FormBuilder,
    private route: ActivatedRoute,
    private M_Facture_S:Message_Facture_Service,
    private factureService: FactureService,
    private medicamentService: MedicamentService,
    private dossierPatientService: DossierPatientService,
    ) {
    super();
    this.createForm();
  }

  ngOnInit() {
    if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
      this.initData()
      this.loadFacture();
    } else {
      this.showUnauthorizedError(true);
    }
  }

  init() {
  //  this.initData();
  }

  initData() {
    this.facture = new Facture();
    this.facturesSelected=[]
    this.medicamentList=[];
    this.loadMedicamentList()
  }


  loadFacture() {
    const id=(this.M_Facture_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id']: this.M_Facture_S.params.id
    const subscription = this.factureService.getFacture(id)
      .subscribe(facture => {
        this.init();
        this.facture = facture;
        this.patchValues();
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }

  patchValues() {
    if (this.facture) {
      if(this.facture.dateFacture)
      this.facture.dateFacture = this.toDate(this.facture.dateFacture);
      this.factureForm.patchValue(this.facture);
      // if (this.facture.medicament) {

      //   this.medicamentList = this.facture.medicament;
      //   // this.organeOpereList.push(this.facture.organeAOpereList)
      //   this.factureForm.controls['medicament'].setValue(this.facture.medicament);
      // } else {
      //   this.factureForm.controls['medicament'].setValue(null);
      // }
    }

  }
  public override toDate(date){
    const parts = date.split('/');

    const dateFormat = new Date(parseInt(parts[2], 10),parseInt(parts[1], 10) - 1,parseInt(parts[0], 10));
    return dateFormat;
  }

  updateFacture() {

    this.validateFormfacture(this.factureForm);
    if (this.factureForm.valid) {
       if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.facture, this.factureForm.value);
        if (this.factureForm.controls["dateFacture"].value instanceof Date) {
          const d: Date = this.factureForm.controls["dateFacture"].value;
          if (d && typeof d != "string") {
            this.facture.dateFacture = moment(d).format(
              this.nzDateConfig.dateTimeBackEnd
            );
          }
        }
        // if (this.factureForm.controls['medicament'].value && this.factureForm.controls['medicament'].value.length > 0) {
        //   this.facture.medicament = this.factureForm.controls['medicament'].value;
        // } else {
        //     this.facture.medicament = null;
        // }
        this.facture.dossierPatient = new DossierPatient(this.dossierPatientService.dossierPatient.id);
        const subscription = this.factureService.updateFacture(this.facture)
          .subscribe(() => {
            this.showInfo('common.message.update.info');
            if(this.M_Facture_S.modeEcran==this.mode_ecran.ECRAN){
              this.router.navigate(['/referentiel/facture/view', this.facture.id]);
            }else{
              this.M_Facture_S.addFacture(this.facture)
            }
          }, error => this.handleError(error));
        this.subscription.add(subscription);
       } else {
         this.showUnauthorizedError();
       }
    }
  }

  validateFormfacture(form) {
    this.detectInvalideFormControle(form);
  }
  /* start list multiple interaction */
  facturesSelected: Array<any> = [];
  putFacturesList(facturesListSelected: Array<Facture>) {
    this.facturesSelected = facturesListSelected;
  }
  loadMedicamentList(value?) {
    const medicamentCriteria = new MedicamentCriteria();
    medicamentCriteria.actif = 'true';
    medicamentCriteria.libelleLike = (value) ? value : '';
    medicamentCriteria.maxResults = 20;
    medicamentCriteria.sortField = 'nomCommerciale'
    medicamentCriteria.sortField = 'sortOrder'
    this.isMedicamentLoading = true;

    this.medicamentService.findMedicamentsByCriteria(medicamentCriteria).subscribe(medicamentList => {
        this.populateList(this.medicamentList, medicamentList);
        // this.medicamentList = medicamentList;
        // if (this.factureForm.controls['medicament'].hasError('required') &&
        //     this.medicamentList && this.medicamentList.length === 1) {
        //     this.factureForm.controls['medicament'].setValue(this.medicamentList[0]);
        // }
        const itemsdiv = (<any>document.getElementsByClassName('ant-select-dropdown-menu'))
        if (itemsdiv[0])
            itemsdiv[0].scrollTo(0, 0);
    }, error => {
        if (error) { this.handleError(error) }
    },
        () => this.isMedicamentLoading = false
    );

}
  updateFacturesList(receivedData: any) {
    // const domaineId = this.facturesSelected[index].id;
    // this.facturesSelected.splice(receivedData.index, 1);
    this.facturesSelected = receivedData.list;
  //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  retour(){
    if(this.M_Facture_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/facture/list"]);
    }else{
      this.M_Facture_S.closeActionFacture(true)
    }
  }
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
