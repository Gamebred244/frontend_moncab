import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BaseComponent } from '@components/base-component';
import { RdvService } from '@core/services';
import { CalendarApi, CalendarOptions } from '@fullcalendar/core';
import { Subscription } from 'rxjs';

import { RdvCriteria } from '@core/models';
import frLocale from '@fullcalendar/core/locales/fr';
import interactionPlugin from '@fullcalendar/interaction';
import * as moment from 'moment';

@Component({
  selector: 'app-acte-rdv-agenda',
  templateUrl: './acte-rdv-agenda.component.html',
  styleUrls: ['./acte-rdv-agenda.component.scss']
})
export class ActeRdvAgendaComponent extends BaseComponent implements OnInit {

  isDataloading=false;
  selectedViewModel = "timeGridDay";
  @ViewChild("calendar") calendar;
  planningEmploye: any;
  cycleEmployeList: any[];
  cardList: any[];
  rdvCriteria: RdvCriteria;
  get calendarApi(): CalendarApi {
    if (this.calendar) {
      return this.calendar.calendar;
    }
    return null;
  }
  calendarParameters: CalendarOptions = {
    allDaySlot: false,
    initialView: "timeGridDay",
    locale: frLocale,
    schedulerLicenseKey: "CC-Attribution-NonCommercial-NoDerivatives",
    dayMaxEvents: true,
    expandRows: true,
    // eventMaxStack : 1,
    eventDurationEditable: false,
    eventOverlap: false,
    eventStartEditable: true,
    headerToolbar: null,
    nowIndicator: true,
    // resourceAreaWidth: "140px",
    selectMirror: false,
    selectable: false,
    slotDuration: "01:00",
    refetchResourcesOnNavigate: true,
    // select: this.onDateSelect.bind(this),
    weekends: true,
    slotMaxTime: "20:00:00",
    slotMinTime: "08:00:00",
    // resourceAreaHeaderContent: "Cycle employes",
    dragScroll: true,
    droppable: false,
    datesSet: this.onDateRangeChange.bind(this),
    eventContent: this.customCardContent.bind(this),
    // eventClick: this.onEventClick.bind(this),
    // eventMouseEnter:this.mouseEntertrait.bind(this),
    // eventMouseLeave:this.mouseLeavetrait.bind(this),
    // eventDrop: this.onEventDrop.bind(this),
    // eventsSet: this.onEventsSet.bind(this),
    // dateClick: this.onDateClick.bind(this),
    plugins: [
      interactionPlugin,
      // resourceTimeGridPlugin,
      // resourceTimelinePlugin,
      // dayGridPlugin
    ],
    // resourceLabelContent: (info) => {
    //   console.log('resourceLabelContent')
    //   let eventsList = info.resource.getEvents();

    //   let count = eventsList.length;

    //   let countObj = {
    //     PROGRAMMEE: 0,
    //     VALIDEE: 0,
    //     TERMINEE: 0,
    //     DEMARREE: 0,
    //   };

    //   eventsList.forEach((event) => {
    //     countObj[event.extendedProps.statut.name]++;
    //   });

    //   let resourceEl = document.createElement("span");
    //   resourceEl.innerHTML =
    //     info.resource.title +
    //     (countObj["PROGRAMMEE"] > 0
    //       ? '<span title="Programmée" class="px-1 rounded-circle PROGRAMMEE_tag PROGRAMMEE_badge_border ml-1 resource_badge">' +
    //         countObj["PROGRAMMEE"] +
    //         "</span>"
    //       : "") +
    //     (countObj["VALIDEE"] > 0
    //       ? '<span title="Validée" class="px-1 rounded-circle VALIDEE_tag VALIDEE_badge_border ml-1 resource_badge">' +
    //         countObj["VALIDEE"] +
    //         "</span>"
    //       : "") +
    //     (countObj["TERMINEE"] > 0
    //       ? '<span title="Terminée" class="px-1 rounded-circle TERMINEE_tag TERMINEE_badge_border ml-1 resource_badge">' +
    //         countObj["TERMINEE"] +
    //         "</span>"
    //       : "") +
    //     (countObj["DEMARREE"] > 0
    //       ? '<span title="Démarrée" class="px-1 rounded-circle DEMARREE_tag DEMARREE_badge_border ml-1 resource_badge">' +
    //         countObj["DEMARREE"] +
    //         "</span>"
    //       : "");
    //   return { domNodes: [resourceEl] };
    // },
    // resources: (fetchInfo, successCallback, failureCallback) => {
    //   let resourceList = [];
    //   if (this.calendarApi) {
    //     this.removeAllResources();
    //     this.planningEmploye.cycleEmployesList.forEach((cycleEmployes) => {
    //       resourceList.push({
    //         id: cycleEmployes.id.toString(),
    //         title: cycleEmployes.label,
    //         extendedProps: {
    //           title: cycleEmployes.label,
    //         },
    //       });
    //     });
    //   }

    //   successCallback(resourceList);
    // },
  };

