import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { ActeCriteria, DossierPatientCriteria, Rdv } from '@core/models';
import { DossierPatientService, RdvService } from '@core/services';
import { ActeService } from '@core/services/acte/acte.service';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { Message_Rdv_Service } from '../shared/message_rdv_service.service';

@Component({
  selector: 'app-rdv-edit',
  templateUrl: './rdv-edit.component.html',
  styleUrls: ['./rdv-edit.component.scss']
})
export class RdvEditComponent extends BaseComponent implements OnInit {


  private subscription: Subscription = new Subscription();
  rdv: Rdv;
  get _mode_ecran(){
    return  this.M_Rdv_S.modeEcran
  }

  upDownIcon:boolean;
 //start declaration list
 dossierPatientList: any[];
 actesList: any[];
 isDossierPatientLoading:boolean;
 acteRdvList: any[];
 isActeLoading:boolean;
 //end declaration list
 //start declaration form
 rdvForm: FormGroup;
 createForm() {
   this.rdvForm = this.fb.group({
    commentaire: ['' ],
    dossierPatient: [null],
    actes: [null],
    dateDebut: [''],
    actif:[false]
   });
 }
 //end declaration form
  constructor(private fb: FormBuilder,
    private route: ActivatedRoute,
    private M_Rdv_S:Message_Rdv_Service,
    private rdvService: RdvService,
    private acteService: ActeService,
    private dossierPatientService:DossierPatientService
    ) {
    super();
    this.createForm();
  }

  ngOnInit() {
    if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
      this.initData()
      this.loadRdv();
    } else {
      this.showUnauthorizedError(true);
    }
  }

  init() {
  //  this.initData();
  }

  initData() {
    this.rdv = new Rdv();
    this.rdvsSelected=[]
    this.dossierPatientList= []
    this.actesList= []
    this.loadActeList();

    this.dossierPatientList=[];
    this.loadDossierPatientList()
  }


  loadRdv() {
    const id=(this.M_Rdv_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id']: this.M_Rdv_S.params.id
    const subscription = this.rdvService.getRdvById(id)
      .subscribe(rdv => {
        this.init();
        this.rdv = rdv;
        this.patchValues();
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }
  loadDossierPatientList(value?) {
    const dossierPatientCriteria = new DossierPatientCriteria();
    dossierPatientCriteria.actif = 'true';
    dossierPatientCriteria.nomLike = (value) ? value : '';
    dossierPatientCriteria.maxResults = 20;
    this.isDossierPatientLoading = true;

    this.dossierPatientService.findDossierPatientsByCriteria(dossierPatientCriteria).subscribe(dossierPatientList => {
        // this.populateList(this.dossierPatientList, dossierPatientList);
        this.dossierPatientList = dossierPatientList;
        const itemsdiv = (<any>document.getElementsByClassName('ant-select-dropdown-menu'))
        if (itemsdiv[0])
            itemsdiv[0].scrollTo(0, 0);
    }, error => {
        if (error) { this.handleError(error) }
    },
        () => this.isDossierPatientLoading = false
    );

}
loadActeList(value?) {
  const acteCriteria = new ActeCriteria();
  acteCriteria.actif = 'true';
  acteCriteria.filterGlobal = (value) ? value : '';
  acteCriteria.maxResults = 20;
  this.isActeLoading = true;

  this.acteService.findActesByCriteria(acteCriteria).subscribe(acteRdvList => {
      // this.populateList(this.acteRdvList, acteRdvList);
      this.acteRdvList = acteRdvList;
      // if (this.acteDentForm.controls['acteRdv'].hasError('required') &&
      //     this.acteRdvList && this.acteRdvList.length === 1) {
      //     this.acteDentForm.controls['acteRdv'].setValue(this.acteRdvList[0]);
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

  patchValues() {
    if (this.rdv) {
      const data = this.rdv
      if(this.rdv.dateDebut)
      this.rdv.dateDebut = this.toDate(this.rdv.dateDebut);
      this.rdvForm.patchValue(this.rdv);

    }

  }
  public override toDate(date){
    const parts = date.split('/');

    const dateFormat = new Date(parseInt(parts[2], 10),parseInt(parts[1], 10) - 1,parseInt(parts[0], 10));
    return dateFormat;
  }

  updateRdv() {

    this.validateFormrdv(this.rdvForm);
    if (this.rdvForm.valid) {
       if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.rdv, this.rdvForm.value);
        // this.rdv.unites = this.uniteSelected;
        if (this.rdvForm.controls["dateDebut"].value instanceof Date) {
          const d: Date = this.rdvForm.controls["dateDebut"].value;
          if (d && typeof d != "string") {
            this.rdv.dateDebut = moment(d).format( this.nzDateConfig.dateTimeBackEnd);
          }
        }
        const subscription = this.rdvService.updateRdv(this.rdv)
          .subscribe(() => {
            this.showInfo('common.message.update.info');
            // this.router.navigate(['/referentiel/rdv/view', this.rdv.id]);
            if(this.M_Rdv_S.modeEcran==this.mode_ecran.ECRAN){
              this.router.navigate(['/referentiel/rdv/view', this.rdv.id]);
            }else{
              this.M_Rdv_S.addRdv(this.rdv)
            }
          }, error => this.handleError(error));
        this.subscription.add(subscription);
       } else {
         this.showUnauthorizedError();
       }
    }
  }

  validateFormrdv(form) {
    this.detectInvalideFormControle(form);
  }
  /* start list multiple interaction */
  rdvsSelected: Array<any> = [];
  putRdvsList(rdvsListSelected: Array<Rdv>) {
    this.rdvsSelected = rdvsListSelected;
  }

  updateRdvsList(receivedData: any) {
    // const domaineId = this.rdvsSelected[index].id;
    // this.rdvsSelected.splice(receivedData.index, 1);
    this.rdvsSelected = receivedData.list;
  //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  retour(){
    if(this.M_Rdv_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/rdv/list"]);
    }else{
      this.M_Rdv_S.closeActionRdv(true)
    }
  }
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
