import { DatePipe } from "@angular/common";
import { Component, OnInit, ViewChild } from "@angular/core";
import { MessageService } from "primeng/api";
import { ClaimMngclaimIntAutoacdntComponent } from "../claims/claim-mngclaim-int-autoacdnt/claim-mngclaim-int-autoacdnt.component";
import { ClaimMngclaimIntAutocontComponent } from "../claims/claim-mngclaim-int-autocont/claim-mngclaim-int-autocont.component";
import { ClaimMngclaimIntAutopsnlComponent } from "../claims/claim-mngclaim-int-autopsnl/claim-mngclaim-int-autopsnl.component";
import {
  BasicAutoClaimInfo,
  Files,
  SubmitAutoClaimInfo,
  SubmitClaimInfoResp,
} from "../models/InfoServiceDS";
import { InfoserviceServiceService } from "../services/infoservice-service.service";

@Component({
  selector: "app-claim-mngclaim-int-autostpr",
  templateUrl: "./claim-mngclaim-int-autostpr.component.html",
  styleUrls: ["./claim-mngclaim-int-autostpr.component.scss"],
  providers: [MessageService],
})
export class ClaimMngclaimIntAutostprComponent implements OnInit {
  @ViewChild(ClaimMngclaimIntAutocontComponent)
  childClaimMngclaimIntAutocontComponent: ClaimMngclaimIntAutocontComponent;
  @ViewChild(ClaimMngclaimIntAutopsnlComponent)
  childClaimMngclaimIntAutopsnlComponent: ClaimMngclaimIntAutopsnlComponent;
  @ViewChild(ClaimMngclaimIntAutoacdntComponent)
  childClaimMngclaimIntAutoacdntComponent: ClaimMngclaimIntAutoacdntComponent;

  basicAutoClaimInfo: BasicAutoClaimInfo = {
    registration: "",
    age: "",
    vehiclebrand: "",
    formula: "",
    licensenumber: "",
    conductName: "",
    category: "",
    addressResidence: "",
    typeAccident: "",
    date: "",
    time: "",
    location: "",
    circumstances: "",
    visibledamage: "",
    anyoneElseInjured: false,
    nameAddressInjuredlist: [],
    firstName: "",
    lastName: "",
    reasonforClaim: "",
    agency: "",
    dateIAD: "",
    bankAccountNumber: "",
  };
  file: Files[] = [
    {
      content: "",
      doctype: 0,
      name: "",
    },
  ];
  submitAutoClaimInfo: SubmitAutoClaimInfo = {
    customerID: 0,
    customerEmailID: "",
    customerComments: "",
    policyNo: "",
    policyProductName: "",
    relationType: 0,
    claimType: 9,
    productName: 0,
    sLACategory: 0,
    files: [],
    basicClaimInfo: this.basicAutoClaimInfo,
  };

  submitClaimInfoResp: SubmitClaimInfoResp;

  contractinfo = false;

  constructor(
    private infoservice: InfoserviceServiceService,
    private messageService: MessageService,
    private datepipe: DatePipe
  ) {}

  ngOnInit(): void {}

  ngOnDestroy() {
    sessionStorage.removeItem("ContractInfo");
    sessionStorage.removeItem("PersonalInfo");
    sessionStorage.removeItem("AccidentInfo");
  }

  stepperfn(data: any) {
    this.contractinfo = data;
  }

  btnSubmitContractInfo() {
    if (this.childClaimMngclaimIntAutocontComponent) {
      this.childClaimMngclaimIntAutocontComponent.onSubmitContractInfo();
    }
  }

  btnSubmitPersonalInfo() {
    if (this.childClaimMngclaimIntAutopsnlComponent) {
      this.childClaimMngclaimIntAutopsnlComponent.onSubmitPersonalInfo();
    }
  }

