import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { ActivatedRoute, Params, Router } from "@angular/router";
import { MessageService } from "primeng/api";
import { Table } from "primeng/table";
import { Subscription } from "rxjs";
import { RepresentativeAgentDto } from "src/app/Model/authModelDS";

import { QuoteGetquoteProtectaConcludepopupComponent } from "../getquote/quote-getquote-protecta-concludepopup/quote-getquote-protecta-concludepopup.component";
import { DlgCommonPaymentFailerstatusComponent } from "&app/agent-modules/dlg-common-payment-failerstatus/dlg-common-payment-failerstatus.component";
import { DlgCommonPaymentStatusComponent } from "&app/agent-modules/dlg-common-payment-status/dlg-common-payment-status.component";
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
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { NonlifequotecalcapaServiceService } from "&app/agent-modules/services/nonlifequotecalcapa-service.service";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { QuoteProtectaConcludeServiceService } from "&app/agent-modules/services/quote-protecta-conclude-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import {
  QuoteDetailsReq,
  QuoteDetailsResp,
  QuoteDetails,
  ViewLifeQuotesReq,
  ViewLifeQuoteResp,
  ViewprotectaQuoteResp,
  ViewapaQuoteResp,
} from "&app/agent-modules/models/QuotesDS";
import {
  BuypolicyDocuments,
  Payment,
  LifeSubscriptionRequest,
  ConcludSubsLife,
  GetPurchasePolicyDetailsReq,
  GetPurchasePolicyDetailsResp,
} from "&app/agent-modules/models/subscriptionDS";
import { JwtService } from "&app/@core/services/jwt-service";
import { UserModels } from "&app/@shares";

@Component({
  selector: "app-quote-mngquote",
  templateUrl: "./quote-mngquote.component.html",
  styleUrls: ["./quote-mngquote.component.scss"],
  providers: [MessageService],
})
export class QuoteMngquoteComponent implements OnInit {
  customerReq: CustomerReq = {
    customerId: 0,
  };
  customerResp: CustomerResp;
  customerDS: CustomerDS;

  quoteDetailsReq: QuoteDetailsReq = {
    agentCode: "",
  };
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

  agentDtls: UserModels;
  apaQuoteCalcResp: ApaQuoteCalcResp;
  viewAutoQuoteResp: ViewAutoQuoteResp;
  viewMotorcycleQuoteResp: ViewMotorcycleQuoteResp;

  totalcount: number = 0;
  convertedcount: number = 0;
  activecount: number = 0;
  expiringcount: number = 0;
  expiredcount: number = 0;
  myFormCustomerSrch = this.formBuilder.group({
    searchFormControl: new FormControl(""),
  });
  datavisibilty: boolean = false;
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
  searchinput: string = "";
  quoteid: string = "";
  protectavalidation: number;

  constructor(
    private dialog: MatDialog,
    private quoteservice: QuoteServiceService,
    private formBuilder: FormBuilder,
    private router: Router,
    private messageService: MessageService,
    private customerservice: CustomerServiceService,
    private nonlifeapaservice: NonlifequotecalcapaServiceService,
    private quoteBuyService: QuoteBuyServiceService,
    private protectaService: QuoteProtectaConcludeServiceService,
    private route: ActivatedRoute,
    private jwtService: JwtService
  ) {}

  ngOnInit(): void {
    this.getUserInfos();
    this.quoteDetailsReq.agentCode = this.agentDtls.codedp;

    let quoteDetailsLists: QuoteDetails[] = [];

    this.quoteservice
      .QuoteList(this.quoteDetailsReq)
      .subscribe(async (data) => {
        this.quoteDetailsResp = data;
        console.log(this.quoteDetailsResp.expiringquoteCount);
        quoteDetailsLists = this.quoteDetailsResp.quoteDetails;

        this.activecount = this.quoteDetailsResp.activequoteCount;
        this.totalcount = this.quoteDetailsResp.totalquoteCount;
        this.expiredcount = this.quoteDetailsResp.expiredquoteCount;
        this.expiringcount = this.quoteDetailsResp.expiringquoteCount;
        this.convertedcount = this.quoteDetailsResp.convertedquoteCount;

        this.quoteservice.setQuoteDetails(this.quoteDetailsResp);
      });

    this.sub = this.route.queryParams.subscribe((params: Params) => {
      this.oderID = params["oderid"] || "";
    });
  }

