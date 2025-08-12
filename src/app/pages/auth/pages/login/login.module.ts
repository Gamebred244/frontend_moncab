import { NgModule } from '@angular/core';
import { DentelModule } from '@components/dentel/dentel.module';
import { SharedModule } from '@core/shared.module';
import { ChangePasswordComponent } from './changePassword/change-password.component';
import { LoginRoutingModule } from './login-routing.module';
import { LoginComponent } from './login.component';
@NgModule({
  imports: [SharedModule, LoginRoutingModule, DentelModule],
  declarations: [LoginComponent, ChangePasswordComponent],
})
export class LoginModule {}
