import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { ActeRdv } from '@core/models';
import { ActeRdvService } from '@core/services';
import { Subscription } from 'rxjs';
import { Message_ActeRdv_Service } from '../shared/message_acte-rdv_service.service';


@Component({
  selector: 'app-acte-rdv-add',
  templateUrl: './acte-rdv-add.component.html',
  styleUrls: ['./acte-rdv-add.component.scss']
})
export class ActeRdvAddComponent extends BaseComponent implements OnInit {

  private subscription: Subscription = new Subscription();
  private acteRdv: ActeRdv;
  saveAndQuit: boolean;

  get _mode_ecran(){
    return  this.M_ActeRdv_S.modeEcran
  }
  upDownIcon:boolean;
  //start declaration list
  radioList: { name: string; displayText: string; }[];
  conventionList: any[];
  sexeList: any[];



  //end declaration list
  //start declaration form
  acteRdvForm: FormGroup;
  createForm= () => {
    this.acteRdvForm = this.fb.group({
      libelle: ['' , Validators.required],
      code:['' , Validators.required],
      actif:[true],
      tarification : [],
      cotation : ['']
    });

  }
  //end declaration form

  constructor(private fb: FormBuilder,
    private cdRef: ChangeDetectorRef,
    private M_ActeRdv_S:Message_ActeRdv_Service,
    private acteRdvService: ActeRdvService,
   ) {
    super();
    this.createForm();
    this.changeFormInvalide(this.acteRdvForm);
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
    this.acteRdv = new ActeRdv();
    this.initData();
    this.saveAndQuit = true;
  }

  getSexe(){
    this.acteRdvService.getSexeList().subscribe(data=>{
      this.sexeList = data
    })
  }

  initData() {
    this.sexeList = [];
    this.acteRdvsSelected=[];
  }


  saveActeRdv(acteRdvForm: any, saveAndQuit?: boolean) {

    this.validateFormActeRdv(this.acteRdvForm);
    if (this.acteRdvForm.valid) {
      if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.acteRdv, acteRdvForm);

        const subscription = this.acteRdvService.saveActeRdv(this.acteRdv)
          .subscribe(success => {
            this.showInfo('common.message.create.info');
            if (saveAndQuit) {
              const id = success;
              if(this.M_ActeRdv_S.modeEcran==this.mode_ecran.ECRAN){
                this.router.navigate(['/referentiel/acteRdv/view', id]);
              }else{
                this.M_ActeRdv_S.addActeRdv(success)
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

  validateFormActeRdv(form) {
    this.detectInvalideFormControle(form);
  }

  reset() {

    this.acteRdvForm.reset({
      ordre: 1,
      actif: true
    });
    this.resetValidateForm(this.acteRdvForm);
    this.init();
  }
  retour(){
    if(this.M_ActeRdv_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/acteRdv/list"]);
    }else{
      this.M_ActeRdv_S.closeActionActeRdv(true)
    }

  }
  /* start list multiple interaction */
  acteRdvsSelected: Array<any> = [];
  putActeRdvsList(acteRdvsListSelected: Array<ActeRdv>) {
    this.acteRdvsSelected = acteRdvsListSelected;
  }

  updateActeRdvsList(receivedData: any) {
    // const domaineId = this.acteRdvsSelected[index].id;
    // this.acteRdvsSelected.splice(receivedData.index, 1);
    this.acteRdvsSelected = receivedData.list;
  //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
