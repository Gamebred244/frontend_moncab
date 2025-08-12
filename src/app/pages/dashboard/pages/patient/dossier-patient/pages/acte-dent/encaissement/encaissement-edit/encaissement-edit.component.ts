import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { ActeDent, Encaissement, MedicamentCriteria } from '@core/models';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { DossierPatientService, EncaissementService } from '@core/services';
import { MedicamentService } from '@core/services/medicament/medicament.service';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { Message_ActeDent_Service } from '../../shared/message_acte-dent_service.service';
import { Message_Encaissement_Service } from '../shared/message_encaissement_service.service';

@Component({
  selector: 'app-encaissement-edit',
  templateUrl: './encaissement-edit.component.html',
  styleUrls: ['./encaissement-edit.component.scss']
})
export class EncaissementEditComponent extends BaseComponent implements OnInit {


  private subscription: Subscription = new Subscription();
  encaissement: Encaissement;
  get _mode_ecran(){
    return  this.M_Encaissement_S.modeEcran
  }
  sexeList: any[];
  acteDent : ActeDent
  upDownIcon:boolean;
  toDay = new Date();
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
    private route: ActivatedRoute,
    private M_Encaissement_S:Message_Encaissement_Service,
    private M_ActeDent_S:Message_ActeDent_Service,
    private encaissementService: EncaissementService,
    private medicamentService: MedicamentService,
    private dossierPatientService: DossierPatientService,
    ) {
    super();
    this.createForm();
  }

  ngOnInit() {
    if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
      this.initData()
      this.loadEncaissement();
    } else {
      this.showUnauthorizedError(true);
    }
  }

  init() {
  //  this.initData();
  }

  initData() {
    this.encaissement = new Encaissement();
    this.encaissementsSelected=[]
    this.medicamentList=[];
    this.loadMedicamentList()
  }


  loadEncaissement() {
    const id=(this.M_Encaissement_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id']: this.M_Encaissement_S.params.id
    const subscription = this.encaissementService.getEncaissement(id)
      .subscribe(encaissement => {
        this.init();
        this.encaissement = encaissement;
        this.patchValues();
        console.log(this.encaissementForm)
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }

  patchValues() {
    if (this.encaissement) {

      if(this.encaissement.dateEncaissement)
        this.encaissement.dateEncaissement = this.toDate(this.encaissement.dateEncaissement)
      this.encaissementForm.patchValue(this.encaissement);
      this.acteDent = this.encaissement?.acteDent
      this.encaissementForm.controls['totalEncaissement'].setValue(this.acteDent.aPayer);
      // if (this.encaissement.medicament) {

      //   this.medicamentList = this.encaissement.medicament;
      //   // this.organeOpereList.push(this.encaissement.organeAOpereList)
      //   this.encaissementForm.controls['medicament'].setValue(this.encaissement.medicament);
      // } else {
      //   this.encaissementForm.controls['medicament'].setValue(null);
      // }
    }

  }
  public override toDate(date){
    const parts = date.split('/');

    const dateFormat = new Date(parseInt(parts[2], 10),parseInt(parts[1], 10) - 1,parseInt(parts[0], 10));
    return dateFormat;
  }

  updateEncaissement() {

    this.validateFormencaissement(this.encaissementForm);
    if (this.encaissementForm.valid) {
       if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.encaissement, this.encaissementForm.value);
        if (this.encaissementForm.controls["dateEncaissement"].value instanceof Date) {
          const d: Date = this.encaissementForm.controls["dateEncaissement"].value;
          if (d && typeof d != "string") {
            this.encaissement.dateEncaissement = moment(d).format(
              this.nzDateConfig.dateTimeBackEnd
            );
          }
        }
        // if (this.encaissementForm.controls['medicament'].value && this.encaissementForm.controls['medicament'].value.length > 0) {
        //   this.encaissement.medicament = this.encaissementForm.controls['medicament'].value;
        // } else {
        //     this.encaissement.medicament = null;
        // }
        //this.encaissement.acteDent = new ActeDent(this.acteDent.id);
        const subscription = this.encaissementService.updateEncaissement(this.encaissement)
          .subscribe(() => {
            this.showInfo('common.message.update.info');
            if(this.M_Encaissement_S.modeEcran==this.mode_ecran.ECRAN){
              this.router.navigate(['/referentiel/encaissement/view', this.encaissement.id]);
            }else{
              this.M_Encaissement_S.addEncaissement(this.encaissement)
              this.M_ActeDent_S.action_ecran = Entity_action.VIEW
              this.M_ActeDent_S.params.id = this.acteDent.id
              this.M_ActeDent_S.params.tabs = 1
            }
          }, error => this.handleError(error));
        this.subscription.add(subscription);
       } else {
         this.showUnauthorizedError();
       }
    }
  }

  validateFormencaissement(form) {
    this.detectInvalideFormControle(form);
  }
  /* start list multiple interaction */
  encaissementsSelected: Array<any> = [];
  putEncaissementsList(encaissementsListSelected: Array<Encaissement>) {
    this.encaissementsSelected = encaissementsListSelected;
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
        // if (this.encaissementForm.controls['medicament'].hasError('required') &&
        //     this.medicamentList && this.medicamentList.length === 1) {
        //     this.encaissementForm.controls['medicament'].setValue(this.medicamentList[0]);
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
  updateEncaissementsList(receivedData: any) {
    // const domaineId = this.encaissementsSelected[index].id;
    // this.encaissementsSelected.splice(receivedData.index, 1);
    this.encaissementsSelected = receivedData.list;
  //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  retour(){
    if(this.M_Encaissement_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/encaissement/list"]);
    }else{
      this.M_Encaissement_S.closeActionEncaissement(true)
    }
  }
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  setDentel(event){
    this.encaissementForm.controls['dents'].setValue(event)
  }
}
