import { Component, OnDestroy, OnInit } from "@angular/core";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/quotes/manage-quotes/quote-mngquote/quote-mngquote.component.ts
import { MatDialog } from "@angular/material/dialog";
=======
import { FormBuilder, FormControl } from "@angular/forms";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/qoutes/manage-quotes/quote-mngquote/quote-mngquote.component.ts
import { ActivatedRoute, Params, Router } from "@angular/router";
import { MessageService } from "primeng/api";
import { Subject, Subscription, take, takeUntil } from "rxjs";

import { QuoteGetquoteProtectaConcludepopupComponent } from "../../get-quotes/quote-getquote-protecta-concludepopup/quote-getquote-protecta-concludepopup.component";
import { DlgCommonPaymentFailerstatusComponent } from "&app/agent-modules/agent-mandataire/payments/dlg-common-payment-failerstatus/dlg-common-payment-failerstatus.component";
import { DlgCommonPaymentStatusComponent } from "&app/agent-modules/agent-mandataire/payments/dlg-common-payment-status/dlg-common-payment-status.component";
import {
  CustomerReq,
  CustomerResp,
  CustomerDS,
} from "&app/agent-modules/models/CustomerDS";
import {
  ApaQuoteCalcResp,
  ViewAutoQuoteResp,
  ViewMotorcycleQuoteResp,
} from "&app/agent-modules/models/NonLifeQuoteDs";
import {
  AZProductSubConcludeReq,
  AZProductSubConcludeResp,
} from "&app/agent-modules/models/ProtectaConcludeDS";
import { Errors } from "&app/agent-modules/models/commonDS";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import {
  QuoteDetailsResp,
  QuoteDetails,
  ViewLifeQuotesReq,
  ViewLifeQuoteResp,
  ViewprotectaQuoteResp,
  ViewapaQuoteResp,
  AgentQuotes,
  QuoteStatus,
} from "&app/agent-modules/models/QuotesDS";
import {
  BuypolicyDocuments,
  Payment,
  LifeSubscriptionDTO,
  ConcludSubsLife,
  GetPurchasePolicyDetailsReq,
  GetPurchasePolicyDetailsResp,
} from "&app/agent-modules/models/subscriptionDS";
import { UserModule } from "&app/@shares";
import { QuoteBuyData } from "&app/agent-modules/models/QueryDS";
import { ProductCode, ProductName } from "&app/agent-modules/models";
import { PATH_QUOTES } from "&app/@core/utils";
import { AMOUN_TO_CLOSE_SUBSCRIPTION } from "&app/@shares/constants";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { agentQouteStatus } from "&app/@core/utils/agent-quote-status";
import {
  QOUTES_HEADING_CARDS_DATA,
  QUOTES_TABLE_CLICKABLE_FIELDS,
  QUOTES_TABLE_COLUNMS,
  QUOTES_TABLE_FILTER_FIELDS,
  QUOTES_TABLE_SORT_FIELD,
} from "&app/@shares/constants/qoutes";

@Component({
  selector: "app-quote-mngquote",
  templateUrl: "./quote-mngquote.component.html",
  styleUrls: ["./quote-mngquote.component.scss"],
  providers: [MessageService],
})
export class QuoteMngquoteComponent implements OnInit, OnDestroy {
  customerReq: CustomerReq = {
    customerId: 0,
  };

  customerResp: CustomerResp;
  customerDS: CustomerDS;
  quoteDetailsResp: QuoteDetailsResp;
  quoteDetails: QuoteDetails[] = [];
  quoteDetailsList: QuoteDetails[] = [];
  quotenewDetailsList: QuoteDetails[] = [];

  viewLifeQuotesReq: ViewLifeQuotesReq = {
    quoteid: "",
    customerid: "",
    customerEmail: "",
    agentcode: "",
  };
  viewLifeQuoteResp: ViewLifeQuoteResp;
  viewprotectaQuoteResp: ViewprotectaQuoteResp;
  viewapaQuoteResp: ViewapaQuoteResp;

  agentDtls: UserModule;
  apaQuoteCalcResp: ApaQuoteCalcResp;
  viewAutoQuoteResp: ViewAutoQuoteResp;
  viewMotorcycleQuoteResp: ViewMotorcycleQuoteResp;

  totalcount = 0;
  convertedcount = 0;
  activecount = 0;
  expiringcount = 0;
  expiredcount = 0;

  datavisibilty = false;
  buypolicyDocuments: BuypolicyDocuments = {
    files: [],
    sign: "",
  };

