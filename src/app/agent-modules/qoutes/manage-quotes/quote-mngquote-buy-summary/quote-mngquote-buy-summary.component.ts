import {
  NgSignaturePadOptions,
  SignaturePadComponent,
} from '@almothafar/angular-signature-pad';
import { CurrencyPipe } from '@angular/common';
import {
  Component,
  ElementRef,
  EventEmitter,
  forwardRef,
  OnInit,
  Output,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import {
  FormBuilder,
  FormControl,
  NG_VALUE_ACCESSOR,
  Validators,
} from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MessageService } from 'primeng/api';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';
import { QuoteMngquoteBuyEtudesTermsComponent } from '../quote-mngquote-buy-etudes-terms/quote-mngquote-buy-etudes-terms.component';
import { QuoteMngquoteBuySolidasTermsComponent } from '../quote-mngquote-buy-solidas-terms/quote-mngquote-buy-solidas-terms.component';
import { QuoteMngquoteLifeconcludepopupComponent } from '../quote-mngquote-lifeconcludepopup/quote-mngquote-lifeconcludepopup.component';
import {
  CustomerReq,
  CustomerResp,
  CustomerDS,
} from '&app/agent-modules/models/CustomerDS';
import { DocType } from '&app/agent-modules/models/InfoServiceDS';
import {
  QuoteDetailsResp,
  ViewLifeQuotesReq,
  ViewLifeQuoteResp,
} from '&app/agent-modules/models/QuotesDS';
import { Beneficiary } from '&app/agent-modules/models/commonDS';
import {
  Payment,
  LifeSubscriptionRequest,
  Files,
  BuypolicyDocuments,
  ConcludSubsLife,
  Insured,
  GetPolicyContractnoLifeReq,
} from '&app/agent-modules/models/subscriptionDS';
import { CustomerServiceService } from '&app/agent-modules/services/customer-service.service';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { QuoteServiceService } from '&app/agent-modules/services/quote-service.service';
import { UserModels } from '&app/@shares';
import { JwtService } from '&app/@core/services/jwt-service';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-quote-mngquote-buy-summary',
  templateUrl: './quote-mngquote-buy-summary.component.html',
  styleUrls: ['./quote-mngquote-buy-summary.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => QuoteMngquoteBuySummaryComponent),
      multi: true,
    },
    MessageService,
  ],
})
export class QuoteMngquoteBuySummaryComponent implements OnInit {
  @Output() EditEvent = new EventEmitter<number>();
  @Output() AcceptEvent = new EventEmitter<boolean>();
  @Output() CancerValueEvent = new EventEmitter<boolean>();
  @ViewChild('signature')
  public signaturePad: SignaturePadComponent;

  public signaturePadOptions: NgSignaturePadOptions = {
    // passed through to szimek/signature_pad constructor
    minWidth: 5,
    canvasWidth: 500,
    canvasHeight: 300,
  };

  cancervalue: string;
  valuecancer: boolean = false;
  heartdiseasevalue: string;
  valueheartdisease: boolean = false;
  productcode: any;
  quoteDetailsResp: QuoteDetailsResp;

  viewLifeQuotesReq: ViewLifeQuotesReq = {
    quoteid: '',
    customerid: '',
    customerEmail: '',
    agentcode: '',
  };
  customerReq: CustomerReq = {
    customerId: 0,
  };
  customerResp: CustomerResp;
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
    bankCode: 'CI001',
    bankBranchCode: '10001',
    accountNumber: '01234567891234',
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
  viewLifeQuoteResp: ViewLifeQuoteResp;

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

  concludSubsLife: ConcludSubsLife = {
    cutomerEmailId: '',
    quoteID: '',
    docTypeName: '',
    totalAmount: 0,
    productCode: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    lifeSubscriptionRequestObj: this.lifeSubscriptionRequest,
  };

  amount: string = '';
  signselection: string = '1';
  customerDS: CustomerDS;
  signfilename: string = 'Sélectionnez le fichier';
  idfile: Files;
  artblBenificiary: Beneficiary[] = [];
  agentDtls: UserModels;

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

  getPolicyContractnoLifeReq: GetPolicyContractnoLifeReq = {
    customerEmail: '',
    productCode: '',
    buypolicyDocuments: this.buypolicyDocuments,
    subscriptionProductType: 0,
    lifeSubscriptionRequest: this.lifeSubscriptionRequest,
    quoteid: '',
  };

