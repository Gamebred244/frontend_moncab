import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { ActeCriteria, DossierPatientCriteria, Rdv } from '@core/models';
import { DossierPatientService, RdvService } from '@core/services';
import { ActeService } from '@core/services/acte/acte.service';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { Message_Rdv_Service } from '../shared/message_rdv_service.service';

@Component({
  selector: 'app-rdv-add',
  templateUrl: './rdv-add.component.html',
  styleUrls: ['./rdv-add.component.scss'],
})
export class RdvAddComponent extends BaseComponent implements OnInit {
  private subscription: Subscription = new Subscription();
  private rdv: Rdv;
  saveAndQuit: boolean;
  toDay = new Date();

  get _mode_ecran() {
    return this.M_Rdv_S.modeEcran;
  }
  upDownIcon: boolean;
  //start declaration list
  radioList: { name: string; displayText: string }[];
  conventionList: any[];
  dossierPatientList: any[];
  isDossierPatientLoading:boolean;
  actesList: any[];
  isActeLoading:boolean;

  //end declaration list
  //start declaration form
  rdvForm: FormGroup;
  createForm = () => {
    this.rdvForm = this.fb.group({
      commentaire: [''],
      dossierPatient: [null],
      actes: [null],
      dateDebut: [''],
      //actif: [false],
    });
  };
  //end declaration form

  constructor(
    private fb: FormBuilder,
    private cdRef: ChangeDetectorRef,
    private M_Rdv_S: Message_Rdv_Service,
    private rdvService: RdvService,
    private dossierPatientService:DossierPatientService,
    private acteService:ActeService,
  ) {
    super();
    this.createForm();
    this.changeFormInvalide(this.rdvForm);
  }

  ngOnInit() {
    if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
      this.init();
    } else {
      this.showUnauthorizedError(true);
    }
  }

  init() {
    this.rdv = new Rdv();
    this.initData();
    this.saveAndQuit = true;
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

    this.acteService.findActesByCriteria(acteCriteria).subscribe(actesList => {
        // this.populateList(this.actesList, actesList);
        this.actesList = actesList;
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
  initData() {
    this.dossierPatientList = [];
    this.actesList = [];
    this.rdvsSelected = [];
    this.dossierPatientList=[];
    this.loadDossierPatientList();
    this.loadActeList();
  }

  saveRdv(rdvForm: any, saveAndQuit?: boolean) {
    this.validateFormRdv(this.rdvForm);
    if (this.rdvForm.valid) {
      if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.rdv, rdvForm);
        if (this.rdvForm.controls['dossierPatient'].value && this.rdvForm.controls['dossierPatient'].value) {
            this.rdv.dossierPatient = this.rdvForm.controls['dossierPatient'].value;
        } else {
            this.rdv.dossierPatient = null;
        }
        if (this.rdvForm.controls['dateDebut'].value instanceof Date) {
          const d: Date = this.rdvForm.controls['dateDebut'].value;
          if (d && typeof d != 'string') {
            this.rdv.dateDebut = moment(d).format(
              this.nzDateConfig.dateTimeBackEnd,
            );
          }
        }
        const subscription = this.rdvService.saveRdv(this.rdv).subscribe(
          (success) => {
            this.showInfo('common.message.create.info');
            if (saveAndQuit) {
              const id = success;
              if (this.M_Rdv_S.modeEcran == this.mode_ecran.ECRAN) {
                this.router.navigate(['/referentiel/rdv/view', id]);
              } else {
                this.M_Rdv_S.addRdv(success);
              }
            }
            this.reset();
          },
          (error) => this.handleError(error),
        );
        this.subscription.add(subscription);
      } else {
        this.showUnauthorizedError();
      }
    }
  }

  validateFormRdv(form) {
    this.detectInvalideFormControle(form);
  }

  reset() {
    this.rdvForm.reset({
      ordre: 1,
      actif: true,
    });
    this.resetValidateForm(this.rdvForm);
    this.init();
  }
  retour() {
    if (this.M_Rdv_S.modeEcran == this.mode_ecran.ECRAN) {
      this.router.navigate(['/referentiel/rdv/list']);
    } else {
      this.M_Rdv_S.closeActionRdv(true);
    }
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
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
