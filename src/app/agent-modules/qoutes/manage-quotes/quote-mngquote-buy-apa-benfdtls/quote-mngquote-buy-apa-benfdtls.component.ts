import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { QuoteMngquoteBuyBenfdtlsAddpopupComponent } from '../quote-mngquote-buy-benfdtls-addpopup/quote-mngquote-buy-benfdtls-addpopup.component';
import { QuoteMngquoteBuyBenfdtlsEditpopupComponent } from '../quote-mngquote-buy-benfdtls-editpopup/quote-mngquote-buy-benfdtls-editpopup.component';
import { Beneficiary } from '&app/agent-modules/models/commonDS';
import {
  BuypolicyDocuments,
  ApaUnderwriter,
  Payment,
  InputApa,
  GetPolicyContractnoApaReq,
} from '&app/agent-modules/models/subscriptionDS';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';

@Component({
  selector: 'app-quote-mngquote-buy-apa-benfdtls',
  templateUrl: './quote-mngquote-buy-apa-benfdtls.component.html',
  styleUrls: ['./quote-mngquote-buy-apa-benfdtls.component.scss'],
})
export class QuoteMngquoteBuyApaBenfdtlsComponent implements OnInit {
  @Output() BeneficiaryEvent = new EventEmitter<boolean>();
  @Output() SelectBeneficiaryEvent = new EventEmitter<boolean>();
@Output() handleSumaryInitialValue = new EventEmitter<boolean>();
  @Input() quoteApaSteperForms: FormGroup;

  legal: boolean = false;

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
  artblBenificiary: Beneficiary[] = [];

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
  ngSelect = 'LEGAL';

  add: boolean = false;

  constructor(
    private dialog: MatDialog,
    private quoteBuyServiceService: QuoteBuyServiceService
  ) {}

  ngOnInit() {}

  ngOnDestroy() {
    sessionStorage.removeItem('arbenificiarylife');
  }

  btnAddBenefy() {
    let dialogRef = this.dialog.open(QuoteMngquoteBuyBenfdtlsAddpopupComponent);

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

  onbenefchange(value: string) {
    if (value === 'LEGAL') {
      this.legal = false;
      this.add = false;
      this.SelectBeneficiaryEvent.emit(true);
      this.artblBenificiary = [];
      sessionStorage.setItem('setornot', 'true');
    } else if (value == 'BENEFICIAIRE') {
      this.legal = true;
      this.add = true;
      this.SelectBeneficiaryEvent.emit(false);
      sessionStorage.setItem('setornot', 'false');
    }
  }

  btnEdit(email: string, firstname: string, lastname: string) {
    this.quoteBuyServiceService.setemail(email);
    this.quoteBuyServiceService.setfirstname(firstname);
    this.quoteBuyServiceService.setlastname(lastname);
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

  btnDelete(email: string, firstname: string, lastname: string) {
    this.artblBenificiary.forEach((element, index) => {
      if (
        element.email === email &&
        element.firstname === firstname &&
        element.lastname === lastname
      )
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

  handleBeneficiary() {
    this.handleSumaryInitialValue.emit()
    if (this.artblBenificiary.length > 0) {
      sessionStorage.setItem('setornot', 'true');
    } else {
      sessionStorage.setItem('setornot', 'false');
    }
    if (sessionStorage.getItem('apabuyreq')) {
      this.apinamerq = JSON.parse(sessionStorage.getItem('apabuyreq') || '');
    }

    this.apinamerq.inputAPA.beneficiaries = this.artblBenificiary;
    this.apinamerq.inputAPA.typeBeneficiaire =
      this.quoteApaSteperForms.value.beneficiaryInfoForms.selctbenfFormControl;

    sessionStorage.setItem('apabuyreq', JSON.stringify(this.apinamerq));
  }

  btnBenfDtls() {
    if (this.artblBenificiary.length > 0) {
      sessionStorage.setItem('setornot', 'true');
    } else {
      sessionStorage.setItem('setornot', 'false');
    }
    this.apinamerq = JSON.parse(sessionStorage.getItem('apabuyreq') || '');
    this.apinamerq.inputAPA.beneficiaries = this.artblBenificiary;
    this.apinamerq.inputAPA.typeBeneficiaire =
      this.quoteApaSteperForms.value.beneficiaryInfoForm.selctbenfFormControl;

    sessionStorage.setItem('apabuyreq', JSON.stringify(this.apinamerq));
  }
}
