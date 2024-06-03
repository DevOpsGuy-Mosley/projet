import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/leads/leads.component.ts
=======
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/leads/leads.component.ts
import { MessageService } from "primeng/api";
import { LeadsAddleadComponent } from "./leads-addlead/leads-addlead.component";
import {
  AddleadInfo,
  GetAllleadReq,
  GetAllLeadResp,
  LeadsModels,
  LeadsSatus,
} from "../../models/LeadsDS";
import { LeadsserviceService } from "../../services/leadsservice.service";
import { TranslationService, translationsStatus } from "&app/@core/utils";
import { LeadsUploadleadComponent } from "./leads-uploadlead/leads-uploadlead.component";
import { LeadsViewleadComponent } from "./leads-viewlead/leads-viewlead.component";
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

@Component({
  selector: "app-leads",
  templateUrl: "./leads.component.html",
  styleUrls: ["./leads.component.scss"],
  providers: [MessageService],
})
export class LeadsComponent implements OnInit {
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

  FGleads = this.formBuilder.group({
    searchFormControl: new FormControl(""),
  });

  isChecked = true;

  constructor(
    private formBuilder: FormBuilder,
    private leadsservice: LeadsserviceService,
    private messageService: MessageService,
    private translationService: TranslationService,
    private userService: UserService,
    private _dialogService: DialogService,
    private basicLoaderService: BasicLoaderService,
  ) {}

  ngOnInit() {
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

  showTopCenter(severity = "info", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
      life: 1000,
    });
  }

  addLead() {
    const dialogRef = this._dialogService.showDialog(LeadsAddleadComponent);

    dialogRef.afterClosed().subscribe((isUpdateData) => {
      if (isUpdateData) {
        this.getLeads();
      }
    });
  }

  uploaddLead() {
    this._dialogService.showDialog(LeadsUploadleadComponent);
  }

  handleLeadView(leadID: string) {
    this.leadsservice.setAllLeadsData(this.getAllLeadResp);
    this.leadsservice.setLeadID(leadID);

    const dialogRef = this._dialogService.showDialog(LeadsViewleadComponent);

    dialogRef.afterClosed().subscribe((isUpdateData) => {
      if (isUpdateData) {
        this.getLeads();
      }
    });
  }

  getStatusClass(status: string) {
    const { statusClassValue } = StatusClass(status);
    this.statusClassValue = statusClassValue;
    return statusClassValue;
  }
}
