import { Component, OnInit, ViewChild } from "@angular/core";
import { MatStepper } from "@angular/material/stepper";
import { PunctualpayInfocontractComponent } from "../punctualpay-infocontract/punctualpay-infocontract.component";
import { PuntualpayPayinfoComponent } from "../puntualpay-payinfo/puntualpay-payinfo.component";
import { PuntualpayPaysummaryComponent } from "../puntualpay-paysummary/puntualpay-paysummary.component";
import { PuntualpaySummaryComponent } from "../puntualpay-summary/puntualpay-summary.component";
import { PunctualSrchDtlsResp } from "&app/agent-modules/models/PunctualpayDS";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import { PunctualpayServiceService } from "&app/agent-modules/services/punctualpay-service.service";

@Component({
  selector: "app-punctualpay-stepper",
  templateUrl: "./punctualpay-stepper.component.html",
  styleUrls: ["./punctualpay-stepper.component.scss"],
})
export class PunctualpayStepperComponent implements OnInit {
  @ViewChild("stepper") myStepper: MatStepper;

  @ViewChild(PunctualpayInfocontractComponent)
  childPunctualpayInfocontract: PunctualpayInfocontractComponent;

  @ViewChild(PuntualpayPayinfoComponent)
  childPuntualpayPayinfo: PuntualpayPayinfoComponent;
  @ViewChild(PuntualpaySummaryComponent)
  childPuntualpaySummary: PuntualpaySummaryComponent;
  @ViewChild(PuntualpayPaysummaryComponent)
  childPuntualpayPaysummary: PuntualpayPaysummaryComponent;

  punctualSrchDtlsResp: PunctualSrchDtlsResp;

  contribution = false;
  chkflag = false;
  contributionvalue: string;
  nocontribution: number;
  amt: string;

  constructor(
    private service: InfoserviceServiceService,
    private punctualservice: PunctualpayServiceService
  ) {}

  ngOnInit() {
    this.punctualSrchDtlsResp = this.punctualservice.getPunctualPayResponse();
  }

  CheckContribution(data: boolean) {
    this.contribution = data;
  }

  aftersubmit(data: boolean) {
    if (data) {
      this.contributionvalue = this.service.fn_gGetContribution();
      this.service.fn_gSetContribution(this.contributionvalue);

      this.nocontribution = this.service.fn_gGetNoContribution();
      this.service.fn_gSetNoContribution(this.nocontribution);

      this.amt = this.service.fn_gGetConfirmAmount();
      this.service.fn_gSetConfirmAmount(this.amt);

      this.childPuntualpaySummary.onView();
      setTimeout(() => {
        this.myStepper.selectedIndex = 1;
      }, 1);
    }
  }

  CheckAcceptFlag(data: boolean) {
    this.chkflag = data;
  }

  btnContractInfo() {
    if (this.childPunctualpayInfocontract) {
      this.childPunctualpayInfocontract.fnContratctInfo();
    }
  }

  btnSummary() {
    if (this.childPuntualpaySummary) {
      this.childPuntualpaySummary.fnSummary();
    }
  }
}