  getUserInfos() {
    this.jwtService.getUserInfos().subscribe((userInfo) => {
      this.agentDtls = userInfo;
    });
  }

  async ngAfterViewInit(): Promise<void> {
    if (this.oderID != "") {
      this.PurchasePolicyDetailsReq.orderid = this.oderID;
      (
        await this.quoteBuyService.GetPurchasePolicyDetails(
          this.PurchasePolicyDetailsReq
        )
      ).subscribe({
        next: (data: GetPurchasePolicyDetailsResp) => {
          this.PurchasePolicyDetailsResp = data;
          if (this.PurchasePolicyDetailsResp.apiStatus) {
            this.quoteBuyService.setPurchasePolicyDetailsResp(
              this.PurchasePolicyDetailsResp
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

  fnInputSerach(value: any, chkshowall: boolean, dt1: Table) {
    this.searchinput = value;
    if (value.length > 0) {
      this.datavisibilty = true;
      if (this.quoteDetailsList.length == 0) {
        this.quoteDetailsReq.agentCode = this.agentDtls.codedp;

        this.quoteservice
          .QuoteList(this.quoteDetailsReq)
          .subscribe(async (data) => {
            this.quoteDetailsResp = data;

            if (this.quoteDetailsResp.apiStatus) {
              this.quoteDetailsList = this.quoteDetailsResp.quoteDetails;
              this.quotenewDetailsList = this.quoteDetailsList;
              this.activecount = this.quoteDetailsList.length;
            }
          });
      } else {
        this.quotenewDetailsList = this.quoteDetailsList;
      }
    } else if (value.length == 0) {
      this.datavisibilty = false;
    }
  }

  fnTableRecord(event: any, dt1: Table) {
    if (this.searchinput.length > 0) {
      let succssmesage = event.filteredValue.length + " Records Found ";
      this.showTopCenter("success", "Success", succssmesage); // count of displayed rows
    }
  }

  showTopCenter(severity: string = "info", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: "success",
      summary: summary,
      detail: detail,
      life: 1000,
    });
  }

  visibility: boolean;
  fnCheckShowall(d: boolean, table: Table) {
    if (d) {
      table.reset();
      this.visibility = d;
      // table._sortField = 'quoteNumber';
      // table._sortOrder = -1;
      this.quoteDetailsList = this.quoteDetailsResp.quoteDetails;
      this.quotenewDetailsList = this.quoteDetailsList;
      console.log(this.quotenewDetailsList);

      let succssmesage = this.quotenewDetailsList.length + " Records Found ";
      this.showTopCenter("success", "Success", succssmesage);
    } else {
      this.visibility = d;
      this.quotenewDetailsList = [];
      console.log(this.quotenewDetailsList);
    }
    this.datavisibilty = d;
  }

  async onBuyClick(
    customerName: any,
    productName: string,
    quoteID: any,
    customerID: any,
    emailID: string,
    pdtcode: number,
    gurantdcaptl: string
  ) {

    sessionStorage.setItem("custmrname", customerName);
    sessionStorage.setItem("mail", emailID);
    sessionStorage.setItem("custmrid", customerID);
    sessionStorage.setItem("quotid", quoteID);
    sessionStorage.setItem("prodtcode", pdtcode.toString());
    this.customerReq.customerId = customerID;
    sessionStorage.setItem("pdtname", productName);
    sessionStorage.setItem("guarancaptl", gurantdcaptl);

    if (pdtcode == 11) {
      this.viewLifeQuotesReq.customerEmail = "";
      this.viewLifeQuotesReq.customerid = customerID.toString();
      this.viewLifeQuotesReq.quoteid = quoteID.toString();
      this.quoteservice.setQuoteId(this.viewLifeQuotesReq.quoteid);

      console.log(JSON.stringify(this.customerReq));

      (await this.customerservice.CustomerDetails(this.customerReq)).subscribe(
        async (data) => {
          this.customerResp = data;
          if (this.customerResp.apistatus) {
            sessionStorage.setItem(
              "buyprotecta",
              JSON.stringify(this.customerResp)
            );

            (
              await this.quoteservice.ProtectaQuoteView(this.viewLifeQuotesReq)
            ).subscribe(async (data) => {
              this.viewprotectaQuoteResp = data;
              if (this.viewprotectaQuoteResp.apistatus) {
                this.quoteservice.setProtectaQuoteDetails(
                  this.viewprotectaQuoteResp
                );

                this.router.navigate(["Quotes/ManageQuotes/BuyQuoteProtecta"]);
              }
            });
          }
        }
      );
    } else if (pdtcode == 92) {
      this.viewLifeQuotesReq.customerEmail = "";
      this.viewLifeQuotesReq.customerid = customerID.toString();
      this.viewLifeQuotesReq.quoteid = quoteID.toString();

      console.log(JSON.stringify(this.customerReq));

      (await this.customerservice.CustomerDetails(this.customerReq)).subscribe(
        async (data) => {
          this.customerResp = data;
          if (this.customerResp.apistatus) {
            sessionStorage.setItem(
              "buysolidas",
              JSON.stringify(this.customerResp)
            );

            (
              await this.quoteservice.LifeQuotesView(this.viewLifeQuotesReq)
            ).subscribe(async (data) => {
              this.viewLifeQuoteResp = data;
              if (this.viewLifeQuoteResp.apistatus) {
                this.quoteservice.setLifeQuoteDetails(this.viewLifeQuoteResp);

                this.router.navigate(["Quotes/ManageQuotes/BuyQuotesSolidas"]);
              }
            });
          }
        }
      );
    } else if (pdtcode == 91) {
      this.viewLifeQuotesReq.customerEmail = "";
      this.viewLifeQuotesReq.customerid = customerID.toString();
      this.viewLifeQuotesReq.quoteid = quoteID.toString();
      console.log(JSON.stringify(this.customerReq));
      (await this.customerservice.CustomerDetails(this.customerReq)).subscribe(
        async (data) => {
          this.customerResp = data;
          if (this.customerResp.apistatus) {
            sessionStorage.setItem(
              "buyetudes",
              JSON.stringify(this.customerResp)
            );
            (
              await this.quoteservice.LifeQuotesView(this.viewLifeQuotesReq)
            ).subscribe(async (data) => {
              this.viewLifeQuoteResp = data;
              if (this.viewLifeQuoteResp.apistatus) {
                this.quoteservice.setLifeQuoteDetails(this.viewLifeQuoteResp);

                this.router.navigate(["Quotes/ManageQuotes/BuyQuotesEtudes"]);
              }
            });
          }
        }
      );
    } else if (pdtcode == 510) {
      this.viewLifeQuotesReq.customerEmail = "";
      this.viewLifeQuotesReq.customerid = customerID.toString();
      this.viewLifeQuotesReq.quoteid = quoteID.toString();

      (await this.customerservice.CustomerDetails(this.customerReq)).subscribe(
        async (data) => {
          this.customerResp = data;
          if (this.customerResp.apistatus) {
            sessionStorage.setItem("buyapa", JSON.stringify(this.customerResp));

            (
              await this.quoteservice.APAQuoteView(this.viewLifeQuotesReq)
            ).subscribe(async (data) => {
              this.viewapaQuoteResp = data;
              if (this.viewapaQuoteResp.apistatus) {
                await this.quoteservice.setApaQuoteDetails(
                  this.viewapaQuoteResp
                );
                console.log("ggg");
                this.router.navigate(["Quotes/ManageQuotes/BuyQuoteApa"]);
              }
            });
          }
        }
      );
    } else if (pdtcode == 12) {
      this.viewLifeQuotesReq.customerEmail = "";
      this.viewLifeQuotesReq.customerid = customerID.toString();
      this.viewLifeQuotesReq.quoteid = quoteID.toString();

      console.log(JSON.stringify(this.customerReq));

      (await this.customerservice.CustomerDetails(this.customerReq)).subscribe(
        async (data) => {
          this.customerResp = data;
          if (this.customerResp.apistatus) {
            (
              await this.quoteservice.LifeQuotesView(this.viewLifeQuotesReq)
            ).subscribe(async (data) => {
              this.viewLifeQuoteResp = data;
              if (this.viewLifeQuoteResp.apistatus) {
                sessionStorage.setItem(
                  "buyretraite",
                  JSON.stringify(this.customerResp)
                );
                this.quoteservice.setLifeQuoteDetails(this.viewLifeQuoteResp);
                this.router.navigate(["Quotes/ManageQuotes/BuyQuotesothrs"]);
              }
            });
          }
        }
      );
    } else if (pdtcode == 500) {
      this.viewLifeQuotesReq.customerEmail = "";
      this.viewLifeQuotesReq.customerid = customerID.toString();
      this.viewLifeQuotesReq.quoteid = quoteID.toString();

      (await this.customerservice.CustomerDetails(this.customerReq)).subscribe(
        async (data) => {
          this.customerResp = data;
          if (this.customerResp.apistatus) {
            (
              await this.quoteservice.AutoQuoteView(this.viewLifeQuotesReq)
            ).subscribe(async (data) => {
              this.viewAutoQuoteResp = data;
              if (this.viewAutoQuoteResp.apistatus) {
                this.quoteBuyService.g_SetCustomerRespForbuy(
                  this.customerResp.customerdetails
                );
                await this.quoteservice.setAutoQuoteDetails(
                  this.viewAutoQuoteResp
                );

                this.router.navigate(["Quotes/ManageQuotes/BuyQuoteAuto"]);
              }
            });
          }
        }
      );
    } else if (pdtcode == 505) {
      this.viewLifeQuotesReq.customerEmail = "";
      this.viewLifeQuotesReq.customerid = customerID.toString();
      this.viewLifeQuotesReq.quoteid = quoteID.toString();

      (await this.customerservice.CustomerDetails(this.customerReq)).subscribe(
        async (data) => {
          this.customerResp = data;
          if (this.customerResp.apistatus) {
            (
              await this.quoteservice.AutoQuoteView(this.viewLifeQuotesReq)
            ).subscribe(async (data) => {
              this.viewAutoQuoteResp = data;
              if (this.viewAutoQuoteResp.apistatus) {
                this.quoteBuyService.g_SetCustomerRespForbuy(
                  this.customerResp.customerdetails
                );
                await this.quoteservice.setAutoQuoteDetails(
                  this.viewAutoQuoteResp
                );

                this.router.navigate(["Quotes/ManageQuotes/BuyQuoteAuto"]);
              }
            });
          }
        }
      );
    }
  }

  async viewrouterto(
    productName: any,
    quoteid: string,
    customerid: string,
    customerEmail: string,
    pdtcode: number
  ) {
    if (pdtcode == 91) {
      this.viewLifeQuotesReq.customerEmail = "";
      this.viewLifeQuotesReq.customerid = customerid.toString();
      this.viewLifeQuotesReq.quoteid = quoteid.toString();

      (
        await this.quoteservice.LifeQuotesView(this.viewLifeQuotesReq)
      ).subscribe(async (data) => {
        this.viewLifeQuoteResp = data;
        if (this.viewLifeQuoteResp.apistatus) {
          this.quoteservice.setLifeQuoteDetails(this.viewLifeQuoteResp);
          this.router.navigate(["Quotes/ManageQuotes/ViewEtudes"]);
        }
      });
    } else if (pdtcode == 92) {
      this.viewLifeQuotesReq.customerEmail = "";
      this.viewLifeQuotesReq.customerid = customerid.toString();
      this.viewLifeQuotesReq.quoteid = quoteid.toString();

      console.log(JSON.stringify(this.viewLifeQuotesReq));

      (
        await this.quoteservice.LifeQuotesView(this.viewLifeQuotesReq)
      ).subscribe(async (data) => {
        this.viewLifeQuoteResp = data;
        if (this.viewLifeQuoteResp.apistatus) {
          this.quoteservice.setLifeQuoteDetails(this.viewLifeQuoteResp);
          this.router.navigate(["Quotes/ManageQuotes/ViewSolidas"]);
        }
      });
    } else if (pdtcode == 12) {
      this.viewLifeQuotesReq.customerEmail = "";
      this.viewLifeQuotesReq.customerid = customerid.toString();
      this.viewLifeQuotesReq.quoteid = quoteid.toString();

      console.log(JSON.stringify(this.viewLifeQuotesReq));

      (
        await this.quoteservice.LifeQuotesView(this.viewLifeQuotesReq)
      ).subscribe(async (data) => {
        this.viewLifeQuoteResp = data;
        if (this.viewLifeQuoteResp.apistatus) {
          this.quoteservice.setLifeQuoteDetails(this.viewLifeQuoteResp);
          this.router.navigate(["Quotes/ManageQuotes/ViewRetraite"]);
        }
      });
    } else if (pdtcode == 11) {
      this.viewLifeQuotesReq.customerEmail = "";
      this.viewLifeQuotesReq.customerid = customerid.toString();
      this.viewLifeQuotesReq.quoteid = quoteid.toString();

      (
        await this.quoteservice.ProtectaQuoteView(this.viewLifeQuotesReq)
      ).subscribe(async (data) => {
        this.viewprotectaQuoteResp = data;
        if (this.viewprotectaQuoteResp.apistatus) {
          this.quoteservice.setProtectaQuoteDetails(this.viewprotectaQuoteResp);
          this.router.navigate(["Quotes/ManageQuotes/ViewProtecta"]);
        }
      });
    } else if (pdtcode == 510) {
      console.log("apacheck1");
      this.viewLifeQuotesReq.customerEmail = "";
      this.viewLifeQuotesReq.customerid = customerid.toString();
      this.viewLifeQuotesReq.quoteid = quoteid.toString();

      (await this.quoteservice.APAQuoteView(this.viewLifeQuotesReq)).subscribe(
        async (data) => {
          this.viewapaQuoteResp = data;
          if (this.viewapaQuoteResp.apistatus) {
            console.log("apacheck2");
            this.quoteservice.setApaQuoteDetails(this.viewapaQuoteResp);
            this.router.navigate(["Quotes/ManageQuotes/ViewApa"]);
          }
        }
      );
    } else if (pdtcode == 500) {
      this.viewLifeQuotesReq.customerEmail = "";
      this.viewLifeQuotesReq.customerid = customerid.toString();
      this.viewLifeQuotesReq.quoteid = quoteid.toString();

      (await this.quoteservice.AutoQuoteView(this.viewLifeQuotesReq)).subscribe(
        async (data) => {
          this.viewAutoQuoteResp = data;
          console.log("auto", this.viewAutoQuoteResp);
          if (this.viewAutoQuoteResp.apistatus) {
            console.log("apacheck2");
            this.quoteservice.setAutoQuoteDetails(this.viewAutoQuoteResp);
            this.router.navigate(["Quotes/ManageQuotes/ViewAuto"]);
          }
        }
      );
    } else if (pdtcode == 505) {
      this.viewLifeQuotesReq.customerEmail = "";
      this.viewLifeQuotesReq.customerid = customerid.toString();
      this.viewLifeQuotesReq.quoteid = quoteid.toString();

      (
        await this.quoteservice.MotorQuoteView(this.viewLifeQuotesReq)
      ).subscribe(async (data) => {
        this.viewMotorcycleQuoteResp = data;
        console.log("auto", this.viewMotorcycleQuoteResp);
        if (this.viewMotorcycleQuoteResp.apistatus) {
          console.log("apacheck2");
          this.quoteservice.setMotorQuoteDetails(this.viewMotorcycleQuoteResp);
          this.router.navigate(["Quotes/ManageQuotes/ViewMotor"]);
        }
      });
    }
  }

  async onConclude(quoteid: string) {
    this.aZProductSubConcludeReq.quoteID = quoteid;
    this.aZProductSubConcludeReq.customerEmail = "";


    (
      await this.quoteservice.ConcludeProtectaSubscription(
        this.aZProductSubConcludeReq
      )
    ).subscribe(async (data) => {
      this.aZProductSubConcludeResp = data;
      if (this.aZProductSubConcludeResp.apiStatus) {
        this.dialog.open(QuoteGetquoteProtectaConcludepopupComponent);
      }
    });
  }
}
