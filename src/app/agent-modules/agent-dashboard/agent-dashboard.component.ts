import { Component, OnInit } from "@angular/core";
import { Subscription } from "rxjs";
import { AuthService } from "src/app/Service/auth.service";
import {
  AgentDashBoardReq,
  AgentDashBoardResp,
  csvstringDashboardReq,
  csvstringDashboardResp,
} from "../models/AgentPoliciesDS";
import { AgentpoliciesServiceService } from "../services/agentpolicies-service.service";
import { TranslationService } from "&app/@core/utils";
import { Router } from "@angular/router";

@Component({
  selector: "app-agent-dashboard",
  templateUrl: "./agent-dashboard.component.html",
  styleUrls: ["./agent-dashboard.component.scss"],
})
export class AgentDashboardComponent implements OnInit {
  QuotationsCreatedData: any;

  chartOptions: any;
  barchartoptions: any;

  subscription: Subscription;
  PoliciessoldmonthlyStackedData: any;
  QueriesRespondedStackedData: any;
  PoliciessoldMultiAxisData: any;

  agentDashBoardReq: AgentDashBoardReq = {
    year: "",
    month: "",
  };
  agentDashBoardResp: AgentDashBoardResp;
  totalQuotesEtudes: string = "";
  totalQuotesRetraite: string = "";
  totalQuotesSolidas: string = "";
  totalQuotesAuto: string = "";
  totalQuotesProtecta: string = "";
  totalQuotesAPA: string = "";

  etudesPolicy: string = "";
  retraitePolicy: string = "";
  solidasPolicy: string = "";
  protectaPolicy: string = "";
  apaPolicy: string = "";
  autoPolicy: string = "";

  unpaid: string = "";
  paid: string = "";
  policysaved: string = "";
  policyoverall: string = "";
  policymonth: string = "";
  amountsaved: string = "";
  amountoverall: string = "";
  amountmonth: string = "";

  totalClaims: string = "";
  agentTotalClaims: string = "";
  agentPeriodClaims: string = "";

  CsvstringDashboardReq: csvstringDashboardReq = {
    agentCode: "",
    agencyCode: "",
    methodName: "",
    year: "",
    month: "",
  };

  csvstringResp: csvstringDashboardResp;
  paymentGuard: boolean = false;
  date: any;

  constructor(
    private agentservice: AgentpoliciesServiceService,
    private authService: AuthService,
    private translationService: TranslationService,
    private router:Router
  ) {}

