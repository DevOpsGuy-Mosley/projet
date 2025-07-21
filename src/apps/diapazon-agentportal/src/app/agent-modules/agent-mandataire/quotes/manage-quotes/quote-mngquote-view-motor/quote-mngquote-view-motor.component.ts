import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";

import { Errors } from "&app/agent-modules/models/commonDS";

import {
  DevisMotorcycle,
  Motorcyclequotation,
  InputsMotorcycle,
  SaveMotorcycleQutationReq,
  ViewMotorcycleQuoteResp,
} from "&app/agent-modules/models/NonLifeQuoteDs";

import { ActivatedRoute } from "@angular/router";
import {
  CustomerReq,
  CustomerResp,
  ViewLifeQuotesReq,
} from "&app/agent-modules/models";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { Subject, take, takeUntil } from "rxjs";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { UserService } from "&app/@core/services/user-service";
import { UserModule } from "&app/@shares/models/user-modules";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { cubicCapacities } from "&app/@core/utils/cubic-capacities";
import { getTypeCustomer, getSegnority } from "&app/@core/utils/getSegnority";

@Component({
  selector: "app-quote-mngquote-view-motor",
  templateUrl: "./quote-mngquote-view-motor.component.html",
  styleUrls: ["./quote-mngquote-view-motor.component.scss"],
})
export class QuoteMngquoteViewMotorComponent implements OnInit {
  private unsubscribe: Subject<unknown> = new Subject<unknown>();

  totalAmount = 0;

  errors: Errors = {
    errorrCode: "",
    actualError: "",
    errorrTitle: "",
    errorrMessage: "",
  };

  devisMotorcycle: DevisMotorcycle = {
    bonus: "",
    cylinder: "",
    profession: "",
    redComm: "",
  };
  motorcylequotation: Motorcyclequotation = {
    garantie2roues: [],
    annexeQuotationMotorcycle: this.devisMotorcycle,
    formula: "",
    typeClient: "",
    premiumAnnualHT: 0,
    feesAccessory: 0,
    contributingAccessory: 0,
    taxes: 0,
    totalPremium: 0,
    amountFGA: 0,
    premiumTotalPayer: 0,
    cotationNumber: "",
    nombreMois: "",
    primeRC: 0,
    periodicity: 0,
  };

  inputsMotorcycle: InputsMotorcycle = {
    profession: "",
    cylinder: "",
    typeClient: "",
    periodicity: 0,
    seniority: "",
    effectiveDate: "",
    authorClaim: "",
  };
  SaveMotorcycleQutationReq: SaveMotorcycleQutationReq = {
    customerEmail: "",
    producttype: 0,
    formulatype: 0,
    plancode: 0,
    totalPayPremium: 0,
    inputsMotorcycle: this.inputsMotorcycle,
    motorcyclequotationObj: this.motorcylequotation,
  };
  viewMotorcycleQuoteResp: ViewMotorcycleQuoteResp = {
    saveMotorcycleQutationIbj: this.SaveMotorcycleQutationReq,
    apistatus: false,
    apiErrorDtls: this.errors,
  };

  FGviewMotoQuote: FormGroup;
  viewAutoQuoteResp: ViewMotorcycleQuoteResp;

  viewLifeQuotesReq: ViewLifeQuotesReq = {
    quoteid: "",
    customerid: "",
    customerEmail: "",
    agentcode: "",
  };

  quoteId: string;
  customerId: string;
  customerReq: CustomerReq = { customerId: 0 };
  agentDetails: UserModule;
  cylinder: string;
  seniority: string;
  typeClient: string;

  constructor(
    private quoteservice: QuoteServiceService,
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private basicLoaderService: BasicLoaderService,
    private customerservice: CustomerServiceService,
    private userService: UserService,
    public formateNumbeService: FormateNumbeService,
  ) {}

  ngOnInit() {
    this.handleFGviewMotoQuote();
    this.agentDetails = this.userService.getUserInfos();
    this.getQueryParams();
    this.getCustomerDetail();
  }

  getQueryParams() {
    this.route.params.subscribe((params) => {
      const { quoteId, customerId } = params;
      this.quoteId = quoteId;
      this.customerId = customerId;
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

            const lifeQuoteReq = {
              agentcode: this.agentDetails.codedp,
              customerEmail: customerdetails.emailId,
              customerid: this.customerId,
              quoteid: this.quoteId,
            };
            this.motorQuoteView(lifeQuoteReq);
          }
        },
      });
  }

  motorQuoteView(lifeQuoteReq: ViewLifeQuotesReq) {
    this.basicLoaderService.handleBundleLoading(true);
    this.quoteservice
      .MotorQuoteView(lifeQuoteReq)
      .pipe(take(3), takeUntil(this.unsubscribe))
      .subscribe({
        next: (data) => {
          this.basicLoaderService.handleBundleLoading(false);
          this.viewMotorcycleQuoteResp = data;
          const { inputsMotorcycle } =
            this.viewMotorcycleQuoteResp.saveMotorcycleQutationIbj;
          this.inputsMotorcycle = inputsMotorcycle;
          this.cylinder = cubicCapacities(inputsMotorcycle.cylinder);
          this.seniority = getSegnority(inputsMotorcycle.seniority);
          this.typeClient = getTypeCustomer(inputsMotorcycle.typeClient);
          if (this.viewMotorcycleQuoteResp?.saveMotorcycleQutationIbj) {
            this.totalAmount =
              this.viewMotorcycleQuoteResp.saveMotorcycleQutationIbj.totalPayPremium;
          }
          this.basicLoaderService.handleBundleLoading(false);
        },
        error: () => {
          this.basicLoaderService.handleBundleLoading(false);
        },
      });
  }

  handleFGviewMotoQuote() {
    this.FGviewMotoQuote = this.formBuilder.group({
      radSubscriptionmodl: new FormControl({ value: "", disabled: true }),
      radAssistanceType: new FormControl({ value: "", disabled: true }),
    });
  }
}
