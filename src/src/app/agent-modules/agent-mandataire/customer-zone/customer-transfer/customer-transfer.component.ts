import { dateFormatSlashTodash } from "&app/@core/utils/format-date";
import { Agent } from "&app/@shares/models";
import {
  Customer,
  TransfertCustomerDTO,
} from "&app/agent-modules/models/AgentPoliciesDS";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { DatePipe } from "@angular/common";
import { Component, Inject, OnInit, TrackByFunction } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA, MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";
import { map, startWith } from "rxjs";

@Component({
  selector: "app-customer-transfer",
  templateUrl: "./customer-transfer.component.html",
  styleUrls: ["./customer-transfer.component.scss"],
})
export class CustomerTransferComponent implements OnInit {
  customerTransferForm: FormGroup;
  agentData: Agent[] = [];

  filteredOptions: Agent[] = [
    {
      active: false,
      agence: {
        active: false,
        codePs: "",
        creation: "",
        id: 0,
        lastUpdate: "",
        pointService: "",
        synchronisationStatus: false,
      },
      codeaalis: "",
      codeabs: 0,
      codearchipel: "",
      codedp: "",
      creation: "",
      email: "",
      id: 0,
      lastUpdate: "",
      nameagent: "",
      nomPS: "",
      phone: "",
      synchronisation: "",
      synchronisationStatus: false,
      toSynchronise: false,
      typeAgent: "",
    },
  ];
  isSubmitedLoading = false;
  isACCepted = false;

  constructor(
    private formBuilder: FormBuilder,
    private customerService: CustomerServiceService,
    private agentService: AgentpoliciesServiceService,
    public datepipe: DatePipe,
    public dialogRef: MatDialogRef<unknown>,
    @Inject(MAT_DIALOG_DATA)
    public customer: { component: unknown; data: Customer },
  ) {
    this.handleForm();
  }

  ngOnInit() {
    this.getAgents();
    this.handleAgentSearch();
  }

  getAgents() {
    this.agentService.getAgents().subscribe((data) => {
      this.agentData = data;
    });
  }

  displayFn(agent: Agent): string {
    return agent && agent.nameagent && agent.codedp
      ? agent.nameagent + agent.codedp
      : "";
  }

  handleAgentSearch() {
    this.customerTransferForm
      ?.get("agentFormName")
      ?.valueChanges.pipe(
        startWith(""),
        map((value) => {
          const nameagent =
            typeof value === "string" ? value : value?.nameagent;
          return nameagent
            ? this._filter(nameagent as string)
            : this.agentData.slice();
        }),
      )
      .subscribe((data) => {
        this.filteredOptions = data;
      });
  }

  private _filter(value: string): Agent[] {
    const filterValue = value.toLowerCase();
    const result = this.agentData.filter((agent: { nameagent: string }) =>
      agent.nameagent.toLowerCase().includes(filterValue),
    );
    return result;
  }

  onCancel() {
    this.dialogRef.close(CustomerTransferComponent);
  }

  handleChecked(ischecked: boolean) {
    this.isACCepted = ischecked;
  }

  handleSubmit() {
    const formValues = this.customerTransferForm.value;
    const agentCode = formValues.agentFormName?.codedp;
    this.isSubmitedLoading = true;

    const birthdate = dateFormatSlashTodash(
      this.customer?.data?.birthdate,
      this.datepipe,
    );

    const data: TransfertCustomerDTO = {
      customerId: this.customer.data.user.id,
      customerDetails: {
        diapazonId: this.customer.data.idDiapazon ?? "",
        idDiapazon: this.customer.data.idDiapazon ?? "",
        idCardType: this.customer.data.idCardType ?? "",
        idNumber: this.customer.data.idNumber ?? "",
        firstname: this.customer.data.firstname ?? "",
        gender: this.customer.data.gender ?? "",
        lastname: this.customer.data.lastname ?? "",
        birthdate: birthdate ?? "",
        birthplace: this.customer.data.birthplace ?? "",
        phone: this.customer.data.phone ?? "",
        email: this.customer.data.email ?? "",
        accountNumber: this.customer.data.accountNumber ?? 0,
        agentCode: agentCode ?? "",
        address: this.customer.data.address ?? "",
        employer: this.customer.data.employer ?? "",
        profession: this.customer.data.profession ?? "",
        matrimonialstatus: this.customer.data.matrimonialstatus ?? "",
        postalAddress: this.customer.data.postalAddress ?? "",
        rib: this.customer.data.rib ?? "",
      },
    };

    this.customerService.transfertCustomer(data).subscribe({
      next: () => {
        this.isSubmitedLoading = false;
        this.dialogRef.close(CustomerTransferComponent);
      },
      error: () => {
        this.isSubmitedLoading = false;
      },
    });
  }

  handleStatusTrackBy: TrackByFunction<Agent> = (_, status) => status.id;

  handleForm() {
    this.customerTransferForm = this.formBuilder.group({
      agentFormName: [null, Validators.required],
      degree: [false, Validators.required],
    });
  }
}
