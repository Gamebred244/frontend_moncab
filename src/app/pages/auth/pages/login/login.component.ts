import { Component, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { ROUTER_UTILS } from '@core/utils/router.utils';
import { AuthService } from '@pages/auth/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent extends BaseComponent implements OnDestroy {
  loginForm: FormGroup;
  togglePass = true;
  changeDefaultPassword = false;
  isNotLoggedIn: boolean;
  errorLogin: boolean;
  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private authService: AuthService,
  ) {
    super();
    this.loginForm = fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
    //this.authService.signOut();
    debugger
    this.isNotLoggedIn = !this.authService.isLoggedIn;
    if (!this.isNotLoggedIn) {
      this.router.navigate([ROUTER_UTILS.config.base.dashboard]);
    }
  }

  login() {
    this.detectInvalideFormControle(this.loginForm);
    if (!this.loginForm.valid) return;
    const value = this.loginForm.value;
    // this.returnUrl =
    // this.activatedRoute.snapshot.queryParamMap.get('returnUrl') ||
    // `/${ROUTER_UTILS.config.base.home}`;

    const subscription = this.authService
      .login(value.username, value.password)
      .subscribe({
        next: () => {
          this.errorLogin = false;
          if (this.authService.isLoggedIn_) {
            this.getCurrenUser(value.username);
          }
          this.router.navigate([this.authService.redirectUrl]);
        },
        error: (error) => this.errorLogin = true,
      });
    // subscription.unsubscribe();
  }

  getCurrenUser(username: string) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const subscription = this.authService.getCurrenUser(username).subscribe({
      next: () => {
        if (this.getCurrentUser().resetPassword == true) {
          this.changeDefaultPassword = true;
        //  localStorage.setItem(StorageItem.user, Base64.encode(JSON.stringify({username:'b.hamdi',login:'me'})));
          return;
        } else {
          //   let redirect = this.authService.redirectUrl
          //     ? this.authService.redirectUrl
          //     : '/dashboard';
          //
          //   const navigationExtras: NavigationExtras = {
          //     queryParamsHandling: 'preserve',
          //     preserveFragment: true,
          //   };
          //   this.removeBusy();
          //   this.router.navigate([redirect], navigationExtras);
        }
      },
      error: (error) => this.showError(error.status, <unknown>error),
    });
    // subscription.unsubscribe();
  }

  override logout() {
    this.authService.removeToken();
  }
  eventChangeDefaultPassword() {
    this.changeDefaultPassword = false;
  }
}
