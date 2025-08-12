import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { ActeCriteria, ActeDent, DossierPatient, Encaissement, EncaissementCriteria } from '@core/models';
import { ActeDentService, DossierPatientService, EncaissementService } from '@core/services';
import { ActeService } from '@core/services/acte/acte.service';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { Message_ActeDent_Service } from '../shared/message_acte-dent_service.service';

@Component({
  selector: 'app-acte-dent-edit',
  templateUrl: './acte-dent-edit.component.html',
  styleUrls: ['./acte-dent-edit.component.scss']
})
export class ActeDentEditComponent extends BaseComponent implements OnInit {


  private subscription: Subscription = new Subscription();
  acteDent: ActeDent;
  get _mode_ecran(){
    return  this.M_ActeDent_S.modeEcran
  }
  sexeList: any[];
  listOfEncaissement: Encaissement[];
  upDownIcon:boolean;
 //start declaration list
 radioList: { name: string; displayText: string; }[];
 actesList: any[];
 isActeLoading:boolean;
 //end declaration list
 //start declaration form
 acteDentForm: FormGroup;
 createForm() {
   this.acteDentForm = this.fb.group({
    dateActe: [ null],
    commentaire:[''],
    reste:[0],
    avance:[0],
    aPayer:[0],
    dents:[null],
    actes:[null],
    assuranceRempli : [false]
   });
 }
 //end declaration form
  constructor(private fb: FormBuilder,
    private route: ActivatedRoute,
    private M_ActeDent_S:Message_ActeDent_Service,
    private acteDentService: ActeDentService,
    private acteService: ActeService,
    private dossierPatientService:DossierPatientService,
    private encaissementService: EncaissementService
    ) {
    super();
    this.createForm();
  }

  ngOnInit() {
    if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
      this.initData()
      this.loadActeDent();
    } else {
      this.showUnauthorizedError(true);
    }
  }

  init() {
  //  this.initData();
  }

  initData() {
    this.acteDent = new ActeDent();
    this.acteDentsSelected=[]
    this.actesList=[];
    this.loadActeList()
  }


  loadActeDent() {
    const id=(this.M_ActeDent_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id']: this.M_ActeDent_S.params.id
    const subscription = this.acteDentService.getActeDent(id)
      .subscribe(acteDent => {
        this.init();
        this.acteDent = acteDent;
        this.loadEncaissementData()
        this.patchValues();
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }

  patchValues() {
    if (this.acteDent) {
      if(this.acteDent.dateActe)
      this.acteDent.dateActe = this.toDate(this.acteDent.dateActe);
      this.acteDentForm.patchValue(this.acteDent);
      if (this.acteDent.actes) {

        this.actesList = this.acteDent.actes;
        // this.organeOpereList.push(this.acteDent.organeAOpereList)
        this.acteDentForm.controls['actes'].setValue(this.acteDent.actes[0]);
      } else {
        this.acteDentForm.controls['actes'].setValue(null);
      }
    }

  }
  public override toDate(date){
    const parts = date.split('/');

    const dateFormat = new Date(parseInt(parts[2], 10),parseInt(parts[1], 10) - 1,parseInt(parts[0], 10));
    return dateFormat;
  }
  setDentel(event){
    this.acteDentForm.controls['dents'].setValue(event)
  }
  updateActeDent() {

    this.validateFormacteDent(this.acteDentForm);
    if (this.acteDentForm.valid) {
       if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.acteDent, this.acteDentForm.value);
        if (this.acteDentForm.controls["dateActe"].value instanceof Date) {
          const d: Date = this.acteDentForm.controls["dateActe"].value;
          if (d && typeof d != "string") {
            this.acteDent.dateActe = moment(d).format(
              this.nzDateConfig.dateTimeBackEnd
            );
          }
        }
        if (this.acteDentForm.controls['actes'].value) {
          this.acteDent.actes = [];
          this.acteDent.actes = [...this.acteDent.actes,this.acteDentForm.controls['actes'].value];
        }

        this.acteDent.dossierPatient = new DossierPatient(this.dossierPatientService.dossierPatient.id);

        const subscription = this.acteDentService.updateActeDent(this.acteDent)
          .subscribe(() => {
            this.showInfo('common.message.update.info');
            if(this.M_ActeDent_S.modeEcran==this.mode_ecran.ECRAN){
              this.router.navigate(['/referentiel/acteDent/view', this.acteDent.id]);
            }else{
              this.M_ActeDent_S.addActeDent(this.acteDent)
            }
          }, error => this.handleError(error));
        this.subscription.add(subscription);
       } else {
         this.showUnauthorizedError();
       }
    }
  }

  validateFormacteDent(form) {
    this.detectInvalideFormControle(form);
  }
  /* start list multiple interaction */
  acteDentsSelected: Array<any> = [];
  putActeDentsList(acteDentsListSelected: Array<ActeDent>) {
    this.acteDentsSelected = acteDentsListSelected;
  }
  loadActeList(value?) {
    const acteCriteria = new ActeCriteria();
    acteCriteria.actif = 'true';
    acteCriteria.filterGlobal = (value) ? value : '';
    acteCriteria.maxResults = 20;
    this.isActeLoading = true;

    this.acteService.findActesByCriteria(acteCriteria).subscribe(actesList => {
        this.populateList(this.actesList, actesList);
        // this.actesList = actesList;
        // if (this.acteDentForm.controls['actes'].hasError('required') &&
        //     this.actesList && this.actesList.length === 1) {
        //     this.acteDentForm.controls['actes'].setValue(this.actesList[0]);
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
  updateActeDentsList(receivedData: any) {
    // const domaineId = this.acteDentsSelected[index].id;
    // this.acteDentsSelected.splice(receivedData.index, 1);
    this.acteDentsSelected = receivedData.list;
  //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  retour(){
    if(this.M_ActeDent_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/acteDent/list"]);
    }else{
      this.M_ActeDent_S.closeActionActeDent(true)
    }
  }
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  loadEncaissementData() {
    const encaissementCriteria = new EncaissementCriteria();
    // encaissementCriteria.factureIsNull = true;
    encaissementCriteria.maxResults = 1000;
    encaissementCriteria.page = 0;
    encaissementCriteria.sortField = 'id';
    encaissementCriteria.sortOrder = 'desc';
    encaissementCriteria.acteDentId = this.acteDent.id;
    const subscription = this.encaissementService.findEncaissementsByCriteria(encaissementCriteria)
      .subscribe({next:(list) => {

        if(list && list.length>0){
          this.listOfEncaissement = list;
        }
      }, error : (error)=> {this.showError(error.status, error.message)}});
    this.subscription.add(subscription);
  }
}
