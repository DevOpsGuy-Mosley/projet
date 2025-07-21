import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { MessageService } from "primeng/api";

import {
  PATH_LEAD,
  TranslationService,
  translationsStatus,
} from "&app/@core/utils";

import { UserService } from "&app/@core/services/user-service";
import { UserModule } from "&app/@shares";
import { StatusClass } from "&app/@core/utils/hanndle-status-class";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import {
  LEAD_COLUNMS,
  LEAD_FILTER_FIELDS,
  LEAD_CLICKABLE_FIELDS,
  LEAD_SORT_FIELD,
} from "&app/@shares/constants/lead";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { Router } from "@angular/router";
import {
  AddleadInfo,
  GetAllleadReq,
  GetAllLeadResp,
  LeadsModels,
  LeadsSatus,
} from "&app/agent-modules/models";
import { LeadsserviceService } from "&app/agent-modules/services/leadsservice.service";
import { LeadsUploadleadComponent } from "../leads-uploadlead/leads-uploadlead.component";
@Component({
  selector: "app-leads-list",
  templateUrl: "./leads-list.component.html",
  styleUrl: "./leads-list.component.scss",
  providers: [MessageService],
})
export class LeadsListComponent implements OnInit {
  datavisibilty = false;
  colunms = LEAD_COLUNMS;
  filterFields = LEAD_FILTER_FIELDS;
  clickableFields = LEAD_CLICKABLE_FIELDS;
  sortField = LEAD_SORT_FIELD;

  totalLeads: number;

  agentDtls: UserModule;

  getAllleadReq: GetAllleadReq = {
    agentCode: "",
    agentEmailID: "",
  };
  searchinput = "";
  satus: LeadsSatus;

  getAllLeadResp: GetAllLeadResp;
  addleadInfo: AddleadInfo[] = [];
  leadsList: LeadsModels[] = [];
  statusClassValue = "";
  leadsAllnewList: LeadsModels[] = [];

  FGleads: FormGroup;
  isChecked = true;

  constructor(
    private formBuilder: FormBuilder,
    private leadsservice: LeadsserviceService,
    private messageService: MessageService,
    private translationService: TranslationService,
    private userService: UserService,
    private _dialogService: DialogService,
    private basicLoaderService: BasicLoaderService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.FGleads = this.formBuilder.group({
      searchFormControl: new FormControl(""),
    });
    this.translationService.handleTranslation();
    this.agentDtls = this.userService.getUserInfos();
    this.getLeads();
  }

  getLeads() {
    this.basicLoaderService.handleBundleLoading(true);
    this.leadsservice.getAllLeads().subscribe({
      next: (data) => {
        this.basicLoaderService.handleBundleLoading(false);
        this.getAllLeadResp = data;
        if (this.getAllLeadResp.apistatus) {
          this.leadsList = this.getAllLeadResp.leadDetailslist;
          this.leadsAllnewList = this.leadsList;
          this.totalLeads = this.leadsList.length;
        }
      },
      error: () => {
        this.basicLoaderService.handleBundleLoading(false);
      },
    });
  }

  getLeadsByStore() {
    this.getAllleadReq.agentEmailID = this.agentDtls.nameid;
    this.leadsservice.getLeadsByStore().subscribe(async (leads) => {
      this.leadsList = leads;
      this.leadsAllnewList = this.leadsList;
    });
  }

  displayingStatus(status: string): string {
    const langage = localStorage.getItem("lang") || "fr";
    return translationsStatus[langage][status] || "";
  }

  onClickInputSerach() {
    this.isChecked = false;
  }

  handleFieldClick(customerDetailsSelected: {
    item: LeadsModels;
    field: string;
  }) {
    if (customerDetailsSelected.field === "view") {
      this.handleLeadView(customerDetailsSelected.item.leadID);
    }
  }

  handleInputSerach(isSearchTrigger: boolean) {
    if (isSearchTrigger) {
      this.datavisibilty = true;
      if (this.leadsList.length === 0) {
        this.getAllleadReq.agentEmailID = this.agentDtls.nameid;
        this.getLeadsByStore();
      } else {
        this.leadsAllnewList = this.leadsList;
      }
    } else if (!isSearchTrigger) {
      this.datavisibilty = false;
    }
  }

  handleCheckShowall(checked: boolean) {
    this.isChecked = checked;

    if (checked) {
      this.getLeadsByStore();
    } else {
      this.leadsAllnewList = [];
    }
    this.datavisibilty = checked;
  }

  showTopCenter(summary: string, detail: string, severity = "info") {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
      life: 1000,
    });
  }

  addLead() {
    this.router.navigate([PATH_LEAD.addLead]);
  }

  uploaddLead() {
    this._dialogService.showDialog(LeadsUploadleadComponent);
  }

  handleLeadView(leadID: string) {
    this.leadsservice.setAllLeadsData(this.getAllLeadResp);
    this.leadsservice.setLeadID(leadID);
    this.router.navigate([PATH_LEAD.editLead(leadID)]);
  }

  getStatusClass(status: string) {
    const { statusClassValue } = StatusClass(status);
    this.statusClassValue = statusClassValue;
    return statusClassValue;
  }
}
