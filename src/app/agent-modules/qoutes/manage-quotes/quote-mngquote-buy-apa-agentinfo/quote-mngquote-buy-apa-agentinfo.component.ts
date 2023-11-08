import { UserService } from '&app/@core/services/user-service';
import { UserModule } from '&app/@shares';
import {
  BuypolicyDocuments,
  ApaUnderwriter,
  Payment,
  InputApa,
  GetPolicyContractnoApaReq,
} from '&app/agent-modules/models/subscriptionDS';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-quote-mngquote-buy-apa-agentinfo',
  templateUrl: './quote-mngquote-buy-apa-agentinfo.component.html',
  styleUrls: ['./quote-mngquote-buy-apa-agentinfo.component.scss'],
})

export class QuoteMngquoteBuyApaAgentinfoComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Input() quoteManagerSteperForms: FormGroup;

  hideRequired: boolean = true;
  buypolicyDocuments: BuypolicyDocuments = {
    files: [],
    sign: '',
  };
  apaUnderwriter: ApaUnderwriter = {
    categorySP: '',
    classSP: '',
    deathCapital: 0,
    disabilityCapital: 0,
    medicalFees: 0,
    deathPremium: 0,
    permanentDisabilityPremium: 0,
    medicalExpensesPremium: 0,
    annualPremium: 0,
    accessoryCompany: 0,
    tax: 0,
    premiumPaid: 0,
    effectiveDate: '',
    endDate: '',
    cotationNumber: '',
    ageSouscripteur: '',
  };
  payment: Payment = {
    paymentID: '',
    amount: 0,
    date: '',
    status: '',
    channelCode: '',
  };
  inputApa: InputApa = {
    email: '',
    payment: this.payment,
    apaUnderwriter: this.apaUnderwriter,
    sign: '',
    typeBeneficiaire: '',
    beneficiaries: [],
    codeAgent: '',
  };

  apinamerq: GetPolicyContractnoApaReq = {
    customerEmail: '',
    productCode: '',
    subscriptionProductType: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    inputAPA: this.inputApa,
    quoteid: '',
  };
  agentDtls: UserModule;

  constructor(
    private formBuilder: FormBuilder,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.agentDtls = this.userService.getUserInfos();

    this.initializeForm();
  }

  initializeForm() {
    this.quoteManagerSteperForms.get('agentInfoForms')?.setValue({
      agentcode: this.agentDtls.codedp ?? '',
    });
  }

  btnAgntInfo() {
    this.quoteManagerSteperForms
      .get('agentInfoForms')
      ?.get('agentcode')
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get('agentInfoForms')
      ?.get('agentcode')
      ?.updateValueAndValidity();

    this.apinamerq.inputAPA.codeAgent =
    this.quoteManagerSteperForms
    .get('agentInfoForms')
    ?.get('agentcode')?.value;
    sessionStorage.setItem('apabuyreq', JSON.stringify(this.apinamerq));
  }
}