  ngOnInit(): void {
    this.translationService.handleTranslation();
    this.date = new Date();
    this.agentDashBoardReq.month = JSON.stringify(this.date.getMonth() + 1);
    this.agentDashBoardReq.year = JSON.stringify(this.date.getFullYear());

    this.agentservice
      .AgentDashboardDetails(this.agentDashBoardReq)
      .subscribe(async (data) => {
        this.agentDashBoardResp = data;
        if (this.agentDashBoardResp.apiStatus) {
          this.unpaid = this.agentDashBoardResp.agentTotalSavedPayInAgency;
          this.paid = this.agentDashBoardResp.agentTotalPaidinAgency;
          this.policysaved = this.agentDashBoardResp.totalSavedPayInAgency;
          this.policymonth = this.agentDashBoardResp.totalPaidinAgency;

          if (this.agentDashBoardResp.totalAmtSaveLater == "") {
            this.amountsaved = "0";
          } else if (this.agentDashBoardResp.totalAmtSaveLater != "") {
            this.amountsaved =
              this.agentDashBoardResp.totalAmtSaveLater.replace(
                /.{1,3}(?=(.{3})+$)/g,
                "$&  "
              );
          }
          if (this.agentDashBoardResp.totalAmtSaveLaterPaid == "") {
            this.amountmonth = "0";
          } else if (this.agentDashBoardResp.totalAmtSaveLaterPaid != "") {
            this.amountmonth =
              this.agentDashBoardResp.totalAmtSaveLaterPaid.replace(
                /.{1,3}(?=(.{3})+$)/g,
                "$&  "
              );
          }

          this.totalClaims = this.agentDashBoardResp.totalClaimsSubmitted;
          this.agentTotalClaims =
            this.agentDashBoardResp.agentTotalClaimsSubmitted;
          this.agentPeriodClaims =
            this.agentDashBoardResp.agentPeriodClaimsSubmitted;

          this.totalQuotesEtudes = this.agentDashBoardResp.totalQuotesEtudes;
          this.totalQuotesRetraite = this.agentDashBoardResp.totalQuotesRetire;
          this.totalQuotesSolidas = this.agentDashBoardResp.totalQuotesSolidas;
          this.totalQuotesAuto = this.agentDashBoardResp.totalQuotesAutoOnly;
          this.totalQuotesProtecta =
            this.agentDashBoardResp.totalQuotesProtecta;
          this.totalQuotesAPA = this.agentDashBoardResp.totalQuotesAPA;

          this.etudesPolicy =
            this.agentDashBoardResp.agentTotalPaidinAgencyEtudes;
          this.solidasPolicy =
            this.agentDashBoardResp.agentTotalPaidinAgencySolidas;
          this.retraitePolicy =
            this.agentDashBoardResp.agentTotalPaidinAgencyRetire;
          this.apaPolicy = this.agentDashBoardResp.agentTotalPaidinAgencyAPA;
          this.autoPolicy =
            this.agentDashBoardResp.agentTotalPaidinAgencyMotorAuto;
          this.protectaPolicy =
            this.agentDashBoardResp.agentTotalPaidinAgencyProtecta;

          this.QuotationsCreatedData = {
            labels: [
              parseInt(this.agentDashBoardResp.totalQuotesEtudes) +
                " AZ Assur Etudes",
              parseInt(this.agentDashBoardResp.totalQuotesRetire) +
                " AZ Assur Retraite",
              parseInt(this.agentDashBoardResp.totalQuotesSolidas) +
                " AZ Assur Solidas",
              parseInt(this.agentDashBoardResp.totalQuotesAutoOnly) +
                " AZ Assurance Auto",
              parseInt(this.agentDashBoardResp.totalQuotesProtecta) +
                " AZ Assur Protecta",
              parseInt(this.agentDashBoardResp.totalQuotesAPA) + " AZ APA",
            ],
            datasets: [
              {
                data: [
                  parseInt(this.agentDashBoardResp.totalQuotesEtudes),
                  parseInt(this.agentDashBoardResp.totalQuotesRetire),
                  parseInt(this.agentDashBoardResp.totalQuotesSolidas),
                  parseInt(this.agentDashBoardResp.totalQuotesAutoOnly),
                  parseInt(this.agentDashBoardResp.totalQuotesProtecta),
                  parseInt(this.agentDashBoardResp.totalQuotesAPA),
                ],
                backgroundColor: [
                  "#FF6284",
                  "#8D8D8D",
                  "#48DBED",
                  "#FFCE56",
                  "#3582EB",
                  "#FF6700",
                ],
                hoverBackgroundColor: [
                  "#FF6284",
                  "#8D8D8D",
                  "#48DBED",
                  "#FFCE56",
                  "#3582EB",
                  "#FF6700",
                ],
              },
            ],
          };
          this.chartOptions = {
            plugins: {
              legend: {
                position: "right",
              },
            },
          };
          this.barchartoptions = {
            plugins: {
              legend: {
                position: "right",
              },
            },
          };
          this.PoliciessoldMultiAxisData = {
            labels: [
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "May",
              "Jun",
              "Jul",
              "Aug",
              "Sep",
              "Oct",
              "Nov",
              "Dec",
            ],
            datasets: [
              {
                label: "",
                fill: false,
                borderColor: "#00AB38",
                yAxisID: "y",
                tension: 0.4,
                data: [
                  parseInt(this.agentDashBoardResp.agentTotalPaidinAgencyJan),
                  parseInt(this.agentDashBoardResp.agentTotalPaidinAgencyFeb),
                  parseInt(this.agentDashBoardResp.agentTotalPaidinAgencyMar),
                  parseInt(this.agentDashBoardResp.agentTotalPaidinAgencyApr),
                  parseInt(this.agentDashBoardResp.agentTotalPaidinAgencyMay),
                  parseInt(this.agentDashBoardResp.agentTotalPaidinAgencyJun),
                  parseInt(this.agentDashBoardResp.agentTotalPaidinAgencyJul),
                  parseInt(this.agentDashBoardResp.agentTotalPaidinAgencyAug),
                  parseInt(this.agentDashBoardResp.agentTotalPaidinAgencySep),
                  parseInt(this.agentDashBoardResp.agentTotalPaidinAgencyOct),
                  parseInt(this.agentDashBoardResp.agentTotalPaidinAgencyNov),
                  parseInt(this.agentDashBoardResp.agentTotalPaidinAgencyDec),
                ],
              },
            ],
          };

          this.PoliciessoldmonthlyStackedData = {
            labels: [
              parseInt(this.agentDashBoardResp.totalSubscriptionEtudes) +
                " Etudes",
              parseInt(this.agentDashBoardResp.totalSubscriptionRetire) +
                " Retraite",
              parseInt(this.agentDashBoardResp.totalSubscriptionSolidas) +
                " Solidas",
              parseInt(this.agentDashBoardResp.totalSubscriptionMotorAuto) +
                " Auto",
              parseInt(this.agentDashBoardResp.totalSubscriptionProtecta) +
                " Protecta",
              parseInt(this.agentDashBoardResp.totalSubscriptionAPA) + " APA",
            ],

            datasets: [
              {
                type: "bar",
                label: "Etudes",
                backgroundColor: ["#FF6284"],
                data: [
                  parseInt(this.agentDashBoardResp.totalSubscriptionEtudes),
                  0,
                  0,
                  0,
                  0,
                  0,
                ],
              },
              {
                type: "bar",
                label: "Retraite",
                backgroundColor: ["#8D8D8D"],
                data: [
                  0,
                  parseInt(this.agentDashBoardResp.totalSubscriptionRetire),
                  0,
                  0,
                  0,
                  0,
                ],
              },
              {
                type: "bar",
                label: "Solidas",
                backgroundColor: ["#48DBED"],
                data: [
                  0,
                  0,
                  parseInt(this.agentDashBoardResp.totalSubscriptionSolidas),
                  0,
                  0,
                  0,
                ],
              },
              {
                type: "bar",
                label: "Auto",
                backgroundColor: ["#FFCE56"],
                data: [
                  0,
                  0,
                  0,

                  parseInt(this.agentDashBoardResp.totalSubscriptionMotorAuto),
                  0,
                  0,
                ],
              },
              {
                type: "bar",
                label: "Protecta",
                backgroundColor: ["#3582EB"],
                data: [
                  0,
                  0,
                  0,
                  0,
                  parseInt(this.agentDashBoardResp.totalSubscriptionProtecta),
                  0,
                ],
              },
              {
                type: "bar",
                label: "APA",
                backgroundColor: ["#FF6700"],
                data: [
                  0,
                  0,
                  0,
                  0,
                  0,
                  parseInt(this.agentDashBoardResp.totalSubscriptionAPA),
                ],
              },
            ],
          };

          this.QueriesRespondedStackedData = {
            labels: [
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "May",
              "Jun",
              "Jul",
              "Aug",
              "Sep",
              "Oct",
              "Nov",
              "Dec",
            ],

            datasets: [
              {
                type: "bar",
                label: "",
                backgroundColor: ["#0075B7"],
                data: [
                  parseInt(this.agentDashBoardResp.agentTotalSubmitaQueryJan),
                  parseInt(this.agentDashBoardResp.agentTotalSubmitaQueryFeb),
                  parseInt(this.agentDashBoardResp.agentTotalSubmitaQueryMar),
                  parseInt(this.agentDashBoardResp.agentTotalSubmitaQueryApr),
                  parseInt(this.agentDashBoardResp.agentTotalSubmitaQueryMay),
                  parseInt(this.agentDashBoardResp.agentTotalSubmitaQueryJun),
                  parseInt(this.agentDashBoardResp.agentTotalSubmitaQueryJul),
                  parseInt(this.agentDashBoardResp.agentTotalSubmitaQueryAug),
                  parseInt(this.agentDashBoardResp.agentTotalSubmitaQuerySep),
                  parseInt(this.agentDashBoardResp.agentTotalSubmitaQueryOct),
                  parseInt(this.agentDashBoardResp.agentTotalSubmitaQueryNov),
                  parseInt(this.agentDashBoardResp.agentTotalSubmitaQueryDec),
                ],
              },
            ],
          };
        }
      });

    this.paymentGuard = this.authService.getGuardFlagPayment;
  }

