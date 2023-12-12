import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { Router } from "@angular/router";
import { MessageService } from "primeng/api";
import { ValidateOtpResp } from "src/app/Model/authModelDS";
import {
  AgentPolicy,
  CustomerDetails,
  GetagentPolicyReq,
  LifeNonlife,
  OperationEntity,
  PolicyDetails,
  PolicyotpGenerateReq,
  Policystatus,
  ProductModel,
  ProductType,
  ProfilePolicyReq,
  ProfilePolicyResp,
} from "../../models/AgentPoliciesDS";
import { PolicyMngpolicyShareComponent } from "../policy-mngpolicy-share/policy-mngpolicy-share.component";

import { AgentpoliciesServiceService } from "../../services/agentpolicies-service.service";
import { Table } from "primeng/table";
import { POLICIES } from "&app/@shares/fakeData/policy-fake";
import { UserModule } from "&app/@shares";
import { UserService } from "&app/@core/services/user-service";

@Component({
  selector: "app-policy-mngpolicy",
  templateUrl: "./policy-mngpolicy.component.html",
  styleUrls: ["./policy-mngpolicy.component.scss"],
  providers: [MessageService],
})
export class PolicyMngpolicyComponent implements OnInit {
  getagentPolicyReq: GetagentPolicyReq = {
    agentEmail: "",
    agentID: 0,
  };

  customerDetails: CustomerDetails = {
    birthdate: new Date(),
    email: "",
    firstname: "",
    gender: "",
    idDiapazon: "",
    lastname: "",
    phone: "",
    creation: "",
  };

  policystatus: Policystatus = {
    active: false,
    code: 0,
    codeAalis: "",
    codeArchipel: "",
    creation: "",
    id: 0,
    label: "",
  };

  pdtType: ProductType = {
    id: 0,
    code: "",
    label: "",
    active: false,
    creation: "",
    lastUpdate: "",
  };

  operationEntity: OperationEntity = {
    id: 0,
    code: 0,
    label: "",
    active: false,
    creation: "",
  };

  productModel: ProductModel = {
    id: 0,
    label: "",
    active: false,
    productType: this.pdtType,
    operationEntity: this.operationEntity,
    adhesionFees: 0,
    acquisitionFees: 0,
    code: 0,
  };

  policyDetailsList: PolicyDetails[] = [];
  policyDetails: PolicyDetails = {
    accessoryFees: 0,
    annualPremium: 0,
    contractNumber: "",
    contributorFees: 0,
    customer: this.customerDetails,
    dateEndEffect: new Date(),
    dateOfEffect: new Date(),
    expiration: new Date(),
    formula: "",
    id: 0,
    nonLifeProduct: false,
    periodicity: "",
    policyStatus: this.policystatus,
    prime: 0,
    tax: 0,
    typeProduct: "",
    productModel: this.productModel,
    email: "",
  };

  policyDetailsNewList: PolicyDetails[] = [];
  activecount = 0;
  maturecount = 0;
  renewalcount = 0;

  profilePolicyReq: ProfilePolicyReq = {
    agentemail: "",
    customerEmail: "",
    contractNumber: "",
  };

  policyotpGenerateReq: PolicyotpGenerateReq = {
    agentcode: "",
    policyno: "",
    customerphone: "",
    customerEmail: "",
  };

  validateOtpResp: ValidateOtpResp;
  profilePolicyResp: ProfilePolicyResp;
  agentDtls: UserModule;
  searchinput = "";
  datavisibilty = false;
  visibility: boolean;

  myFormCustomerSrch = this.formBuilder.group({
    searchFormControl: new FormControl(""),
  });

  constructor(
    private agentpoliciesservice: AgentpoliciesServiceService,
    private router: Router,
    private dialog: MatDialog,
    private messageService: MessageService,
    private formBuilder: FormBuilder,
    private userService: UserService,
  ) {}

  ngOnInit() {
    this.agentDtls = this.userService.getUserInfos();
    this.getagentPolicyReq.agentEmail = this.agentDtls.nameid;

    this.getAgentPolicy();
  }

  getAgentPolicy() {
    this.agentpoliciesservice
      .AgentPolicy(this.getagentPolicyReq)
      .subscribe((data) => {
        this.policyDetailsList = data;
        this.policyDetailsNewList = this.policyDetailsList;
        this.policyDetailsList = this.policyDetailsList.sort((x) => {
          return Number(x.policyStatus.creation);
        });

        this.policyDetailsList = this.policyDetailsList.reverse();
        this.activecount = this.policyDetailsList.length;
      });
  }

  ondisplaySpecificAcount(policyStatus: string) {
    if (this.policyDetailsList.length !== 0) {
      this.policyDetailsNewList = this.policyDetailsList.filter(
        (policy) => policy.policyStatus.label === policyStatus,
      );
    } else {
      this.policyDetailsNewList = POLICIES.filter(
        (policy) => policy.policyStatus.label === policyStatus,
      );
    }
  }

