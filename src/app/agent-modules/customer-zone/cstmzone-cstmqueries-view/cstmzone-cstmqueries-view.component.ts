import {
  QueriesListParam,
  QueriesDetails,
  QueriesDetailsRep,
} from "&app/agent-modules/models/InfoServiceDS";
import { Errors } from "&app/agent-modules/models/commonDS";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import { QueryServiceService } from "&app/agent-modules/services/query-service.service";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
import { MatDialogRef } from "@angular/material/dialog";
import { RepresentativeAgentDto } from "src/app/Model/authModelDS";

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

  FGviewQuery = this.formBuilder.group({
    txtCustomerName: new FormControl({ value: "", disabled: true }),
    numPhone: new FormControl({ value: "", disabled: true }),
    txtEmail: new FormControl({ value: "", disabled: true }),
    txtStatus: new FormControl({ value: "", disabled: true }),
    // txtQuery:new FormControl({ value: '', disabled: true }),
    // numPolicyNo:new FormControl({ value: '', disabled: true }),
  });

  constructor(
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<any>,
    private queryServiceService: QueryServiceService,
    private infoservice: InfoserviceServiceService
  ) {}

  ngOnInit(): void {
    this.queriesDetailsRep = this.queryServiceService.getQueryDetails();
    this.reqid = this.queryServiceService.getReqId();
    this.queriesDetails = this.queriesDetailsRep.queriesDetailsList;

    this.queriesDetails.forEach(element => {
      if (element.requestID == this.reqid) {
        this.query = element.customerQuery;
        this.FGviewQuery.patchValue({
          txtCustomerName: element.customerName,
          numPhone: element.phoneNumber,
          txtEmail: element.customerEmail,
          txtStatus: element.status,

          //  txtQuery:element.customerQuery
        });
      }
      console.log(this.queriesDetailsRep);
    });
  }
  onCancel() {
    this.dialogRef.close(CstmzoneCstmqueriesViewComponent);
  }
}
