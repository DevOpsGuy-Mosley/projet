import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { Router } from "@angular/router";
import { MessageService } from "primeng/api";
import { ValidateOtpResp } from "&app/@core/auth/Model/authModelDS";
import {
  CustomerDetails,
  GetagentPolicyReq,
  LifeNonlife,
  OperationEntity,
  PolicyDetails,
  PolicyDetailsToTableData,
  PolicyotpGenerateReq,
  Policystatus,
  PolicyStatusEnum,
  ProductModel,
  ProductType,
  ProfilePolicyReq,
  ProfilePolicyResp,
} from "../../../models/AgentPoliciesDS";
import { PolicyMngpolicyShareComponent } from "../policy-mngpolicy-share/policy-mngpolicy-share.component";

import { AgentpoliciesServiceService } from "../../../services/agentpolicies-service.service";
import { UserModule } from "&app/@shares";
import { UserService } from "&app/@core/services/user-service";
import { PATH_PLOLICIES } from "&app/@core/utils";
import { DatePipe } from "@angular/common";
import {
  CARDS_DATA,
  COLUNMS,
  FILTER_FIELDS,
  CLICKABLE_FIELDS,
  SORT_FIELD,
} from "&app/@shares/constants/policies";
import { handlerPolicyDetailsFormat } from "&app/@core/utils/handler-policy-details-format";
import { MatDialog } from "@angular/material/dialog";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { Observable } from "rxjs";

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
  policyDetailsToTable: PolicyDetailsToTableData[] = [];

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
  isChecked = true;

  myFormCustomerSrch: FormGroup;

  cardsData = CARDS_DATA;
  colunms = COLUNMS;
  filterFields = FILTER_FIELDS;
  clickableFields = CLICKABLE_FIELDS;
  sortField = SORT_FIELD;

  constructor(
    private agentpoliciesservice: AgentpoliciesServiceService,
    private router: Router,
    private dialog: MatDialog,
    private messageService: MessageService,
    private formBuilder: FormBuilder,
    private userService: UserService,
    private datepipe: DatePipe,
    private basicLoaderService: BasicLoaderService,
  ) {
    this.myFormCustomerSrch = this.formBuilder.group({
      searchFormControl: new FormControl(""),
    });
  }

  ngOnInit() {
    this.agentDtls = this.userService.getUserInfos();
    this.getagentPolicyReq.agentEmail = this.agentDtls.nameid;

    this.getAgentPolicy();
  }

  getAgentPolicy() {
    this.basicLoaderService.handleBundleLoading(true);
    this.agentpoliciesservice
      .getAgentPolicy(this.getagentPolicyReq)
      .subscribe((data) => {
        if (data) {
          if (data) {
            this.handlerPolicyDetailsFormats(data);
            this.basicLoaderService.handleBundleLoading(false);
          }
        }
      });
  }

  getAgentPolicyByStore(): void {
    this.fetchAgentPolicy(() =>
      this.agentpoliciesservice.getAgentPolicyByStore(),
    );
  }

  /**
   * Generic handler for fetching and processing policy data
   */
  private fetchAgentPolicy(apiCall: () => Observable<string>): void {
    this.basicLoaderService.handleBundleLoading(true);

    apiCall().subscribe({
      next: (data) => {
        if (data) {
          this.processPolicyData(data);
        }
      },
      complete: () => this.basicLoaderService.handleBundleLoading(false),
      error: () => this.basicLoaderService.handleBundleLoading(false),
    });
  }

  /**
   * Transforms and stores policy details
   */
  private processPolicyData(data: string): void {
    const { policyDetailsList } = handlerPolicyDetailsFormat(
      data,
      this.datepipe,
    );

    this.policyDetailsToTable = [];
    this.policyDetailsList = [...policyDetailsList].sort(
      (a, b) => Number(b.id) - Number(a.id),
    );
    this.policyDetailsNewList = [...this.policyDetailsList];
    this.activecount = this.policyDetailsList.length;

    this.policyDetailsList.forEach((policy) => this.addPolicyToTable(policy));
    this.filterPoliciesDetails();
  }

  /**
   * Adds a policy to the table if it doesn't already exist
   */
  private addPolicyToTable(policy: PolicyDetails): void {
    const status = this.mapStatus(policy.policyStatus.label);

    const newData: PolicyDetailsToTableData = {
      id: policy.id ?? 0,
      contractNumber: policy.contractNumber ?? "",
      dateOfEffect: policy.dateEndEffect ?? "",
      dateEndEffect: policy.dateOfEffect ?? "",
      idDiapazon: policy.customer?.idDiapazon,
      nonLifeProduct: policy.nonLifeProduct,
      productModelCode: policy.productModel?.code,
      status: status,
      expiration: policy.expiration ?? "",
      productModel: policy.productModel?.label ?? "",
      fullname: `${policy.customer?.firstname} ${policy.customer?.lastname}`,
      firstname: policy.customer?.firstname ?? "",
      lastname: policy.customer?.lastname ?? "",
      birthdate: (policy.customer?.birthdate as string) ?? "",
      phone: policy.customer?.phone ?? "",
      email: policy.customer?.email ?? "",
    };

    const exists = this.policyDetailsToTable.some(
      (item) => item.contractNumber === newData.contractNumber,
    );

    if (!exists) {
      this.policyDetailsToTable.push(newData);
    }
  }

  /**
   * Maps policy status to internal display format
   */
  private mapStatus(label: string): string {
    switch (label) {
      case PolicyStatusEnum.ACTIF:
        return "act";
      case PolicyStatusEnum.UNDERWRITTEN:
        return "mature";
      case PolicyStatusEnum.RENEWALS:
        return "renew";
      default:
        return "";
    }
  }

  /**
   * Filters policy list into status categories and updates counters
   */
  private filterPoliciesDetails(): void {
    const isStatus = (status: string) => (p: PolicyDetails) =>
      p.policyStatus.label === status;

    this.activecount = this.policyDetailsList.filter(
      isStatus(PolicyStatusEnum.ACTIF),
    ).length;
    this.renewalcount = this.policyDetailsList.filter(
      isStatus(PolicyStatusEnum.RENEWALS),
    ).length;
    this.maturecount = this.policyDetailsList.filter(
      isStatus(PolicyStatusEnum.UNDERWRITTEN),
    ).length;

    this.handleCardsData();
  }
  handleCardsData() {
    this.cardsData.map((value) => {
      if (value.type === PolicyStatusEnum.ACTIF) {
        return (value.value = this.activecount);
      } else if (value.type === PolicyStatusEnum.RENEWALS) {
        return (value.value = this.renewalcount);
      } else if (value.type === PolicyStatusEnum.UNDERWRITTEN) {
        return (value.value = this.maturecount);
      }
      return value;
    });
  }

  ondisplaySpecificAcount(policyStatus: string) {
    if (this.policyDetailsList.length !== 0) {
      this.policyDetailsNewList = this.policyDetailsList.filter(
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

  handleFieldClick(policySelected: {
    item: PolicyDetailsToTableData;
    field: string;
  }) {
    if (policySelected.field === "Consult_policy") {
      this.viewrouterto(policySelected.item);
    } else if (policySelected.field === "sharee") {
      this.onShare(policySelected.item.contractNumber);
    }
  }

  onShare(contractNumber: string) {
    this.agentpoliciesservice.setContractNum(contractNumber);
    const dialogRef = this.dialog.open(PolicyMngpolicyShareComponent, {
      data: { contractNumber },
    });

    dialogRef.afterClosed().subscribe(() => {
      this.getAgentPolicy();
    });
  }

  viewrouterto(policyDetailsList: PolicyDetailsToTableData) {
    sessionStorage.setItem("viewdiapazonid", policyDetailsList.idDiapazon);
    sessionStorage.setItem("viewemail", policyDetailsList.email);
    sessionStorage.setItem("productName", policyDetailsList.productModel);
    sessionStorage.setItem(
      "productcode",
      policyDetailsList.productModelCode.toString(),
    );
    sessionStorage.setItem("phone", policyDetailsList.phone);
    sessionStorage.setItem("name", policyDetailsList.firstname);

    this.agentpoliciesservice.setContractNum(policyDetailsList.contractNumber);
    this.profilePolicyReq.contractNumber = policyDetailsList.contractNumber;
    this.profilePolicyReq.customerEmail = policyDetailsList.email;
    this.profilePolicyReq.agentemail = this.agentDtls.nameid;

    if (!policyDetailsList.nonLifeProduct) {
      this.router.navigate([
        PATH_PLOLICIES.managePolicyViewLife(policyDetailsList.contractNumber),
        { email: policyDetailsList.email },
      ]);
    } else if (policyDetailsList.productModel === "AZ APA") {
      this.router.navigate([
        PATH_PLOLICIES.managePolicyViewAPA(policyDetailsList.contractNumber),
        { email: policyDetailsList.email },
      ]);
    } else if (policyDetailsList.productModel === "AZ ASSUR AUTO") {
      this.router.navigate([
        PATH_PLOLICIES.managePolicyViewAuto(policyDetailsList.contractNumber),
        { email: policyDetailsList.email },
      ]);
    } else if (policyDetailsList.productModel === "AZ MOTO") {
      this.router.navigate([
        PATH_PLOLICIES.managePolicyViewMoto(policyDetailsList.contractNumber),
        { email: policyDetailsList.email },
      ]);
    }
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
              this.router.navigate([
                PATH_PLOLICIES.managePolicyInitiateClaimLife,
              ]);
            }
          } else if (
            this.profilePolicyResp.policyType === LifeNonlife.nonlife
          ) {
            if (product === "AZ APA") {
              this.router.navigate([
                PATH_PLOLICIES.managePolicyInitiateClaimApa,
              ]);
            } else if (product === "AZ Assurance Auto") {
              this.router.navigate([
                PATH_PLOLICIES.managePolicyInitiateClaimAuto,
              ]);
            }
          }
        }
      });
  }

  fnInputSerach(isSearch: boolean) {
    if (isSearch) {
      if (this.policyDetailsList.length === 0) {
        this.getAgentPolicyByStore();
      } else {
        this.policyDetailsNewList = this.policyDetailsList;
      }
    } else if (!isSearch) {
      this.datavisibilty = false;
    }
  }

  onClickInputSerach() {
    this.isChecked = false;
  }

  fnCheckShowall(isChecked: boolean) {
    this.isChecked = isChecked;
    if (isChecked) {
      this.getAgentPolicyByStore();
    } else {
      this.policyDetailsNewList = [];
    }
    this.datavisibilty = isChecked;
  }
}
