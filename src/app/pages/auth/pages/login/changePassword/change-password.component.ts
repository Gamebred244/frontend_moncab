import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { FormBuilder, FormControl, FormGroup, Validators } from "@angular/forms";
import { BaseComponent } from "@components/base-component";
import { Utilisateur } from "@core/models";
import { UtilisateurService } from "@core/services";


@Component( {
    selector: 'app-change-password',
    templateUrl: './change-password.component.html',
    styleUrls: ['./change-password.component.scss']
})
export class ChangePasswordComponent extends BaseComponent implements OnInit {
    loginForm: FormGroup;
    togglePass = true;
    togglePassConfirm = true;
    private utilisateur: Utilisateur;

    @Output() eventChangePassword: EventEmitter<unknown> = new EventEmitter()

    @Input() changeDefaultPassword: boolean;
    constructor( private fb: FormBuilder, private utilisateurService: UtilisateurService ) {
        super();

        const password = new FormControl( null, Validators.required );
        const confirmPassword = new FormControl( null, Validators.required );

        this.loginForm = fb.group( {

            'oldPassword': [null],
            'newPassword': password,
            'confirmPassword': confirmPassword
        });
    }

    ngOnInit() {
        if ( !this.changeDefaultPassword ) {
           // this.loginForm.controls['oldPassword'].setValidators( [Validators.required] );
        } else {

            this.loginForm.controls['oldPassword'].setValidators( [] );
        }

    }


    changePassword( loginForm: unknown ) {


        this.loginForm.controls['newPassword'].setValidators( Validators.compose( [Validators.minLength( 6 ), Validators.required] ) );
        this.loginForm.controls['newPassword'].updateValueAndValidity();
        //, CustomValidators.equalTo( password )
        this.loginForm.controls['confirmPassword'].setValidators( Validators.compose( [Validators.required, Validators.minLength( 6 )] ) );
        this.loginForm.controls['confirmPassword'].updateValueAndValidity();


        if ( this.loginForm.valid ) {
            // this.addBusy();
            this.utilisateur = new Utilisateur();
            Object.assign( this.utilisateur, loginForm );
            this.utilisateur.id = this.currentUser.id;
            this.utilisateur.changeDefaultPassword = this.changeDefaultPassword;
            this.utilisateurService.updateUtilisateurPassword( this.utilisateur )
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                .subscribe( success => {
                    this.showInfo( "common.message.update.info" );
                    //this.router.navigate( ['/login'], { queryParams: { logout: "logout" } } );
                    this.eventChangePassword.emit(true)
                }, error =>  {
                    this.showError( ((error && error.error) ? error.error : error).status,  ((error && error.error) ? error.error : error).message );
                    this.eventChangePassword.emit(true)}
                    );
        }
    }



}