  btnSubmitAccidentInfo() {
    if (this.childClaimMngclaimIntAutoacdntComponent) {
      this.childClaimMngclaimIntAutoacdntComponent.onSubmitAccidentInfo();
    }

    this.submitAutoClaimInfo.customerEmailID =
      sessionStorage.getItem("getquotecustomeremail") || "";
    this.submitAutoClaimInfo.sLACategory = 2;

    let tempClaimInfo: SubmitAutoClaimInfo = {
      customerID: 0,
      customerEmailID: "",
      customerComments: "",
      policyNo: "",
      policyProductName: "",
      relationType: 0,
      claimType: 1,
      productName: 4,
      sLACategory: 0,
      files: [],
      basicClaimInfo: this.basicAutoClaimInfo,
    };

    tempClaimInfo = JSON.parse(sessionStorage.getItem("ContractInfo") || "");
    this.submitAutoClaimInfo.policyNo = tempClaimInfo.policyNo;
    //  this.submitAutoClaimInfo.productName = tempClaimInfo.productName;
    this.submitAutoClaimInfo.basicClaimInfo.registration =
      tempClaimInfo.basicClaimInfo.registration;
    this.submitAutoClaimInfo.basicClaimInfo.vehiclebrand =
      tempClaimInfo.basicClaimInfo.vehiclebrand;
    this.submitAutoClaimInfo.files = tempClaimInfo.files;

    tempClaimInfo = JSON.parse(sessionStorage.getItem("PersonalInfo") || "");
    //  this.submitAutoClaimInfo.customerEmailID = tempClaimInfo.customerEmailID;
    this.submitAutoClaimInfo.basicClaimInfo.firstName =
      tempClaimInfo.basicClaimInfo.firstName;
    this.submitAutoClaimInfo.basicClaimInfo.lastName =
      tempClaimInfo.basicClaimInfo.lastName;
    this.submitAutoClaimInfo.basicClaimInfo.conductName =
      tempClaimInfo.basicClaimInfo.conductName;
    this.submitAutoClaimInfo.basicClaimInfo.age =
      tempClaimInfo.basicClaimInfo.age;
    this.submitAutoClaimInfo.basicClaimInfo.licensenumber =
      tempClaimInfo.basicClaimInfo.licensenumber;
    this.submitAutoClaimInfo.basicClaimInfo.location =
      tempClaimInfo.basicClaimInfo.location;
    this.submitAutoClaimInfo.basicClaimInfo.date =
      tempClaimInfo.basicClaimInfo.date;
    this.submitAutoClaimInfo.basicClaimInfo.category =
      tempClaimInfo.basicClaimInfo.category;

    tempClaimInfo = JSON.parse(sessionStorage.getItem("AccidentInfo") || "");
    this.submitAutoClaimInfo.basicClaimInfo.reasonforClaim =
      tempClaimInfo.basicClaimInfo.reasonforClaim;
    this.submitAutoClaimInfo.basicClaimInfo.date =
      tempClaimInfo.basicClaimInfo.date;
    this.submitAutoClaimInfo.basicClaimInfo.time =
      tempClaimInfo.basicClaimInfo.time;
    this.submitAutoClaimInfo.basicClaimInfo.location =
      tempClaimInfo.basicClaimInfo.location;
    this.submitAutoClaimInfo.basicClaimInfo.circumstances =
      tempClaimInfo.basicClaimInfo.circumstances;
    this.submitAutoClaimInfo.basicClaimInfo.visibledamage =
      tempClaimInfo.basicClaimInfo.visibledamage;
    this.submitAutoClaimInfo.basicClaimInfo.anyoneElseInjured =
      tempClaimInfo.basicClaimInfo.anyoneElseInjured;
    this.submitAutoClaimInfo.files = tempClaimInfo.files;

    // this.submitAutoClaimInfo.customerID=sessionStorage.getItem('getquotecustomeridDiapazon') || ''

    console.log(JSON.stringify(this.submitAutoClaimInfo));

    this.infoservice
      .AutoClaimSubmit(this.submitAutoClaimInfo)
      .subscribe(async data => {
        this.submitClaimInfoResp = data;
        if (this.submitClaimInfoResp.apiStatus) {
          this.showTopCenter(
            "success",
            "Success",
            "Claim Submitted Successfully"
          );
        }
      });
  }

  showTopCenter(severity = "info", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: "success",
      summary: summary,
      detail: detail,
      life: 3000,
    });
  }
  clear() {
    this.messageService.clear();
  }
}