  payment: Payment = {
    paymentID: "",
    amount: 0,
    date: "",
    status: "",
    channelCode: "",
  };

  lifeSubscriptionRequest: LifeSubscriptionDTO = {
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

  concludSubsLife: ConcludSubsLife = {
    cutomerEmailId: "",
    quoteID: "",
    docTypeName: "",
    totalAmount: 0,
    productCode: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    lifeSubscriptionRequestObj: this.lifeSubscriptionRequest,
  };

  errors: Errors = {
    errorrCode: "",
    actualError: "",
    errorrTitle: "",
    errorrMessage: "",
  };

  PurchasePolicyDetailsReq: GetPurchasePolicyDetailsReq = {
    orderid: "",
  };
  PurchasePolicyDetailsResp: GetPurchasePolicyDetailsResp = {
    paymentStatus: false,
    contractNo: "",
    apiStatus: false,
    apiErrorDtls: this.errors,
  };
  aZProductSubConcludeReq: AZProductSubConcludeReq = {
    customerEmail: "",
    quoteID: "",
  };
  aZProductSubConcludeResp: AZProductSubConcludeResp;

  id: string;
  page: number;
  sub: Subscription;
  oderID: string;

  quoteid = "";
  protectavalidation: number;
  loading = false;
  isChecked = true;
  pendingCount = 0;
  paidCount = 0;
  searchinput = "";
  quoteStatus = QuoteStatus;

  private unsubscribe: Subject<unknown> = new Subject<unknown>();

  cardsData = QOUTES_HEADING_CARDS_DATA;
  colunms = QUOTES_TABLE_COLUNMS;
  filterFields = QUOTES_TABLE_FILTER_FIELDS;
  clickableFields = QUOTES_TABLE_CLICKABLE_FIELDS;
  sortField = QUOTES_TABLE_SORT_FIELD;

  constructor(
    private dialog: MatDialog,
    private quoteservice: QuoteServiceService,
    private router: Router,
    private messageService: MessageService,
    private quoteBuyService: QuoteBuyServiceService,
    private route: ActivatedRoute,
    private basicLoaderService: BasicLoaderService,
  ) {}

  ngOnInit() {
    this.getQoutesList();
    this.getPurchasePolicyDetails();
  }

  getAgentQuotesByStore() {
    this.quoteservice
      .getAgentQuotesByStore()
      .pipe(takeUntil(this.unsubscribe))
      .subscribe((data) => {
        this.quoteDetailsResp = data;
        this.quoteDetails = data.quoteDetails;
        this.quotenewDetailsList = this.quoteDetails;

        this.totalcount = data.totalquoteCount;
        this.expiredcount = data.expiredquoteCount;
        this.handleCountByStatus();
        this.quoteservice.setQuoteDetails(data);
      });
  }

  getQoutesList() {
    this.loading = true;
    this.basicLoaderService.handleBundleLoading(true);
    this.quoteservice
      .getAgentQuotes()
      .pipe(takeUntil(this.unsubscribe), take(2))
      .subscribe({
        next: (data: AgentQuotes) => {
          this.quoteDetailsResp = data;
          this.quoteDetails = data.quoteDetails;
          this.quotenewDetailsList = this.quoteDetails;
          this.totalcount = data.totalquoteCount;

          this.handleCountByStatus();

          this.quoteservice.setQuoteDetails(data);
          this.loading = false;
          this.basicLoaderService.handleBundleLoading(false);
        },
        error: () => {
          this.loading = false;
          this.basicLoaderService.handleBundleLoading(false);
        },
      });
  }

  getPurchasePolicyDetails() {
    this.sub = this.route.queryParams.subscribe((params: Params) => {
      this.oderID = params["oderid"] || "";
    });

    if (this.oderID !== "") {
      this.PurchasePolicyDetailsReq.orderid = this.oderID;

      this.quoteBuyService
        .GetPurchasePolicyDetails(this.PurchasePolicyDetailsReq)
        .subscribe({
          next: (data: GetPurchasePolicyDetailsResp) => {
            this.PurchasePolicyDetailsResp = data;
            if (this.PurchasePolicyDetailsResp.apiStatus) {
              this.quoteBuyService.setPurchasePolicyDetailsResp(
                this.PurchasePolicyDetailsResp,
              );
              this.dialog.open(DlgCommonPaymentStatusComponent, {
                height: "60%",
                width: "60%",
              });
            }
          },
          error: () => {
            this.dialog.open(DlgCommonPaymentFailerstatusComponent, {
              height: "60%",
              width: "60%",
            });
          },
        });
    }
  }

  handleCountByStatus() {
    const activecount = this.quoteDetails.filter((quoteDetail) => {
      return quoteDetail.status !== "3";
    });
    const expiredcountData = this.quoteDetails.filter((quoteDetail) => {
      return quoteDetail.status === "3";
    });

    const pendingCount = this.quoteDetails.filter((quoteDetail) => {
      return quoteDetail.status === "0";
    });
    const convertedcount = this.quoteDetails.filter((quoteDetail) => {
      return quoteDetail.status === "1";
    });

    const paidCount = this.quoteDetails.filter((quoteDetail) => {
      return quoteDetail.status === "2";
    });

    this.paidCount = paidCount.length;
    this.convertedcount = convertedcount.length;
    this.activecount = activecount.length;
    this.pendingCount = pendingCount.length;
    this.expiredcount = expiredcountData.length;

    this.handleCardsData();
  }

  handleCardsData() {
    this.cardsData.map((value) => {
      if (value.type === QuoteStatus.ALL) {
        return (value.value = this.totalcount);
      } else if (value.type === QuoteStatus.ACTIVE) {
        return (value.value = this.activecount);
      } else if (value.type === QuoteStatus.PENDING) {
        return (value.value = this.pendingCount);
      } else if (value.type === QuoteStatus.BUY_WITHOUT_CONTRAT) {
        return (value.value = this.convertedcount);
      } else if (value.type === QuoteStatus.BUY_WITH_CONTRAT) {
        return (value.value = this.paidCount);
      } else if (value.type === QuoteStatus.EXPIRED) {
        return (value.value = this.expiredcount);
      }
    });
  }

  handleSimulationStatusSelected(policyStatus: any) {
    if (this.quoteDetails.length !== 0) {
      if (policyStatus === "ALL") {
        this.quotenewDetailsList = this.quoteDetails;
      } else if (policyStatus === "ACTIVE") {
        this.quotenewDetailsList = this.quoteDetails.filter((quoteDetail) => {
          return quoteDetail.status !== "3";
        });
      } else {
        this.quotenewDetailsList = this.quoteDetails.filter((quoteDetail) => {
          return quoteDetail.status === policyStatus;
        });
      }
    }
  }

  getStatusClass(status: string) {
    const { statusClassValue } = agentQouteStatus(status);
    return statusClassValue;
  }

  onBuy(quoteBuyData: QuoteBuyData) {
    const conditionData = {
      productName: quoteBuyData.productName,
      guaranteedCapital: Number(quoteBuyData.guaranteedCapital),
    };

    if (this.handleBuyClickCondition(conditionData)) {
      this.onConclude(quoteBuyData.quoteID);
    } else {
      this.onSubscribe(quoteBuyData);
    }
  }

  handleBuyClickCondition(quoteDetailsList: {
    productName: string;
    guaranteedCapital: number;
  }): boolean {
    const { productName, guaranteedCapital } = quoteDetailsList;
    const guaranteedCapitalToNumber = Number(guaranteedCapital);
    return (
      productName.toUpperCase() ===
        ProductName.AZ_ASSURE_PROTECT.toUpperCase() &&
      guaranteedCapitalToNumber > AMOUN_TO_CLOSE_SUBSCRIPTION
    );
  }

  handleFieldClick(quoteDetailsSelected: {
    item: QuoteDetails;
    field: string;
  }) {
    if (quoteDetailsSelected.item.status !== "2") {
      if (quoteDetailsSelected.field === "viewcnslt") {
        this.viewrouterto(quoteDetailsSelected.item);
      } else if (quoteDetailsSelected.field === "buy") {
        this.onBuy(quoteDetailsSelected.item);
      }
    }
  }

  onClickInputSerach() {
    this.isChecked = false;
  }

  fnInputSerach(isChecked: boolean) {
    if (isChecked) {
      this.datavisibilty = true;
      if (!this.quoteDetailsList.length) {
        this.getAgentQuotesByStore();
      } else {
        this.quotenewDetailsList = this.quoteDetailsList;
      }
    } else if (!isChecked) {
      this.datavisibilty = false;
    }
  }

  fnCheckShowall(checked: boolean) {
    this.isChecked = checked;
    if (checked) {
      this.getAgentQuotesByStore();
    } else {
      this.quotenewDetailsList = [];
    }
    this.datavisibilty = checked;
  }

  showTopCenter(severity = "success", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
      life: 1000,
    });
  }

  onSubscribe(quoteBuyData: QuoteBuyData): void {
    const {
      customerName,
      emailID,
      customerID,
      quoteID,
      productName,
      productCode,
      guaranteedCapital,
    } = quoteBuyData;

    this.setSessionStorage(
      customerName,
      emailID,
      customerID,
      quoteID,
      productCode,
      productName,
      guaranteedCapital,
    );

    this.setCustomerData(customerID, emailID, quoteID);

    this.navigateToQuotePath(
      productCode,
      quoteID.toString(),
      customerID.toString(),
    );
  }

  setSessionStorage(
    customerName: string,
    emailID: string,
    customerID: number,
    quoteID: number,
    productCode: number,
    productName: string,
    guaranteedCapital: string,
  ) {
    sessionStorage.setItem("custmrname", customerName);
    sessionStorage.setItem("mail", emailID);
    sessionStorage.setItem("custmrid", customerID?.toString());
    sessionStorage.setItem("quotid", quoteID?.toString());
    sessionStorage.setItem("prodtcode", productCode?.toString());
    sessionStorage.setItem("pdtname", productName.toUpperCase());
    sessionStorage.setItem("guarancaptl", guaranteedCapital);
  }

  setCustomerData(customerID: number, emailID: string, quoteID: number): void {
    this.customerReq.customerId = customerID;
    this.viewLifeQuotesReq.customerEmail = emailID ?? "";
    this.viewLifeQuotesReq.customerid = customerID?.toString();
    this.viewLifeQuotesReq.quoteid = quoteID?.toString();
  }

  navigateToQuotePath(
    productCode: number,
    quoteID: string,
    customerID: string,
  ): void {
    switch (productCode) {
      case ProductCode.AZ_ASSURE_PROTECT:
        this.navigateTo(PATH_QUOTES.buyQuoteProtecta(quoteID), {
          customerID,
          productCode,
        });
        break;

      case ProductCode.AZ_ASSUR_SOLIDAS:
        this.navigateTo(PATH_QUOTES.buyQuotesSolidas(quoteID), {
          customerID,
          productCode,
        });
        break;

      case ProductCode.AZ_ASSUR_ETUDES:
        this.navigateTo(PATH_QUOTES.buyQuotesEtudes(quoteID), {
          customerID,
          productCode,
        });
        break;

      case ProductCode.AZ_ASSUR_APA:
        this.navigateTo(PATH_QUOTES.buyQuoteApa(quoteID), {
          customerID,
          productCode,
        });
        break;

      case ProductCode.AZ_ASSUR_RETRAITE:
        this.navigateTo(PATH_QUOTES.buyQuotesRetraite(quoteID), {
          customerID,
          productCode,
        });
        break;

      case ProductCode.AZ_ASSUR_AUTO:
        this.navigateTo(PATH_QUOTES.buyQuoteAuto(quoteID), {
          customerID,
          productCode,
        });
        break;

      case ProductCode.AZ_ASSUR_MOTOR:
        // Handle AZ_ASSUR_MOTOR case if needed
        this.navigateTo(PATH_QUOTES.buyQuoteAuto(quoteID), {
          customerID,
          productCode,
        });
        break;

      default:
        // Handle other product codes or provide a default action.
        break;
    }
  }

  navigateTo(
    route: string,
    data: { customerID: string; productCode: number },
  ): void {
    this.router.navigate([route], {
      queryParams: {
        customerId: data.customerID?.toString(),
        productCode: data.productCode.toString(),
      },
    });
  }

  viewrouterto(quoteDetailsList: QuoteDetails) {
    const { quoteID, customerID, productCode } = quoteDetailsList;

    this.viewLifeQuotesReq.customerEmail = "";
    this.viewLifeQuotesReq.customerid = customerID?.toString();
    this.viewLifeQuotesReq.quoteid = quoteID?.toString();

    const productCodeToFunction: { [key: number]: () => void } = {
      [ProductCode.AZ_ASSUR_ETUDES]: () => this.lifeQuotesView(productCode),
      [ProductCode.AZ_ASSUR_SOLIDAS]: () => this.lifeQuotesView(productCode),
      [ProductCode.AZ_ASSUR_RETRAITE]: () => this.lifeQuotesView(productCode),
      [ProductCode.AZ_ASSURE_PROTECT]: () => this.viewProtectaQuotes(),
      [ProductCode.AZ_ASSUR_APA]: () => this.aPAQuoteView(),
      [ProductCode.AZ_ASSUR_AUTO]: () =>
        this.navigateToProductViewByParams(quoteDetailsList),
      [ProductCode.AZ_ASSUR_MOTOR]: () =>
        this.navigateToProductViewByParams(quoteDetailsList),
    };

    const productFunction = productCodeToFunction[productCode];
    if (productFunction) {
      productFunction();
    }
  }

  lifeQuotesView(productCode: number) {
    this.quoteservice
      .LifeQuotesView(this.viewLifeQuotesReq)
      .subscribe(async (data) => {
        this.handleLifeQuoteResponse(data, productCode);
      });
  }

  handleLifeQuoteResponse(data: any, productCode: number) {
    this.viewLifeQuoteResp = data;
    if (this.viewLifeQuoteResp.apistatus) {
      this.quoteservice.setLifeQuoteDetails(this.viewLifeQuoteResp);
      localStorage.setItem(
        "QUOTE_DETAILS",
        JSON.stringify(this.viewLifeQuoteResp),
      );
      this.navigateToProductView(productCode);
    }
  }

  navigateToProductView(productCode: number) {
    const productCodeToPath: { [key: number]: string } = {
      [ProductCode.AZ_ASSUR_RETRAITE]: PATH_QUOTES.manageQuotesViewRetraite,
      [ProductCode.AZ_ASSUR_SOLIDAS]: PATH_QUOTES.manageQuotesViewSolidas,
      [ProductCode.AZ_ASSUR_ETUDES]: PATH_QUOTES.manageQuotesViewEtudes,
    };

    const path = productCodeToPath[productCode];
    if (path) {
      this.router.navigate([path]);
    }
  }

  navigateToProductViewByParams({
    quoteID,
    customerID,
    productCode,
  }: {
    quoteID: number;
    customerID: number;
    productCode: number;
  }) {
    const productCodeToPath: { [key: number]: string } = {
      [ProductCode.AZ_ASSUR_RETRAITE]: PATH_QUOTES.manageQuotesViewRetraite,
      [ProductCode.AZ_ASSUR_SOLIDAS]: PATH_QUOTES.manageQuotesViewSolidas,
      [ProductCode.AZ_ASSUR_ETUDES]: PATH_QUOTES.manageQuotesViewEtudes,
      [ProductCode.AZ_ASSUR_AUTO]: PATH_QUOTES.manageQuotesViewAuto(
        quoteID.toString(),
      ),
      [ProductCode.AZ_ASSUR_MOTOR]: PATH_QUOTES.manageQuotesViewMotor(
        quoteID.toString(),
      ),
    };

    const path = productCodeToPath[productCode];
    if (path) {
      this.router.navigate([path, { customerId: customerID }]);
    }
  }

  viewProtectaQuotes() {
    this.quoteservice
      .viewProtectaQuotes(this.viewLifeQuotesReq)
      .subscribe(async (data) => {
        this.viewprotectaQuoteResp = data;
        if (this.viewprotectaQuoteResp.apistatus) {
          this.quoteservice.setProtectaQuoteDetails(this.viewprotectaQuoteResp);
          this.router.navigate([PATH_QUOTES.manageQuotesViewProtecta]);
        }
      });
  }

  aPAQuoteView() {
    this.quoteservice.APAQuoteView(this.viewLifeQuotesReq).subscribe((data) => {
      this.viewapaQuoteResp = data;
      if (this.viewapaQuoteResp.apistatus) {
        this.quoteservice.setApaQuoteDetails(this.viewapaQuoteResp);
        this.router.navigate([PATH_QUOTES.manageQuotesViewApa]);
      }
    });
  }

  autoQuoteView() {
    this.quoteservice
      .AutoQuoteView(this.viewLifeQuotesReq)
      .subscribe(async (data) => {
        this.viewAutoQuoteResp = data;
        if (this.viewAutoQuoteResp.apistatus) {
          this.quoteservice.setAutoQuoteDetails(this.viewAutoQuoteResp);
          this.router.navigate([PATH_QUOTES.manageQuotesViewAuto]);
        }
      });
  }

  onConclude(quoteid: number) {
    this.aZProductSubConcludeReq.quoteID = quoteid?.toString();
    this.aZProductSubConcludeReq.customerEmail = "";
    this.quoteservice
      .ConcludeProtectaSubscription(this.aZProductSubConcludeReq)
      .subscribe(async (data) => {
        this.aZProductSubConcludeResp = data;
        if (this.aZProductSubConcludeResp.apiStatus) {
          this.dialog.open(QuoteGetquoteProtectaConcludepopupComponent);
        }
      });
  }

  ngOnDestroy() {
    this.unsubscribe.next(null);
    this.unsubscribe.complete();
  }
}
