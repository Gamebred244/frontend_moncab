import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { Organisme } from '@core/models';
import { OrganismeService } from '@core/services';
import { Subscription } from 'rxjs';
import { Message_Organisme_Service } from '../shared/message_organisme_service.service';


@Component({
  selector: 'app-organisme-add',
  templateUrl: './organisme-add.component.html',
  styleUrls: ['./organisme-add.component.scss']
})
export class OrganismeAddComponent extends BaseComponent implements OnInit {

  private subscription: Subscription = new Subscription();
  private organisme: Organisme;
  saveAndQuit: boolean;

  get _mode_ecran(){
    return  this.M_Organisme_S.modeEcran
  }
  upDownIcon:boolean;
  //start declaration list
  radioList: { name: string; displayText: string; }[];
  conventionList: any[];
  sexeList: any[];



  //end declaration list
  //start declaration form
  organismeForm: FormGroup;
  createForm= () => {
    this.organismeForm = this.fb.group({
      libelle: ['' , Validators.required],
      code:['' , Validators.required],
      actif:[true]
    });

  }
  //end declaration form

  constructor(private fb: FormBuilder,
    private cdRef: ChangeDetectorRef,
    private M_Organisme_S:Message_Organisme_Service,
    private organismeService: OrganismeService,
   ) {
    super();
    this.createForm();
    this.changeFormInvalide(this.organismeForm);
  }

  ngOnInit() {
    if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
      this.init();
      // this.getSexe();
    } else {
       this.showUnauthorizedError(true);
     }
  }

  init() {
    this.organisme = new Organisme();
    this.initData();
    this.saveAndQuit = true;
  }

  initData() {
    this.sexeList = [];
    this.organismesSelected=[];
  }


  saveOrganisme(organismeForm: any, saveAndQuit?: boolean) {

    this.validateFormOrganisme(this.organismeForm);
    if (this.organismeForm.valid) {
      if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.organisme, organismeForm);

        const subscription = this.organismeService.saveOrganisme(this.organisme)
          .subscribe(success => {
            this.showInfo('common.message.create.info');
            if (saveAndQuit) {
              const id = success;
              if(this.M_Organisme_S.modeEcran==this.mode_ecran.ECRAN){
                this.router.navigate(['/referentiel/organisme/view', id]);
              }else{
                this.M_Organisme_S.addOrganisme(success)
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

  validateFormOrganisme(form) {
    this.detectInvalideFormControle(form);
  }

  reset() {

    this.organismeForm.reset({
      ordre: 1,
      actif: true
    });
    this.resetValidateForm(this.organismeForm);
    this.init();
  }
  retour(){
    if(this.M_Organisme_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/organisme/list"]);
    }else{
      this.M_Organisme_S.closeActionOrganisme(true)
    }

  }
  /* start list multiple interaction */
  organismesSelected: Array<any> = [];
  putOrganismesList(organismesListSelected: Array<Organisme>) {
    this.organismesSelected = organismesListSelected;
  }

  updateOrganismesList(receivedData: any) {
    // const domaineId = this.organismesSelected[index].id;
    // this.organismesSelected.splice(receivedData.index, 1);
    this.organismesSelected = receivedData.list;
  //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
