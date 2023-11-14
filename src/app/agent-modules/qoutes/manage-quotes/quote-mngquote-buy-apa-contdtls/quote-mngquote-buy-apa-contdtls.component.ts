import { InputsAPA, ApaQuoteCalcReq, ApaQuoteCalcResp } from '&app/agent-modules/models/NonLifeQuoteDs';
import { ViewapaQuoteResp } from '&app/agent-modules/models/QuotesDS';
import { BuypolicyDocuments, ApaUnderwriter, Payment, InputApa, GetPolicyContractnoApaReq } from '&app/agent-modules/models/subscriptionDS';
import { NonlifequotecalcapaServiceService } from '&app/agent-modules/services/nonlifequotecalcapa-service.service';
import { QuoteServiceService } from '&app/agent-modules/services/quote-service.service';
import { CurrencyPipe } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';



@Component({
  selector: 'app-quote-mngquote-buy-apa-contdtls',
  templateUrl: './quote-mngquote-buy-apa-contdtls.component.html',
  styleUrls: ['./quote-mngquote-buy-apa-contdtls.component.scss']
})
export class QuoteMngquoteBuyApaContdtlsComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  hideRequired: boolean = true;
  buypolicyDocuments: BuypolicyDocuments = {
    files: [],
    sign: ''
  }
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
    ageSouscripteur: ''
  }
  payment: Payment = {
    paymentID: '',
    amount: 0,
    date: '',
    status: '',
    channelCode: ''
  }
  inputApa: InputApa = {
    email: '',
    payment: this.payment,
    apaUnderwriter: this.apaUnderwriter,
    sign: '',
    typeBeneficiaire: '',
    beneficiaries: [],
    codeAgent: ''
  }

  apinamerq: GetPolicyContractnoApaReq = {
    customerEmail: '',
    productCode: '',
    subscriptionProductType: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    inputAPA: this.inputApa,
    quoteid: ''
  }


  inputsAPA: InputsAPA = {
    categorySP: 0,
    deathCapital: 0,
    disabilityCapital: 0,
    medicalFees: 0,
    email: '',
    effectiveDate: '',
    mainActivity: '',
    sportPratice: false,
    manualWork: false,
    historiqueCouverture: false,
    resiliationContrat: false,
    raisonresiliation: '',
    dateofBirth: ''
  }


  apaQuoteCalcReq: ApaQuoteCalcReq = {
    customerEmail: '',
    agentEmail: '',
    inputsAPAObj: this.inputsAPA
  }

  apaQuoteCalcResp: ApaQuoteCalcResp;

  viewapaQuoteResp: ViewapaQuoteResp;

  myFormBuyContDtls = this.formBuilder.group({
    actFormControl: new FormControl({ value: '', disabled: true }),
    amtFormControl: new FormControl({ value: '', disabled: true }),
    manualworkFormControl: new FormControl({ value: '', disabled: true }),
    deathFormControl: new FormControl({ value: '', disabled: true }),
    disabilityFormControl: new FormControl({ value: '', disabled: true }),
    totcostFormControl: new FormControl({ value: '', disabled: true }),
    effdateFormControl: new FormControl({ value: '', disabled: true }),
    duedateFormControl: new FormControl({ value: '', disabled: true }),

  });

  constructor(private formBuilder: FormBuilder, private nonlifeapaservice: NonlifequotecalcapaServiceService, private quoteservice: QuoteServiceService,
    private currencypipe: CurrencyPipe) { }

  async ngOnInit(): Promise<void> {

    this.viewapaQuoteResp = this.quoteservice.getApaQuoteDetails();
    console.log("11", this.viewapaQuoteResp);

    let manualwork: string = '';

    if (this.viewapaQuoteResp.apaquoteValuesObj.apaQuoteCalcReqObj.inputsAPAObj.manualWork == false) {
      manualwork = "No";
    }
    if (this.viewapaQuoteResp.apaquoteValuesObj.apaQuoteCalcReqObj.inputsAPAObj.manualWork == true) {
      manualwork = "Yes";
    }


    if (this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.premiumPaid) {
      this.myFormBuyContDtls.patchValue({
        amtFormControl: this.currencypipe.transform(this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.premiumPaid.toString().replace(/\D/g, '').replace(/^ +/, ''), 'CAD', '', '1.0-0', 'fr')
      }, { emitEvent: false });
    }

    if (this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.deathCapital) {
      this.myFormBuyContDtls.patchValue({
        deathFormControl: this.currencypipe.transform(this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.deathCapital.toString().replace(/\D/g, '').replace(/^ +/, ''), 'CAD', '', '1.0-0', 'fr')
      }, { emitEvent: false });
    }


    if (this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.disabilityCapital) {
      this.myFormBuyContDtls.patchValue({
        disabilityFormControl: this.currencypipe.transform(this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.disabilityCapital.toString().replace(/\D/g, '').replace(/^ +/, ''), 'CAD', '', '1.0-0', 'fr')
      }, { emitEvent: false });
    }

    if (this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.deathPremium) {
      this.myFormBuyContDtls.patchValue({
        totcostFormControl: this.currencypipe.transform(this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.deathPremium.toString().replace(/\D/g, '').replace(/^ +/, ''), 'CAD', '', '1.0-0', 'fr')
      }, { emitEvent: false });
    }



    this.myFormBuyContDtls.patchValue({
      actFormControl: this.viewapaQuoteResp.apaquoteValuesObj.apaQuoteCalcReqObj.inputsAPAObj.mainActivity,
      // amtFormControl: this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.premiumPaid,
      manualworkFormControl: manualwork,
      // deathFormControl: this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.deathCapital,
      // disabilityFormControl: this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.disabilityCapital,
      // totcostFormControl: this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.deathPremium,
      effdateFormControl: this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.effectiveDate,
      duedateFormControl: this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.endDate
    })

  }

  handleContratInfo() {
    this.apinamerq = JSON.parse(sessionStorage.getItem('apabuyreq') || '');

  }



  btnCntrctDtls() {
    this.apinamerq = JSON.parse(sessionStorage.getItem('apabuyreq') || '');

  }

}
