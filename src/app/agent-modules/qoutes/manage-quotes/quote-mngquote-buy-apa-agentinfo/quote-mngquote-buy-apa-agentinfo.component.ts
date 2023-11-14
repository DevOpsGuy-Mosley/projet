import { BuypolicyDocuments, ApaUnderwriter, Payment, InputApa, GetPolicyContractnoApaReq } from '&app/agent-modules/models/subscriptionDS';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';


@Component({
  selector: 'app-quote-mngquote-buy-apa-agentinfo',
  templateUrl: './quote-mngquote-buy-apa-agentinfo.component.html',
  styleUrls: ['./quote-mngquote-buy-apa-agentinfo.component.scss']
})
export class QuoteMngquoteBuyApaAgentinfoComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  hideRequired: boolean = true;
  buypolicyDocuments:BuypolicyDocuments={
    files: [],
    sign: ''
  }
  apaUnderwriter:ApaUnderwriter={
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
  payment:Payment={
    paymentID: '',
    amount: 0,
    date: '',
    status: '',
    channelCode: ''
  }
  inputApa:InputApa={
    email: '',
    payment: this.payment,
    apaUnderwriter: this.apaUnderwriter,
    sign: '',
    typeBeneficiaire: '',
    beneficiaries: [],
    codeAgent: ''
  }

  apinamerq:GetPolicyContractnoApaReq={
    customerEmail: '',
    productCode: '',
    subscriptionProductType: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    inputAPA: this.inputApa,
    quoteid: ''
  }
  agentDtls: RepresentativeAgentDto = {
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

  myFormBuyAgentInfo=this.formBuilder.group({
    agentcodeFormControl: new FormControl (''),
  });

  constructor(private formBuilder: FormBuilder) { }

  ngOnInit(): void {

    this.agentDtls=JSON.parse(sessionStorage.getItem('agentdetails') || '' );
    this.myFormBuyAgentInfo.patchValue({
    agentcodeFormControl:this.agentDtls.codedp
   });

  }
  btnAgntInfo(){
    if(this.myFormBuyAgentInfo.valid){
    this.apinamerq.inputAPA.codeAgent=this.myFormBuyAgentInfo.value.agentcodeFormControl;
    sessionStorage.setItem('apabuyreq', JSON.stringify(this.apinamerq));

  }
}

}
