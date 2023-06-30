import { DatePipe } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { MessageService, PrimeNGConfig } from 'primeng/api';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';
import { AuthService } from 'src/app/Service/auth.service';
import { CstmzoneCstmpayatagentOtpComponent } from '../cstmzone-cstmpayatagent-otp/cstmzone-cstmpayatagent-otp.component';
import { CstmzoneCstmpayatagentSuccessmsgComponent } from '../cstmzone-cstmpayatagent-successmsg/cstmzone-cstmpayatagent-successmsg.component';
import { CheckAgencyPolicyReq, CheckAgencyPolicyResp, PaymentUpdateAgencyReq, PaymentUpdateAgencyResp } from '../models/subscriptionDS';
import { SubscriptionServiceService } from '../services/subscription-service.service';

@Component({
  selector: 'app-cstmzone-cstmpayatagent',
  templateUrl: './cstmzone-cstmpayatagent.component.html',
  styleUrls: ['./cstmzone-cstmpayatagent.component.scss'],
  providers: [MessageService]
})
export class CstmzoneCstmpayatagentComponent implements OnInit {


  proceeddisable:boolean=false;
  checkAgencyPolicyReq: CheckAgencyPolicyReq = {
    agentID: 0,
    contractNumber: ''
  };
  checkAgencyPolicyResp: CheckAgencyPolicyResp;
  paymentUpdateAgencyReq: PaymentUpdateAgencyReq = {
    codeAgency: '',
    reciptID: '',
    methodePayment: '',
    checkAgencyPolicyRespobj: new CheckAgencyPolicyResp,
    date: ''
  };
  agentDetails: RepresentativeAgentDto = {
    id: 0,
    codedp: '',
    nameagent: '',
    phone: '',
    email: '',
    typeAgent: '',
    active: false,
    nomPS: '',
    codeAgency: ''
  };
  paymentUpdateAgencyResp: PaymentUpdateAgencyResp;

  hideform: boolean = false;
  amount: string = '';
  hideRequired: boolean = true;
  hcontracNoValid: boolean = true;
  MembershipFees:number=0;
  TotalAmount:number=0;

  myFormCstmPayAtAgent = this.formBuilder.group({

    customernameFormControl: new FormControl({ value: '', disabled: true }),
    contactnoFormControl: new FormControl({ value: '', disabled: true }),
    productnameFormControl: new FormControl({ value: '', disabled: true }),
    emailFormControl: new FormControl({ value: '', disabled: true }),
    phonenoFormControl: new FormControl({ value: '', disabled: true }),
    deadlinedateFormControl: new FormControl({ value: '', disabled: true }),
    effectivedateFormControl: new FormControl({ value: '', disabled: true }),
    agencycodeFormControl: new FormControl('' , [Validators.required],),
    dateofpaymentFormControl: new FormControl(new Date(), [Validators.required],),
    receiptidFormControl: new FormControl('', [Validators.required],),
    paymentmethodFormControl: new FormControl('', [Validators.required],),
    amtreceivedFormControl: new FormControl(false, Validators.pattern('true'))

  });



  CheckAgencyPolicyResp: CheckAgencyPolicyResp;

  constructor(private formBuilder: FormBuilder, private dialog: MatDialog, private subscriptionServiceService: SubscriptionServiceService,
    private messageService: MessageService, private authService: AuthService,private router: Router, private datepipe:DatePipe,private dateAdapter: DateAdapter<Date>){ this.dateAdapter.setLocale('en-GB');}

  ngOnInit(): void {
    // this.agentDetails = this.authService.getrepresentativeAgentDetails();


    if(sessionStorage.getItem('agentdetails')!=null)
    {
      let str = sessionStorage.getItem('agentdetails' )||'';
      this.agentDetails = JSON.parse(str);
    }
    else{
      this.router.navigate(['Login']);
    }
    this.myFormCstmPayAtAgent.patchValue({agencycodeFormControl : this.agentDetails.codeAgency})
    console.log(this.agentDetails);
  }



