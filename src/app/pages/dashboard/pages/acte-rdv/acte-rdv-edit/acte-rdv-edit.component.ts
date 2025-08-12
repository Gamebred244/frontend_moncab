import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { ActeRdv } from '@core/models';
import { ActeRdvService } from '@core/services';
import { Subscription } from 'rxjs';
import { Message_ActeRdv_Service } from '../shared/message_acte-rdv_service.service';

@Component({
  selector: 'app-acte-rdv-edit',
  templateUrl: './acte-rdv-edit.component.html',
  styleUrls: ['./acte-rdv-edit.component.scss']
})
export class ActeRdvEditComponent extends BaseComponent implements OnInit {


  private subscription: Subscription = new Subscription();
  acteRdv: ActeRdv;
  get _mode_ecran(){
    return  this.M_ActeRdv_S.modeEcran
  }
  sexeList: any[];
  upDownIcon:boolean;
 //start declaration list
 radioList: { name: string; displayText: string; }[];
 conventionList: any[];
 parametresList: any[];
 //end declaration list
 //start declaration form
 acteRdvForm: FormGroup;
 createForm() {
   this.acteRdvForm = this.fb.group({
    libelle: ['' , Validators.required],
    code:['' , Validators.required],
    telephone: [''],
    sexe: [''],
    dateNaissance: [''],
    numPieceIdentite : [''],
    actif:[false],
    tarification : [],
    cotation : ['']
   });
 }
 //end declaration form
  constructor(private fb: FormBuilder,
    private route: ActivatedRoute,
    private M_ActeRdv_S:Message_ActeRdv_Service,
    private acteRdvService: ActeRdvService
    ) {
    super();
    this.createForm();
  }

  ngOnInit() {
    if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
      this.initData()
      this.loadActeRdv();
    } else {
      this.showUnauthorizedError(true);
    }
  }

  init() {
  //  this.initData();
  }

  initData() {
    this.acteRdv = new ActeRdv();
    this.acteRdvsSelected=[]
    this.sexeList= []
    this.getSexe();

  }


  loadActeRdv() {
    const id=(this.M_ActeRdv_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id']: this.M_ActeRdv_S.params.id
    const subscription = this.acteRdvService.getActeRdvById(id)
      .subscribe(acteRdv => {
        this.init();
        this.acteRdv = acteRdv;
        this.patchValues();
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }
  getSexe(){
    this.acteRdvService.getSexeList().subscribe(data=>{
      this.sexeList = data
    })
  }
  patchValues() {
    if (this.acteRdv) {
      this.acteRdvForm.patchValue(this.acteRdv);
    }

  }
  public override toDate(date){
    const parts = date.split('/');

    const dateFormat = new Date(parseInt(parts[2], 10),parseInt(parts[1], 10) - 1,parseInt(parts[0], 10));
    return dateFormat;
  }

  updateActeRdv() {

    this.validateFormacteRdv(this.acteRdvForm);
    if (this.acteRdvForm.valid) {
       if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.acteRdv, this.acteRdvForm.value);

        const subscription = this.acteRdvService.updateActeRdv(this.acteRdv)
          .subscribe(() => {
            this.showInfo('common.message.update.info');
            if(this.M_ActeRdv_S.modeEcran==this.mode_ecran.ECRAN){
              this.router.navigate(['/referentiel/acteRdv/view', this.acteRdv.id]);
            }else{
              this.M_ActeRdv_S.addActeRdv(this.acteRdv)
            }
          }, error => this.handleError(error));
        this.subscription.add(subscription);
       } else {
         this.showUnauthorizedError();
       }
    }
  }

  validateFormacteRdv(form) {
    this.detectInvalideFormControle(form);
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
  retour(){
    if(this.M_ActeRdv_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/acteRdv/list"]);
    }else{
      this.M_ActeRdv_S.closeActionActeRdv(true)
    }
  }
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
