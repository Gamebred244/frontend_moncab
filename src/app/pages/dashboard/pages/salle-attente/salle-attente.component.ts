import { Component } from '@angular/core';
import { BaseComponent } from '@components/base-component';
import { DossierPatientService } from '@core/services';
import { ROUTER_UTILS } from '@core/utils/router.utils';

@Component({
  selector: 'app-salle-attente',
  templateUrl: './salle-attente.component.html',
  styleUrls: ['./salle-attente.component.scss'],
})
export class SalleAttentePageComponent extends BaseComponent{
  path = ROUTER_UTILS.config.base;
  statistic: any;
  constructor(private dossierPatientService:DossierPatientService){
    super();
  }
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
   this.getStatistic();
  }
  getStatistic() {

      this.dossierPatientService.getStatistic().subscribe((data) => {
        this.statistic = data;
      });
  }
}