  async btnProceed() {
    this.proceeddisable=true;
    this.paymentUpdateAgencyReq.checkAgencyPolicyRespobj = this.checkAgencyPolicyResp;
    this.paymentUpdateAgencyReq.codeAgency = this.agentDetails.codeAgency;
    this.paymentUpdateAgencyReq.reciptID = this.myFormCstmPayAtAgent.value.receiptidFormControl;
    this.paymentUpdateAgencyReq.methodePayment = this.myFormCstmPayAtAgent.value.paymentmethodFormControl;


    // let date = new Date();
    // date = this.myFormCstmPayAtAgent.value.dateofpaymentFormControl;
    // let datstr = date.toISOString();
    // this.paymentUpdateAgencyReq.date = datstr;

    let date:Date =this.myFormCstmPayAtAgent.value.dateofpaymentFormControl;
    this.paymentUpdateAgencyReq.date=this.datepipe.transform(date,'yyyy-MM-dd')||'';

    console.log(this.paymentUpdateAgencyReq);
    console.log(JSON.stringify(this.paymentUpdateAgencyReq));

    (await this.subscriptionServiceService.ContractPaidAgencyPayment(this.paymentUpdateAgencyReq)).subscribe(async data => {
      this.paymentUpdateAgencyResp = data;
      if (this.paymentUpdateAgencyResp.apiStatus) {

        this.subscriptionServiceService.paymentUpdateAgencyResp = this.paymentUpdateAgencyResp;
        this.hideform = false;
        sessionStorage.setItem('PaidPolicyNumber',JSON.stringify(this.paymentUpdateAgencyResp.policyNumber));
        this.dialog.open(CstmzoneCstmpayatagentSuccessmsgComponent);

      }


     }
     , error => {

      this.showTopCenter('error', 'Error', 'Impossible de mettre à jour les détails de paiement');
    }
    );
  }

  searchInput = new FormControl('', [Validators.required]);

  async btnSearch(value: string) {

    this.myFormCstmPayAtAgent.reset();

    this.myFormCstmPayAtAgent.patchValue({agencycodeFormControl : this.agentDetails.codeAgency})


    this.checkAgencyPolicyReq.agentID = 0;
    this.checkAgencyPolicyReq.contractNumber = value;

    console.log(this.checkAgencyPolicyReq);
    console.log(JSON.stringify(this.checkAgencyPolicyReq));

    (await this.subscriptionServiceService.CheckingContractPaidAgency(this.checkAgencyPolicyReq)).subscribe(async data => {
      this.checkAgencyPolicyResp = data;

      if (this.checkAgencyPolicyResp.apiStatus) {


        this.subscriptionServiceService.checkAgencyPolicyResp = this.checkAgencyPolicyResp;
        sessionStorage.setItem('ProductName',JSON.stringify(this.checkAgencyPolicyResp.productName));
        let dialogRef = this.dialog.open(CstmzoneCstmpayatagentOtpComponent);
        dialogRef.afterClosed().subscribe(() => {
          console.log(this.checkAgencyPolicyResp);
          this.hideform = this.subscriptionServiceService.otpValidated;
          if (this.subscriptionServiceService.otpValidated) {
            if(this.checkAgencyPolicyResp.typeProduit=="SAVING" || this.checkAgencyPolicyResp.typeProduit=="SAVING" )
           {
             this.MembershipFees=10000;
           }
            this.amount = this.checkAgencyPolicyResp.primePayer.toString();
            this.TotalAmount = this.checkAgencyPolicyResp.primePayer + this.MembershipFees;

            if(this.checkAgencyPolicyResp.dedlineDate){
              this.myFormCstmPayAtAgent.patchValue({
                deadlinedateFormControl: this.datepipe.transform(this.checkAgencyPolicyResp.dedlineDate, 'dd-MM-yyyy')})
            }

            if(this.checkAgencyPolicyResp.effectiveDate){
              this.myFormCstmPayAtAgent.patchValue({
                effectivedateFormControl: this.datepipe.transform(this.checkAgencyPolicyResp.effectiveDate, 'dd-MM-yyyy')})
            }

            if(this.checkAgencyPolicyResp.productName=='TIERS SIMPLES'){
              this.myFormCstmPayAtAgent.patchValue({
                productnameFormControl: 'AUTO/MOTO'
              })
            }
            else{
              this.myFormCstmPayAtAgent.patchValue({
              productnameFormControl: this.checkAgencyPolicyResp.productName
              })
            }

            this.myFormCstmPayAtAgent.patchValue({
              customernameFormControl: this.checkAgencyPolicyResp.customerName,
              contactnoFormControl: this.checkAgencyPolicyResp.contractNumber,
              emailFormControl: this.checkAgencyPolicyResp.email,
              phonenoFormControl: this.checkAgencyPolicyResp.phoneNo,
              // deadlinedateFormControl: this.checkAgencyPolicyResp.dedlineDate,
              // effectivedateFormControl: this.checkAgencyPolicyResp.effectiveDate,


            });
          }
        });
      }
    }, error => {

      this.showTopCenter('error', 'Error', 'Mauvais numéro de contrat');
    }

    )


  }

  onSubmit() {

  }
  showTopCenter(severity: string = 'info', summary: string, detail: string) {
    this.messageService.add({ key: 'tc', severity: severity, summary: summary, detail: detail });
  }
  clear() {
    this.messageService.clear();
  }
}


