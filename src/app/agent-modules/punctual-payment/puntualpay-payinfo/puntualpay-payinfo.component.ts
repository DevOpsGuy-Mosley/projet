import {
  PonctualLifePolicyDtls,
  PunctualSrchDtlsResp,
} from '&app/agent-modules/models/PunctualpayDS';
import { InfoserviceServiceService } from '&app/agent-modules/services/infoservice-service.service';
import { PunctualpayServiceService } from '&app/agent-modules/services/punctualpay-service.service';
import { CurrencyPipe } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-puntualpay-payinfo',
  templateUrl: './puntualpay-payinfo.component.html',
  styleUrls: ['./puntualpay-payinfo.component.scss'],
})
export class PuntualpayPayinfoComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Output() aftersubmit: EventEmitter<boolean> = new EventEmitter<boolean>();

  hideRequired: boolean = true;
  contributionselection: string = '1';
  amount: number;
  confmamt: boolean = false;
  nocontribution: number;
  amt: number;

  data: PonctualLifePolicyDtls = {
    bankName: '',
    cir: '',
    contractNumber: '',
    countOfContribution: 0,
    firstname: '',
    funeralPremium: 0,
    guaranteedCapital: 0,
    isBankSouscriptionContract: false,
    isMissingContribution: null,
    lastDateUpdatedCir: '',
    lastname: '',
    missingContributionNumber: 0,
    monthlyContribution: 0,
    periodicity: 0,
    productName: '',
    productType: 0,
    subscriberNumber: 0,
    subscriptionDate: '',
  };
  punctualSrchDtlsResp: PunctualSrchDtlsResp = {
    status: false,
    message: '',
    error: '',
    data: this.data,
  };

  fgPayInfo = this.formBuilder.group({
    numMonthContribution: new FormControl(),
    numNoOfContribution: new FormControl(),
    numAmountPay: new FormControl(),
    numMonthContribution2: new FormControl(),
    numMissContribution: new FormControl(),
    numAmountPay2: new FormControl(),
    numConfirmAmount: new FormControl(),
  });

  constructor(
    private formBuilder: FormBuilder,
    private currencypipe: CurrencyPipe,
    private service: InfoserviceServiceService,
    private punctualservice: PunctualpayServiceService
  ) {}

  ngOnInit(): void {
    this.fgPayInfo
      .get('numMonthContribution')
      ?.setValidators([Validators.required]);
    this.fgPayInfo.get('numMonthContribution')?.updateValueAndValidity();

    this.fgPayInfo
      .get('numNoOfContribution')
      ?.setValidators([Validators.required]);
    this.fgPayInfo.get('numNoOfContribution')?.updateValueAndValidity();

    this.fgPayInfo.get('numAmountPay')?.setValidators([Validators.required]);
    this.fgPayInfo.get('numAmountPay')?.updateValueAndValidity();

    this.fgPayInfo.updateValueAndValidity();

    this.fgPayInfo.valueChanges.subscribe((form) => {
      if (form.numNoOfContribution) {
        this.fgPayInfo.patchValue(
          {
            numNoOfContribution: this.currencypipe.transform(
              form.numNoOfContribution.replace(/\D/g, '').replace(/^ +/, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }

      if (form.numAmountPay2) {
        this.fgPayInfo.patchValue(
          {
            numAmountPay2: this.currencypipe.transform(
              form.numAmountPay2.replace(/\D/g, '').replace(/^ +/, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }

      if (form.numConfirmAmount) {
        this.service.fn_gSetConfirmAmount(form.numConfirmAmount);

        this.fgPayInfo.patchValue(
          {
            numConfirmAmount: this.currencypipe.transform(
              form.numConfirmAmount.replace(/\D/g, '').replace(/^ +/, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }
    });

    this.punctualSrchDtlsResp = this.punctualservice.getPunctualPayResponse();

    this.fgPayInfo.patchValue({
      numMonthContribution: this.punctualSrchDtlsResp?.data?.monthlyContribution,
    });
  }

  onChange(value: any) {
    this.contributionselection = value.value;

    if (this.contributionselection == '1') {
      this.fgPayInfo
        .get('numMonthContribution')
        ?.setValidators([Validators.required]);
      this.fgPayInfo.get('numMonthContribution')?.updateValueAndValidity();

      this.fgPayInfo
        .get('numNoOfContribution')
        ?.setValidators([Validators.required]);
      this.fgPayInfo.get('numNoOfContribution')?.updateValueAndValidity();

      this.fgPayInfo.get('numAmountPay')?.setValidators([Validators.required]);
      this.fgPayInfo.get('numAmountPay')?.updateValueAndValidity();

      this.fgPayInfo
        .get('numMonthContribution2')
        ?.removeValidators([Validators.required]);
      this.fgPayInfo.get('numMonthContribution2')?.updateValueAndValidity();

      this.fgPayInfo
        .get('numMissContribution')
        ?.removeValidators([Validators.required]);
      this.fgPayInfo.get('numMissContribution')?.updateValueAndValidity();

      this.fgPayInfo
        .get('numAmountPay2')
        ?.removeValidators([Validators.required]);
      this.fgPayInfo.get('numAmountPay2')?.updateValueAndValidity();

      this.fgPayInfo
        .get('numConfirmAmount')
        ?.removeValidators([Validators.required]);
      this.fgPayInfo.get('numConfirmAmount')?.updateValueAndValidity();

      this.fgPayInfo.updateValueAndValidity();

      if (this.fgPayInfo.valid) {
        this.inputChanged.emit(true);
        this.service.fn_gSetContribution(this.contributionselection);
        this.nocontribution = this.fgPayInfo.value.numNoOfContribution;
        this.service.fn_gSetNoContribution(this.nocontribution);
        this.aftersubmit.emit(true);
      } else {
        this.inputChanged.emit(false);
      }

      this.fgPayInfo.valueChanges.subscribe((selectedValue) => {
        if (this.fgPayInfo.valid) {
          this.inputChanged.emit(true);
          this.service.fn_gSetContribution(this.contributionselection);
          this.nocontribution = this.fgPayInfo.value.numNoOfContribution;
          this.service.fn_gSetNoContribution(this.nocontribution);
          this.aftersubmit.emit(true);
        } else {
          this.inputChanged.emit(false);
        }
      });
    } else if (this.contributionselection == '2') {
      this.fgPayInfo
        .get('numMonthContribution2')
        ?.setValidators([Validators.required]);
      this.fgPayInfo.get('numMonthContribution2')?.updateValueAndValidity();

      this.fgPayInfo
        .get('numMissContribution')
        ?.setValidators([Validators.required]);
      this.fgPayInfo.get('numMissContribution')?.updateValueAndValidity();

      this.fgPayInfo.get('numAmountPay2')?.setValidators([Validators.required]);
      this.fgPayInfo.get('numAmountPay2')?.updateValueAndValidity();

      this.fgPayInfo
        .get('numConfirmAmount')
        ?.setValidators([Validators.required]);
      this.fgPayInfo.get('numConfirmAmount')?.updateValueAndValidity();

      this.fgPayInfo
        .get('numMonthContribution')
        ?.removeValidators([Validators.required]);
      this.fgPayInfo.get('numMonthContribution')?.updateValueAndValidity();

      this.fgPayInfo
        .get('numNoOfContribution')
        ?.removeValidators([Validators.required]);
      this.fgPayInfo.get('numNoOfContribution')?.updateValueAndValidity();

      this.fgPayInfo
        .get('numAmountPay')
        ?.removeValidators([Validators.required]);

      this.fgPayInfo.get('numAmountPay')?.updateValueAndValidity();

      this.fgPayInfo.updateValueAndValidity();

      this.fgPayInfo.patchValue({
        numMonthContribution2:
          this.punctualSrchDtlsResp?.data?.monthlyContribution,
        numMissContribution:
          this.punctualSrchDtlsResp?.data?.missingContributionNumber,
      });

      if (this.fgPayInfo.valid && this.confmamt == true) {
        this.inputChanged.emit(true);
        this.service.fn_gSetContribution(this.contributionselection);
        this.aftersubmit.emit(true);
      } else {
        this.inputChanged.emit(false);
      }

      this.fgPayInfo.valueChanges.subscribe((selectedValue) => {
        if (this.fgPayInfo.valid && this.confmamt == true) {
          this.inputChanged.emit(true);
          this.service.fn_gSetContribution(this.contributionselection);
          this.aftersubmit.emit(true);
        } else {
          this.inputChanged.emit(false);
        }
      });
    }
  }

  confirmAmount(confmamt: any) {
    this.amt = confmamt;

    if (this.fgPayInfo.value.numAmountPay2 == this.amt) {
      this.confmamt = true;
      this.inputChanged.emit(true);
      this.service.fn_gSetContribution(this.contributionselection);
      this.aftersubmit.emit(true);
    } else {
      this.confmamt = false;
    }
  }

  amountPaid(conbnno: any) {
    let numcontbn: number;
    numcontbn = conbnno;

    this.service.fn_gSetNoContribution(numcontbn);

    this.amount = this.fgPayInfo.value.numMonthContribution * numcontbn;

    this.fgPayInfo.patchValue({
      numAmountPay: this.amount,
    });
    this.inputChanged.emit(true);
    this.aftersubmit.emit(true);
  }

  fnPayInfo() {
    console.log("in fnPayInfo")
    console.log("fgPayInfo",this.fgPayInfo.value)
  }
}
