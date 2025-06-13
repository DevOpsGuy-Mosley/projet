import { UserService } from "&app/@core/services/user-service";
import { TranslationService } from "&app/@core/utils";
import { handlerPolicyDetailsFormat } from "&app/@core/utils/handler-policy-details-format";
import {
  CARDS_DATA,
  CLICKABLE_FIELDS,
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
} from "&app/agent-modules/models/AgentPoliciesDS";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { DatePipe } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";

@Component({
  selector: "app-chap-chap-contracts",
  templateUrl: "./chap-chap-contracts.component.html",
  styleUrls: ["./chap-chap-contracts.component.scss"],
})
export class ChapChapContractsComponent implements OnInit {
  searchContractForms: FormGroup;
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
    private dialog: MatDialog,
  ) {
    this.translationService.handleTranslation();
  }

  ngOnInit() {
    this.searchContractForms = this.formBuilder.group({
      searchFormControl: [""],
    });
    this.agentDetails = this.userService.getUserInfos();
    this.getagentPolicyReq.agentEmail = this.agentDetails.nameid;
    this.getAgentPolicy();
  }

  getAgentPolicy() {
    this.agentpoliciesservice
      .getAgentPolicy(this.getagentPolicyReq)
      .subscribe((data) => {
        if (data) {
          this.handlerPolicyDetailsFormats(data);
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

  handlerPolicyDetailsFormats(data: string): void {
    const { PoliciesToTableData, policyDetailsList } =
      handlerPolicyDetailsFormat(data, this.datepipe);

    this.setPolicyDetailsTable(PoliciesToTableData);
    this.setPolicyDetailsList(policyDetailsList);

    this.processPolicyDetailsList();

    this.filterPoliciesDetails();
  }

<<<<<<< HEAD:src/src/app/agent-modules/chap-chap-payment/chap-chap-contracts/chap-chap-contracts.component.ts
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
      fullname: `${policyDetails.customer.firstname}  ${policyDetails.customer.lastname}`,
      firstname: policyDetails.customer.firstname ?? "",
      lastname: policyDetails.customer.lastname ?? "",
      birthdate: (policyDetails.customer.birthdate as string) ?? "",
      phone: policyDetails.customer.phone ?? "",
      email: policyDetails.customer.email ?? "",
=======
  private setPolicyDetailsTable(tableData: any): void {
    this.policyDetailsToTable = tableData;
  }

  private setPolicyDetailsList(list: any[]): void {
    this.policyDetailsList = list;
    this.activecount = list.length;
    this.policyDetailsList = this.sortByDescendingId(list);
    this.policyDetailsNewList = this.policyDetailsList;
  }

  private sortByDescendingId(list: any[]): any[] {
    return list.sort((a, b) => Number(b.id) - Number(a.id));
  }

  private processPolicyDetailsList(): void {
    this.policyDetailsList.forEach((value) => {
      this.handlePoliciesToTableData(value);
    });
  }

  handlePoliciesToTableData(policyDetails: PolicyDetails): void {
    const {
      policyStatus,
      id,
      contractNumber,
      dateEndEffect,
      dateOfEffect,
      customer,
      nonLifeProduct,
      productModel,
      expiration,
    } = policyDetails;

    const statusMap: Record<PolicyStatusEnum, string> = {
      [PolicyStatusEnum.ACTIF]: "act",
      [PolicyStatusEnum.UNDERWRITTEN]: "mature",
      [PolicyStatusEnum.RENEWALS]: "renew",
>>>>>>> bf4e2400 (feat(config): restructuring chap-chap architecture):src/src/app/agent-modules/agent-sales/chap-chap-contracts/chap-chap-contracts.component.ts
    };

    const status = statusMap[policyStatus.label as PolicyStatusEnum] ?? "";

    const newData: PolicyDetailsToTableData = {
      id: id ?? 0,
      contractNumber: contractNumber ?? "",
      dateOfEffect: (dateEndEffect as string) ?? "",
      dateEndEffect: (dateOfEffect as string) ?? "",
      idDiapazon: customer?.idDiapazon ?? "",
      nonLifeProduct: nonLifeProduct ?? false,
      productModelCode: productModel?.code ?? 0,
      status,
      expiration: (expiration as string) ?? "",
      productModel: productModel?.label ?? "",
      fullname:
        `${customer?.firstname ?? ""} ${customer?.lastname ?? ""}`.trim(),
      firstname: customer?.firstname ?? "",
      lastname: customer?.lastname ?? "",
      birthdate: (customer?.birthdate as string) ?? "",
      phone: customer?.phone ?? "",
      email: customer?.email ?? "",
    };

    this.policyDetailsToTable = [...this.policyDetailsToTable, newData];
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

<<<<<<< HEAD:src/src/app/agent-modules/chap-chap-payment/chap-chap-contracts/chap-chap-contracts.component.ts
  handleCardsData() {
    this.cardsData.forEach((value) => {
      if (value.type === PolicyStatusEnum.ACTIF) {
        value.value = this.activecount;
      } else if (value.type === PolicyStatusEnum.RENEWALS) {
        value.value = this.renewalcount;
      } else if (value.type === PolicyStatusEnum.UNDERWRITTEN) {
        value.value = this.maturecount;
=======
  handleCardsData(): void {
    this.cardsData.forEach((card) => {
      switch (card.type) {
        case PolicyStatusEnum.ACTIF:
          card.value = this.activecount;
          break;
        case PolicyStatusEnum.RENEWALS:
          card.value = this.renewalcount;
          break;
        case PolicyStatusEnum.UNDERWRITTEN:
          card.value = this.maturecount;
          break;
>>>>>>> bf4e2400 (feat(config): restructuring chap-chap architecture):src/src/app/agent-modules/agent-sales/chap-chap-contracts/chap-chap-contracts.component.ts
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

  onFieldClick(event: any): void {
    console.log("Field clicked:", event);
  }
}
