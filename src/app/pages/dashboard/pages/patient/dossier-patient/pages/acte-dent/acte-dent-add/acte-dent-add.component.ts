import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { ActeCriteria, ActeDent, ActionActeDent, DossierPatient } from '@core/models';
import { ActeDentService, DossierPatientService } from '@core/services';
import { ActeService } from '@core/services/acte/acte.service';
import * as moment from 'moment';
import { Subscription } from 'rxjs';
import { Message_ActeDent_Service } from '../shared/message_acte-dent_service.service';


@Component({
  selector: 'app-acte-dent-add',
  templateUrl: './acte-dent-add.component.html',
  styleUrls: ['./acte-dent-add.component.scss']
})
export class ActeDentAddComponent extends BaseComponent implements OnInit {

  private subscription: Subscription = new Subscription();
  private acteDent: ActeDent;
  saveAndQuit: boolean;

  get _mode_ecran(){
    return  this.M_ActeDent_S.modeEcran
  }
  upDownIcon:boolean;
  //start declaration list
  radioList: { name: string; displayText: string; }[];
  actesList: any[];
  isActeLoading:boolean;
  toDay = new Date();

  //end declaration list
  //start declaration form
  acteDentForm: FormGroup;
  createForm= () => {
    this.acteDentForm = this.fb.group({
      dateActe: [ new Date()],
      commentaire:[''],
      reste:[0],
      avance:[0],
      aPayer:[0],
      dentsAction:[null],
      actes:[null],
      assuranceRempli : [false],
      natureActe : ['']
    });

  }
  //end declaration form

  constructor(private fb: FormBuilder,
    private cdRef: ChangeDetectorRef,
    private M_ActeDent_S:Message_ActeDent_Service,
    private acteDentService: ActeDentService,
    private dossierPatientService: DossierPatientService,
    private acteService: ActeService,
   ) {
    super();
    this.createForm();
    this.changeFormInvalide(this.acteDentForm);
  }

  ngOnInit() {
    if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
      this.init();
    } else {
       this.showUnauthorizedError(true);
     }
  }

  init() {
    this.acteDent = new ActeDent();
    this.initData();
    this.saveAndQuit = true;
  }

  initData() {
    this.acteDentsSelected=[];
    this.actesList=[];
    this.loadActeList()
  }
  setDentel(event){
    this.acteDentForm.controls['dentsAction'].setValue(event)
  }

  saveActeDent(acteDentForm: any, saveAndQuit?: boolean) {

    this.validateFormActeDent(this.acteDentForm);
    if (this.acteDentForm.valid) {
      if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.acteDent, acteDentForm);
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
        if((this.acteDentForm.controls['natureActe'] && this.acteDentForm.controls['natureActe'].value) || (this.acteDentForm.controls['dents'] && this.acteDentForm.controls['dents'].value)) {

          const actionActeDent = new ActionActeDent()
          actionActeDent.dateActe = this.acteDent.dateActe
          actionActeDent.natureActe = this.acteDentForm.controls['natureActe'].value
          actionActeDent.dents =  this.acteDentForm.controls['dentsAction'].value

          this.acteDent.actionActeDentToAdd = actionActeDent;

        }
        this.acteDent.dossierPatient = new DossierPatient(this.dossierPatientService.dossierPatient.id);
        const subscription = this.acteDentService.saveActeDent(this.acteDent)
          .subscribe(success => {
            this.showInfo('common.message.create.info');
            if (saveAndQuit) {
              const id = success;
              if(this.M_ActeDent_S.modeEcran==this.mode_ecran.ECRAN){
                this.router.navigate(['/referentiel/acteDent/view', id]);
              }else{
                this.M_ActeDent_S.addActeDent(success)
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

  validateFormActeDent(form) {
    this.detectInvalideFormControle(form);
  }

  reset() {

    this.acteDentForm.reset({
      ordre: 1,
      actif: true
    });
    this.resetValidateForm(this.acteDentForm);
    this.init();
  }
  retour(){
    if(this.M_ActeDent_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/acteDent/list"]);
    }else{
      this.M_ActeDent_S.closeActionActeDent(true)
    }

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
          //  if (this.acteDentForm.controls['actes'].hasError('required') &&
          //      this.actesList && this.actesList.length === 1) {
          //      this.acteDentForm.controls['actes'].setValue(this.actesList[0]);
          //  }
           const itemsdiv = (<any>document.getElementsByClassName('ant-select-dropdown-menu'))
           if (itemsdiv[0])
               itemsdiv[0].scrollTo(0, 0);
      }, error => {
          if (error) { this.handleError(error) }
      },
          () => this.isActeLoading = false
      );

  }
  totalAPay(acte:unknown[]){
    //console.log(acte)
    this.acteDentForm.controls['aPayer'].setValue(acte.reduce( ( sum, { tarification } ) => sum + tarification , 0));
  }
  /* start list multiple interaction */
  acteDentsSelected: Array<any> = [];
  putActeDentsList(acteDentsListSelected: Array<ActeDent>) {
    this.acteDentsSelected = acteDentsListSelected;
  }

  updateActeDentsList(receivedData: any) {
    // const domaineId = this.acteDentsSelected[index].id;
    // this.acteDentsSelected.splice(receivedData.index, 1);
    this.acteDentsSelected = receivedData.list;
  //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
