import {
  QueriesListParam,
  QueriesDetails,
  QueriesDetailsRep,
} from "&app/agent-modules/models/InfoServiceDS";
import { Errors } from "&app/agent-modules/models/commonDS";
import { QueryServiceService } from "&app/agent-modules/services/query-service.service";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { RepresentativeAgentDto } from "&app/@core/auth/Model/authModelDS";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-cstmzone-cstmqueries-view",
  templateUrl: "./cstmzone-cstmqueries-view.component.html",
  styleUrls: ["./cstmzone-cstmqueries-view.component.scss"],
})
export class CstmzoneCstmqueriesViewComponent implements OnInit {
  hideRequired = true;
  reqid: string;
  qury = "";
  query = "";

  agentDtls: RepresentativeAgentDto = {
    id: 0,
    codedp: "",
    nameagent: "",
    phone: "",
    email: "",
    typeAgent: "",
    active: false,
    nomPS: "",
    codeAgency: "",
  };

  queriesListParam: QueriesListParam = {
    date: "",
  };

  queriesDetails: QueriesDetails[] = [];
  searchqueriesDetails: QueriesDetails[] = [];

  errors: Errors = {
    errorrCode: "",
    actualError: "",
    errorrTitle: "",
    errorrMessage: "",
  };
  queriesDetailsRep: QueriesDetailsRep = {
    queriesDetailsList: [],
    apistatus: false,
    apiErrorDtls: this.errors,
  };

  FGviewQuery: FormGroup;

  constructor(
    private readonly formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<unknown>,
    private readonly queryServiceService: QueryServiceService,
  ) {}

  ngOnInit(): void {
    this.handleFGviewQuery();
    this.queriesDetailsRep = this.queryServiceService.getQueryDetails();
    this.reqid = this.queryServiceService.getReqId();
    if (this.queryServiceService.getQueryDetails()) {
      this.queriesDetails = this.queriesDetailsRep?.queriesDetailsList;
    }

    this.queriesDetails.forEach((element) => {
      if (element.requestID == this.reqid) {
        this.query = element.customerQuery;
        this.FGviewQuery.patchValue({
          txtCustomerName: element.customerName,
          numPhone: element.phoneNumber,
          txtEmail: element.customerEmail,
          txtStatus: element.status,
        });
      }
    });
  }
  onCancel() {
    this.dialogRef.close(CstmzoneCstmqueriesViewComponent);
  }

  handleFGviewQuery() {
    this.FGviewQuery = this.formBuilder.group({
      txtCustomerName: new FormControl({ value: "", disabled: true }),
      numPhone: new FormControl({ value: "", disabled: true }),
      txtEmail: new FormControl({ value: "", disabled: true }),
      txtStatus: new FormControl({ value: "", disabled: true }),
    });
  }
}