  myFormBuySummary = this.formBuilder.group({
    agentFormControl: new FormControl({ value: '', disabled: true }),
    titleFormControl: new FormControl({ value: '', disabled: true }),
    firstnameFormControl: new FormControl({ value: '', disabled: true }),
    lastnameFormControl: new FormControl({ value: '', disabled: true }),
    genderFormControl: new FormControl({ value: '', disabled: true }),
    iddocFormControl: new FormControl({ value: '', disabled: true }),
    docnoFormControl: new FormControl({ value: '', disabled: true }),
    uploaddocFormControl: new FormControl({ value: '', disabled: true }),
    paymntfreqFormControl: new FormControl({ value: '', disabled: true }),
    amountFormControl: new FormControl({ value: '', disabled: true }),
    heightFormControl: new FormControl({ value: '', disabled: true }),
    weightFormControl: new FormControl({ value: '', disabled: true }),
    BPFormControl: new FormControl({ value: '', disabled: true }),
    ddnCancer: new FormControl({ value: '', disabled: true }),
    ddnHeartDisease: new FormControl({ value: '', disabled: true }),
    ddnCommonDisease: new FormControl({ value: '', disabled: true }),
    ddnPulmonaryDisease: new FormControl({ value: '', disabled: true }),
    ddnHiv: new FormControl({ value: '', disabled: true }),
    benfFormControl: new FormControl({ value: '', disabled: true }),
    accptFormControl: new FormControl(false, Validators.pattern('true')),
    signatureField: new FormControl({ value: '', Validators: true }),
  });

  public _signature: any = null;

  public propagateChange: Function;
  sign: boolean = false;
  upload: boolean = false;

  constructor(
    public dialog: MatDialog,
    private messageService: MessageService,
    private formBuilder: FormBuilder,
    private quotebuyService: QuoteBuyServiceService,
    private currencypipe: CurrencyPipe,
    private quoteservice: QuoteServiceService,
    private customerservice: CustomerServiceService,
    private jwtService: JwtService,
    private cookieService: CookieService
  ) {}

  ngOnInit(): void {
    this.agentDtls = JSON.parse(this.cookieService.get('CURRENT_USER'))
  }


  public ngAfterViewInit() {}

  btnEditAgntInfo() {
    this.EditEvent.emit(0);
  }
  btnEditPrsnlInfo() {
    this.EditEvent.emit(1);
  }
  btnEditcntctInfo() {
    this.EditEvent.emit(2);
  }
  btnEditmdcldtls() {
    this.EditEvent.emit(3);
  }
  btnEditbnfshrdtls() {
    this.EditEvent.emit(4);
  }

  signuploadChange(event: any) {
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
    this.signfilename = tempfile.name;
    console.log(this.idfile);
    this.upload = true;
  }

  getFileType(type: string) {
    if (type == 'CSV' || type == 'XLS') {
      return DocType.XLS;
    }
    if (type == 'XLSX') {
      return DocType.XLSX;
    }
    if (type == 'PDF') {
      return DocType.PDF;
    }
    if (type == 'JPG') {
      return DocType.JPG;
    }
    if (type == 'PNG') {
      return DocType.PNG;
    }
    return 0;
  }

  chkaccept(checkaccept: boolean) {
    console.log('chk', checkaccept);

    this.cancervalue = JSON.parse(sessionStorage.getItem('cancervalue') || '');

    this.heartdiseasevalue = JSON.parse(
      sessionStorage.getItem('heartdiseasevalue') || ''
    );
 ;

    if (
      checkaccept == true &&
      (this.sign == true || this.upload == true) &&
      ((this.cancervalue == 'Yes' && this.heartdiseasevalue == 'Yes') ||
        this.cancervalue == 'Yes' ||
        this.heartdiseasevalue == 'Yes')
    ) {
      console.log('ddd');
      this.CancerValueEvent.emit(true);
    } else if (
      checkaccept == true &&
      (this.sign == true || this.upload == true) &&
      (this.cancervalue == 'No' || this.heartdiseasevalue == 'No')
    ) {
      this.AcceptEvent.emit(true);
    }
  }
  signPadDraw(sign: any) {
    this.sign = true;
    console.log(this.sign);
  }
  btnClearSign() {
    this.sign = false;
    this.signaturePad.clear();
  }

  fnSumaryDtls() {
    this.productcode = sessionStorage.getItem('prodtcode') || '';
    const data = this.signaturePad.toDataURL('image/jpeg', 0.5);

    if (this.productcode == 91) {
      // this.getPolicyContractnoLifeReq=JSON.parse(sessionStorage.getItem('etudesbuyreq')||'');
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetetudessbuyreq()
      );
      this.getPolicyContractnoLifeReq.buypolicyDocuments.sign =
        this.idfile.content;

      this.insureddata =
        this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds[0];

      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds[0] =
        this.insureddata;
      this.quotebuyService.g_fnSetetudessbuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
    } else if (this.productcode == 91) {
      if (this.signselection == '1') {
        this.getPolicyContractnoLifeReq.buypolicyDocuments.sign = data;
        this.insureddata.sign = data;
      } else {
        this.getPolicyContractnoLifeReq.buypolicyDocuments.sign =
          this.idfile.content;
        this.insureddata.sign = this.idfile.content;
      }
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetsolidasbuyreq()
      );

