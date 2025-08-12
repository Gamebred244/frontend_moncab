import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BaseComponent } from '@components/base-component';
import { DossierPatientService } from '@core/services';
import { AuthService } from '@pages/auth/services/auth.service';

import { DEFAULT_INTERRUPTSOURCES, Idle, WindowInterruptSource } from '@ng-idle/core';
import { Keepalive } from '@ng-idle/keepalive';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LayoutComponent extends BaseComponent{
  currentUserIdel: any;
  get dossierPatient(){
    return this.dossierPatientService.dossierPatient
  }
   // idle
   idleState:any = 'Not started.';
   timedOut = false;
   lastPing?: Date = null;
   isTimeoutModalVisible = false
   isSessionExpireModalVisible = false
  constructor( private idle: Idle, private keepalive: Keepalive, private authService: AuthService,private dossierPatientService:DossierPatientService) {
    super();
    this.currentUserIdel = this.getCurrentUser();
    if(  this.currentUserIdel ) {
      //this.currentUserIdel.inactiveSessionTimeout=1;
       this.runIdel();
      }
    this.authService.idelEvents.asObservable().subscribe(user => {
      this.currentUserIdel = user;
      if(this.currentUserIdel){
          //this.currentUserIdel.inactiveSessionTimeout=1;
          this.runIdel()
        }
    });
  }
  runIdel(){

    if (  this.currentUserIdel && this.currentUserIdel.inactiveSessionTimeout && this.currentUserIdel.inactiveSessionTimeout > 0 ) {
            this.idleInit();
    }else{
            this.idle.stop();
            this.idle.ngOnDestroy();
    }
  }
  idleInit() {
      // sets an idle timeout of 5 seconds, for testing purposes.
      this.idle.setIdle( this.currentUserIdel.inactiveSessionTimeout * 60 );
      // sets a timeout period of 5 seconds. after 10 seconds of inactivity, the user will be considered timed out.
      this.idle.setTimeout( 15 );
      const interruptSource: WindowInterruptSource = new WindowInterruptSource( 'mousemove keydown DOMMouseScroll mousewheel mousedown touchstart touchmove scroll' );
      // sets the default interrupts, in this case, things like clicks, scrolls, touches to the document
      //  this.idle.setInterrupts([interruptSource, new StorageInterruptSource()]);
      this.idle.setInterrupts( DEFAULT_INTERRUPTSOURCES );

      //  idle.onIdleEnd.subscribe(() => this.idleState = 'No longer idle.' );
      this.idle.onTimeout.subscribe(() => {
          //  this.idleState = 'Timed out!';
          this.timedOut = true;
          this.showSessionExpireThenlogout();

      });
      this.idle.onIdleStart.subscribe(() => {
        this.openModal()
      } );
      this.idle.onTimeoutWarning.subscribe(( countdown ) =>

        this.idleState = countdown );
      // sets the ping interval to 15 seconds
      this.keepalive.interval( 15 );

      this.keepalive.onPing.subscribe(() => {
        this.lastPing = new Date()
      } );

      this.resetIdle();
  }

  resetIdle() {
      this.idle.watch();
      this.idleState = 'Started.';
      this.timedOut = false;
  }

  openModal() {

      this.idle.clearInterrupts();
      this.isTimeoutModalVisible = true;
  }

  confirmSession() {

      this.isTimeoutModalVisible = false;

      this.idle.stop();
      this.idle.ngOnDestroy();
      this.idleInit();

  }

  cancelSession() {

      this.isTimeoutModalVisible = false;

      this.removeToken();
      this.authService.signOut();
      this.router.navigate(['/']);
  }

  closeApp() {
      this.logout()
  }

  reset() {
    // this.idle.watch();
      this.idleState = 'Started.';
      this.timedOut = false;
  }

  showSessionExpireThenlogout(){

      this.isTimeoutModalVisible = false;
      this.isSessionExpireModalVisible = true;

  }
  override logout() {
    this.authService.signOut();
    this.router.navigate(['/']);
  }
}
