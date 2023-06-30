import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { Errors } from '../models/commonDS';
import { DevisMotorcycle, InputsMotorcycle, Motorcyclequotation, SaveMotorcycleQutationReq, ViewMotorcycleQuoteResp } from '../models/NonLifeQuoteDs';
import { QuoteServiceService } from '../services/quote-service.service';

@Component({
  selector: 'app-quote-mngquote-view-motor',
  templateUrl: './quote-mngquote-view-motor.component.html',
  styleUrls: ['./quote-mngquote-view-motor.component.scss']
})
export class QuoteMngquoteViewMotorComponent implements OnInit {
  totalAmount: number = 0;

  errors:Errors={
    errorrCode: '',
    actualError: '',
    errorrTitle: '',
    errorrMessage: ''
  }

  devisMotorcycle:DevisMotorcycle={
    bonus: '',
    cylinder: '',
    profession: '',
    redComm: ''
  }
  motorcylequotation:Motorcyclequotation={
    garantie2roues: [],
    annexeQuotationMotorcycle: this.devisMotorcycle,
    formula: '',
    typeClient: '',
    premiumAnnualHT: 0,
    feesAccessory: 0,
    contributingAccessory: 0,
    taxes: 0,
    totalPremium: 0,
    amountFGA: 0,
    premiumTotalPayer: 0,
    cotationNumber: '',
    nombreMois: '',
    primeRC: 0,
    periodicity: 0
  }

  inputsMotorcycle:InputsMotorcycle={
    profession: '',
    cylinder: '',
    typeClient: '',
    periodicity: 0,
    seniority: '',
    effectiveDate: '',
    authorClaim: ''
  }
  SaveMotorcycleQutationReq:SaveMotorcycleQutationReq={
    customerEmail: '',
    producttype: 0,
    formulatype:0,
    plancode: 0,
    totalPayPremium: 0,
    inputsMotorcycle: this.inputsMotorcycle,
    motorcyclequotationObj: this.motorcylequotation
  }
  viewMotorcycleQuoteResp:ViewMotorcycleQuoteResp={
    saveMotorcycleQutationIbj: this.SaveMotorcycleQutationReq,
    apistatus: false,
    apiErrorDtls: this.errors
  }


  FGviewMotoQuote=this.formBuilder.group({
    radSubscriptionmodl: new FormControl ({value: '', disabled: true}),
    radAssistanceType: new FormControl ({value: '', disabled: true}),
    
    
  })
  viewAutoQuoteResp: ViewMotorcycleQuoteResp;

  constructor(private quoteservice: QuoteServiceService,private formBuilder: FormBuilder) { }

  ngOnInit(): void {
    this.viewMotorcycleQuoteResp=this.quoteservice.getMotorQuoteDetails();
    this.viewMotorcycleQuoteResp.saveMotorcycleQutationIbj.totalPayPremium=this.totalAmount;
  
  }

}
