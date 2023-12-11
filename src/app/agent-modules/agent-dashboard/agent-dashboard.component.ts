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

interface Barchartoptions {
  barPercentage: number;
  scales: {
    y: {
      beginAtZero: boolean;
    };
    x: {
      grid: {
        offset: boolean;
      };
    };
  };
  plugins: {
    legend: {
      position: string;
    };
  };
}

interface QuotationsCreated {
  labels: string[];
  datasets: [
    {
      data: number[];
      backgroundColor: string[];
      hoverBackgroundColor: string[];
    },
  ];
}

interface Datasets {
  fill?: boolean;
  borderColor?: string;
  yAxisID?: string;
  tension?: 0.4;
  type?: string;
  label: string;
  backgroundColor?: string[];
  data: number[];
  Width?: number;
}

interface ChartData {
  labels: string[];
  datasets: Datasets[];
}

@Component({
  selector: "app-agent-dashboard",
  templateUrl: "./agent-dashboard.component.html",
  styleUrls: ["./agent-dashboard.component.scss"],
})
export class AgentDashboardComponent implements OnInit {
  QuotationsCreatedData: QuotationsCreated;

  chartOptions: {
    plugins: {
      legend: {
        position: string;
      };
    };
  };
  barchartoptions: Barchartoptions;

  subscription: Subscription;
  PoliciessoldmonthlyStackedData: ChartData;
  QueriesRespondedStackedData: ChartData;
  PoliciessoldMultiAxisData: ChartData;

  agentDashBoardReq: AgentDashBoardReq = {
    year: "",
    month: "",
  };
  agentDashBoardResp: AgentDashBoardResp;
  totalQuotesEtudes = "";
  totalQuotesRetraite = "";
  totalQuotesSolidas = "";
  totalQuotesAuto = "";
  totalQuotesProtecta = "";
  totalQuotesAPA = "";

  etudesPolicy = "";
  retraitePolicy = "";
  solidasPolicy = "";
  protectaPolicy = "";
  apaPolicy = "";
  autoPolicy = "";

  unpaid = "";
  paid = "";
  policysaved = "";
  policyoverall = "";
  policymonth = "";
  amountsaved = "";
  amountoverall = "";
  amountmonth = "";

  totalClaims = "";
  agentTotalClaims = "";
  agentPeriodClaims = "";

  CsvstringDashboardReq: csvstringDashboardReq = {
    agentCode: "",
    agencyCode: "",
    methodName: "",
    year: "",
    month: "",
  };

  csvstringResp: csvstringDashboardResp;
  paymentGuard = false;
  date: Date;

  constructor(
    private agentservice: AgentpoliciesServiceService,
    private authService: AuthService,
    private translationService: TranslationService
  ) {}

  ngOnInit() {
    this.translationService.handleTranslation();
    this.date = new Date();
    this.agentDashBoardReq.month = JSON.stringify(this.date.getMonth() + 1);
    this.agentDashBoardReq.year = JSON.stringify(this.date.getFullYear());
    this.handleDoughnutChart(this.agentDashBoardResp);
    this.handleBArChart(this.agentDashBoardResp);
    this.handlePoliciessoldMultiAxisData(this.agentDashBoardResp);
    this.handleQueriesRespondedStackedData(this.agentDashBoardResp);
    this.getAgentDashboardDetails();
    this.paymentGuard = this.authService.getGuardFlagPayment;
  }

