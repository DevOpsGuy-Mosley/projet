import { IdentityDocuments, SelectValues } from "&app/agent-modules/models";
import {
  CustomerReq,
  CustomerResp,
  CustomerDS,
} from "&app/agent-modules/models/CustomerDS";
import { DocType } from "&app/agent-modules/models/InfoServiceDS";
import {
  Files,
  BuypolicyDocuments,
  ApaUnderwriter,
  Payment,
  InputApa,
  GetPolicyContractnoApaReq,
} from "&app/agent-modules/models/subscriptionDS";
import { DatePipe } from "@angular/common";
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  TrackByFunction,
} from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-quote-mngquote-buy-apa-prsnlinfo",
  templateUrl: "./quote-mngquote-buy-apa-prsnlinfo.component.html",
  styleUrls: ["./quote-mngquote-buy-apa-prsnlinfo.component.scss"],
  providers: [DatePipe],
})
export class QuoteMngquoteBuyApaPrsnlinfoComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Input() quoteApaSteperForms: FormGroup;

  customerReq: CustomerReq = {
    customerId: 0,
  };
  customerResp: CustomerResp;
  customerDS: CustomerDS;

  hideRequired = true;
  idfile: Files;
  iddocfilename = "Sélectionnez le fichier";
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
  apaUnderwriter: ApaUnderwriter = {
    categorySP: "",
    classSP: "",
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
    effectiveDate: "",
    endDate: "",
    cotationNumber: "",
    ageSouscripteur: "",
  };
  payment: Payment = {
    paymentID: "",
    amount: 0,
    date: "",
    status: "",
    channelCode: "",
  };
  inputApa: InputApa = {
    email: "",
    payment: this.payment,
    apaUnderwriter: this.apaUnderwriter,
    sign: "",
    typeBeneficiaire: "",
    beneficiaries: [],
    codeAgent: "",
  };

  apinamerq: GetPolicyContractnoApaReq = {
    customerEmail: "",
    productCode: "",
    subscriptionProductType: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    inputAPA: this.inputApa,
    quoteid: "",
  };

  maxDate: Date;
  customerdob = "";
  customdob: string;
  dobcustomer = false;

  identityDocuments: SelectValues[] = [
    { label: "identiy_card", value: IdentityDocuments.IDENTITY_CARD },
    {
      label: "identity_certificate",
      value: IdentityDocuments.IDENTITY_CERTIFICATE,
    },
    { label: "residence_permit", value: IdentityDocuments.RESIDENCE_PERMIT },
    { label: "passport", value: IdentityDocuments.PASSPORT },
    {
      label: "social_security_card",
      value: IdentityDocuments.SOCIAL_SECURITY_CARD,
    },
    {
      label: "bank_identifier_BIC",
      value: IdentityDocuments.BANK_IDENTIFIER_BIC,
    },
    { label: "DUNS_number", value: IdentityDocuments.DUNS_NUMBER },
    {
      label: "company_identification",
      value: IdentityDocuments.COMPANY_IDENTIFICATION,
    },
    {
      label: "National_supplier_ID",
      value: IdentityDocuments.NATIONAL_SUPPELIER_ID,
    },
    {
      label: "industrial_classification",
      value: IdentityDocuments.INDUSTRIAL_CLASSIFICATION,
    },
    { label: "nace", value: IdentityDocuments.NACE },
    { label: "National_tax_ID", value: IdentityDocuments.NATIONAL_TAX_ID },
    { label: "legal_identity_ID", value: IdentityDocuments.LEGAL_IDENTITY_ID },
    {
      label: "International_maritime_organization",
      value: IdentityDocuments.INTERNAL_MARITIME_ORG,
    },
    { label: "no_part", value: IdentityDocuments.NO_PART },
    { label: "Other", value: IdentityDocuments.OTHER },
    { label: "No_information", value: IdentityDocuments.NO_INFO },
    {
      label: "company_identification",
      value: IdentityDocuments.COMPANY_IDENTIFICATION,
    },
  ];

  constructor(private datepipe: DatePipe) {}

  ngOnInit() {
    this.maxDate = new Date();
    this.maxDate.setFullYear(this.maxDate.getFullYear() - 18);

    if (sessionStorage.getItem("buyapa") !== null) {
      this.customerResp = JSON.parse(sessionStorage.getItem("buyapa") || "");
    }

    this.customerdob = this.customerResp?.customerdetails.dob;
    this.customdob = this.datepipe.transform(
      this.customerdob,
      "dd-MM-yyyy",
    ) as string;

    if (this.customerdob !== "") {
      this.dobcustomer = true;
      this.quoteApaSteperForms?.get("personalInfoForms")?.patchValue({
        dobFormControl: this.customdob,
      });
    }

    this.quoteApaSteperForms?.get("personalInfoForms")?.patchValue({
      phoneFormControl: this.customerResp?.customerdetails.phoneNumber,
      mailFormControl: this.customerResp?.customerdetails.emailId,
    });
  }

  handleTitleTrackBy: TrackByFunction<SelectValues> = (index, value) =>
    value.value;

  onChange(event: Event) {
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
    tempfile.name = file.name;
    tempfile.doctype =
      this.getFileType(
        tempfile?.name?.split(".")?.pop()?.toUpperCase() as string,
      ) || 0;

    this.idfile = tempfile;
    this.iddocfilename = tempfile.name;
    this.quoteApaSteperForms?.get("personalInfoForms")?.patchValue({
      uploaddoc: this.idfile,
    });
  }

  getFileType(type: string): DocType {
    const fileTypeMap: { [key: string]: DocType } = {
      CSV: DocType.XLS,
      XLS: DocType.XLS,
      XLSX: DocType.XLSX,
      PDF: DocType.PDF,
      JPG: DocType.JPG,
      PNG: DocType.PNG,
    };

    return fileTypeMap[type] || 0;
  }

  handleSubmitPersonalInfos() {
    this.apinamerq = JSON.parse(sessionStorage.getItem("apabuyreq") || "");
    this.apinamerq.buypolicyDocuments.files = [];
    this.apinamerq.buypolicyDocuments.files.push(this.idfile);

    this.quoteApaSteperForms?.get("personalInfoForms")?.patchValue({
      uploaddoc: this.idfile,
    });
  }
}
