import { UserService } from "&app/@core/services/user-service";
import { PATH_PLOLICIES, TranslationService } from "&app/@core/utils";
import {
  filterPoliciesDetails,
  // handlePoliciesToTableData,
  handlerPolicyDetailsFormat,
} from "&app/@core/utils/handler-policy-details-format";
import {
  CARDS_DATA,
  CLICKABLE_FIELDS,
  COLUNMS,
  COLUNMS_CHAP_CHAP,
  FILTER_FIELDS,
  SORT_FIELD,
} from "&app/@shares/constants/policies";
import { UserModule } from "&app/@shares/models";
import { PolicyMngpolicyShareComponent } from "&app/agent-modules/agent-mandataire/policies/policy-mngpolicy-share/policy-mngpolicy-share.component";
import {
  GetagentPolicyReq,
  PolicyDetails,
  PolicyDetailsToTableData,
  PolicyStatusEnum,
  // PolicyStatusEnum,
} from "&app/agent-modules/models/AgentPoliciesDS";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
// import { PoliciesService } from "&app/agent-modules/services/chap-chap/policies/policies.service";
import { DatePipe } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { Router } from "@angular/router";

@Component({
  selector: "app-chap-chap-contracts",
  templateUrl: "./chap-chap-contracts.component.html",
  styleUrls: ["./chap-chap-contracts.component.scss"],
})
export class ChapChapContractsComponent implements OnInit {
  searchContractForms: FormGroup = this.formBuilder.group({
    searchFormControl: [""],
  });
  policyDetailsToTable: PolicyDetailsToTableData[] = [];

  getagentPolicyReq: GetagentPolicyReq = {
    agentEmail: "",
    agentID: 0,
  };

  isChecked = false;
  policyDetailsNewList: any = [];
  activecount = 0;
  renewalcount = 0;
  maturecount = 0;
  searchinput = "";
  datavisibilty = false;

  cardsData = CARDS_DATA;
  colunms = COLUNMS_CHAP_CHAP;
  filterFields = FILTER_FIELDS;
  clickableFields = CLICKABLE_FIELDS;
  sortField = SORT_FIELD;

  policies: any[];
  agentDetails: UserModule;
  policyDetailsList: PolicyDetails[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private translationService: TranslationService,
    private userService: UserService,
    private agentpoliciesservice: AgentpoliciesServiceService,
    private datepipe: DatePipe,
    private router: Router,
    private dialog: MatDialog,
  ) {
    this.translationService.handleTranslation();
  }

  ngOnInit() {
    this.agentDetails = this.userService.getUserInfos();
    this.getagentPolicyReq.agentEmail = this.agentDetails.nameid;
    this.getAgentPolicy();
  }

  getAgentPolicy() {
    this.agentpoliciesservice
      .getAgentPolicy(this.getagentPolicyReq)
      .subscribe((data) => {
        if (data) {
          if (data) {
            this.handlerPolicyDetailsFormats(data);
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
    const newData = {
      id: policyDetails.id ?? 0,
      contractNumber: policyDetails.contractNumber ?? "",
      dateOfEffect: (policyDetails.dateEndEffect as string) ?? "",
      dateEndEffect: (policyDetails.dateOfEffect as string) ?? "",
      idDiapazon: policyDetails.customer.idDiapazon,
      nonLifeProduct: policyDetails.nonLifeProduct,
      productModelCode: policyDetails.productModel.code,
      status: status,
      expiration: (policyDetails.expiration as string) ?? "",
      productModel: policyDetails.productModel.label ?? "",
      fullname:
        `${policyDetails.customer.firstname}  ${policyDetails.customer.lastname}` ??
        "",
      firstname: policyDetails.customer.firstname ?? "",
      lastname: policyDetails.customer.lastname ?? "",
      birthdate: (policyDetails.customer.birthdate as string) ?? "",
      phone: policyDetails.customer.phone ?? "",
      email: policyDetails.customer.email ?? "",
    };

    this.policyDetailsToTable = [...this.policyDetailsToTable, ...[newData]];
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
    });
  }

  ondisplaySpecificAcount(policyStatus: string) {
    if (this.policyDetailsList.length !== 0) {
      this.policyDetailsNewList = this.policyDetailsList.filter(
        (policy) => policy.policyStatus.label === policyStatus,
      );
    }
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

  viewrouterto(policyDetailsList: PolicyDetailsToTableData) {
    console.log(policyDetailsList);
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

  // fnCheckShowall(isChecked: boolean) {
  //   this.isChecked = isChecked;
  //   console.log("is isChecked", this.isChecked);
  //   this.getChapChapPolicy();
  // }

  // fnInputSerach(event: boolean) {
  //   console.log("fnInputSerach event", event);
  //   this.getChapChapPolicy();
  // }

  onFieldClick(event: any): void {
    console.log("Field clicked:", event);
    // Add your custom logic here
  }
}