  showTopCenter(severity = "info", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
      life: 1000,
    });
  }

  viewrouterto(policyDetailsList: {
    idDiapazon: string;
    email: string;
    contractNum: string;
    phone: string;
    productname: string;
    pdtcode: string;
    firstname: string;
  }) {
    sessionStorage.setItem("viewdiapazonid", policyDetailsList.idDiapazon);
    sessionStorage.setItem("viewemail", policyDetailsList.email);
    sessionStorage.setItem("productName", policyDetailsList.productname);
    sessionStorage.setItem("productcode", policyDetailsList.pdtcode);
    sessionStorage.setItem("phone", policyDetailsList.phone);
    sessionStorage.setItem("name", policyDetailsList.firstname);

    this.agentpoliciesservice.setContractNum(policyDetailsList.contractNum);
    this.profilePolicyReq.contractNumber = policyDetailsList.contractNum;
    this.profilePolicyReq.customerEmail = policyDetailsList.email;

    this.profilePolicyReq.agentemail = this.agentDtls.nameid;
    this.agentpoliciesservice
      .CustomerPolicy(this.profilePolicyReq)
      .subscribe(async (data) => {
        this.profilePolicyResp = data;
        if (this.profilePolicyResp.apiStatus) {
          this.agentpoliciesservice.setCustomerPolicyDetails(
            this.profilePolicyResp,
          );
          this.agentpoliciesservice.setpolicytypefornavigate(
            this.profilePolicyResp.policyType.toString(),
          );

          if (
            this.profilePolicyResp.policyType.toString() ===
            LifeNonlife.life.toString()
          ) {
            this.router.navigate([
              "/Policies/ManagePolicies/ManagePolicyViewLife",
            ]);
          } else if (
            this.profilePolicyResp.policyType.toString() ===
              LifeNonlife.nonlife.toString() &&
            policyDetailsList.productname === "AZ APA"
          ) {
            this.router.navigate([
              "/Policies/ManagePolicies/ManagePolicyViewAPA",
            ]);
          } else if (
            this.profilePolicyResp.policyType.toString() ===
              LifeNonlife.nonlife.toString() &&
            policyDetailsList.productname === "AZ Assurance Auto"
          ) {
            this.router.navigate([
              "/Policies/ManagePolicies/ManagePolicyViewAuto",
            ]);
          }
        }
      });
  }

  onShare(contractNumber: string) {
    this.agentpoliciesservice.setContractNum(contractNumber);
    this.dialog.open(PolicyMngpolicyShareComponent, {
      data: { contractNumber },
    });
  }

  onClaim(
    contractNumber: string,
    firstname: string,
    lastname: string,
    product: string,
    code: string,
    customeremail: string,
    label: string,
  ) {
    sessionStorage.setItem("contno", contractNumber);
    sessionStorage.setItem("fstnam", firstname);
    sessionStorage.setItem("lstnam", lastname);
    sessionStorage.setItem("codepdt", code);
    sessionStorage.setItem("pdt", product);
    sessionStorage.setItem("mail", customeremail);
    sessionStorage.setItem("pdtlbl", label);

    this.agentpoliciesservice.setContractNum(contractNumber);

    this.profilePolicyReq.agentemail = this.agentDtls.nameid;

    this.profilePolicyReq.customerEmail = sessionStorage.getItem("mail") || "";
    this.profilePolicyReq.contractNumber =
      this.agentpoliciesservice.getContractNum();
    this.agentpoliciesservice
      .CustomerPolicy(this.profilePolicyReq)
      .subscribe(async (data) => {
        this.profilePolicyResp = data;
        if (this.profilePolicyResp.apiStatus) {
          this.agentpoliciesservice.setCustomerPolicyDetails(
            this.profilePolicyResp,
          );
          if (this.profilePolicyResp.policyType === LifeNonlife.life) {
            if (code === "91" || code === "12" || code === "92") {
              this.router.navigate(["Policies/ManagePolicyInitiateClaimLife"]);
            }
          } else if (
            this.profilePolicyResp.policyType === LifeNonlife.nonlife
          ) {
            if (product === "AZ APA") {
              this.router.navigate(["Policies/ManagePolicyInitiateClaimApa"]);
            } else if (product === "AZ Assurance Auto") {
              this.router.navigate(["Policies/ManagePolicyInitiateClaimAuto"]);
            }
          }
        }
      });
  }

  fnInputSerach(value: string) {
    this.searchinput = value;
    if (value.length > 0) {
      this.datavisibilty = true;
      if (this.policyDetailsList.length === 0) {
        this.getagentPolicyReq.agentEmail = this.agentDtls.nameid;
        this.agentpoliciesservice
          .AgentPolicy(this.getagentPolicyReq)
          .subscribe((data) => {
            this.policyDetailsList = data;
            this.policyDetailsNewList = this.policyDetailsList;
          });
      } else {
        this.policyDetailsNewList = this.policyDetailsList;
      }
    } else if (value.length === 0) {
      this.datavisibilty = false;
    }
  }

  fnTableRecord(event: { filteredValue: string }) {
    if (this.searchinput.length > 0) {
      const succssmesage = event.filteredValue.length + " Records Found ";
      this.showTopCenter("success", "Success", succssmesage);
    }
  }

  fnCheckShowall(isChecked: boolean, table: Table) {
    if (isChecked) {
      table.reset();
      this.visibility = isChecked;

      this.policyDetailsNewList = this.policyDetailsList;

      const succssmesage = this.policyDetailsNewList.length + " Records Found ";
      this.showTopCenter("success", "Success", succssmesage);
    } else {
      this.visibility = isChecked;
      this.policyDetailsNewList = [];
    }
    this.datavisibilty = isChecked;
  }
}
