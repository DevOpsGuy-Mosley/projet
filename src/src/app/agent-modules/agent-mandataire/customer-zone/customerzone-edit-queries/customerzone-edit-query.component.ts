import { UserService } from "&app/@core/services/user-service";
import { PATH_CUSTOMER_ZONE } from "&app/@core/utils";
import { QuotecustomerquryData, UserModule } from "&app/@shares";
import { CustomerDetails } from "&app/agent-modules/models/AgentPoliciesDS";
import {
  SubmitQueryReq,
  SubmitaQueryResp,
} from "&app/agent-modules/models/QueryDS";
import { QueryServiceService } from "&app/agent-modules/services/query-service.service";
import { Component, OnInit, TrackByFunction } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { Router } from "@angular/router";
import { MessageService } from "primeng/api";

@Component({
  selector: "app-customerzone-edit-query",
  templateUrl: "./customerzone-edit-query.component.html",
  styleUrls: ["./customerzone-edit-query.component.scss"],
  providers: [MessageService],
})
export class CustomerzoneEditQueryComponent implements OnInit {
  submitdisable = false;

  searchInput = new FormControl("", [Validators.required]);
  myFormCreateNewQuery: FormGroup;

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
  quotecustomerquryData: QuotecustomerquryData;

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
    private formBuilder: FormBuilder,
    private queryService: QueryServiceService,
    private route: Router,
    private messageService: MessageService,
    private userService: UserService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.quotecustomerquryData = this.queryService.quotecustomerquryData;
    if (!this.quotecustomerquryData) {
      this.onCancel();
    }
    this.handleFormCreateNewQuery();
    this.agentDtls = this.userService.getUserInfos();

    this.handleCustomerFormDefaultValue();
  }

  handleCustomerFormDefaultValue() {
    this.myFormCreateNewQuery.patchValue({
      firstNameFormControl: this.quotecustomerquryData?.firstname ?? "",
      lastNameFormControl: this.quotecustomerquryData?.lastname ?? "",
      phNoFormControl: this.quotecustomerquryData?.phone ?? "",
      emailFormControl: this.quotecustomerquryData?.email ?? "",
      policyNoFormContol: this.quotecustomerquryData?.idDiapazon ?? "",
    });
  }

  handleStatusTrackBy: TrackByFunction<{ label: string; value: number }> = (
    _,
    status,
  ) => status.value;

  onCancel() {
    this.router.navigate([PATH_CUSTOMER_ZONE.list]);
  }

  onSubmit() {
    this.submitdisable = true;
    this.submitQueryReq.customerEmail =
      sessionStorage.getItem("getquotecustomeremail") || "";
    this.submitQueryReq.customerQuery =
      this.myFormCreateNewQuery.value.queryFormContol;

    const { slaCategory, queryFormContol } = this.myFormCreateNewQuery.value;
    const data = {
      customerEmail: this.quotecustomerquryData?.email,
      customerQuery: queryFormContol,
      queriesType: 1,
      slaCategory: Number(slaCategory),
    };

    this.queryService.SubmitQuery(data).subscribe(async (data) => {
      this.submitaQueryResp = data;
      if (this.submitaQueryResp.apiStatus) {
        this.route.navigate([PATH_CUSTOMER_ZONE.queries]);
      }
    });
  }

  showTopCenter(summary: string, detail: string, severity = "success") {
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

  handleFormCreateNewQuery() {
    this.myFormCreateNewQuery = this.formBuilder.group({
      firstNameFormControl: ["", Validators.required],
      lastNameFormControl: ["", Validators.required],
      phNoFormControl: ["", Validators.required],
      emailFormControl: ["", Validators.required],
      policyNoFormContol: ["", Validators.required],
      queryFormContol: ["", Validators.required],
      slaCategory: ["", Validators.required],
    });
  }
}
