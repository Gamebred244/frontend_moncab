import { Component } from '@angular/core';
import { BaseComponent } from '@components/base-component';
import { ROUTER_UTILS } from '@core/utils/router.utils';

@Component({
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.css'],
})
export class DashboardPage extends BaseComponent{
  path = ROUTER_UTILS.config.base;
  constructor(){
    super();
  }
}