  btnQuoteCreateDownload() {
    this.date = new Date();
    this.CsvstringDashboardReq.month = JSON.stringify(this.date.getMonth() + 1);
    this.CsvstringDashboardReq.year = JSON.stringify(this.date.getFullYear());
    this.CsvstringDashboardReq.methodName = "SaveCustomerQuotes";

    this.agentservice
      .DownloadCsv(this.CsvstringDashboardReq)
      .subscribe(async (data) => {
        this.csvstringResp = data;
        if (this.csvstringResp.apiStatus) {
          const blob = new Blob([this.csvstringResp.csvstring], {
            type: "text/csv",
          });
          const url = window.URL.createObjectURL(blob);

          var anchor = document.createElement("a");
          anchor.download = "QuotesCreated.csv";
          anchor.href = url;
          anchor.click();
        }
      });
  }

  btnPayInAgencyDownload() {
    this.date = new Date();
    this.CsvstringDashboardReq.month = JSON.stringify(this.date.getMonth() + 1);
    this.CsvstringDashboardReq.year = JSON.stringify(this.date.getFullYear());
    this.CsvstringDashboardReq.methodName = "ContractPaidAgencyPayment";

    this.agentservice
      .DownloadCsv(this.CsvstringDashboardReq)
      .subscribe(async (data) => {
        this.csvstringResp = data;
        if (this.csvstringResp.apiStatus) {
          const blob = new Blob([this.csvstringResp.csvstring], {
            type: "text/csv",
          });
          const url = window.URL.createObjectURL(blob);

          var anchor = document.createElement("a");
          anchor.download = "PayInAgency.csv";
          anchor.href = url;
          anchor.click();
        }
      });
  }

  btnSubmittedQueriesDownload() {
    this.date = new Date();
    this.CsvstringDashboardReq.month = JSON.stringify(
      new Date().getMonth() + 1
    );
    this.CsvstringDashboardReq.year = JSON.stringify(new Date().getFullYear());
    this.CsvstringDashboardReq.methodName = "SubmitaQuery";

    this.agentservice
      .DownloadCsv(this.CsvstringDashboardReq)
      .subscribe(async (data) => {
        this.csvstringResp = data;
        if (this.csvstringResp.apiStatus) {
          const blob = new Blob([this.csvstringResp.csvstring], {
            type: "text/csv",
          });
          const url = window.URL.createObjectURL(blob);

          var anchor = document.createElement("a");
          anchor.download = "SubmittedQueries.csv";
          anchor.href = url;
          anchor.click();
        }
      });
  }
  btnClaimDataDownload() {}
}
