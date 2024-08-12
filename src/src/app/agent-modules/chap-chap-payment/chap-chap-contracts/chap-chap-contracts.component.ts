import { UserService } from "&app/@core/services/user-service";
import { TranslationService } from "&app/@core/utils";
import {
  filterPoliciesDetails,
  // handlePoliciesToTableData,
  handlerPolicyDetailsFormat,
} from "&app/@core/utils/handler-policy-details-format";
import {
  CARDS_DATA,
  CLICKABLE_FIELDS,
  COLUNMS,
  FILTER_FIELDS,
  SORT_FIELD,
} from "&app/@shares/constants/policies";
import { UserModule } from "&app/@shares/models";
import {
  GetagentPolicyReq,
  PolicyDetails,
  // PolicyStatusEnum,
} from "&app/agent-modules/models/AgentPoliciesDS";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
// import { PoliciesService } from "&app/agent-modules/services/chap-chap/policies/policies.service";
import { DatePipe } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";

@Component({
  selector: "app-chap-chap-contracts",
  templateUrl: "./chap-chap-contracts.component.html",
  styleUrls: ["./chap-chap-contracts.component.scss"],
})
export class ChapChapContractsComponent implements OnInit {
  searchContractForms: FormGroup = this.formBuilder.group({
    searchFormControl: [""],
  });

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

  cardsData = CARDS_DATA;
  colunms = COLUNMS;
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
  ) {
    this.translationService.handleTranslation();
  }

  ngOnInit() {
    this.agentDetails = this.userService.getUserInfos();
    this.getagentPolicyReq.agentEmail = this.agentDetails.nameid;
    this.getChapChapPolicy();
  }

  getChapChapPolicy() {
    this.agentpoliciesservice
      .getAgentPolicy(this.getagentPolicyReq)
      .subscribe((data) => {
        const { PoliciesToTableData, policyDetailsList } =
          handlerPolicyDetailsFormat(data, this.datepipe);
        this.policies = PoliciesToTableData;
        this.policyDetailsList = policyDetailsList;

        const {
          contractActif,
          nextRenewals,
          contractUnderWritten,
          cardsDatas,
        } = filterPoliciesDetails(policyDetailsList, this.cardsData);
        this.activecount = contractActif.length;
        this.renewalcount = nextRenewals.length;
        this.maturecount = contractUnderWritten.length;
        this.cardsData = cardsDatas;
      });
  }

  ondisplaySpecificAcount(policyStatus: string) {
    console.log("policyStatus", policyStatus);
    if (this.policies.length !== 0) {
      // const policyDetails = this.policies.filter(
      //   (policy) => policy.policyStatus.label === policyStatus,
      // );
      // policyDetails.map((value) => {
      //   this.policies = handlePoliciesToTableData(value);
      // });
    }
    console.log("policies", this.policies);
  }

  onClickInputSerach() {
    this.isChecked = true;
  }

  fnCheckShowall(isChecked: boolean) {
    this.isChecked = isChecked;
    console.log("is isChecked", this.isChecked);
    this.getChapChapPolicy();
  }

  fnInputSerach(event: boolean) {
    console.log("fnInputSerach event", event);
    this.getChapChapPolicy();
  }

  onFieldClick(event: any): void {
    console.log("Field clicked:", event);
    // Add your custom logic here
  }
}
