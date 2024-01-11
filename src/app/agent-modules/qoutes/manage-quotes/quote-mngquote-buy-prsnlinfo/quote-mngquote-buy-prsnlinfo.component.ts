import { ProductCode } from "&app/agent-modules/models";
import {
  CustomerReq,
  CustomerResp,
  CustomerDS,
} from "&app/agent-modules/models/CustomerDS";
import { DocType } from "&app/agent-modules/models/InfoServiceDS";
import {
  IdentityDocuments,
  PersonalTitle,
  ViewLifeQuoteResp,
} from "&app/agent-modules/models/QuotesDS";
import {
  Payment,
  LifeSubscriptionRequest,
  Files,
  BuypolicyDocuments,
  GetPolicyContractnoLifeReq,
  Insured,
} from "&app/agent-modules/models/subscriptionDS";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  TrackByFunction,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { RepresentativeAgentDto } from "src/app/Model/authModelDS";

interface SelectValues {
  label: string;
  value: string;
}
@Component({
  selector: "app-quote-mngquote-buy-prsnlinfo",
  templateUrl: "./quote-mngquote-buy-prsnlinfo.component.html",
  styleUrls: ["./quote-mngquote-buy-prsnlinfo.component.scss"],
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
    codedp: "",
    nameagent: "",
    phone: "",
    email: "",
    typeAgent: "",
    active: false,
    nomPS: "",
    codeAgency: "",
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

  hideRequired = true;

  idfile: Files;
  iddocRectofilename = "Sélectionnez le fichier";
  iddocVersofilename = "Sélectionnez le fichier";
  productcode: string;
  productcodeToNumber: number;
  viewLifeQuoteResp: ViewLifeQuoteResp;

  @Input() quoteManagerSteperForms: FormGroup;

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

  personalTitle = [
    { label: "mstr", value: PersonalTitle.MISTER },
    { label: "miss", value: PersonalTitle.MISSES },
    { label: "ms", value: PersonalTitle.MISS },
  ];

  constructor(private quotebuyService: QuoteBuyServiceService) {}

  ngOnInit() {
    this.productcode = sessionStorage.getItem("prodtcode") || "";
    this.productcodeToNumber = Number(this.productcode);

    this.initializeForm();
  }

  initializeForm() {
    if (
      this.productcodeToNumber === ProductCode.AZ_ASSUR_SOLIDAS &&
      sessionStorage?.getItem("buysolidas") !== null
    ) {
      this.customerResp = JSON?.parse(
        sessionStorage?.getItem("buysolidas") || "",
      );
    } else if (
      this.productcodeToNumber === ProductCode.AZ_ASSUR_ETUDES &&
      sessionStorage?.getItem("buyetudes") !== null
    ) {
      this.customerResp = JSON?.parse(
        sessionStorage?.getItem("buyetudes") || "",
      );
    } else if (
      this.productcodeToNumber === ProductCode.AZ_ASSUR_RETRAITE &&
      sessionStorage?.getItem("buyretraite") !== null
    ) {
      this.customerResp = JSON?.parse(
        sessionStorage?.getItem("buyretraite") || "",
      );
    } else if (
      this.productcodeToNumber === ProductCode.AZ_ASSURE_PROTECT &&
      sessionStorage?.getItem("buyprotecta") !== null
    ) {
      this.customerResp = JSON?.parse(
        sessionStorage?.getItem("buyprotecta") || "",
      );
    }

    this.quoteManagerSteperForms.get("personalInfoForms")?.patchValue({
      title: this.customerResp?.customerdetails?.title ?? "",
      lastname: this.customerResp?.customerdetails?.lastName ?? "",
      firstname: this.customerResp?.customerdetails?.firstName ?? "",
    });
  }
  handleTitleTrackBy: TrackByFunction<SelectValues> = (index, value) =>
    value.value;

  onChange(event: Event, typeDoc: string) {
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
    if (typeDoc === "verso") {
      this.iddocVersofilename = tempfile.name;
      this.quoteManagerSteperForms.get("personalInfoForms")?.patchValue({
        iddocumentNameVerso: this.idfile,
      });
    } else if (typeDoc === "recto") {
      this.iddocRectofilename = tempfile.name;
      this.quoteManagerSteperForms.get("personalInfoForms")?.patchValue({
        iddocumentNameRecto: this.idfile,
      });
    }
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

  onSubmitPersonelInfo() {
    this.quoteManagerSteperForms
      .get("personalInfoForms")
      ?.get("titleFormControl")
      ?.markAsTouched();
    this.quoteManagerSteperForms
      .get("personalInfoForms")
      ?.get("titleFormControl")
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get("personalInfoForms")
      ?.get("lastnameFormControl")
      ?.markAsTouched();
    this.quoteManagerSteperForms
      .get("personalInfoForms")
      ?.get("lastnameFormControl")
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get("personalInfoForms")
      ?.get("firstnameFormControl")
      ?.markAsTouched();
    this.quoteManagerSteperForms
      .get("personalInfoForms")
      ?.get("firstnameFormControl")
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get("personalInfoForms")
      ?.get("genderFormControl")
      ?.markAsTouched();
    this.quoteManagerSteperForms
      .get("personalInfoForms")
      ?.get("genderFormControl")
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get("personalInfoForms")
      ?.get("iddocFormControl")
      ?.markAsTouched();
    this.quoteManagerSteperForms
      .get("personalInfoForms")
      ?.get("iddocFormControl")
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get("personalInfoForms")
      ?.get("docnoFormControl")
      ?.markAsTouched();
    this.quoteManagerSteperForms
      .get("personalInfoForms")
      ?.get("docnoFormControl")
      ?.updateValueAndValidity();

    this.insureddata.title = this.quoteManagerSteperForms
      ?.get("personalInfoForms")
      ?.get("titleFormControl")?.value;

    this.insureddata.lastname = this.quoteManagerSteperForms
      ?.get("personalInfoForms")
      ?.get("lastnameFormControl")?.value;

    this.insureddata.firstname = this.quoteManagerSteperForms
      ?.get("personalInfoForms")
      ?.get("firstnameFormControl")?.value;

    this.insureddata.gender = this.quoteManagerSteperForms
      ?.get("personalInfoForms")
      ?.get("genderFormControl")?.value;

    this.insureddata.identityDocumentNumber = this.quoteManagerSteperForms
      ?.get("personalInfoForms")
      ?.get("docnoFormControl")?.value;

    this.insureddata.birthdate = this.customerResp?.customerdetails?.dob;

    if (
      this.productcodeToNumber === ProductCode.AZ_ASSUR_SOLIDAS &&
      this.quotebuyService?.g_fnGetsolidasbuyreq() !== null
    ) {
      this.getPolicyContractnoLifeReq = JSON?.parse(
        this.quotebuyService?.g_fnGetsolidasbuyreq(),
      );

      this.getPolicyContractnoLifeReq.buypolicyDocuments.files = [];
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files.push(
        this.idfile,
      );

      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds.push(
        this.insureddata,
      );

      // sessionStorage.setItem("uploaddoc", JSON?.stringify(this.iddocfilename));

      this.quotebuyService.g_fnSetsolidasbuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq),
      );
    }

    if (
      this.productcodeToNumber === ProductCode.AZ_ASSUR_ETUDES &&
      this.quotebuyService.g_fnGetetudessbuyreq() !== null
    ) {
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files = [];
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files.push(
        this.idfile,
      );

      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds.push(
        this.insureddata,
      );

      // sessionStorage.setItem("uploaddoc", JSON?.stringify(this.iddocfilename));

      this.quotebuyService.g_fnSetetudessbuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq),
      );
    } else if (
      this.productcodeToNumber === ProductCode.AZ_ASSUR_RETRAITE &&
      this.quotebuyService.g_fnGetretraitebuyreq() !== null
    ) {
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files = [];
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files.push(
        this.idfile,
      );

      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds.push(
        this.insureddata,
      );

      // sessionStorage.setItem("uploaddoc", JSON?.stringify(this.iddocfilename));

      this.quotebuyService.g_fnSetretraitebuyreq(
        JSON?.stringify(this.getPolicyContractnoLifeReq),
      );
    } else if (
      this.productcodeToNumber === ProductCode.AZ_ASSURE_PROTECT &&
      this.quotebuyService?.g_fnGetprotectabuyreq() !== null
    ) {
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files = [];
      this.getPolicyContractnoLifeReq.buypolicyDocuments.files.push(
        this.idfile,
      );
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds.push(
        this.insureddata,
      );

      // sessionStorage.setItem("uploaddoc", JSON?.stringify(this.iddocfilename));
      if (JSON.stringify(this.getPolicyContractnoLifeReq)) {
        this.quotebuyService.g_fnSetprotectabuyreq(
          JSON.stringify(this.getPolicyContractnoLifeReq),
        );
      }
    }
  }
}
