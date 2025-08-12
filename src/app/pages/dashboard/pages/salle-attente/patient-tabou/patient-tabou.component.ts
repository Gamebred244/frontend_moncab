import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { Component, OnInit } from '@angular/core';
import { BaseComponent } from '@components/base-component';
import { DossierPatientCriteria, Rdv, RdvCriteria } from '@core/models';
import { DossierPatientService, RdvService } from '@core/services';
import { ROUTER_UTILS } from '@core/utils/router.utils';

import * as moment from 'moment';
@Component({
  selector: 'app-patient-tabou',
  templateUrl: './patient-tabou.component.html',
  styleUrls: ['./patient-tabou.component.scss'],
})
export class PatientTabouComponent extends BaseComponent implements OnInit{
  path = ROUTER_UTILS.config.base;
  visible_drawer:boolean;
  selected_dossier_patient: any;
  get dossierPatient(){
    return this.dossierPatientService.currentDossierPatient
  }
  get dossierPatientNext(){
    return this.dossierPatientService.nextDossierPatient
  }
  constructor(
    private dossierPatientService :DossierPatientService,
    private rdvService: RdvService){
    super();
  }
  listOfData = [ ];
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.

    this.loadRdvData()
    this.listDossierPatient()
  }
  drop(event: CdkDragDrop<string[]>): void {
    moveItemInArray(this.listOfData, event.previousIndex, event.currentIndex);
    this.getPositionDossierPatient();
  }
  listOfDossierPatient ;
  index = 0;

  loadRdvData() {
      const rdvCriteria=new RdvCriteria();
      this.rdvService
        .findListRdvsByCriteria(rdvCriteria)
        .subscribe(
          (list) => {
            this.listOfData = list
            this.getPositionDossierPatient();
          },
          (error) => {
            this.showError(error.status, error.message);
          }
        ); ;
    }
  getPositionDossierPatient(notChangeCurrent?){
    if(this.listOfData.length>0 && !notChangeCurrent)
      this.dossierPatientService.currentDossierPatient=this.listOfData[0].dossierPatient;
    if(this.listOfData.length>1)
      this.dossierPatientService.nextDossierPatient = this.listOfData[1].dossierPatient
  }
  closePatient_(id){

    this.getDossierPatient(id)
    this.closePatient()
  }
  getDossierPatient(id) {

    if(id)
      this.dossierPatientService.getDossierPatient(id).subscribe((data) => {
        this.selected_dossier_patient=data;
        this.createRdv(data)
        this.listDossierPatient();
     //   this.dossierPatient= data;
       // this.dossierPatientService.dossierPatient= data;
      });
  }
  createRdv(dossierPatient){
    debugger;
    const rdv = new Rdv();
    rdv.dossierPatient = dossierPatient;

    rdv.dateDebut = moment(new Date()).format(
      this.nzDateConfig.dateTimeBackEnd,
    );

    this.rdvService.saveRdv(rdv).subscribe(
      (success) => {
      //  this.showInfo('common.message.create.info');
        this.selected_dossier_patient= null;
        this.loadRdvData()
      },
      (error) => this.handleError(error),
    );
  }
  listDossierPatient(){
    const dossierPatientCriteria = new DossierPatientCriteria();
    dossierPatientCriteria.sortField = "nom";
    dossierPatientCriteria.sortOrder = "asc";
    dossierPatientCriteria.orderByAsc = ["nom","prenom"];
    this.dossierPatientService.findDossierPatientsByCriteria(dossierPatientCriteria)
      .subscribe(list => {
        this.listOfDossierPatient = list

      }, error => {this.showError(error.status, error.message)});
  }
  closePatient(){
    this.visible_drawer=false;
  }
  select_ = false;
  create_patient(){
    this.visible_drawer=true
    this.select_ = false;
  }
}
