import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from '@core/shared.module';
import { FooterModule } from '../footer/footer.module';
import { HeaderModule } from '../header/header.module';
import { SideBarModule } from '../side-bar/side-bar.module';
import { LayoutComponent } from './layout.component';

import { NgIdleKeepaliveModule } from '@ng-idle/keepalive';

@NgModule({
  declarations: [LayoutComponent],
  imports: [CommonModule, HeaderModule, FooterModule,SideBarModule,SharedModule,
    NgIdleKeepaliveModule.forRoot()],
  exports: [LayoutComponent],
})
export class LayoutModule {}
