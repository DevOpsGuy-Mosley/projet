import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { agentLoginReq, AgentLoginResp, ContactInfoType, ValidateOtpReq, ValidateOtpResp } from '../../Model/authModelDS';
import { AuthService } from '../../Service/auth.service';
import { MessageService } from 'primeng/api';
import { TokenStorageService } from 'src/app/@core/services/token-service/token-storage.service';
import { TranslationService } from 'src/app/@core/utils';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-agent-login',
  templateUrl: './agent-login.component.html',
  styleUrls: ['./agent-login.component.scss'],
  providers: [MessageService]
})
export class AgentLoginComponent implements OnInit {
  hideRequired: boolean = true;
  hideform: boolean = false;
  acthide: boolean = true;

  myFormLogin = this.formBuilder.group({
    emailFormControl: new FormControl('', [Validators.required, Validators.email]),
    phoneFormControl: new FormControl('', [Validators.required]),
    otpFormControl: new FormControl('')
  });
  otperrorcolor: string = '';
  otpstatus: boolean = true;
  agentLoginReq: agentLoginReq = {
    emailID: '',
    phoneNumber: '',
    agnetCode: ''
  };
  loginResp: AgentLoginResp;
  phoneno: string = '';

  validateOtpReq: ValidateOtpReq = {
    otpType: ContactInfoType.Email,
    agentID: 0,
    emailID: '',
    phoneNumber: '',
    otp: '',
    agnetCode:''
  };
  validateOtpResp: ValidateOtpResp;
  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private messageService: MessageService,
    private tokenStorageService:TokenStorageService,
    private translationService: TranslationService,
    private cookieService: CookieService
  ) {}

  ngOnInit(): void {
   
    this.translationService.handleTranslation();

    this.myFormLogin.get('emailFormControl')?.setValidators([Validators.required, Validators.email]);
    this.myFormLogin.get('phoneFormControl')?.setValidators([Validators.required]);
    this.myFormLogin.get('otpFormControl')?.removeValidators([Validators.required]);
    this.myFormLogin.updateValueAndValidity();
  }

  async login(otp: string) {
    this.validateOtpReq.otp = otp;
    this.validateOtpReq.agentID = 0;
    this.validateOtpReq.emailID = this.myFormLogin.value.emailFormControl;
    this.validateOtpReq.phoneNumber = this.phoneno.toString();
    this.validateOtpReq.agnetCode = this.loginResp.agentDtls.codedp;

    (await this.authService.ValidateOTP(this.validateOtpReq)).subscribe({
      next: (validateOtpResp: ValidateOtpResp) => {
        this.validateOtpResp = validateOtpResp;
        
        this.otpstatus = this.validateOtpResp.otpStatus;
        if ( this.otpstatus) {
          this.otperrorcolor = 'black';
          this.authService.setGuardFlagPayment(this.loginResp.paymentFlag);
          const {apiStatus ,otpStatus} =validateOtpResp
          // this.tokenStorageService.saveAccessToken(this.validateOtpResp.token)
          console.log('cookieService', this.cookieService.get('access_token'))
          if(apiStatus && otpStatus){
            localStorage.setItem('AUTH','IS_AUTHEN')
           }
          this.router.navigate(['/Dashboard']);
        } else {
          this.otperrorcolor = 'red';
        }
      },
      error: () => {
        this.otperrorcolor = 'red';
      }
    });
  }

  async generate() {
    if (this.myFormLogin.valid) {
      this.myFormLogin.get('emailFormControl')?.setValidators([Validators.required, Validators.email]);
      this.myFormLogin.get('phoneFormControl')?.setValidators([Validators.required, Validators.pattern('^[0-9]*$')]);
      this.myFormLogin.get('otpFormControl')?.removeValidators([Validators.required]);

      this.myFormLogin.updateValueAndValidity();
      this.agentLoginReq.emailID = this.myFormLogin.value.emailFormControl;
      this.phoneno = this.myFormLogin.value.phoneFormControl;
      this.agentLoginReq.phoneNumber = this.phoneno.toString();
      (await this.authService.agentLogin(this.agentLoginReq)).subscribe({

        next: (data: AgentLoginResp) => {
          this.loginResp = data;
          if (this.loginResp.registerd) {
            this.hideform = !this.hideform;
            this.acthide = !this.acthide;
          } else {
          }
        },

        error: () => {

          this.showTopCenter('warn', 'Avertissement', 'Veuillez vous assurer que votre profil est activer ou existe avant de vous connecter');
        }
      });
    }
  }

  showTopCenter(severity: string = 'info', summary: string, detail: string) {
    this.messageService.add({ key: 'tc', severity: severity, summary: summary, detail: detail });
  }
}
