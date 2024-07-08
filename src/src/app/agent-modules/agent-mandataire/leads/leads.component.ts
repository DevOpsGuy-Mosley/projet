import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { MessageService } from "primeng/api";
import { Table } from "primeng/table";
import { LeadsAddleadComponent } from "./leads-addlead/leads-addlead.component";
import {
  AddleadInfo,
  GetAllleadReq,
  GetAllleadResp,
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

@Component({
  selector: "app-leads",
  templateUrl: "./leads.component.html",
  styleUrls: ["./leads.component.scss"],
  providers: [MessageService],
})
export class LeadsComponent implements OnInit {
  datavisibilty = false;
  totalLeads: number;

  agentDtls: UserModule;

  getAllleadReq: GetAllleadReq = {
    agentCode: "",
    agentEmailID: "",
  };
  searchinput = "";
  satus: LeadsSatus;

  getAllleadResp: GetAllleadResp;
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
    private dialog: MatDialog,
    private leadsservice: LeadsserviceService,
    private messageService: MessageService,
    private translationService: TranslationService,
    private userService: UserService,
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
        this.getAllleadResp = data;
        if (this.getAllleadResp.apistatus) {
          this.leadsList = this.getAllleadResp.leadDetailslist;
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

  fnInputSerach(event: Event) {
    const value = (event.target as HTMLTextAreaElement).value;
    if (value.length > 0) {
      this.searchinput = value;
      this.datavisibilty = true;
      if (this.leadsList.length === 0) {
        this.getAllleadReq.agentEmailID = this.agentDtls.nameid;
        this.getLeadsByStore();
      } else {
        this.leadsAllnewList = this.leadsList;
      }
    } else if (value.length === 0) {
      this.datavisibilty = false;
    }
  }

  fnCheckShowall(checked: boolean, table: Table) {
    this.isChecked = checked;

    if (checked) {
      table.reset();
      table._sortField = "leadID";
      table._sortOrder = -1;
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
    const dialogRef = this.dialog.open(LeadsAddleadComponent, {
      width: "100%",
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((isUpdateData) => {
      if (isUpdateData) {
        this.getLeads();
      }
    });
  }

  uploaddLead() {
    this.dialog.open(LeadsUploadleadComponent, {
      width: "40%",
      disableClose: true,
    });
  }

  fnView(leadID: string) {
    this.leadsservice.setAllLeadsData(this.getAllleadResp);
    this.leadsservice.setLeadID(leadID);
    const dialogRef = this.dialog.open(LeadsViewleadComponent, {
      width: "100%",
      disableClose: true,
    });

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
