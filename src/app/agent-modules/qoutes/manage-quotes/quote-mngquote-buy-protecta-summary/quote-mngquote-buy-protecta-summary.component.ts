import {
  NgSignaturePadOptions,
  SignaturePadComponent,
} from "@almothafar/angular-signature-pad";
import {
  Component,
  EventEmitter,
  forwardRef,
  Input,
  OnInit,
  Output,
  ViewChild,
} from "@angular/core";
import { FormGroup, NG_VALUE_ACCESSOR } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { MessageService } from "primeng/api";
import { QuoteMngquoteBuyProtectaTermsComponent } from "../quote-mngquote-buy-protecta-terms/quote-mngquote-buy-protecta-terms.component";
import { QuoteMngquoteLifeconcludepopupComponent } from "../quote-mngquote-lifeconcludepopup/quote-mngquote-lifeconcludepopup.component";
import { CustomerResp } from "&app/agent-modules/models/CustomerDS";
import { DocType } from "&app/agent-modules/models/InfoServiceDS";
import {
  QuoteDetailsResp,
  ViewprotectaQuoteResp,
} from "&app/agent-modules/models/QuotesDS";
import {
  Files,
  BuypolicyDocuments,
  Payment,
  Insured,
  LifeSubscriptionRequest,
  ConcludSubsLife,
  GetPolicyContractnoLifeReq,
} from "&app/agent-modules/models/subscriptionDS";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { UserModule } from "&app/@shares";
import { UserService } from "&app/@core/services/user-service";

@Component({
  selector: "app-quote-mngquote-buy-protecta-summary",
  templateUrl: "./quote-mngquote-buy-protecta-summary.component.html",
  styleUrls: ["./quote-mngquote-buy-protecta-summary.component.scss"],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => QuoteMngquoteBuyProtectaSummaryComponent),
      multi: true,
    },
    MessageService,
  ],
})
export class QuoteMngquoteBuyProtectaSummaryComponent implements OnInit {
  @Output() EditEvent = new EventEmitter<number>();
  @Output() AcceptEvent = new EventEmitter<boolean>();
  @Output() CancerValueEvent = new EventEmitter<boolean>();
  @ViewChild("signature")
  public signaturePad: SignaturePadComponent;

  public signaturePadOptions: NgSignaturePadOptions = {
    minWidth: 5,
    canvasWidth: 500,
    canvasHeight: 300,
  };

  cancervalue: string;
  valuecancer = false;
  heartdiseasevalue: string;
  valueheartdisease = false;
  amount = "";
  signselection = "1";
  signfilename = "Sélectionnez le fichier";
  idfile: Files;

  quoteDetailsResp: QuoteDetailsResp;
  customerResp: CustomerResp;

  file: Files[] = [
    {
      content: "",
      doctype: 0,
      name: "",
    },
  ];

  buypolicyDocuments: BuypolicyDocuments = {
    files: this.file,
    sign: "",
  };
  payment: Payment = {
    paymentID: "",
    amount: 0,
    date: "",
    status: "",
    channelCode: "",
  };
  insureddata: Insured = {
    identityDocumentCode: "",
    principal: false,
    sign: "",
    bloodPressure: "",
    weight: 0,
    height: 0,
    birthdate: "",
    email: "",
    phone: "",
    lastname: "",
    firstname: "",
    title: "",
    gender: "",
    identityDocumentNumber: "",
    healthResponses: [],
  };
  lifeSubscriptionRequest: LifeSubscriptionRequest = {
    subscriberEmail: "",
    planCode: 0,
    bankCode: "CI001",
    bankBranchCode: "10001",
    accountNumber: "01234567891234",
    monthlyContribution: 0,
    annualDeathPremium: 0,
    guaranteedCapital: 0,
    periodicity: "",
    durationOfContribution: 0,
    retirementAge: 0,
    insureds: [],
    beneficiaries: [],
    payment: this.payment,
    representativeAgentCode: "",
  };
  concludSubsLife: ConcludSubsLife = {
    cutomerEmailId: "",
    quoteID: "",
    docTypeName: "",
    totalAmount: 0,
    productCode: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    lifeSubscriptionRequestObj: this.lifeSubscriptionRequest,
  };
  agentDtls: UserModule;
  getPolicyContractnoLifeReq: GetPolicyContractnoLifeReq = {
    customerEmail: "",
    productCode: "",
    buypolicyDocuments: this.buypolicyDocuments,
    subscriptionProductType: 0,
    lifeSubscriptionRequest: this.lifeSubscriptionRequest,
    quoteid: "",
  };

