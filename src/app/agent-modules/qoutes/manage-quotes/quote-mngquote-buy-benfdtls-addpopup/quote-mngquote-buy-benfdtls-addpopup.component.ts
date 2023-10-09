import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { MatDialogRef } from '@angular/material/dialog';

import {
  Beneficiary,
  BuypolicyDocuments,
  Files,
  GetPolicyContractnoLifeReq,
  LifeSubscriptionRequest,
  Payment,
} from '&app/agent-modules/models/subscriptionDS';

@Component({
  selector: 'app-quote-mngquote-buy-benfdtls-addpopup',
  templateUrl: './quote-mngquote-buy-benfdtls-addpopup.component.html',
  styleUrls: ['./quote-mngquote-buy-benfdtls-addpopup.component.scss'],
})
export class QuoteMngquoteBuyBenfdtlsAddpopupComponent implements OnInit {
  payment: Payment = {
    paymentID: '',
    amount: 0,
    date: '',
    status: '',
    channelCode: '',
  };
  arbeneficiary: Beneficiary[] = [];
  lifeSubscriptionRequest: LifeSubscriptionRequest = {
    subscriberEmail: '',
    planCode: 0,
    bankCode: '',
    bankBranchCode: '',
    accountNumber: '',
    monthlyContribution: 0,
    annualDeathPremium: 0,
    guaranteedCapital: 0,
    periodicity: '',
    durationOfContribution: 0,
    retirementAge: 0,
    insureds: [],
    beneficiaries: this.arbeneficiary,
    payment: this.payment,
    representativeAgentCode: '',
  };

  file: Files[] = [
    {
      content: '',
      doctype: 0,
      name: '',
    },
  ];

  buypolicyDocuments: BuypolicyDocuments = {
    files: this.file,
    sign: '',
  };
  getPolicyContractnoLifeReq: GetPolicyContractnoLifeReq = {
    customerEmail: '',
    productCode: '',
    buypolicyDocuments: this.buypolicyDocuments,
    subscriptionProductType: 0,
    lifeSubscriptionRequest: this.lifeSubscriptionRequest,
    quoteid: '',
  };

  productcode: any;

  hideRequired: boolean = true;

  myFormAddBenef = this.formBuilder.group({
    firstnameFormControl: new FormControl('', [Validators.required]),
    lastnameFormControl: new FormControl('', [Validators.required]),
    genderFormControl: new FormControl('', [Validators.required]),
    dobFormControl: new FormControl('', [Validators.required]),
    relationFormControl: new FormControl('', [Validators.required]),
    beneficyFormControl: new FormControl('', [Validators.required]),
    emailFormControl: new FormControl('', [
      Validators.required,
      Validators.email,
    ]),
    phoneFormControl: new FormControl('', [
      Validators.required,
      Validators.pattern('[0-9]\\d{9}'),
    ]),
  });

  constructor(
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<any>,
    private datepipe: DatePipe,
    private dateAdapter: DateAdapter<Date>
  ) {
    this.dateAdapter.setLocale('en-GB');
  }

  ngOnInit(): void {}

  onAdd() {
    let tempbeneficiary: Beneficiary = {
      gender: '',
      firstname: '',
      lastname: '',
      phone: '',
      email: '',
      birthdate: '',
      percentageOfDistribution: 0,
      relationshipCode: '',
    };

    tempbeneficiary.firstname = this.myFormAddBenef.value.firstnameFormControl;
    tempbeneficiary.lastname = this.myFormAddBenef.value.lastnameFormControl;
    tempbeneficiary.gender = this.myFormAddBenef.value.genderFormControl;
    tempbeneficiary.birthdate = this.myFormAddBenef.value.dobFormControl;
    tempbeneficiary.relationshipCode =
      this.myFormAddBenef.value.relationFormControl;
    tempbeneficiary.percentageOfDistribution =
      this.myFormAddBenef.value.beneficyFormControl;
    tempbeneficiary.email = this.myFormAddBenef.value.emailFormControl;
    tempbeneficiary.phone = this.myFormAddBenef.value.phoneFormControl;

    let dOB: Date = this.myFormAddBenef.value.dobFormControl;
    tempbeneficiary.birthdate =
      this.datepipe.transform(dOB, 'yyyy-MM-dd') || '';
    if (sessionStorage.getItem('arbenificiarylife') != null) {
      this.arbeneficiary = JSON.parse(
        sessionStorage.getItem('arbenificiarylife') || ''
      );
    }

    this.arbeneficiary.push(tempbeneficiary);
    sessionStorage.setItem(
      'arbenificiarylife',
      JSON.stringify(this.arbeneficiary)
    );
    this.dialogRef.close(QuoteMngquoteBuyBenfdtlsAddpopupComponent);
  }

  OnCancel() {
    this.dialogRef.close(QuoteMngquoteBuyBenfdtlsAddpopupComponent);
  }
}
