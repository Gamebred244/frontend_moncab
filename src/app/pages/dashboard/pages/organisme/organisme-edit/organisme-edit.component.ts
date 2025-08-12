import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { Organisme } from '@core/models';
import { OrganismeService } from '@core/services';
import { Subscription } from 'rxjs';
import { Message_Organisme_Service } from '../shared/message_organisme_service.service';

@Component({
  selector: 'app-organisme-edit',
  templateUrl: './organisme-edit.component.html',
  styleUrls: ['./organisme-edit.component.scss']
})
export class OrganismeEditComponent extends BaseComponent implements OnInit {


  private subscription: Subscription = new Subscription();
  organisme: Organisme;
  get _mode_ecran(){
    return  this.M_Organisme_S.modeEcran
  }
  sexeList: any[];
  upDownIcon:boolean;
 //start declaration list
 radioList: { name: string; displayText: string; }[];
 conventionList: any[];
 parametresList: any[];
 //end declaration list
 //start declaration form
 organismeForm: FormGroup;
 createForm() {
   this.organismeForm = this.fb.group({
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
    private M_Organisme_S:Message_Organisme_Service,
    private organismeService: OrganismeService
    ) {
    super();
    this.createForm();
  }

  ngOnInit() {
    if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
      this.initData()
      this.loadOrganisme();
    } else {
      this.showUnauthorizedError(true);
    }
  }

  init() {
  //  this.initData();
  }

  initData() {
    this.organisme = new Organisme();
    this.organismesSelected=[]
  }


  loadOrganisme() {
    const id=(this.M_Organisme_S.modeEcran==this.mode_ecran.ECRAN)? this.route.snapshot.params['id']: this.M_Organisme_S.params.id
    const subscription = this.organismeService.getOrganismeById(id)
      .subscribe(organisme => {
        this.init();
        this.organisme = organisme;
        this.patchValues();
      }, error => this.handleError(error));
    this.subscription.add(subscription);
  }

  patchValues() {
    if (this.organisme) {
      this.organismeForm.patchValue(this.organisme);
    }

  }
  public override toDate(date){
    const parts = date.split('/');

    const dateFormat = new Date(parseInt(parts[2], 10),parseInt(parts[1], 10) - 1,parseInt(parts[0], 10));
    return dateFormat;
  }

  updateOrganisme() {

    this.validateFormorganisme(this.organismeForm);
    if (this.organismeForm.valid) {
       if (!this.hasRole('ROLE_REF_PARAMSURVEILLANCE_WRITE')) {
        this.addBusy();
        Object.assign(this.organisme, this.organismeForm.value);

        const subscription = this.organismeService.updateOrganisme(this.organisme)
          .subscribe(() => {
            this.showInfo('common.message.update.info');
            if(this.M_Organisme_S.modeEcran==this.mode_ecran.ECRAN){
              this.router.navigate(['/referentiel/organisme/view', this.organisme.id]);
            }else{
              this.M_Organisme_S.addOrganisme(this.organisme)
            }
          }, error => this.handleError(error));
        this.subscription.add(subscription);
       } else {
         this.showUnauthorizedError();
       }
    }
  }

  validateFormorganisme(form) {
    this.detectInvalideFormControle(form);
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
  retour(){
    if(this.M_Organisme_S.modeEcran==this.mode_ecran.ECRAN){
      this.router.navigate(["/referentiel/organisme/list"]);
    }else{
      this.M_Organisme_S.closeActionOrganisme(true)
    }
  }
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
