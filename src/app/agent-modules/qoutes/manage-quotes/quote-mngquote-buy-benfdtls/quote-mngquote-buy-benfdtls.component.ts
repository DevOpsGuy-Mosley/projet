import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { QuoteMngquoteBuyBenfdtlsAddpopupComponent } from '../quote-mngquote-buy-benfdtls-addpopup/quote-mngquote-buy-benfdtls-addpopup.component';
import { QuoteMngquoteBuyBenfdtlsEditpopupComponent } from '../quote-mngquote-buy-benfdtls-editpopup/quote-mngquote-buy-benfdtls-editpopup.component';

import { DatePipe } from '@angular/common';
import { Beneficiary } from '&app/agent-modules/models/commonDS';
import {
  Payment,
  LifeSubscriptionRequest,
  Files,
  BuypolicyDocuments,
  GetPolicyContractnoLifeReq,
} from '&app/agent-modules/models/subscriptionDS';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { ProductCode } from '&app/agent-modules/models';

@Component({
  selector: 'app-quote-mngquote-buy-benfdtls',
  templateUrl: './quote-mngquote-buy-benfdtls.component.html',
  styleUrls: ['./quote-mngquote-buy-benfdtls.component.scss'],
  providers: [DatePipe],
})
export class QuoteMngquoteBuyBenfdtlsComponent implements OnInit {
  @Output() BeneficiaryEvent = new EventEmitter<boolean>();
  @Output() SelectBeneficiaryEvent = new EventEmitter<boolean>();

  legal: boolean = false;

  artblBenificiary: Beneficiary[] = [];

  hideRequired: boolean = true;

  ngSelect = 'LEGAL';

  payment: Payment = {
    paymentID: '',
    amount: 0,
    date: '',
    status: '',
    channelCode: '',
  };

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
    beneficiaries: [],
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
  add: boolean = false;

  myFormBuyBenfDtls = this.formBuilder.group({
    selctbenfFormControl: new FormControl(''),
  });

  constructor(
    private datepipe: DatePipe,
    private dialog: MatDialog,
    private formBuilder: FormBuilder,
    private quoteBuyServiceService: QuoteBuyServiceService,
    private quotebuyService: QuoteBuyServiceService
  ) {}

  ngOnInit(): void {}

  ngOnDestroy() {
    sessionStorage.removeItem('arbenificiarylife');
  }

  AddBenefy() {
    this.productcode = sessionStorage.getItem('prodtcode') || '';

    if (this.productcode === ProductCode.AZ_ASSUR_SOLIDAS) {
      let dialogRef = this.dialog.open(
        QuoteMngquoteBuyBenfdtlsAddpopupComponent
      );

      dialogRef.afterClosed().subscribe(() => {
        this.artblBenificiary = JSON.parse(
          sessionStorage.getItem('arbenificiarylife') || ''
        );

        let beneficiarypercentage: number = 0;
        this.artblBenificiary.forEach((element) => {
          beneficiarypercentage =
            beneficiarypercentage + element.percentageOfDistribution;
        });

        if (beneficiarypercentage === 100) {
          this.BeneficiaryEvent.emit(true);
          this.add = false;
        } else {
          this.BeneficiaryEvent.emit(false);
          this.add = true;
        }
      });
    }

    if (this.productcode === ProductCode.AZ_ASSUR_ETUDES) {
      let dialogRef = this.dialog.open(
        QuoteMngquoteBuyBenfdtlsAddpopupComponent
      );

      dialogRef.afterClosed().subscribe(() => {
        this.artblBenificiary = JSON.parse(
          sessionStorage.getItem('arbenificiarylife') || ''
        );

        let beneficiarypercentage: number = 0;
        this.artblBenificiary.forEach((element) => {
          beneficiarypercentage =
            beneficiarypercentage + element.percentageOfDistribution;
        });

        if (beneficiarypercentage === 100) {
          this.BeneficiaryEvent.emit(true);
          this.add = false;
        } else {
          this.BeneficiaryEvent.emit(false);
          this.add = true;
        }
      });
    }

    if (this.productcode === ProductCode.AZ_ASSUR_RETRAITE) {
      let dialogRef = this.dialog.open(
        QuoteMngquoteBuyBenfdtlsAddpopupComponent
      );

      dialogRef.afterClosed().subscribe(() => {
        this.artblBenificiary = JSON.parse(
          sessionStorage.getItem('arbenificiarylife') || ''
        );
        let beneficiarypercentage: number = 0;
        this.artblBenificiary.forEach((element) => {
          beneficiarypercentage =
            beneficiarypercentage + element.percentageOfDistribution;
        });

        if (beneficiarypercentage === 100) {
          this.BeneficiaryEvent.emit(true);
          this.add = false;
        } else {
          this.BeneficiaryEvent.emit(false);
          this.add = true;
        }
      });
    }

    if (this.productcode === ProductCode.AZ_ASSURE_PROTECT) {
      let dialogRef = this.dialog.open(
        QuoteMngquoteBuyBenfdtlsAddpopupComponent
      );

      dialogRef.afterClosed().subscribe(() => {
        this.artblBenificiary = JSON.parse(
          sessionStorage.getItem('arbenificiarylife') || ''
        );
        let beneficiarypercentage: number = 0;
        this.artblBenificiary.forEach((element) => {
          beneficiarypercentage =
            beneficiarypercentage + element.percentageOfDistribution;
        });

        if (beneficiarypercentage === 100) {
          this.BeneficiaryEvent.emit(true);
          this.add = false;
        } else {
          this.BeneficiaryEvent.emit(false);
          this.add = true;
        }
      });
    }
  }

