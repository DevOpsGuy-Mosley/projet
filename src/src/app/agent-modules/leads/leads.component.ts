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
} from "../models/LeadsDS";
import { LeadsserviceService } from "../services/leadsservice.service";
import { TranslationService, translationsStatus } from "&app/@core/utils";
import { LeadsUploadleadComponent } from "./leads-uploadlead/leads-uploadlead.component";
import { LeadsViewleadComponent } from "./leads-viewlead/leads-viewlead.component";
import { UserService } from "&app/@core/services/user-service";
import { UserModule } from "&app/@shares";
import { StatusClass } from "&app/@core/utils/hanndle-status-class";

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

  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialog,
    private leadsservice: LeadsserviceService,
    private messageService: MessageService,
    private translationService: TranslationService,
    private userService: UserService,
  ) {}

  ngOnInit() {
    this.translationService.handleTranslation();
    this.agentDtls = this.userService.getUserInfos();
    this.getLeadsList();
  }

  getLeadsList() {
    this.getAllleadReq.agentEmailID = this.agentDtls.nameid;
    this.leadsservice.getAllLeads().subscribe(async (data) => {
      this.getAllleadResp = data;
      this.leadsList = this.getAllleadResp.leadDetailslist;
      this.leadsAllnewList = this.leadsList;
    });
  }

  displayingStatus(status: string): string {
    const langage = localStorage.getItem("lang") || "fr";
    return translationsStatus[langage][status] || "";
  }

  fnInputSerach(value: string) {
    this.searchinput = value;
    if (value.length > 0) {
      this.datavisibilty = true;
      if (this.leadsList.length === 0) {
        this.getAllleadReq.agentEmailID = this.agentDtls.nameid;
        this.leadsservice.getAllLeads().subscribe(async (data) => {
          this.getAllleadResp = data;
          if (this.getAllleadResp.apistatus) {
            this.leadsList = this.getAllleadResp.leadDetailslist;
            this.leadsAllnewList = this.leadsList;
            this.totalLeads = this.leadsList.length;
          }
        });
      } else {
        this.leadsAllnewList = this.leadsList;
      }
    } else if (value.length === 0) {
      this.datavisibilty = false;
    }
  }

  fnTableRecord(event: { filteredValue: string }) {
    if (this.searchinput.length > 0) {
      const succssmesage = event.filteredValue.length + " Records Found ";
      this.showTopCenter("success", "Success", succssmesage); // count of displayed rows
    }
  }
  visibility: boolean;
  fnCheckShowall(d: boolean, table: Table) {
    if (d) {
      table.reset();
      this.visibility = d;
      table._sortField = "leadID";
      table._sortOrder = -1;
      this.leadsList = this.getAllleadResp.leadDetailslist;
      this.leadsAllnewList = this.leadsList;

      const succssmesage = this.leadsAllnewList.length + " Records Found ";
      this.showTopCenter("success", "Success", succssmesage);
    } else {
      this.visibility = d;
      this.leadsAllnewList = [];
    }
    this.datavisibilty = d;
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

    dialogRef.afterClosed().subscribe(() => {
      this.leadsservice.getAllLeads().subscribe(async (data) => {
        this.getAllleadResp = data;
        if (this.getAllleadResp.apistatus) {
          this.leadsList = this.getAllleadResp.leadDetailslist;
          this.leadsAllnewList = this.leadsList;
          this.totalLeads = this.leadsList.length;
        }
      });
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

    dialogRef.afterClosed().subscribe(() => {
      this.leadsservice.getAllLeads().subscribe(async (data) => {
        this.getAllleadResp = data;
        if (this.getAllleadResp.apistatus) {
          this.leadsList = this.getAllleadResp.leadDetailslist;
          this.leadsAllnewList = this.leadsList;
        }
      });
    });
  }

  getStatusClass(status: string) {
    const { statusClassValue } = StatusClass(status);

    this.statusClassValue = statusClassValue;
    return statusClassValue;
  }
}
