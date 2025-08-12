import { CommonModule } from '@angular/common';
import { ModuleWithProviders, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BusyModule } from '@components/busy/busy.module';
import { NzTableDropdownFilterModule } from '@components/customized-ngZorro/nz-table-function/nz-table-function.module';
import { HorizontalScrollModule } from '@components/horizontal-scroll/horizontal-scroll.module';
import { NzWeekendModule } from '@components/nz-weekend/nz-weekend.module';
import { TraceModule } from '@components/trace/trace.module';
import { FullCalendarModule } from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import resourceTimelinePlugin from '@fullcalendar/resource-timeline';
import timeGridPlugin from '@fullcalendar/timegrid';
import { TranslateModule } from '@ngx-translate/core';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzAutocompleteModule } from 'ng-zorro-antd/auto-complete';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCalendarModule } from 'ng-zorro-antd/calendar';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzCollapseModule } from 'ng-zorro-antd/collapse';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzDrawerModule } from 'ng-zorro-antd/drawer';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzInputNumberModule } from 'ng-zorro-antd/input-number';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzListModule } from 'ng-zorro-antd/list';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzNotificationModule } from 'ng-zorro-antd/notification';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzPopoverModule } from 'ng-zorro-antd/popover';
import { NzProgressModule } from 'ng-zorro-antd/progress';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzResultModule } from 'ng-zorro-antd/result';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzSkeletonModule } from 'ng-zorro-antd/skeleton';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzStatisticModule } from 'ng-zorro-antd/statistic';
import { NzStepsModule } from 'ng-zorro-antd/steps';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzTimePickerModule } from 'ng-zorro-antd/time-picker';
import { NzTimelineModule } from 'ng-zorro-antd/timeline';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { NzUploadModule } from 'ng-zorro-antd/upload';
import { NgxSummernoteModule } from 'ngx-summernote';
import { DebounceClickDirective } from './directives/debounce/debounce-click.directive';
import { ColorsService } from './services/colors/colors.service';
FullCalendarModule.registerPlugins([
  dayGridPlugin,
  timeGridPlugin,
  listPlugin,
  interactionPlugin,
  resourceTimelinePlugin,
  // resourceTimeGridPlugin,
])
// https://angular.io/styleguide#!#04-10
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TranslateModule,
    BusyModule,
    TraceModule,
    NzIconModule,
    NzFormModule,
    NzResultModule,
    NzToolTipModule,
    NzPaginationModule,
    NzTableModule,
    NzDropDownModule,
    NzButtonModule,
    NzInputModule,
    NzSelectModule,
    NzMenuModule,
    NzEmptyModule,
    NzRadioModule,
    NzSpinModule,
    NzCardModule,
    NzCheckboxModule,
    NzTabsModule,
    NzAvatarModule,
    NzGridModule,
    NzModalModule,
    NzTagModule,
    NzDatePickerModule,
    NzBadgeModule,
    NzAlertModule,
    NzSkeletonModule,
    NzPopoverModule,
    NzDividerModule,
    NzLayoutModule,
    NzStatisticModule,
    NzInputNumberModule,
    NzTimelineModule,
    NzCollapseModule,
    NzUploadModule,
    NzAutocompleteModule,
    NzTimePickerModule,
    NzStepsModule,
    NzListModule,
    NzDrawerModule,
    NzNotificationModule,
    NgxSummernoteModule,
    NzPopconfirmModule,
    NzTableDropdownFilterModule,
    NzProgressModule,
    NzCalendarModule,
    NzWeekendModule,
    HorizontalScrollModule,
    NzBreadCrumbModule,
    FullCalendarModule,
    NzRadioModule
  ],
  providers: [ColorsService, NzMessageService],
  declarations: [DebounceClickDirective],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TranslateModule,
    RouterModule,
    NzDatePickerModule,
    TraceModule,
    DebounceClickDirective,
    NzIconModule,
    NzFormModule,
    NzIconModule,
    NzFormModule,
    NzResultModule,
    NzToolTipModule,
    NzPaginationModule,
    NzTableModule,
    NzDropDownModule,
    NzButtonModule,
    NzInputModule,
    NzSelectModule,
    NzMenuModule,
    NzEmptyModule,
    NzRadioModule,
    NzSpinModule,
    NzCardModule,
    NzCheckboxModule,
    NzTabsModule,
    NzAvatarModule,
    NzGridModule,
    NzModalModule,
    NzTagModule,
    NzBadgeModule,
    NzAlertModule,
    NzSkeletonModule,
    NzPopoverModule,
    NzDividerModule,
    NzLayoutModule,
    NzStatisticModule,
    NzInputNumberModule,
    NzTimelineModule,
    NzCollapseModule,
    NzUploadModule,
    NzAutocompleteModule,
    NzTimePickerModule,
    NzStepsModule,
    NzListModule,
    NzDrawerModule,
    NzNotificationModule,
    NgxSummernoteModule,
    NzPopconfirmModule,
    NzTableDropdownFilterModule,
    NzProgressModule,
    NzCalendarModule,
    NzWeekendModule,
    HorizontalScrollModule,
    NzBreadCrumbModule,
    FullCalendarModule,
  ],
})

// https://github.com/ocombe/ng2-translate/issues/209
export class SharedModule {
  static forRoot(): ModuleWithProviders<SharedModule> {
    return {
      ngModule: SharedModule,
    };
  }
}