      this.insureddata =
        this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds[0];

      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds[0] =
        this.insureddata;
      this.quotebuyService.g_fnSetsolidasbuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
    }
  }

  onsteppernext() {
    this.productcode = sessionStorage.getItem('prodtcode') || '';

    if (this.productcode == 92) {
      if (sessionStorage.getItem('setornot') == 'true') {
        this.artblBenificiary = JSON.parse(
          sessionStorage.getItem('arbenificiarylife') || ''
        );
      }
     
      if (sessionStorage.getItem('buysolidas') != null) {
        this.customerResp = JSON.parse(
          sessionStorage.getItem('buysolidas') || ''
        );
      }

      this.amount = sessionStorage.getItem('payableamt') || '';

      if (this.amount) {
        this.myFormBuySummary.patchValue(
          {
            amountFormControl: this.currencypipe.transform(
              this.amount.replace(/\D/g, '').replace(/^ +/, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }

      this.myFormBuySummary.patchValue({
        agentFormControl: this.agentDtls.codedp,
        titleFormControl: sessionStorage.getItem('title') || '',
        firstnameFormControl: this.customerResp.customerdetails.firstName,
        lastnameFormControl: this.customerResp.customerdetails.lastName,
        genderFormControl: sessionStorage.getItem('gender') || '',
        dobFormControl: sessionStorage.getItem('dob') || '',
        iddocFormControl: sessionStorage.getItem('iddoc') || '',
        docnoFormControl: sessionStorage.getItem('docno') || '',
        uploaddocFormControl: sessionStorage.getItem('uploaddoc') || '',
        paymntfreqFormControl: sessionStorage.getItem('paymentfreq') || '',
        // amountFormControl: sessionStorage.getItem('payableamt') || '',
        heightFormControl: sessionStorage.getItem('height') || '',
        weightFormControl: sessionStorage.getItem('weight') || '',
        BPFormControl: sessionStorage.getItem('BP') || '',
        ddnCancer: sessionStorage.getItem('cancer') || '',
        ddnHeartDisease: sessionStorage.getItem('heartdisease') || '',
        ddnCommonDisease: sessionStorage.getItem('commondisease') || '',
        ddnPulmonaryDisease: sessionStorage.getItem('pulmonarydisease') || '',
        ddnHiv: sessionStorage.getItem('hiv') || '',
        benfFormControl: sessionStorage.getItem('benef') || '',
      });
    }

    if (this.productcode == 91) {
      if (sessionStorage.getItem('setornot') == 'true') {
        this.artblBenificiary = JSON.parse(
          sessionStorage.getItem('arbenificiarylife') || ''
        );
      }

      if (sessionStorage.getItem('buyetudes') != null) {
        this.customerResp = JSON.parse(
          sessionStorage.getItem('buyetudes') || ''
        );
      }

      this.amount = sessionStorage.getItem('payableamt') || '';

      if (this.amount) {
        this.myFormBuySummary.patchValue(
          {
            amountFormControl: this.currencypipe.transform(
              this.amount.replace(/\D/g, '').replace(/^ +/, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }

      this.myFormBuySummary.patchValue({
        agentFormControl: this.agentDtls.codedp,
        titleFormControl: sessionStorage.getItem('title') || '',
        firstnameFormControl: this.customerResp.customerdetails.firstName,
        lastnameFormControl: this.customerResp.customerdetails.lastName,
        genderFormControl: sessionStorage.getItem('gender') || '',
        dobFormControl: sessionStorage.getItem('dob') || '',
        iddocFormControl: sessionStorage.getItem('iddoc') || '',
        docnoFormControl: sessionStorage.getItem('docno') || '',
        uploaddocFormControl: sessionStorage.getItem('uploaddoc') || '',
        paymntfreqFormControl: sessionStorage.getItem('paymentfreq') || '',
        heightFormControl: sessionStorage.getItem('height') || '',
        weightFormControl: sessionStorage.getItem('weight') || '',
        BPFormControl: sessionStorage.getItem('BP') || '',
        ddnCancer: sessionStorage.getItem('cancer') || '',
        ddnHeartDisease: sessionStorage.getItem('heartdisease') || '',
        ddnCommonDisease: sessionStorage.getItem('commondisease') || '',
        ddnPulmonaryDisease: sessionStorage.getItem('pulmonarydisease') || '',
        ddnHiv: sessionStorage.getItem('hiv') || '',
        benfFormControl: sessionStorage.getItem('benef') || '',
      });
    }
  }

  get signature(): any {
    return this._signature;
  }

  set signature(value: any) {
    this._signature = value;
    this.propagateChange(this.signature);
  }

  public writeValue(value: any): void {
    if (!value) {
      return;
    }
    this._signature = value;
  }

  public registerOnChange(fn: any): void {
    this.propagateChange = fn;
  }

  public registerOnTouched(): void {
    // no-op
  }

  public drawBegin(): void {
  }

  public clear(): void {
    this.signature = '';
  }
  onChange(value: any) {
    this.signselection = value.value;
  }
  linkTerms() {
    this.productcode = sessionStorage.getItem('prodtcode') || '';
    if (this.productcode == 91) {
      this.dialog.open(QuoteMngquoteBuyEtudesTermsComponent);
    } else if (this.productcode == 92) {
      this.dialog.open(QuoteMngquoteBuySolidasTermsComponent);
    }
  }

  async fnConclude() {
    let quoteid = sessionStorage.getItem('quotid') || '';

    this.concludSubsLife.quoteID = quoteid;
    this.concludSubsLife.cutomerEmailId =
      this.customerResp.customerdetails.emailId;
    this.concludSubsLife.productCode = Number(
      sessionStorage.getItem('prodtcode') || ''
    );
    this.quoteDetailsResp = this.quoteservice.getQuoteDetails();

    if (this.signselection == '1') {
      const data = this.signaturePad.toDataURL('image/jpeg', 0.5);
      this.concludSubsLife.buypolicyDocuments.sign = data;
    } else {
      this.concludSubsLife.buypolicyDocuments.sign = this.idfile.content;
    }

    if (this.productcode == 92) {
      this.customerResp = JSON.parse(
        sessionStorage.getItem('buysolidas') || ''
      );
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetsolidasbuyreq()
      );
    } else if (this.productcode == 91) {
      this.customerResp = JSON.parse(sessionStorage.getItem('buyetudes') || '');
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetetudessbuyreq()
      );
    }

    this.viewLifeQuoteResp = this.quoteservice.getLifeQuoteDetails();

    if (
      this.viewLifeQuoteResp.lifeQuoteCalcObj.lifeQuoteCalcinputsObj
        .haveExistingpolicy
    ) {
      this.concludSubsLife.lifeSubscriptionRequestObj.monthlyContribution =
        this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr;
    } else {
      this.concludSubsLife.lifeSubscriptionRequestObj.monthlyContribution =
        this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr;
    }

    this.concludSubsLife.buypolicyDocuments.files =
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files;
    this.concludSubsLife.lifeSubscriptionRequestObj.representativeAgentCode =
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.representativeAgentCode;
    this.concludSubsLife.lifeSubscriptionRequestObj.periodicity =
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.periodicity;
    this.concludSubsLife.lifeSubscriptionRequestObj.annualDeathPremium =
      this.viewLifeQuoteResp.lifeQuoteCalcObj.annualdeathpremium;
    this.quoteDetailsResp.quoteDetails.forEach((element) => {
      if (Number(quoteid) == element.quoteID) {
        this.concludSubsLife.lifeSubscriptionRequestObj.guaranteedCapital =
          Number(element.guaranteedCapital);
      }
    });
    this.concludSubsLife.totalAmount = Number(
      sessionStorage.getItem('payableamt') || ''
    );

    this.concludSubsLife.docTypeName = JSON.parse(
      sessionStorage.getItem('iddoc') || ''
    );

    this.concludSubsLife.lifeSubscriptionRequestObj.durationOfContribution =
      this.viewLifeQuoteResp.lifeQuoteCalcObj.remainingYears;
    this.concludSubsLife.lifeSubscriptionRequestObj.retirementAge =
      this.viewLifeQuoteResp.lifeQuoteCalcObj.lifeQuoteCalcinputsObj.retirementAge;
    this.concludSubsLife.lifeSubscriptionRequestObj.subscriberEmail =
      this.customerResp.customerdetails.emailId;
    this.concludSubsLife.lifeSubscriptionRequestObj.planCode = Number(
      this.viewLifeQuoteResp.plancode
    );
    this.concludSubsLife.lifeSubscriptionRequestObj.insureds =
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds;
    this.concludSubsLife.lifeSubscriptionRequestObj.beneficiaries =
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.beneficiaries;
    (
      await this.quoteservice.ConcludeLifeSubscription(this.concludSubsLife)
    ).subscribe(
      (data) => {
        this.dialog.open(QuoteMngquoteLifeconcludepopupComponent);
      },
      (error) => {
        this.showTopCenter('warn', 'Avertissement', 'Serveur non disponible');
      }
    );
  }

  showTopCenter(severity: string = 'info', summary: string, detail: string) {
    this.messageService.add({
      key: 'tc',
      severity: severity,
      summary: summary,
      detail: detail,
    });
  }
}
