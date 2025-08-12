import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { ActeDent, ActionActeDent, MedicamentCriteria } from '@core/models';
import { Entity_action } from '@core/models/enum/entity_action.enum';
import { ActionActeDentService, DossierPatientService } from '@core/services';
import { MedicamentService } from '@core/services/medicament/medicament.service';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { Message_ActeDent_Service } from '../../shared/message_acte-dent_service.service';
import { Message_ActionActeDent_Service } from '../shared/message_action_acte_dent_service.service';

@Component({
  selector: 'app-action-acte-dent-edit',
  templateUrl: './action-acte-dent-edit.component.html',
  styleUrls: ['./action-acte-dent-edit.component.scss']
})
export class ActionActeDentEditComponent extends BaseComponent implements OnInit {


  private subscription: Subscription = new Subscription();
  actionActeDent: ActionActeDent;
  get _mode_ecran(){
    return  this.M_ActionActeDent_S.modeEcran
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
 actionActeDentForm: FormGroup;
 createForm() {
   this.actionActeDentForm = this.fb.group({
    dateActe: [null],
    natureActe:[''],
    dents : []
   });
 }
 //end declaration form
  constructor(private fb: FormBuilder,
    private route: ActivatedRoute,
    private M_ActionActeDent_S:Message_ActionActeDent_Service,
    private M_ActeDent_S:Message_ActeDent_Service,
    private actionActeDentService: ActionActeDentService,
    private medicamentService: MedicamentService,
    private dossierPatientService: DossierPatientService,
    ) {
    super();
    this.createForm();
  }

  ngOnInit() {
    if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
      this.initData()
      this.loadActionActeDent();
    } else {
      this.showUnauthorizedError(true);
    }
  }

  init() {
  //  this.initData();
  }

  initData() {
    this.actionActeDent = new ActionActeDent();
    this.actionActeDentsSelected=[]
    this.medicamentList=[];
    this.loadMedicamentList()
  }


  loadActionActeDent() {
    const id=(this.M_ActionActeDent_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id']: this.M_ActionActeDent_S.params.id
    const subscription = this.actionActeDentService.getActionActeDent(id)
      .subscribe(actionActeDent => {
        this.init();
        this.actionActeDent = actionActeDent;
        this.patchValues();
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }

  patchValues() {
    if (this.actionActeDent) {
      if(this.actionActeDent.dateActe)
        this.actionActeDent.dateActe = this.toDate(this.actionActeDent.dateActe);
      this.actionActeDentForm.patchValue(this.actionActeDent);
      this.acteDent = this.actionActeDent?.acteDent
      // if (this.actionActeDent.medicament) {

      //   this.medicamentList = this.actionActeDent.medicament;
      //   // this.organeOpereList.push(this.actionActeDent.organeAOpereList)
      //   this.actionActeDentForm.controls['medicament'].setValue(this.actionActeDent.medicament);
      // } else {
      //   this.actionActeDentForm.controls['medicament'].setValue(null);
      // }
    }

  }
  public override toDate(date){
    const parts = date.split('/');

    const dateFormat = new Date(parseInt(parts[2], 10),parseInt(parts[1], 10) - 1,parseInt(parts[0], 10));
    return dateFormat;
  }

  updateActionActeDent() {

    this.validateFormactionActeDent(this.actionActeDentForm);
    if (this.actionActeDentForm.valid) {
       if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.actionActeDent, this.actionActeDentForm.value);
        if (this.actionActeDentForm.controls["dateActe"].value instanceof Date) {
          const d: Date = this.actionActeDentForm.controls["dateActe"].value;
          if (d && typeof d != "string") {
            this.actionActeDent.dateActe = moment(d).format(
              this.nzDateConfig.dateTimeBackEnd
            );
          }
        }
        // if (this.actionActeDentForm.controls['medicament'].value && this.actionActeDentForm.controls['medicament'].value.length > 0) {
        //   this.actionActeDent.medicament = this.actionActeDentForm.controls['medicament'].value;
        // } else {
        //     this.actionActeDent.medicament = null;
        // }
        //this.actionActeDent.acteDent = new ActeDent(this.acteDent.id);
        const subscription = this.actionActeDentService.updateActionActeDent(this.actionActeDent)
          .subscribe(() => {
            this.showInfo('common.message.update.info');
            if(this.M_ActionActeDent_S.modeEcran==this.mode_ecran.ECRAN){
              this.router.navigate(['/referentiel/actionActeDent/view', this.actionActeDent.id]);
            }else{
              this.M_ActionActeDent_S.addActionActeDent(this.actionActeDent)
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

  validateFormactionActeDent(form) {
    this.detectInvalideFormControle(form);
  }
  /* start list multiple interaction */
  actionActeDentsSelected: Array<any> = [];
  putActionActeDentsList(actionActeDentsListSelected: Array<ActionActeDent>) {
    this.actionActeDentsSelected = actionActeDentsListSelected;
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
        // if (this.actionActeDentForm.controls['medicament'].hasError('required') &&
        //     this.medicamentList && this.medicamentList.length === 1) {
        //     this.actionActeDentForm.controls['medicament'].setValue(this.medicamentList[0]);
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
  updateActionActeDentsList(receivedData: any) {
    // const domaineId = this.actionActeDentsSelected[index].id;
    // this.actionActeDentsSelected.splice(receivedData.index, 1);
    this.actionActeDentsSelected = receivedData.list;
  //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  retour(){
    if(this.M_ActionActeDent_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/actionActeDent/list"]);
    }else{
      this.M_ActionActeDent_S.closeActionActionActeDent(true)
    }
  }
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  setDentel(event){
    this.actionActeDentForm.controls['dents'].setValue(event)
  }
}
