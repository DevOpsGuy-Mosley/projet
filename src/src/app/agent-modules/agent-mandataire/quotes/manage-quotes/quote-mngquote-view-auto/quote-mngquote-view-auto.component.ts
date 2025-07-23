import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { UserService } from "&app/@core/services/user-service";
import { getSegnority, getTypeCustomer } from "&app/@core/utils/getSegnority";
import { UserModule } from "&app/@shares/models/user-modules";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import {
  ViewLifeQuotesReq,
  CustomerResp,
  CustomerReq,
  CustomerDS,
} from "&app/agent-modules/models";
import {
  InputsMotor,
  GarantiesSelected,
  AsstandEqSelected,
  ViewAutoQuoteResp,
  AssistanceMotor,
  NewGaranties,
  NewFormolaAutoMoto,
  FormulesMotor,
  // MotorFormulaType,
} from "&app/agent-modules/models/NonLifeQuoteDs";
import { Errors } from "&app/agent-modules/models/commonDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { Subject, take, takeUntil } from "rxjs";

@Component({
  selector: "app-quote-mngquote-view-auto",
  templateUrl: "./quote-mngquote-view-auto.component.html",
  styleUrls: ["./quote-mngquote-view-auto.component.scss"],
})
export class QuoteMngquoteViewAutoComponent implements OnInit {
  private unsubscribe: Subject<unknown> = new Subject<unknown>();

  autoCalculation = false;
  totalAmount = 0;

  slctedSubscrptionRadioBtn: string;
  slctedAssitanceRadioBtn: string;

  inptsMotor: InputsMotor = {
    profession: "",
    energie: "",
    motorPower: "",
    legalQuality: "",
    dmc: "",
    valeurNeuve: 0,
    valeurVenale: 0,
    numberSeats: 0,
    typeClient: "",
    seniority: "",
    periodicity: 0,
    effectiveDate: "",
    authorClaim: "",
  };
  garantiesSelected: GarantiesSelected = {
    publicliability: false,
    defenseandAppeals: false,
    fire: false,
    theft: false,
    brokenGlass: false,
    sDAccessoryFlight: false,
    anticipatedAppeal: false,
    aFPTwin: false,
    damageFromAccidents: false,
  };
  asstandEqSelected: AsstandEqSelected = {
    vehiclEquilant: false,
    replacemnetVehicle: false,
    conventionalValue: false,
    asstnceSelectedType: 0,
  };
  errors: Errors = {
    errorrCode: "",
    actualError: "",
    errorrTitle: "",
    errorrMessage: "",
  };

  viewAutoQuoteResp: ViewAutoQuoteResp;
  // = {
  //   // plancode: 0,
  //   // totalPayPremium: 0,
  //   // inputsMotor: this.inptsMotor,
  //   // selectedGaranties: this.garantiesSelected,
  //   // selectedAsstandEq: this.asstandEqSelected,
  //   // apistatus: false,
  //   // apiErrorDtls: this.errors,
  //   // formulatype: 0,

  //   formulaCode: "",
  //   assistanceCode: "",
  //   plancode: 0,
  //   totalPayPremium: 0,
  //   inputsMotor: this.inptsMotor,
  //   infoQuotationMotor: this.inptsMotor,
  //   selectedGaranties: this.garantiesSelected,
  //   selectedAsstandEq: this.asstandEqSelected,
  //   apistatus: true,
  //   apiErrorDtls: this.errors,
  //   formulatype: MotorFormulaType.AllRisk,
  //   formule: FormulesMotor,
  // };

  autoQuoteresp: string;
  publicliability: boolean;
  defenseandAppeals: boolean;
  fire: boolean;
  theft: boolean;
  brokenGlass: boolean;
  sDAccessoryFlight: boolean;
  anticipatedAppeal: boolean;
  aFPTwin: boolean;
  damageFromAccidents: boolean;
  conventionalValue: boolean;
  replacemnetVehicle: boolean;

  FGviewAutoQuote: FormGroup;

  viewLifeQuotesReq: ViewLifeQuotesReq = {
    quoteid: "",
    customerid: "",
    customerEmail: "",
    agentcode: "",
  };

  quoteId = "";
  customerId = "";
  customerReq: CustomerReq = { customerId: 0 };
  agentDetails: UserModule = {
    active: "",
    nameagent: "",
    nameid: "",
    typeAgent: "",
    codedp: "",
    reseauPaiement: null,
    numeroPaiement: null,
  };
  seniority: string;
  typeClient: string;
  customerResp: CustomerResp = {
    customerdetails: {
      customerID: 0,
      title: "string",
      firstName: "string;",
      lastName: "",
      emailId: "",
      phoneNumber: "",
      pushMessageIdentifier: "string;",
      adminComment: " string;",
      applanguage: "string;",
      dob: " string;",
      diapazonID: " string;",
      oSvrson: " string;",
    },
    apistatus: false,
    apiErrorDtls: {
      errorrCode: "",
      actualError: "",
      errorrTitle: "",
      errorrMessage: "",
    },
  };
  customerdetails: CustomerDS;
  autoQuoteDetails: InputsMotor;
  garantiesAuto: NewGaranties[];
  assistanceType: string;
  newFormolaAutoMoto: NewFormolaAutoMoto | FormulesMotor;

  constructor(
    private quoteservice: QuoteServiceService,
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private userService: UserService,
    private customerservice: CustomerServiceService,
    private basicLoaderService: BasicLoaderService,
    public formateNumbeService: FormateNumbeService,
  ) {
    this.handleFGviewAutoQuote();
  }

  ngOnInit() {
    this.agentDetails = this.userService.getUserInfos();
    this.getQueryParams();

    this.getCustomerDetail();
  }

