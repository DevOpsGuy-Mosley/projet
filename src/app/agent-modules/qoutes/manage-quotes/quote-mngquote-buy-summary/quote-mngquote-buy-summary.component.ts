import {
  NgSignaturePadOptions,
  SignaturePadComponent,
} from "@almothafar/angular-signature-pad";
import {
  AfterViewInit,
  Component,
  EventEmitter,
  forwardRef,
  Input,
  Output,
  ViewChild,
} from "@angular/core";
import { FormGroup, NG_VALUE_ACCESSOR } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { MessageService } from "primeng/api";
import { QuoteMngquoteBuyEtudesTermsComponent } from "../quote-mngquote-buy-etudes-terms/quote-mngquote-buy-etudes-terms.component";
import { QuoteMngquoteBuySolidasTermsComponent } from "../quote-mngquote-buy-solidas-terms/quote-mngquote-buy-solidas-terms.component";
import { QuoteMngquoteLifeconcludepopupComponent } from "../quote-mngquote-lifeconcludepopup/quote-mngquote-lifeconcludepopup.component";
import {
  CustomerReq,
  CustomerResp,
  CustomerDS,
} from "&app/agent-modules/models/CustomerDS";
import { DocType } from "&app/agent-modules/models/InfoServiceDS";
import {
  QuoteDetailsResp,
  ViewLifeQuotesReq,
  ViewLifeQuoteResp,
} from "&app/agent-modules/models/QuotesDS";
import {
  Payment,
  LifeSubscriptionRequest,
  Files,
  BuypolicyDocuments,
  ConcludSubsLife,
  Insured,
  GetPolicyContractnoLifeReq,
} from "&app/agent-modules/models/subscriptionDS";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { UserModule } from "&app/@shares";
import { ProductCode } from "&app/agent-modules/models";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";

@Component({
  selector: "app-quote-mngquote-buy-summary",
  templateUrl: "./quote-mngquote-buy-summary.component.html",
  styleUrls: ["./quote-mngquote-buy-summary.component.scss"],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => QuoteMngquoteBuySummaryComponent),
      multi: true,
    },
    MessageService,
  ],
})
export class QuoteMngquoteBuySummaryComponent implements AfterViewInit {
  @Input() viewLifeQuoteResp: ViewLifeQuoteResp;
  @Input() quoteManagerSteperForms: FormGroup;
  @Input() customerResp: CustomerResp;

  @Output() EditEvent = new EventEmitter<number>();
  @Output() handleInitialPaySummaryForms = new EventEmitter<boolean>();

  @ViewChild("signature")
  public signaturePad: SignaturePadComponent;

  signaturePadOptions: NgSignaturePadOptions = {
    minWidth: 5,
    canvasWidth: 500,
    canvasHeight: 300,
  };

  valuecancer = false;
  valueheartdisease = false;
  productcode: string;
  productcodeToNumber: number;
  quoteDetailsResp: QuoteDetailsResp;

  viewLifeQuotesReq: ViewLifeQuotesReq = {
    quoteid: "",
    customerid: "",
    customerEmail: "",
    agentcode: "",
  };
  customerReq: CustomerReq = {
    customerId: 0,
  };

