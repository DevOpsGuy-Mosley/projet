import { UserService } from "&app/@core/services/user-service";
import { PATH_CUSTOMER_ZONE } from "&app/@core/utils";
import { QuotecustomerquryData, UserModule } from "&app/@shares";
import { CustomerDetails } from "&app/agent-modules/models/AgentPoliciesDS";
import {
  SubmitQueryReq,
  SubmitaQueryResp,
} from "&app/agent-modules/models/QueryDS";
import { QueryServiceService } from "&app/agent-modules/services/query-service.service";
import { Component, Inject, OnInit, TrackByFunction } from "@angular/core";
import { FormBuilder, FormControl, Validators } from "@angular/forms";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/customer-zone/cstmzone-cstmqueries-crtquery/cstmzone-cstmqueries-crtquery.component.ts
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { Router } from "@angular/router";
=======
import { MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA, MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/customer-zone/cstmzone-cstmqueries-crtquery/cstmzone-cstmqueries-crtquery.component.ts
import { MessageService } from "primeng/api";

@Component({
  selector: "app-cstmzone-cstmqueries-crtquery",
  templateUrl: "./cstmzone-cstmqueries-crtquery.component.html",
  styleUrls: ["./cstmzone-cstmqueries-crtquery.component.scss"],
  providers: [MessageService],
})
export class CstmzoneCstmqueriesCrtqueryComponent implements OnInit {
  submitdisable = false;

  searchInput = new FormControl("", [Validators.required]);
  myFormCreateNewQuery = this.formBuilder.group({
    firstNameFormControl: ["", Validators.required],
    lastNameFormControl: ["", Validators.required],
    phNoFormControl: ["", Validators.required],
    emailFormControl: ["", Validators.required],
    policyNoFormContol: ["", Validators.required],
    queryFormContol: ["", Validators.required],
    slaCategory: ["", Validators.required],
  });

  customerdetails: CustomerDetails[] = [];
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
  customernewdetails: CustomerDetails[] = [];

  agentDtls: UserModule;
  submitQueryReq: SubmitQueryReq = {
    customerEmail: "",

    customerQuery: "",
    queriesType: 0,
    slaCategory: 0,
  };
  submitaQueryResp: SubmitaQueryResp;
  hideRequired = true;

  slaCategories = [
    { label: "ACCIDENT", value: 0 },
    { label: "AddPolicy", value: 1 },
    { label: "AUTO", value: 2 },
    { label: "FUNERAL", value: 3 },
    { label: "Information", value: 4 },
    { label: "MOTO", value: 5 },
    { label: "SAVING", value: 6 },
    { label: "Complaint", value: 7 },
  ];

  constructor(
    public dialogRef: MatDialogRef<unknown>,
    private formBuilder: FormBuilder,
    private queryService: QueryServiceService,
    private route: Router,
    private messageService: MessageService,
    private userService: UserService,
    @Inject(MAT_DIALOG_DATA)
    public data: { component: unknown; data: QuotecustomerquryData },
  ) {}

  ngOnInit(): void {
    this.agentDtls = this.userService.getUserInfos();
    this.myFormCreateNewQuery.patchValue({
      firstNameFormControl: this.data?.data?.firstname ?? "",
      lastNameFormControl: this.data?.data?.lastname ?? "",
      phNoFormControl: this.data?.data?.phone ?? "",
      emailFormControl: this.data?.data?.email ?? "",
      policyNoFormContol: this.data?.data?.idDiapazon ?? "",
    });
  }

  handleStatusTrackBy: TrackByFunction<{ label: string; value: number }> = (
    index,
    status,
  ) => status.value;

  onCancel() {
    this.dialogRef.close(CstmzoneCstmqueriesCrtqueryComponent);
  }

  onSubmit() {
    this.submitdisable = true; // this.submitQueryReq.agentId = this.agentDtls.codedp;
    this.submitQueryReq.customerEmail =
      sessionStorage.getItem("getquotecustomeremail") || "";
    this.submitQueryReq.customerQuery =
      this.myFormCreateNewQuery.value.queryFormContol;

    const { slaCategory, queryFormContol } = this.myFormCreateNewQuery.value;
    const data = {
      customerEmail: this?.data?.data?.email,
      customerQuery: queryFormContol,
      queriesType: 1,
      slaCategory: Number(slaCategory),
    };

    this.queryService.SubmitQuery(data).subscribe(async (data) => {
      this.submitaQueryResp = data;
      if (this.submitaQueryResp.apiStatus) {
        this.route.navigate([PATH_CUSTOMER_ZONE.queries]);
        this.dialogRef.close(CstmzoneCstmqueriesCrtqueryComponent);
      }
    });
  }

  showTopCenter(severity = "success", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
      life: 5000,
    });
  }

  clear() {
    this.messageService.clear();
  }
}