  getQueryParams() {
    this.route.params.subscribe((params) => {
      const { quoteId, customerId } = params;
      this.quoteId = quoteId ?? "";
      this.customerId = customerId ?? "";
      this.customerReq.customerId = Number(this.customerId);
    });
  }

  getCustomerDetail() {
    this.customerservice
      .getCustomerDetails(this.customerReq)
      .pipe(take(3), takeUntil(this.unsubscribe))
      .subscribe({
        next: (data: CustomerResp) => {
          if (data.apistatus) {
            const { customerdetails } = data;
            this.customerResp = data;
            this.customerdetails = this.customerResp.customerdetails;
            this.viewLifeQuotesReq = {
              agentcode: this.agentDetails.codedp ?? "",
              customerEmail: customerdetails.emailId ?? "",
              customerid: this.customerId ?? "",
              quoteid: this.quoteId ?? "",
            };
            this.autoQuoteView();
          }
        },
      });
  }

  autoQuoteView() {
    this.basicLoaderService.handleBundleLoading(true);
    this.quoteservice
      .AutoQuoteView(this.viewLifeQuotesReq)
      .pipe(take(3), takeUntil(this.unsubscribe))
      .subscribe({
        next: (data) => {
          this.basicLoaderService.handleBundleLoading(false);
          this.viewAutoQuoteResp = data;

          console.log("viewAutoQuoteResp ===>>", this.viewAutoQuoteResp);

          if (this.viewAutoQuoteResp.apistatus) {
            this.inptsMotor = this.viewAutoQuoteResp.inputsMotor;
            this.newFormolaAutoMoto =
              this.viewAutoQuoteResp.formule ??
              this.viewAutoQuoteResp.newFormolaAutoMoto;
            this.garantiesAuto = this.newFormolaAutoMoto
              .garanties as NewGaranties[];

            this.autoQuoteDetails = this.viewAutoQuoteResp.infoQuotationMotor
              .cotationNumber
              ? this.viewAutoQuoteResp.infoQuotationMotor
              : this.viewAutoQuoteResp.inputsMotor;
            this.seniority = getSegnority(this.inptsMotor.seniority);
            this.typeClient = getTypeCustomer(this.inptsMotor.typeClient);
            if (this.viewAutoQuoteResp?.formulatype == 0) {
              this.FGviewAutoQuote.patchValue({
                radSubscriptionmodl: "All Risk",
              });
            } else if (this.viewAutoQuoteResp?.formulatype == 1) {
              this.FGviewAutoQuote.patchValue({
                radSubscriptionmodl: "Simple Third Party",
              });
            } else if (this.viewAutoQuoteResp?.formulatype == 2) {
              this.FGviewAutoQuote.patchValue({
                radSubscriptionmodl: "Third Party Full",
              });
            }
            this.totalAmount = this.viewAutoQuoteResp?.totalPayPremium;
            this.publicliability =
              this.viewAutoQuoteResp?.selectedGaranties?.publicliability;
            this.defenseandAppeals =
              this.viewAutoQuoteResp?.selectedGaranties?.defenseandAppeals;
            this.fire = this.viewAutoQuoteResp?.selectedGaranties?.fire;
            this.theft = this.viewAutoQuoteResp?.selectedGaranties?.theft;
            this.brokenGlass =
              this.viewAutoQuoteResp?.selectedGaranties?.brokenGlass;
            this.sDAccessoryFlight =
              this.viewAutoQuoteResp?.selectedGaranties?.sDAccessoryFlight;
            this.anticipatedAppeal =
              this.viewAutoQuoteResp?.selectedGaranties?.anticipatedAppeal;
            this.aFPTwin = this.viewAutoQuoteResp?.selectedGaranties?.aFPTwin;
            this.damageFromAccidents =
              this.viewAutoQuoteResp?.selectedGaranties?.damageFromAccidents;
            this.conventionalValue =
              this.viewAutoQuoteResp?.selectedAsstandEq?.conventionalValue;
            this.replacemnetVehicle =
              this.viewAutoQuoteResp?.selectedAsstandEq?.replacemnetVehicle;

            if (
              this.viewAutoQuoteResp?.selectedAsstandEq?.asstnceSelectedType ==
              0
            ) {
              this.FGviewAutoQuote.patchValue({
                radAssistanceType: "Rescue",
              });
            } else if (
              this.viewAutoQuoteResp?.selectedAsstandEq?.asstnceSelectedType ==
              1
            ) {
              this.FGviewAutoQuote.patchValue({
                radAssistanceType: "Oxygen",
              });
            } else if (
              this.viewAutoQuoteResp?.selectedAsstandEq?.asstnceSelectedType ==
              2
            ) {
              this.FGviewAutoQuote.patchValue({
                radAssistanceType: "Zen",
              });
            } else if (
              this.viewAutoQuoteResp?.selectedAsstandEq?.asstnceSelectedType ==
              3
            ) {
              this.FGviewAutoQuote.patchValue({
                radAssistanceType: "Relax",
              });
            }
            this.basicLoaderService.handleBundleLoading(false);
          }
        },
        error: () => {
          this.basicLoaderService.handleBundleLoading(false);
        },
      });
  }

  getAssistanceType(assistance: AssistanceMotor[]): string {
    let assistanceType = "N/A";
    assistance?.forEach((element) => {
      if (element.indexAA) {
        assistanceType = element.assistance;
      }
    });

    return assistanceType;
  }

  handleFGviewAutoQuote() {
    this.FGviewAutoQuote = this.formBuilder.group({
      radSubscriptionmodl: new FormControl({ value: "", disabled: true }),
      radAssistanceType: new FormControl({ value: "", disabled: true }),
    });
  }
}
