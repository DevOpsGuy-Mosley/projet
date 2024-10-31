import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import {
  PonctualLifePolicyDtls,
  PunctualSrchDtlsResp,
} from "../../../models/PunctualpayDS";
import { PunctualpayServiceService } from "../../../services/punctualpay-service.service";

@Component({
  selector: "app-punctualpay-infocontract",
  templateUrl: "./punctualpay-infocontract.component.html",
  styleUrls: ["./punctualpay-infocontract.component.scss"],
})
export class PunctualpayInfocontractComponent implements OnInit {
  hideRequired = true;

  data: PonctualLifePolicyDtls = {
    bankName: "",
    cir: "",
    contractNumber: "",
    countOfContribution: 0,
    firstname: "",
    funeralPremium: 0,
    guaranteedCapital: 0,
    isBankSouscriptionContract: false,
    isMissingContribution: null,
    lastDateUpdatedCir: "",
    lastname: "",
    missingContributionNumber: 0,
    monthlyContribution: 0,
    periodicity: 0,
    productName: "",
    productType: 0,
    subscriberNumber: 0,
    subscriptionDate: "",
  };
  punctualSrchDtlsResp: PunctualSrchDtlsResp = {
    status: false,
    message: "",
    error: "",
    data: this.data,
  };

  fGinfoContract: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private punctualservice: PunctualpayServiceService,
  ) {
    this.handlefGinfoContract();
  }

  ngOnInit(): void {
    this.punctualSrchDtlsResp = this.punctualservice.getPunctualPayResponse();
    this.fGinfoContract.patchValue({
      numContractNo: this.punctualSrchDtlsResp?.data?.contractNumber,
      txtPdtName: this.punctualSrchDtlsResp?.data?.productName,
      txtLastName: this.punctualSrchDtlsResp?.data?.lastname,
      txtFirstName: this.punctualSrchDtlsResp?.data?.firstname,
      numMonthlyContribution:
        this.punctualSrchDtlsResp?.data?.monthlyContribution.toString(),
    });
  }

  fnContratctInfo() {
    console.log("form value", this.fGinfoContract.value);
  }

  handlefGinfoContract() {
    this.fGinfoContract = this.formBuilder.group({
      numContractNo: new FormControl(""),
      txtPdtName: new FormControl(""),
      txtLastName: new FormControl(""),
      txtFirstName: new FormControl(""),
      numMonthlyContribution: new FormControl(""),
    });
  }
}