  getAgentDashboardDetails() {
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

          this.handleDoughnutChart(this.agentDashBoardResp);
          this.handleBArChart(this.agentDashBoardResp);
          this.handlePoliciessoldMultiAxisData(this.agentDashBoardResp);
          this.handleQueriesRespondedStackedData(this.agentDashBoardResp);
        }
      });
  }

  handleDoughnutChart(agentDashboarData: AgentDashBoardResp) {
    this.QuotationsCreatedData = {
      labels: [
        parseInt(agentDashboarData?.totalQuotesEtudes ?? 0) +
          " AZ Assur Etudes",
        parseInt(agentDashboarData?.totalQuotesRetire ?? 0) +
          " AZ Assur Retraite",
        parseInt(agentDashboarData?.totalQuotesSolidas ?? 0) +
          " AZ Assur Solidas",
        parseInt(agentDashboarData?.totalQuotesAutoOnly ?? 0) +
          " AZ Assurance Auto",
        parseInt(agentDashboarData?.totalQuotesProtecta ?? 0) +
          " AZ Assur Protecta",
        parseInt(agentDashboarData?.totalQuotesAPA ?? 0) + " AZ APA",
      ],
      datasets: [
        {
          data: [
            parseInt(agentDashboarData?.totalQuotesEtudes ?? 0),
            parseInt(agentDashboarData?.totalQuotesRetire ?? 0),
            parseInt(agentDashboarData?.totalQuotesSolidas ?? 0),
            parseInt(agentDashboarData?.totalQuotesAutoOnly ?? 0),
            parseInt(agentDashboarData?.totalQuotesProtecta ?? 0),
            parseInt(agentDashboarData?.totalQuotesAPA ?? 0),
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
  }

  handleBArChart(agentDashBoardData: AgentDashBoardResp) {
    this.barchartoptions = {
      barPercentage: 5,
      scales: {
        y: {
          beginAtZero: true,
        },
        x: {
          grid: {
            offset: true,
          },
        },
      },
      plugins: {
        legend: {
          position: "right",
        },
      },
    };

    this.PoliciessoldmonthlyStackedData = {
      labels: ["Etudes", "Retraite", "Solidas", "Auto", "Protecta", "APA"],
      datasets: [
        {
          label:
            parseInt(agentDashBoardData?.totalSubscriptionEtudes ?? 0) +
            " Etudes",
          backgroundColor: ["#FF6284"],
          data: [
            parseInt(agentDashBoardData?.totalSubscriptionEtudes ?? 0),
            0,
            0,
            0,
            0,
            0,
          ],
          Width: 500,
        },
        {
          label:
            parseInt(agentDashBoardData?.totalSubscriptionRetire ?? 0) +
            " Retraite",
          backgroundColor: ["#8D8D8D"],
          data: [
            0,
            parseInt(agentDashBoardData?.totalSubscriptionRetire ?? 0),
            0,
            0,
            0,
            0,
          ],
        },
        {
          label:
            parseInt(agentDashBoardData?.totalSubscriptionSolidas ?? 0) +
            " Solidas",
          backgroundColor: ["#48DBED"],
          data: [
            0,
            0,
            parseInt(agentDashBoardData?.totalSubscriptionSolidas ?? 0),
            0,
            0,
            0,
          ],
        },
        {
          label:
            parseInt(agentDashBoardData?.totalSubscriptionMotorAuto ?? 0) +
            " Auto",
          data: [
            0,
            0,
            0,
            parseInt(agentDashBoardData?.totalSubscriptionMotorAuto ?? 0),
            0,
            0,
          ],
          backgroundColor: ["#FFCE56"],
        },
        {
          label:
            parseInt(agentDashBoardData?.totalSubscriptionProtecta ?? 0) +
            " Protecta",
          backgroundColor: ["#3582EB"],
          data: [
            0,
            0,
            0,
            0,
            parseInt(agentDashBoardData?.totalSubscriptionProtecta ?? 0),
            0,
          ],
        },
        {
          label:
            parseInt(agentDashBoardData?.totalSubscriptionAPA ?? 0) + " APA",
          backgroundColor: ["#FF6700"],
          data: [
            0,
            0,
            0,
            0,
            0,
            parseInt(agentDashBoardData?.totalSubscriptionAPA ?? 0),
          ],
        },
      ],
    };
  }

  handlePoliciessoldMultiAxisData(agentDashBoardDAta: AgentDashBoardResp) {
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
            parseInt(agentDashBoardDAta?.agentTotalPaidinAgencyJan ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalPaidinAgencyFeb ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalPaidinAgencyMar ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalPaidinAgencyApr ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalPaidinAgencyMay ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalPaidinAgencyJun ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalPaidinAgencyJul ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalPaidinAgencyAug ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalPaidinAgencySep ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalPaidinAgencyOct ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalPaidinAgencyNov ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalPaidinAgencyDec ?? 0),
          ],
        },
      ],
    };
  }

  handleQueriesRespondedStackedData(agentDashBoardDAta: AgentDashBoardResp) {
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
            parseInt(agentDashBoardDAta?.agentTotalSubmitaQueryJan ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalSubmitaQueryFeb ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalSubmitaQueryMar ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalSubmitaQueryApr ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalSubmitaQueryMay ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalSubmitaQueryJun ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalSubmitaQueryJul ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalSubmitaQueryAug ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalSubmitaQuerySep ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalSubmitaQueryOct ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalSubmitaQueryNov ?? 0),
            parseInt(agentDashBoardDAta?.agentTotalSubmitaQueryDec ?? 0),
          ],
        },
      ],
    };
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

          const anchor = document.createElement("a");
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

          const anchor = document.createElement("a");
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

          const anchor = document.createElement("a");
          anchor.download = "SubmittedQueries.csv";
          anchor.href = url;
          anchor.click();
        }
      });
  }
}
