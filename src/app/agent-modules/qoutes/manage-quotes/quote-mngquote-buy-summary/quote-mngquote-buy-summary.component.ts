import {
  NgSignaturePadOptions,
  SignaturePadComponent,
} from '@almothafar/angular-signature-pad';
import {
  Component,
  EventEmitter,
  forwardRef,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import {
  FormGroup,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MessageService } from 'primeng/api';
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
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { QuoteServiceService } from '&app/agent-modules/services/quote-service.service';
import { UserModule } from '&app/@shares';
import { UserService } from '&app/@core/services/user-service';
import { ProductCode } from '&app/agent-modules/models';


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
  agentDtls: UserModule;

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

  public _signature: any = null;

  public propagateChange: Function;
  sign: boolean = false;
  upload: boolean = false;

  @Input() quoteManagerSteperForms: FormGroup;

  constructor(
    public dialog: MatDialog,
    private messageService: MessageService,
    private quotebuyService: QuoteBuyServiceService,
    private quoteservice: QuoteServiceService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.agentDtls = this.userService.getUserInfos();
    this.onsteppernext();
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
    let tempfile: Files = {
      content: '',
      doctype: 0,
      name: '',
    };
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      if (reader.result !== null) {
        tempfile.content = reader.result.toString() || '';
      }
    };

    tempfile.doctype =
      this.getFileType(
        event.target.files[0].name.split('.').pop().toUpperCase()
      ) || 0;
    tempfile.name = event.target.files[0].name;
    this.idfile = tempfile;
    this.signfilename = tempfile.name;
    this.upload = true;
  }

  getFileType(type: string) {
    if (type === 'CSV' || type == 'XLS') {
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

  chkaccept(checkaccept: boolean) {
    this.cancervalue = JSON.parse(sessionStorage.getItem('cancervalue') || '');
    this.heartdiseasevalue = JSON.parse(
      sessionStorage.getItem('heartdiseasevalue') || ''
    );
    if (
      checkaccept &&
      (this.sign || this.upload) &&
      ((this.cancervalue === 'Yes' && this.heartdiseasevalue === 'Yes') ||
        this.cancervalue === 'Yes' ||
        this.heartdiseasevalue === 'Yes')
    ) {
      this.CancerValueEvent.emit(true);
    } else if (
      checkaccept &&
      (this.sign || this.upload) &&
      (this.cancervalue === 'No' || this.heartdiseasevalue === 'No')
    ) {
      this.AcceptEvent.emit(true);
    }
  }
  signPadDraw(sign: any) {
    this.sign = true;
  }
  btnClearSign() {
    this.sign = false;
    this.signaturePad.clear();
  }

  onSubmitSumary() {
    this.productcode = sessionStorage.getItem('prodtcode') || '';
    const data = this.signaturePad.toDataURL('image/jpeg', 0.5);
    const productcodeToNumber = Number(this.productcode);
    if (productcodeToNumber === ProductCode.AZ_ASSUR_ETUDES) {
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
    } else if (productcodeToNumber === ProductCode.AZ_ASSUR_ETUDES) {
      if (this.signselection === '1') {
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
    const productcodeToNumber = Number(this.productcode);
    if (productcodeToNumber === ProductCode.AZ_ASSUR_SOLIDAS) {
      if (sessionStorage.getItem('setornot') === 'true') {
        this.artblBenificiary = JSON.parse(
          sessionStorage.getItem('arbenificiarylife') || ''
        );
      }

      if (sessionStorage.getItem('buysolidas') !== null) {
        this.customerResp = JSON.parse(
          sessionStorage.getItem('buysolidas') || ''
        );
      }

    }

    if (productcodeToNumber === ProductCode.AZ_ASSUR_ETUDES) {
      if (sessionStorage.getItem('setornot') === 'true') {
        this.artblBenificiary = JSON.parse(
          sessionStorage.getItem('arbenificiarylife') || ''
        );
      }

      if (sessionStorage.getItem('buyetudes') !== null) {
        this.customerResp = JSON.parse(
          sessionStorage.getItem('buyetudes') || ''
        );
      }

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

  public drawBegin(): void {}

  public clear(): void {
    this.signature = '';
  }

  onChange(value: any) {
    this.signselection = value.value;
  }

  linkTerms() {
    this.productcode = sessionStorage.getItem('prodtcode') || '';
    if (this.productcode === ProductCode.AZ_ASSUR_ETUDES) {
      this.dialog.open(QuoteMngquoteBuyEtudesTermsComponent);
    } else if (this.productcode === ProductCode.AZ_ASSUR_SOLIDAS) {
      this.dialog.open(QuoteMngquoteBuySolidasTermsComponent);
    }
  }

   onSubmitConclude() {
    let quoteid = sessionStorage.getItem('quotid') || '';
    this.productcode = sessionStorage.getItem('prodtcode') || '';
    const productcodeToNumber = Number(this.productcode);
    this.concludSubsLife.quoteID = quoteid;
    this.concludSubsLife.cutomerEmailId =
      this.customerResp.customerdetails.emailId;
    this.concludSubsLife.productCode = Number(
      sessionStorage.getItem('prodtcode') || ''
    );
    this.quoteDetailsResp = this.quoteservice.getQuoteDetails();

    if (this.signselection === '1') {
      const data = this.signaturePad.toDataURL('image/jpeg', 0.5);
      this.concludSubsLife.buypolicyDocuments.sign = data;
    } else {
      this.concludSubsLife.buypolicyDocuments.sign = this.idfile.content;
    }

    if (productcodeToNumber === ProductCode.AZ_ASSUR_SOLIDAS) {
      this.customerResp = JSON.parse(
        sessionStorage.getItem('buysolidas') || ''
      );
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetsolidasbuyreq()
      );
    } else if (productcodeToNumber === ProductCode.AZ_ASSUR_ETUDES) {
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
      if (Number(quoteid) === element.quoteID) {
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
   
       this.quoteservice.ConcludeLifeSubscription(this.concludSubsLife).subscribe(
       {next: (data) => {
        this.dialog.open(QuoteMngquoteLifeconcludepopupComponent);
      },
      error:(error) => {
        this.showTopCenter('warn', 'Avertissement', 'Serveur non disponible');
      }
      })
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
