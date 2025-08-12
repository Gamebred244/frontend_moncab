import { APP_BASE_HREF, HashLocationStrategy, LocationStrategy, registerLocaleData } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
/** config angular i18n **/
import fr from '@angular/common/locales/fr';
import { Injector, LOCALE_ID, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { fr_FR, NzI18nService, NZ_DATE_LOCALE, NZ_I18N } from 'ng-zorro-antd/i18n';
import { CookieModule } from 'ngx-cookie';
import { CoreModule } from './@core/core.module';
import { ServiceLocator } from './@core/services/service-locator/service-locator';
import { SharedModule } from './@core/shared.module';
import { WebShellModule } from './@shell/web-shell.module';
import { AppComponent } from './app.component';
export function createTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

registerLocaleData(fr);
// import { ErrorInterceptor } from './core/auth/error.interceptor';
import { fr as f } from 'date-fns/locale';
@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule,
    BrowserAnimationsModule,CoreModule, WebShellModule, SharedModule.forRoot(),
    BrowserModule.withServerTransition({ appId: 'serverApp' }),
    HttpClientModule,
    SharedModule.forRoot(),
    TranslateModule.forRoot({
        loader: {
            provide: TranslateLoader,
            useFactory: (createTranslateLoader),
            deps: [HttpClient]
        }
    }),
    CookieModule.forRoot(), NgbModule
  ],
  providers: [
      NzI18nService,
      { provide: LocationStrategy, useClass: HashLocationStrategy },
      { provide: APP_BASE_HREF, useValue: '/moncab' },
      { provide: NZ_I18N, useValue: fr_FR },
          // Set the value of NZ_DATE_LOCALE in the application root module to activate date-fns mode
      { provide: NZ_DATE_LOCALE, useValue: f },
      { provide: LOCALE_ID, useValue: 'fr-FR'},

  ],
  bootstrap: [AppComponent],
})
export class AppModule {
   constructor(private injector: Injector) {
    ServiceLocator.injector = this.injector;
  }
}
