import { ProductCode } from '&app/agent-modules/models';
import {
  CustomerReq,
  CustomerResp,
  CustomerDS,
} from '&app/agent-modules/models/CustomerDS';
import { DocType } from '&app/agent-modules/models/InfoServiceDS';
import { ViewLifeQuoteResp } from '&app/agent-modules/models/QuotesDS';
import {
  Payment,
  LifeSubscriptionRequest,
  Files,
  BuypolicyDocuments,
  GetPolicyContractnoLifeReq,
  Insured,
} from '&app/agent-modules/models/subscriptionDS';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { DatePipe } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';

@Component({
  selector: 'app-quote-mngquote-buy-prsnlinfo',
  templateUrl: './quote-mngquote-buy-prsnlinfo.component.html',
  styleUrls: ['./quote-mngquote-buy-prsnlinfo.component.scss'],
})
export class QuoteMngquoteBuyPrsnlinfoComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();

  customerReq: CustomerReq = {
    customerId: 0,
  };
  customerResp: CustomerResp;
  customerDS: CustomerDS;

  agentDtls: RepresentativeAgentDto = {
    id: 0,
    codedp: '',
    nameagent: '',
    phone: '',
    email: '',
    typeAgent: '',
    active: false,
    nomPS: '',
    codeAgency: '',
  };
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

  insureddata: Insured = {
    identityDocumentCode: '',
    principal: false,
    sign: '',
    bloodPressure: '',
    weight: 0,
    height: 0,
    birthdate: '',
    email: '',
    phone: '',
    lastname: '',
    firstname: '',
    title: '',
    gender: '',
    identityDocumentNumber: '',
    healthResponses: [],
  };

  hideRequired: boolean = true;

  idfile: Files;
  iddocfilename: string = 'Sélectionnez le fichier';

  productcode: any;
  viewLifeQuoteResp: ViewLifeQuoteResp;

  myFormBuyPrsnlInfo = this.formBuilder.group({
    titleFormControl: new FormControl(''),
    lastnameFormControl: new FormControl(''),
    firstnameFormControl: new FormControl(''),
    genderFormControl: new FormControl(''),
    iddocFormControl: new FormControl(''),
    docnoFormControl: new FormControl(''),
  });
  constructor(
    private formBuilder: FormBuilder,
    private quotebuyService: QuoteBuyServiceService,
    private datepipe: DatePipe
  ) {}

  ngOnInit(): void {
    this.productcode = sessionStorage.getItem('prodtcode') || '';

    if (this.productcode === ProductCode.AZ_ASSUR_SOLIDAS) {
      this.customerResp = JSON.parse(
        sessionStorage.getItem('buysolidas') || ''
      );

      this.myFormBuyPrsnlInfo.patchValue({
        titleFormControl: this.customerResp.customerdetails.title,
        lastnameFormControl: this.customerResp.customerdetails.lastName,
        firstnameFormControl: this.customerResp.customerdetails.firstName,
        // genderFormControl: this.customerResp.customerdetails
        // iddocFormControl: this.customerResp.customerdetails
      });
    } else if (this.productcode == 91) {
      this.customerResp = JSON.parse(sessionStorage.getItem('buyetudes') || '');

      this.myFormBuyPrsnlInfo.patchValue({
        titleFormControl: this.customerResp.customerdetails.title,
        lastnameFormControl: this.customerResp.customerdetails.lastName,
        firstnameFormControl: this.customerResp.customerdetails.firstName,
        // genderFormControl: this.customerResp.customerdetails
        // iddocFormControl: this.customerResp.customerdetails
      });
    } else if (this.productcode == 12) {
      this.customerResp = JSON.parse(
        sessionStorage.getItem('buyretraite') || ''
      );

      this.myFormBuyPrsnlInfo.patchValue({
        titleFormControl: this.customerResp.customerdetails.title,
        lastnameFormControl: this.customerResp.customerdetails.lastName,
        firstnameFormControl: this.customerResp.customerdetails.firstName,
        // genderFormControl: this.customerResp.customerdetails
        // iddocFormControl: this.customerResp.customerdetails
      });
    } else if (this.productcode === 11) {
      this.customerResp = JSON.parse(
        sessionStorage.getItem('buyprotecta') || ''
      );

      this.myFormBuyPrsnlInfo.patchValue({
        titleFormControl: this.customerResp.customerdetails.title,
        lastnameFormControl: this.customerResp.customerdetails.lastName,
        firstnameFormControl: this.customerResp.customerdetails.firstName,
        // genderFormControl: this.customerResp.customerdetails.
        // iddocFormControl: this.customerResp.customerdetails
      });
    }
  }
  onChange(event: any) {
    console.log(event);
    let tempfile: Files = {
      content: '',
      doctype: 0,
      name: '',
    };
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      if (reader.result != null) {
        tempfile.content = reader.result.toString() || '';
      }
    };
    console.log(this.idfile, 'idfile');
    tempfile.doctype =
      this.getFileType(
        event.target.files[0].name.split('.').pop().toUpperCase()
      ) || 0;
    tempfile.name = event.target.files[0].name;
    this.idfile = tempfile;
    this.iddocfilename = tempfile.name;
  }
  getFileType(type: string) {
    if (type === 'CSV' || type === 'XLS') {
      return DocType.XLS;
    }
    if (type === 'XLSX') {
      return DocType.XLSX;
    }
    if (type === 'PDF') {
      return DocType.PDF;
    }
    if (type === 'JPG') {
      return DocType.JPG;
    }
    if (type === 'PNG') {
      return DocType.PNG;
    }
    return 0;
  }
  
  onSubmitPersonelInfo() {
    this.productcode = sessionStorage.getItem('prodtcode') || '';

    this.insureddata.birthdate = this.customerResp.customerdetails.dob;

    this.insureddata.title = this.myFormBuyPrsnlInfo.value.titleFormControl;
    this.insureddata.lastname =
      this.myFormBuyPrsnlInfo.value.lastnameFormControl;
    this.insureddata.firstname =
      this.myFormBuyPrsnlInfo.value.firstnameFormControl;
    this.insureddata.gender = this.myFormBuyPrsnlInfo.value.genderFormControl;
    this.insureddata.identityDocumentNumber =
      this.myFormBuyPrsnlInfo.value.docnoFormControl;
    this.insureddata.identityDocumentCode =
      this.myFormBuyPrsnlInfo.value.iddocFormControl;
    this.insureddata.email = this.customerResp.customerdetails.emailId;
    this.insureddata.phone = this.customerResp.customerdetails.phoneNumber;

    if (this.productcode === ProductCode.AZ_ASSUR_SOLIDAS) {
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetsolidasbuyreq()
      );

      this.getPolicyContractnoLifeReq.buypolicyDocuments.files = [];
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files.push(
        this.idfile
      );

      // this.insureddata.=this.myFormBuyPrsnlInfo.value.dobFormControl;

      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds.push(
        this.insureddata
      );

      sessionStorage.setItem(
        'title',
        JSON.stringify(this.myFormBuyPrsnlInfo.value.titleFormControl)
      );
      sessionStorage.setItem(
        'gender',
        JSON.stringify(this.myFormBuyPrsnlInfo.value.genderFormControl)
      );
      sessionStorage.setItem(
        'iddoc',
        JSON.stringify(this.myFormBuyPrsnlInfo.value.iddocFormControl)
      );
      sessionStorage.setItem(
        'docno',
        JSON.stringify(this.myFormBuyPrsnlInfo.value.docnoFormControl)
      );
      sessionStorage.setItem(
        'dob',
        JSON.stringify(this.myFormBuyPrsnlInfo.value.dobFormControl)
      );
      sessionStorage.setItem('uploaddoc', JSON.stringify(this.iddocfilename));

      this.quotebuyService.g_fnSetsolidasbuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
    }

    if (this.productcode == ProductCode.AZ_ASSUR_ETUDES) {
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetetudessbuyreq()
      );
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files = [];
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files.push(
        this.idfile
      );

      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds.push(
        this.insureddata
      );

      sessionStorage.setItem(
        'title',
        JSON.stringify(this.myFormBuyPrsnlInfo.value.titleFormControl)
      );
      sessionStorage.setItem(
        'gender',
        JSON.stringify(this.myFormBuyPrsnlInfo.value.genderFormControl)
      );
      sessionStorage.setItem(
        'iddoc',
        JSON.stringify(this.myFormBuyPrsnlInfo.value.iddocFormControl)
      );
      sessionStorage.setItem(
        'docno',
        JSON.stringify(this.myFormBuyPrsnlInfo.value.docnoFormControl)
      );
      sessionStorage.setItem(
        'dob',
        JSON.stringify(this.myFormBuyPrsnlInfo.value.dobFormControl)
      );
      sessionStorage.setItem('uploaddoc', JSON.stringify(this.iddocfilename));

      this.quotebuyService.g_fnSetetudessbuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
    } else if (this.productcode === ProductCode.AZ_ASSUR_RETRAITE) {
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetretraitebuyreq()
      );
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files = [];
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files.push(
        this.idfile
      );

      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds.push(
        this.insureddata
      );

      sessionStorage.setItem(
        'title',
        JSON.stringify(this.myFormBuyPrsnlInfo.value.titleFormControl)
      );
      sessionStorage.setItem(
        'gender',
        JSON.stringify(this.myFormBuyPrsnlInfo.value.genderFormControl)
      );
      sessionStorage.setItem(
        'iddoc',
        JSON.stringify(this.myFormBuyPrsnlInfo.value.iddocFormControl)
      );
      sessionStorage.setItem(
        'docno',
        JSON.stringify(this.myFormBuyPrsnlInfo.value.docnoFormControl)
      );
      sessionStorage.setItem(
        'dob',
        JSON.stringify(this.myFormBuyPrsnlInfo.value.dobFormControl)
      );
      sessionStorage.setItem('uploaddoc', JSON.stringify(this.iddocfilename));

      this.quotebuyService.g_fnSetretraitebuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
    } else if (this.productcode === ProductCode.AZ_ASSURE_PROTECT) {
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetprotectabuyreq()
      );
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files = [];
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files.push(
        this.idfile
      );
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds.push(
        this.insureddata
      );

      sessionStorage.setItem(
        'title',
        JSON.stringify(this.myFormBuyPrsnlInfo.value.titleFormControl)
      );
      sessionStorage.setItem(
        'gender',
        JSON.stringify(this.myFormBuyPrsnlInfo.value.genderFormControl)
      );
      sessionStorage.setItem(
        'iddoc',
        JSON.stringify(this.myFormBuyPrsnlInfo.value.iddocFormControl)
      );
      sessionStorage.setItem(
        'docno',
        JSON.stringify(this.myFormBuyPrsnlInfo.value.docnoFormControl)
      );
      sessionStorage.setItem(
        'dob',
        JSON.stringify(this.myFormBuyPrsnlInfo.value.dobFormControl)
      );
      sessionStorage.setItem('uploaddoc', JSON.stringify(this.iddocfilename));

      this.quotebuyService.g_fnSetprotectabuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
    }
  }
}