  private subscription: Subscription = new Subscription();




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
    private rdvService: RdvService,
   ) {
    super();
    this.createForm();
    this.changeFormInvalide(this.acteRdvForm);
  }

  ngOnInit() {
    this.onPlanningEmployeChange(null);
  }
  /*
    *
    * La récupération du planning de l'employé
    * Le début des événements du full calendar
    * @author s.ajddig
    * @version 1
    */
  onPlanningEmployeChange(planning_employe) {

    // if (planning_employe && planning_employe.id) {
      // this.subsciptions.push(
        this.rdvService
          .getPlanningEmploye(null)
          .subscribe(
            (planning_employe) => {
              this.planningEmploye = { ...planning_employe };
              console.log("this.planningEmploye :" )
              this.cycleEmployeList = [
                ...this.planningEmploye.cycleEmployesList,
              ];
              //supprimer cette ligne car nous allons utiliser shift
              // this.setCalendarHoraire(
              //   this.planningEmploye.heureDebut,
              //   this.planningEmploye.heureFin
              // );
              this.removeAllResources();
              this.onDateRangeChange(null);
            },
            (error) => {
              this.handleError(error);
            }
          )
      // );
    // } else {
    //   this.removeAllResources();
    //   this.planningEmploye = null;
    // }
  }
  onCalendarViewChange(view: string) {
    this.calendarApi.changeView(view);
  }
  onDateRangeChange(info) {
    console.log ('onDateRangeChange info')
    this.isDataloading=true;
    setTimeout(() => {
      // let criteria = new PlanningEmployeCriteria();
      // if (this.planningEmploye) {
        if (this.calendarApi && this.calendarApi.view) {
            this.rdvCriteria = new RdvCriteria()
           //this.rdvCriteria.actif = 'true';
            ////.concat(' 00:00');
            this.rdvCriteria.dateDebutFrom = (info) ?  moment(info.startStr).format('MM-DD-YYYY') :  moment(new Date().toLocaleString()).format("MM-DD-YYYY");
            this.rdvCriteria.dateDebutTo = (info) ? moment(info.endStr).format("MM-DD-YYYY") : moment(new Date().toLocaleString()).format("MM-DD-YYYY")
            this.rdvCriteria.sortField = 'id';
            this.rdvCriteria.sortOrder = 'desc';

            this.rdvService
              .findListRdvsByCriteria( this.rdvCriteria )
              .subscribe(
                (listCard: Array<any>) => {
                  this.calendarApi.removeAllEvents();
                  this.isDataloading =false;

                  if (listCard) {

                    console.log(listCard)
                    this.cardList=listCard
                    for (let i = 0; i < listCard.length; i++) {

                      const newColor = '#'+(Math.random()*0xFFFFFF<<0).toString(16)
                      const dateDebut = moment(listCard[i].dateDebut, "DD/MM/YYYY HH:mm").toDate();

                      const dateFin = moment(listCard[i].dateDebut, "DD/MM/YYYY HH:mm").add((listCard[i].duree<=0 ? "60" : listCard[i].duree) , "minutes").toDate();

                      this.calendarApi.addEvent({
                        durationEditable: false,
                        startEditable: true,
                        backgroundColor:'#ffffff',
                        color: newColor,
                        start: dateDebut,
                        end: dateFin,
                        title:"test",
                        id:listCard[i].id,
                        extendedProps: {
                            dossierPatient: listCard[i].dossierPatient,
                            acte: listCard[i].acte,
                            id:listCard[i].id
                        },
                      });

                    }
                    this.isDataloading=false ;
                  }

                },
                (error) => {
                  this.isDataloading =false;
                  this.handleError(error);
                }
              )
          this.calendarApi.refetchResources();
        // }
      }
    });
  }
   /*
    * La fin des événements du full calendar
    * La personnalisation des cards du calendrier
    *
    * @author s.ajddig
    * @version 1
    */

   customCardContent(info) {
    debugger
    if (info.event.display != "background") {
      const Content = document.createElement("div");
      const rdvData = info.event.extendedProps;
      const hd = moment(info.event.start).format("HH:mm");
      const hf = moment(info.event.end).format("HH:mm");


      Content.innerHTML = `
      <div class="card mb-0 border-none" style="background-color: inherit;position:relative">
          <div class="event-footer-rdv pb-1 shift_color mt-2 px-2 py-1" title="${hd} - ${hf}" style="text-align: left;font-size: 12px;font-weight : 600; color : ${info.event.borderColor}"> <i class="fa fa-clock mr-1"></i> ${hd} - ${hf} </div>
            <div title="${rdvData.dossierPatient.nomComplet}  ${rdvData.acte}" class="px-2 py-1" style=" display: grid; grid-template-columns: repeat(auto-fit, minmax(80px, 1fr)); color: #000;font-size: 14px;">
                    <div>
                      <i class="fa ${(rdvData.dossierPatient.sexe.name=="M") ? 'fa-mars' : 'fa-venus'} mr-1"></i> <span style="  font-size: 18px; " title="${rdvData.dossierPatient.nomComplet}  ${rdvData.acte}" id="Emp_${rdvData.id}_${info.event.start}" data-start-date="${info.event.start}" data-end-date="${info.event.end}" data-id-rdv="${rdvData.id}"> ${rdvData.dossierPatient.nomComplet} </span>
                    </div>
                    <div>
                      <i class="fa fa-phone mr-1"></i> <span style="  font-size: 18px; " > ${rdvData.dossierPatient.telephone1}</span>
                    </div>
            </div>
          </div>
              `;


    Content.innerHTML =
    Content.innerHTML +
    `
          </div>

      ` ;
              console.log('finished custom cards')
      return { domNodes: [Content] };
    }
    return null;
  }
  /*
       *
       * La suppression de toutes les ressources (cards...) du calendrier
       *
       * @author s.ajddig
       * @version 1
       */
  removeAllResources() {
    if (this.calendarApi) {
      this.calendarApi.getResources().forEach((resource) => {
        resource.remove();
      });
    }
  }
  /*
     *
     * La récupération de la date de début et de fin des cards pour les positionner au niveau du calendrier
     *
     * @author s.ajddig
     * @version 1
     */
  dateDebutAnddateFinOfCard(cycleEmploye): Date[] {
    console.log ('dateDebutAnddateFinOfCard info')

    let dateStart, dateEnd;
    // let tempDate = moment(cycleEmploye.dateDebut, "DD/MM/YYYY HH:mm");
    // dateStart = tempDate.toDate();
    // dateEnd = moment(cycleEmploye.dateFin, "DD/MM/YYYY HH:mm").toDate();
    if (cycleEmploye.dateDebut) {
      const tempDate = moment(cycleEmploye.dateDebut, "DD/MM/YYYY HH:mm");
      dateStart = tempDate.toDate();

      if (cycleEmploye.dateFin)
        dateEnd = moment(cycleEmploye.dateFin, "DD/MM/YYYY HH:mm").toDate();
      else {
        tempDate.add(cycleEmploye.dureePrevue, "minutes");
        dateEnd = tempDate.toDate();
      }
    } else {
      const tempDate = moment(cycleEmploye.datePlanifiee, "DD/MM/YYYY HH:mm");
      dateStart = tempDate.toDate();

      tempDate.add(cycleEmploye.dureePrevue, "minutes");
      dateEnd = tempDate.toDate();
    }

    return [dateStart, dateEnd];
  }
  /* end  list multiple interaction*/
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
