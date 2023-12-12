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
import { QuoteMngquoteBuyRetraiteTermsComponent } from "../quote-mngquote-buy-retraite-terms/quote-mngquote-buy-retraite-terms.component";
import { CustomerResp, CustomerDS } from "&app/agent-modules/models/CustomerDS";
import { DocType } from "&app/agent-modules/models/InfoServiceDS";
import { Beneficiary } from "&app/agent-modules/models/commonDS";
import {
  Files,
  Payment,
  LifeSubscriptionRequest,
  BuypolicyDocuments,
  GetPolicyContractnoLifeReq,
  Insured,
} from "&app/agent-modules/models/subscriptionDS";
import { UserModule } from "&app/@shares";
import { UserService } from "&app/@core/services/user-service";

@Component({
  selector: "app-quote-mngquote-buy-summary-othrs",
  templateUrl: "./quote-mngquote-buy-summary-othrs.component.html",
  styleUrls: ["./quote-mngquote-buy-summary-othrs.component.scss"],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => QuoteMngquoteBuySummaryOthrsComponent),
      multi: true,
    },
  ],
})
export class QuoteMngquoteBuySummaryOthrsComponent implements OnInit {
  @ViewChild("signature") public signaturePad: SignaturePadComponent;

  public signaturePadOptions: NgSignaturePadOptions = {
    minWidth: 5,
    canvasWidth: 500,
    canvasHeight: 300,
  };
  @Output() EditEvent = new EventEmitter<number>();
  @Output() AcceptEvent = new EventEmitter<boolean>();
  @Input() quoteManagerSteperForms: FormGroup;

  _signature = "";

  amount = "";
  signselection = "1";
  customerResp: CustomerResp;
  customerDS: CustomerDS;
  signfilename = "Sélectionnez le fichier";
  idfile: Files;
  artblBenificiary: Beneficiary[] = [];
  agentDtls: UserModule;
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
    bankCode: "",
    bankBranchCode: "",
    accountNumber: "",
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
  getPolicyContractnoLifeReq: GetPolicyContractnoLifeReq = {
    customerEmail: "",
    productCode: "",
    buypolicyDocuments: this.buypolicyDocuments,
    subscriptionProductType: 0,
    lifeSubscriptionRequest: this.lifeSubscriptionRequest,
    quoteid: "",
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
  productcode: string;
  sign = false;
  upload = false;

  constructor(
    private dialog: MatDialog,
    private userService: UserService,
  ) {}

  ngOnInit() {
    this.agentDtls = this.userService.getUserInfos();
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

  btnEditbnfshrdtls() {
    this.EditEvent.emit(3);
  }

  signuploadChange(event: Event) {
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
      if (reader.result != null) {
        tempfile.content = reader.result.toString() || "";
      }
    };
    tempfile.name = file.name as string;

    tempfile.doctype =
      this.getFileType(
        tempfile?.name?.split(".")?.pop()?.toUpperCase() as string,
      ) || 0;

    this.idfile = tempfile;
    this.signfilename = tempfile.name;
    this.upload = true;
  }

  getFileType(type: string) {
    if (type === "CSV" || type === "XLS") {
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
    if (checkaccept === true && (this.sign === true || this.upload === true)) {
      this.AcceptEvent.emit(true);
    } else if (
      checkaccept === false &&
      (this.sign === false || this.upload == false)
    ) {
      this.AcceptEvent.emit(false);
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
    const signValue = this.signaturePad.toDataURL("image/png", 0.5);
    this.quoteManagerSteperForms.get("buySummaryForms")?.patchValue({
      signatureField: this.idfile,
      sign: signValue,
    });

    if (this.signselection === "1") {
      this.getPolicyContractnoLifeReq.buypolicyDocuments.sign = signValue;
      this.insureddata.sign = signValue;
    } else {
      this.getPolicyContractnoLifeReq.buypolicyDocuments.sign =
        this.idfile.content;
      this.insureddata.sign = this.idfile.content;
    }
  }

  get signature(): string {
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

  public clear() {
    this.signature = "";
  }
  onChange(value: { value: string }) {
    this.signselection = value.value;
  }

  linkTerms() {
    this.productcode = sessionStorage.getItem("prodtcode") || "";

    if (Number(this.productcode) === 12) {
      this.dialog.open(QuoteMngquoteBuyRetraiteTermsComponent);
    }
  }
}
