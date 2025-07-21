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

  getAgentPolicyByStore() {
    this.agentpoliciesservice.getAgentPolicyByStore().subscribe((data) => {
      if (data) {
        this.handlerPolicyDetailsFormats(data);
      }
    });
  }

  handlerPolicyDetailsFormats(data: string) {
    const { PoliciesToTableData, policyDetailsList } =
      handlerPolicyDetailsFormat(data, this.datepipe);
    this.policyDetailsToTable = PoliciesToTableData;

    this.policyDetailsList = policyDetailsList;

    this.activecount = this.policyDetailsList.length;
    this.policyDetailsList = this.policyDetailsList.sort(
      (a, b) => Number(b.id) - Number(a.id),
    );
    this.policyDetailsNewList = this.policyDetailsList;

    this.policyDetailsList.forEach((value) => {
      this.handlePoliciesToTableData(value);
    });

    this.filterPoliciesDetails();
  }

  handlePoliciesToTableData(policyDetails: PolicyDetails) {
    const status =
      policyDetails.policyStatus.label === PolicyStatusEnum.ACTIF
        ? "act"
        : policyDetails.policyStatus.label === PolicyStatusEnum.UNDERWRITTEN
          ? "mature"
          : PolicyStatusEnum.RENEWALS
            ? "renew"
            : "";

    const newData: PolicyDetailsToTableData = {
      id: policyDetails.id ?? 0,
      contractNumber: policyDetails?.contractNumber ?? "",
      dateOfEffect: policyDetails?.dateEndEffect ?? "",
      dateEndEffect: policyDetails?.dateOfEffect ?? "",
      idDiapazon: policyDetails?.customer?.idDiapazon,
      nonLifeProduct: policyDetails?.nonLifeProduct,
      productModelCode: policyDetails?.productModel?.code,
      status: status,
      expiration: policyDetails?.expiration ?? "",
      productModel: policyDetails?.productModel?.label ?? "",
      fullname: `${policyDetails?.customer?.firstname} ${policyDetails?.customer?.lastname}`,
      firstname: policyDetails?.customer?.firstname ?? "",
      lastname: policyDetails?.customer?.lastname ?? "",
      birthdate: (policyDetails?.customer?.birthdate as string) ?? "",
      phone: policyDetails?.customer?.phone ?? "",
      email: policyDetails?.customer?.email ?? "",
    };

    // ✅ Check for duplicate using 'id'
    const exists = this.policyDetailsToTable.some(
      (item) => item.id === newData.id,
    );

    if (!exists) {
      this.policyDetailsToTable = [...this.policyDetailsToTable, newData];
    }
  }
  filterPoliciesDetails() {
    const contractActif = this.policyDetailsList.filter(
      (policy) => policy.policyStatus.label === PolicyStatusEnum.ACTIF,
    );

    const nextRenewals = this.policyDetailsList.filter(
      (policy) => policy.policyStatus.label === PolicyStatusEnum.RENEWALS,
    );

    const contractUnderWritten = this.policyDetailsList.filter(
      (policy) => policy.policyStatus.label === PolicyStatusEnum.UNDERWRITTEN,
    );

    this.activecount = contractActif.length;
    this.renewalcount = nextRenewals.length;
    this.maturecount = contractUnderWritten.length;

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