  viewprotectaQuoteResp: ViewprotectaQuoteResp;

  _signature = "";

  sign = false;
  upload = false;

  @Input() quoteManagerSteperForms: FormGroup;

  constructor(
    private dialog: MatDialog,
    private quotebuyService: QuoteBuyServiceService,
    private quoteservice: QuoteServiceService,
    private messageService: MessageService,
    private userService: UserService
  ) {}

  ngOnInit() {
    this.agentDtls = this.userService.getUserInfos();
    this.viewprotectaQuoteResp =
      this.quoteservice.getProtectaQuoteDetails() as ViewprotectaQuoteResp;
  }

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

  signuploadChange(event: Event) {
    const tempfile: Files = {
      content: "",
      doctype: 0,
      name: "",
    };
    const target = event.target as HTMLInputElement;
    const file: File = (target.files as FileList)[0];
    tempfile.name = file.name as string;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      if (reader.result != null) {
        tempfile.content = reader.result.toString() || "";
      }
    };

    tempfile.doctype =
      this.getFileType(
        tempfile?.name?.split(".")?.pop()?.toUpperCase() as string
      ) || 0;

    this.idfile = tempfile;
    this.signfilename = tempfile.name;
    this.upload = true;
  }

  getFileType(type: string) {
    if (type == "CSV" || type == "XLS") {
      return DocType.XLS;
    }
    if (type == "XLSX") {
      return DocType.XLSX;
    }
    if (type == "PDF") {
      return DocType.PDF;
    }
    if (type == "JPG") {
      return DocType.JPG;
    }
    if (type == "PNG") {
      return DocType.PNG;
    }
    return 0;
  }

  chkaccept(checkaccept: boolean) {
    this.cancervalue = JSON.parse(sessionStorage.getItem("cancervalue") || "");

    this.heartdiseasevalue = JSON.parse(
      sessionStorage.getItem("heartdiseasevalue") || ""
    );

    if (
      checkaccept == true &&
      (this.sign == true || this.upload == true) &&
      ((this.cancervalue == "Yes" && this.heartdiseasevalue == "Yes") ||
        this.cancervalue == "Yes" ||
        this.heartdiseasevalue == "Yes")
    ) {
      this.CancerValueEvent.emit(true);
    } else if (
      checkaccept == true &&
      (this.sign == true || this.upload == true) &&
      (this.cancervalue == "No" || this.heartdiseasevalue == "No")
    ) {
      this.AcceptEvent.emit(true);
    }
  }
  signPadDraw() {
    this.sign = true;
  }
  btnClearSign() {
    this.sign = false;
    this.signaturePad.clear();
  }

  onSubmitSumary() {
    const data = this.signaturePad.toDataURL("image/jpeg", 0.5);

    this.getPolicyContractnoLifeReq = JSON.parse(
      this.quotebuyService.g_fnGetprotectabuyreq()
    );
    this.insureddata =
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds[0];

    if (this.signselection === "1") {
      this.getPolicyContractnoLifeReq.buypolicyDocuments.sign = data;
      this.insureddata.sign = data;
    } else {
      this.getPolicyContractnoLifeReq.buypolicyDocuments.sign =
        this.idfile.content;
      this.insureddata.sign = this.idfile.content;
    }

    this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds[0] =
      this.insureddata;

    this.quotebuyService.g_fnSetprotectabuyreq(
      JSON.stringify(this.getPolicyContractnoLifeReq)
    );
  }

  get signature() {
    return this._signature;
  }

  set signature(value: string) {
    this._signature = value;
  }

  writeValue(value: string) {
    if (!value) {
      return;
    }
    this._signature = value;
  }

  registerOnChange(fn: Event) {
    return fn;
  }

  clear() {
    this.signature = "";
  }
  onChange(value: { value: string }) {
    this.signselection = value.value;
  }

  linkTerms() {
    this.dialog.open(QuoteMngquoteBuyProtectaTermsComponent);
  }

  async onSubmitConclude() {
    const quoteid = sessionStorage.getItem("quotid") || "";

    this.concludSubsLife.quoteID = quoteid;
    this.concludSubsLife.cutomerEmailId =
      this.customerResp?.customerdetails.emailId;
    this.concludSubsLife.productCode = Number(
      sessionStorage.getItem("prodtcode") || ""
    );
    this.quoteDetailsResp =
      this.quoteservice.getQuoteDetails() as QuoteDetailsResp;

    if (this.signselection == "1") {
      const data = this.signaturePad.toDataURL("image/jpeg", 0.5);
      this.concludSubsLife.buypolicyDocuments.sign = data;
    } else {
      this.concludSubsLife.buypolicyDocuments.sign = this.idfile.content;
    }
    this.customerResp = JSON.parse(sessionStorage.getItem("buyprotecta") || "");
    this.getPolicyContractnoLifeReq = JSON.parse(
      this.quotebuyService.g_fnGetprotectabuyreq()
    );
    this.viewprotectaQuoteResp =
      this.quoteservice.getProtectaQuoteDetails() as ViewprotectaQuoteResp;

    this.concludSubsLife.buypolicyDocuments.files =
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files;
    this.concludSubsLife.lifeSubscriptionRequestObj.representativeAgentCode =
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.representativeAgentCode;
    this.concludSubsLife.lifeSubscriptionRequestObj.periodicity =
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.periodicity;
    this.quoteDetailsResp.quoteDetails.forEach((element) => {
      if (Number(quoteid) == element.quoteID) {
        this.concludSubsLife.lifeSubscriptionRequestObj.guaranteedCapital =
          Number(element.guaranteedCapital);
      }
    });

    this.concludSubsLife.docTypeName = JSON.parse(
      sessionStorage.getItem("iddoc") || ""
    );
    this.concludSubsLife.lifeSubscriptionRequestObj.retirementAge =
      this.viewprotectaQuoteResp.protectaCalcObjresp.lifeQuoteProtectaQouteCalcsobj.age_ret;
    this.concludSubsLife.lifeSubscriptionRequestObj.subscriberEmail =
      this.customerResp?.customerdetails.emailId;
    this.concludSubsLife.lifeSubscriptionRequestObj.planCode = Number(
      this.viewprotectaQuoteResp.plancode
    );
    this.concludSubsLife.lifeSubscriptionRequestObj.insureds =
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds;
    this.concludSubsLife.lifeSubscriptionRequestObj.beneficiaries =
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.beneficiaries;

    this.concludSubsLife.totalAmount =
      this.viewprotectaQuoteResp.protectaCalcObjresp.lifeQuoteProtectaQouteCalcsobj.prime_annuelle;

    (
      await this.quoteservice.ConcludeLifeSubscription(this.concludSubsLife)
    ).subscribe(
      () => {
        this.dialog.open(QuoteMngquoteLifeconcludepopupComponent);
      },
      () => {
        this.showTopCenter("warn", "Avertissement", "Serveur non disponible");
      }
    );
  }

  showTopCenter(severity = "info", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
    });
  }
}
