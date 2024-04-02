import { IDENTITY_DOCUMENTS } from "&app/@shares/constants";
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
  @Input() customerResp: CustomerResp;

  customerReq: CustomerReq = {
    customerId: 0,
  };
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

  identityDocuments: SelectValues[] = IDENTITY_DOCUMENTS;

  constructor(private datepipe: DatePipe) {}

  ngOnInit() {
    this.maxDate = new Date();
    this.maxDate.setFullYear(this.maxDate.getFullYear() - 18);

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
