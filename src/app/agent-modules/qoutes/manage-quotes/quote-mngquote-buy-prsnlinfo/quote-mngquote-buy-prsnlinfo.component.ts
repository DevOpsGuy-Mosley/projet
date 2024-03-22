import { IDENTITY_DOCUMENTS } from "&app/@shares/constants";
import { ProductCode } from "&app/agent-modules/models";
import {
  CustomerReq,
  CustomerResp,
  CustomerDS,
} from "&app/agent-modules/models/CustomerDS";
import { DocType } from "&app/agent-modules/models/InfoServiceDS";
import {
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
  AfterViewInit,
  Component,
  Input,
  OnInit,
  TrackByFunction,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import {
  RepresentativeAgentDto,
  SelectValues,
} from "src/app/Model/authModelDS";

@Component({
  selector: "app-quote-mngquote-buy-prsnlinfo",
  templateUrl: "./quote-mngquote-buy-prsnlinfo.component.html",
  styleUrls: ["./quote-mngquote-buy-prsnlinfo.component.scss"],
})
export class QuoteMngquoteBuyPrsnlinfoComponent
  implements OnInit, AfterViewInit
{
  @Input() quoteManagerSteperForms: FormGroup;
  @Input() customerdetails: CustomerDS;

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

  identityDocuments = IDENTITY_DOCUMENTS;
  personalTitle = [
    { label: "mstr", value: PersonalTitle.MISTER },
    { label: "miss", value: PersonalTitle.MISSES },
    { label: "ms", value: PersonalTitle.MISS },
  ];

  constructor(private quotebuyService: QuoteBuyServiceService) {}

  ngOnInit() {
    this.productcode = sessionStorage.getItem("prodtcode") || "";
    this.productcodeToNumber = Number(this.productcode);
  }

  ngAfterViewInit(): void {
    this.initializeForm();
  }

  initializeForm() {
    this.quoteManagerSteperForms?.get("personalInfoForms")?.patchValue({
      title: this.customerdetails?.title ?? "",
      lastname: this.customerdetails?.lastName ?? "",
      firstname: this.customerdetails?.firstName ?? "",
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
      this.quoteManagerSteperForms?.get("personalInfoForms")?.patchValue({
        iddocumentNameVerso: this.idfile,
      });
    } else if (typeDoc === "recto") {
      this.iddocRectofilename = tempfile.name;
      this.quoteManagerSteperForms?.get("personalInfoForms")?.patchValue({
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
    const { personalInfoForms } = this.quoteManagerSteperForms.value;
    this.insureddata.title = personalInfoForms.titleFormControl;

    this.insureddata.lastname = personalInfoForms.lastnameFormControl;

    this.insureddata.firstname = personalInfoForms.firstnameFormControl;

    this.insureddata.gender = personalInfoForms.genderFormControl;

    this.insureddata.identityDocumentNumber =
      personalInfoForms.docnoFormControl;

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

      if (JSON.stringify(this.getPolicyContractnoLifeReq)) {
        this.quotebuyService.g_fnSetprotectabuyreq(
          JSON.stringify(this.getPolicyContractnoLifeReq),
        );
      }
    }
  }
}