  onbenefchange(value: string) {
    this.productcode = sessionStorage.getItem('prodtcode') || '';

    if (this.productcode === ProductCode.AZ_ASSUR_SOLIDAS) {
      if (value === 'LEGAL') {
        this.legal = false;
        this.add = false;
        this.SelectBeneficiaryEvent.emit(true);
        this.artblBenificiary = [];
        sessionStorage.setItem('setornot', 'true');
      } else if (value === 'BENEFICIAIRE') {
        this.legal = true;
        this.add = true;
        this.SelectBeneficiaryEvent.emit(false);
        sessionStorage.setItem('setornot', 'false');
      }
    }

    if (this.productcode === ProductCode.AZ_ASSUR_ETUDES) {
      if (value === 'LEGAL') {
        this.legal = false;
        this.add = false;
        this.SelectBeneficiaryEvent.emit(true);
        this.artblBenificiary = [];
        sessionStorage.setItem('setornot', 'true');
      } else if (value === 'BENEFICIAIRE') {
        this.legal = true;
        this.add = true;
        this.SelectBeneficiaryEvent.emit(false);
        sessionStorage.setItem('setornot', 'false');
      }
    }

    if (this.productcode === ProductCode.AVENIR_RETRAITE) {
      if (value === 'LEGAL') {
        this.legal = false;
        this.add = false;
        this.SelectBeneficiaryEvent.emit(true);
        this.artblBenificiary = [];
        sessionStorage.setItem('setornot', 'true');
      } else if (value === 'BENEFICIAIRE') {
        this.legal = true;
        this.add = true;
        this.SelectBeneficiaryEvent.emit(false);
        sessionStorage.setItem('setornot', 'false');
      }
    }

    if (this.productcode == 11) {
      if (value === 'LEGAL') {
        this.legal = false;
        this.add = false;
        this.SelectBeneficiaryEvent.emit(true);
        this.artblBenificiary = [];
        sessionStorage.setItem('setornot', 'true');
      } else if (value === 'BENEFICIAIRE') {
        this.legal = true;
        this.add = true;
        this.SelectBeneficiaryEvent.emit(false);
        sessionStorage.setItem('setornot', 'false');
      }
    }
  }