  payment: Payment = {
    paymentID: "",
    amount: 0,
    date: "",
    status: "",
    channelCode: "",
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

  concludSubsLife: ConcludSubsLife = {
    cutomerEmailId: "",
    quoteID: "",
    docTypeName: "",
    totalAmount: 0,
    productCode: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    lifeSubscriptionRequestObj: this.lifeSubscriptionRequest,
  };

  amount = "";
  signselection = "1";
  customerDS: CustomerDS;
  signfilename = "Sélectionnez le fichier";
  idfile: Files;
  signValue = "";
  agentDtls: UserModule;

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

  getPolicyContractnoLifeReq: GetPolicyContractnoLifeReq = {
    customerEmail: "",
    productCode: "",
    buypolicyDocuments: this.buypolicyDocuments,
    subscriptionProductType: 0,
    lifeSubscriptionRequest: this.lifeSubscriptionRequest,
    quoteid: "",
  };

  public _signature = "";
  signPad: string;

  sign = false;
  upload = false;
  isAccepted = false;

  constructor(
    public dialog: MatDialog,
    private messageService: MessageService,
    private quoteservice: QuoteServiceService,
  ) {}

  ngAfterViewInit() {
    setTimeout(() => {
      this.productcode = sessionStorage?.getItem("prodtcode") || "";
      this.productcodeToNumber = Number(this.productcode);

      this.quoteManagerSteperForms?.get("buySummaryForms")?.patchValue({
        sign: "",
      });

      this.signaturePad.set("minWidth", 5);
      this.signaturePad?.clear();
    }, 1000);
  }

  onEdit(indexValue: number) {
    this.EditEvent.emit(indexValue);
  }

  onChange(value: { value: string }) {
    this.signselection = value.value;
    console.log("signselection", this.signselection);
  }

  signUploadChange(event: Event) {
    const tempfile: Files = {
      content: "",
      doctype: 0,
      name: "",
    };
    const target = event.target as HTMLInputElement;
    const file: File = (target.files as FileList)[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      if (reader.result !== null) {
        tempfile.content = reader.result.toString() || "";
      }
    };
    tempfile.name = file.name as string;
    tempfile.doctype =
      this?.getFileType(
        tempfile?.name?.split(".")?.pop()?.toUpperCase() as string,
      ) || 0;

    this.idfile = tempfile;
    this.signfilename = tempfile.name;
    this.upload = true;
  }

  getFileType(type: string) {
    if (type === "CSV" || type == "XLS") {
      return DocType.XLS;
    }
    if (type === "XLSX") {
      return DocType.XLSX;
    }
    if (type === "PDF") {
      return DocType.PDF;
    }
    if (type === "JPG") {
      return DocType.JPG;
    }
    if (type === "PNG") {
      return DocType.PNG;
    }
    return 0;
  }

  chkaccept(checkaccept: boolean) {
    this.isAccepted = checkaccept;
  }

  drawComplete() {
    this.signValue = this.signaturePad?.toDataURL();
    this.isAccepted = false;
  }

  drawStart() {
    this.sign = true;
  }

  btnClearSign() {
    this.sign = false;
    this.signaturePad.clear();
    this.isAccepted = false;
  }

  get signature() {
    return this._signature;
  }

  set signature(value: string) {
    this._signature = value;
  }

  public writeValue(value: string) {
    if (!value) {
      return;
    }
    this._signature = value;
  }

  public registerOnChange(fn: Event) {
    return fn;
  }

  linkTerms() {
    if (this.productcodeToNumber === ProductCode.AZ_ASSUR_ETUDES) {
      this.dialog.open(QuoteMngquoteBuyEtudesTermsComponent);
    } else if (this.productcodeToNumber === ProductCode.AZ_ASSUR_SOLIDAS) {
      this.dialog.open(QuoteMngquoteBuySolidasTermsComponent);
    }
  }

  onSubmitSumary() {
    const currentSignvalue =
      this.signselection === "1" ? this.signValue : this.idfile.content;
    this.quoteManagerSteperForms?.get("buySummaryForms")?.patchValue({
      sign: currentSignvalue,
    });

    this.handleInitialPaySummaryForms.emit();
  }

  onSubmitConclude() {
    const quoteid = sessionStorage?.getItem("quotid") || "";
    const buyetudes = sessionStorage?.getItem("buyetudes");
    this.concludSubsLife.quoteID = quoteid;
    this.concludSubsLife.cutomerEmailId =
      this.customerResp?.customerdetails.emailId;

    this.concludSubsLife.productCode = Number(
      sessionStorage?.getItem("prodtcode") || "",
    );

    this.quoteDetailsResp =
      this.quoteservice?.getQuoteDetails() as QuoteDetailsResp;

    if (this.signselection === "1") {
      const data = this.signaturePad.toDataURL("image/jpeg", 0.5);
      this.concludSubsLife.buypolicyDocuments.sign = data;
    } else {
      this.concludSubsLife.buypolicyDocuments.sign = this.idfile.content;
    }

    if (
      this.productcodeToNumber === ProductCode.AZ_ASSUR_SOLIDAS &&
      sessionStorage?.getItem("buysolidas") !== null
    ) {
      this.customerResp = JSON.parse(
        sessionStorage?.getItem("buysolidas") || "",
      );
    } else if (
      this.productcodeToNumber === ProductCode.AZ_ASSUR_ETUDES &&
      buyetudes !== null
    ) {
      this.customerResp = JSON.parse(buyetudes);
    }

    if (
      this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
        .haveExistingpolicy
    ) {
      this.concludSubsLife.lifeSubscriptionRequestObj.monthlyContribution =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr;
    } else {
      this.concludSubsLife.lifeSubscriptionRequestObj.monthlyContribution =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr;
    }

    this.concludSubsLife.buypolicyDocuments.files =
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files;

    this.concludSubsLife.lifeSubscriptionRequestObj.representativeAgentCode =
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.representativeAgentCode;

    this.concludSubsLife.lifeSubscriptionRequestObj.periodicity =
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.periodicity;

    this.concludSubsLife.lifeSubscriptionRequestObj.annualDeathPremium =
      this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium;

    this.quoteDetailsResp.quoteDetails.forEach((element) => {
      if (Number(quoteid) === element.quoteID) {
        this.concludSubsLife.lifeSubscriptionRequestObj.guaranteedCapital =
          Number(element.guaranteedCapital);
      }
    });

    this.concludSubsLife.totalAmount = Number(
      sessionStorage?.getItem("payableamt") || "",
    );
    if (sessionStorage?.getItem("iddoc") !== null) {
      this.concludSubsLife.docTypeName = JSON.parse(
        sessionStorage?.getItem("iddoc") || "",
      );
    }

    this.concludSubsLife.lifeSubscriptionRequestObj.durationOfContribution =
      this.viewLifeQuoteResp?.lifeQuoteCalcObj?.remainingYears;
    this.concludSubsLife.lifeSubscriptionRequestObj.retirementAge =
      this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
        .retirementAge;
    this.concludSubsLife.lifeSubscriptionRequestObj.subscriberEmail =
      this.customerResp?.customerdetails.emailId;

    this.concludSubsLife.lifeSubscriptionRequestObj.planCode = Number(
      this.viewLifeQuoteResp.plancode,
    );

    this.concludSubsLife.lifeSubscriptionRequestObj.insureds =
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds;
    this.concludSubsLife.lifeSubscriptionRequestObj.beneficiaries =
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.beneficiaries;

    const concludeLifeSubscriptionData =
      this.formateConcludeLifeSubscriptionData();
    this.quoteservice
      .ConcludeLifeSubscription(concludeLifeSubscriptionData)
      .subscribe({
        next: () => {
          this.dialog.open(QuoteMngquoteLifeconcludepopupComponent);
        },
        error: () => {
          this.showTopCenter("warn", "Avertissement", "Serveur non disponible");
        },
      });
  }

  formateConcludeLifeSubscriptionData() {
    const formsValues = this.quoteManagerSteperForms?.value?.buySummaryForms;
    const paySummaryForms =
      this.quoteManagerSteperForms?.value?.paySummaryForms;
    const data = {
      cutomerEmailId: this.customerResp?.customerdetails?.emailId || "",
      quoteID: sessionStorage?.getItem("quotid") || "",
      docTypeName: "",
      totalAmount: 0,
      productCode: this.productcodeToNumber || 0,
      buypolicyDocuments: {
        files: formsValues.signatureField,
        sign: formsValues.sing,
      },
      lifeSubscriptionRequestObj: {
        subscriberEmail: this.customerResp?.customerdetails?.emailId || "",
        planCode:
          this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
            .plancode ?? 0,
        bankCode: "CI001",
        bankBranchCode: "10001",
        accountNumber: "01234567891234",
        monthlyContribution:
          this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
            .curntMonthContribution ?? 0,
        annualDeathPremium:
          this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium ?? 0,
        guaranteedCapital: Number(sessionStorage?.getItem("guarancaptl")) ?? 0,
        periodicity: formsValues.paymntfreqFormControl ?? "",
        durationOfContribution:
          this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalculatedValuesObj
            .duree_garDC_restante ?? 0,
        retirementAge:
          this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
            .retirementAge ?? 0,
        insureds: [
          {
            identityDocumentCode: formsValues.docnoFormControl,
            principal: true,
            sign: formsValues.sing,
            bloodPressure:
              this.getPolicyContractnoLifeReq?.lifeSubscriptionRequest
                ?.insureds?.[0]?.bloodPressure,
            weight: formsValues.weightFormControl ?? 0,
            height: formsValues.heightFormControl ?? 0,
            birthdate: this.customerResp?.customerdetails?.dob,
            email: this.customerResp?.customerdetails?.emailId,
            phone: this.customerResp?.customerdetails.phoneNumber,
            lastname: formsValues?.lastnameFormControl,
            firstname: formsValues?.firstnameFormControl,
            title: formsValues?.titleFormControl,
            gender: formsValues?.genderFormControl,
            identityDocumentNumber: formsValues?.iddocFormControl,
            healthResponses:
              this.getPolicyContractnoLifeReq?.lifeSubscriptionRequest
                ?.insureds?.[0]?.healthResponses,
          },
        ],
        beneficiaries: [
          {
            gender: formsValues?.genderFormControl || "",
            firstname: formsValues.firstnameFormControl ?? "",
            lastname: formsValues.lastnameFormControl ?? "",
            phone: this.customerResp?.customerdetails?.phoneNumber,
            email: this.customerResp?.customerdetails?.emailId,
            birthdate: this.customerResp?.customerdetails?.dob,
            percentageOfDistribution: 0,
            relationshipCode: "",
          },
        ],
        payment: {
          paymentID: paySummaryForms?.reeciptid,
          amount: paySummaryForms.amt ?? 0,
          date: paySummaryForms.paymnt ?? "",
          status: "",
          channelCode: paySummaryForms.paymentmethod ?? "",
        },
        representativeAgentCode: paySummaryForms.agencycode ?? "",
      },
    };
    return data;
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