  btnDelete(firstname: any, lastname: any, email: any) {
    this.productcode = sessionStorage.getItem('prodtcode') || '';

    if (this.productcode === ProductCode.AZ_ASSUR_SOLIDAS) {
      this.artblBenificiary.forEach((element, index) => {
        if (element.firstname === firstname && element.lastname === lastname)
          this.artblBenificiary.splice(index, 1);
      });

      let beneficiarypercentage: number = 0;
      if (beneficiarypercentage === 100) {
        this.BeneficiaryEvent.emit(true);
        this.add = false;
      } else {
        this.BeneficiaryEvent.emit(false);
        this.add = true;
      }
      sessionStorage.setItem(
        'arbenificiarylife',
        JSON.stringify(this.artblBenificiary)
      );
    }

    if (this.productcode === ProductCode.AZ_ASSUR_ETUDES) {
      this.artblBenificiary.forEach((element, index) => {
        if (element.firstname === firstname && element.lastname === lastname)
          this.artblBenificiary.splice(index, 1);
      });

      let beneficiarypercentage: number = 0;
      if (beneficiarypercentage === 100) {
        this.BeneficiaryEvent.emit(true);
        this.add = false;
      } else {
        this.BeneficiaryEvent.emit(false);
        this.add = true;
      }
      sessionStorage.setItem(
        'arbenificiarylife',
        JSON.stringify(this.artblBenificiary)
      );
    }

    if (this.productcode === ProductCode.AZ_ASSUR_RETRAITE) {
      this.artblBenificiary.forEach((element, index) => {
        if (element.firstname === firstname && element.lastname === lastname)
          this.artblBenificiary.splice(index, 1);
      });

      let beneficiarypercentage: number = 0;
      if (beneficiarypercentage === 100) {
        this.BeneficiaryEvent.emit(true);
        this.add = false;
      } else {
        this.BeneficiaryEvent.emit(false);
        this.add = true;
      }

      sessionStorage.setItem(
        'arbenificiarylife',
        JSON.stringify(this.artblBenificiary)
      );
    }
  }
  btnEdit(email: string, firstname: string, lastname: string) {
    this.add = true;
    this.quoteBuyServiceService.setemail(email);
    this.quoteBuyServiceService.setfirstname(firstname);
    this.quoteBuyServiceService.setlastname(lastname);

    this.productcode = sessionStorage.getItem('prodtcode') || '';

    if (this.productcode === ProductCode.AZ_ASSUR_SOLIDAS) {
      let dialogRef = this.dialog.open(
        QuoteMngquoteBuyBenfdtlsEditpopupComponent
      );

      dialogRef.afterClosed().subscribe(() => {
        this.artblBenificiary = JSON.parse(
          sessionStorage.getItem('arbenificiarylife') || ''
        );
        let beneficiarypercentage: number = 0;
        if (beneficiarypercentage === 100) {
          this.BeneficiaryEvent.emit(true);
          this.add = false;
        } else {
          this.BeneficiaryEvent.emit(false);
          this.add = true;
        }
      });
    }

    if (this.productcode === ProductCode.AZ_ASSUR_ETUDES) {
      let dialogRef = this.dialog.open(
        QuoteMngquoteBuyBenfdtlsEditpopupComponent
      );

      dialogRef.afterClosed().subscribe(() => {
        this.artblBenificiary = JSON.parse(
          sessionStorage.getItem('arbenificiarylife') || ''
        );
        let beneficiarypercentage: number = 0;
        if (beneficiarypercentage === 100) {
          this.BeneficiaryEvent.emit(true);
          this.add = false;
        } else {
          this.BeneficiaryEvent.emit(false);
          this.add = true;
        }
      });
    }

    if (this.productcode === ProductCode.AZ_ASSUR_RETRAITE) {
      let dialogRef = this.dialog.open(
        QuoteMngquoteBuyBenfdtlsEditpopupComponent
      );

      dialogRef.afterClosed().subscribe(() => {
        this.artblBenificiary = JSON.parse(
          sessionStorage.getItem('arbenificiarylife') || ''
        );
        let beneficiarypercentage: number = 0;
        if (beneficiarypercentage === 100) {
          this.BeneficiaryEvent.emit(true);
          this.add = false;
        } else {
          this.BeneficiaryEvent.emit(false);
          this.add = true;
        }
      });
    }
  }

  onSubmitBeneficiary() {
    if (this.artblBenificiary.length > 0) {
      sessionStorage.setItem('setornot', 'true');
    } else {
      sessionStorage.setItem('setornot', 'false');
    }

    this.productcode = sessionStorage.getItem('prodtcode') || '';

    if (this.productcode === ProductCode.AZ_ASSUR_SOLIDAS) {
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetsolidasbuyreq()
      );
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.beneficiaries =
        this.artblBenificiary;
      sessionStorage.setItem(
        'benef',
        this.myFormBuyBenfDtls.value.selctbenfFormControl
      );
      this.quotebuyService.g_fnSetsolidasbuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
    } else if (this.productcode === ProductCode.AZ_ASSUR_ETUDES) {
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetetudessbuyreq()
      );
      sessionStorage.setItem(
        'benef',
        this.myFormBuyBenfDtls.value.selctbenfFormControl
      );
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.beneficiaries =
        this.artblBenificiary;
      this.quotebuyService.g_fnSetetudessbuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
    } else if (this.productcode === ProductCode.AZ_ASSUR_RETRAITE) {
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetretraitebuyreq()
      );
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.beneficiaries =
        this.artblBenificiary;
      sessionStorage.setItem(
        'benef',
        this.myFormBuyBenfDtls.value.selctbenfFormControl
      );
      this.quotebuyService.g_fnSetretraitebuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
    } else if (this.productcode === ProductCode.AZ_ASSURE_PROTECT) {
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetprotectabuyreq()
      );
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.beneficiaries =
        this.artblBenificiary;
      sessionStorage.setItem(
        'benef',
        this.myFormBuyBenfDtls.value.selctbenfFormControl
      );
      this.quotebuyService.g_fnSetprotectabuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
    }
  }
}
