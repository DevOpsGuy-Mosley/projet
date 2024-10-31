import { DatePipe } from "@angular/common";
import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { Router } from "@angular/router";
import { MessageService } from "primeng/api";
import {
  ClaimDetails,
  ClaimDetailsRep,
  ClaimsListParam,
} from "../../../models/InfoServiceDS";
import { InfoserviceServiceService } from "../../../services/infoservice-service.service";
import { PATH_CLAIMS } from "&app/@core/utils";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { translateCalendar } from "&app/@core/utils/translate-calendar";

@Component({
  selector: "app-claim-mngclaim",
  templateUrl: "./claim-mngclaim.component.html",
  styleUrls: ["./claim-mngclaim.component.scss"],
  providers: [MessageService],
})
export class ClaimMngclaimComponent implements OnInit {
  claimsListParam: ClaimsListParam = {
    date: "",
  };
  claimDetailsRep: ClaimDetailsRep;

  claimDetails: ClaimDetails[] = [];
  searchclaimDetails: ClaimDetails[] = [];
  hideRequired = true;
  maxDate: Date;

  myFormCustomerClaims: FormGroup;

  constructor(
    private router: Router,
    private datepipe: DatePipe,
    private infoservice: InfoserviceServiceService,
    private messageService: MessageService,
    private formbuilder: FormBuilder,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
  }

  ngOnInit() {
    this.handleFormCustomerClaims();
    this.maxDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());
  }

  onView() {
    this.router.navigate([PATH_CLAIMS.manageClaimsView]);
  }

  onClickSearch() {
    const date = this.myFormCustomerClaims.value.dateFormControl;
    this.claimsListParam.date =
      this.datepipe.transform(date, "yyyy-MM-dd") || "";
    this.infoservice
      .ClaimsList(this.claimsListParam)
      .subscribe(async (data: ClaimDetailsRep) => {
        this.claimDetailsRep = data;

        this.claimDetails = this.claimDetailsRep.claimDetailsList;
        this.searchclaimDetails = [];
        this.searchclaimDetails = this.claimDetails;

        const succssmesage = this.searchclaimDetails.length + " Records Found ";
        this.showTopCenter("success", "Success", succssmesage);
      });
  }

  chkShowall(chkshowall: boolean) {
    if (chkshowall === true) {
      if (this.claimDetails.length === 0) {
        this.claimsListParam.date = "";
        this.infoservice
          .ClaimsList(this.claimsListParam)
          .subscribe(async (data: ClaimDetailsRep) => {
            this.claimDetailsRep = data;

            this.claimDetails = this.claimDetailsRep.claimDetailsList;
            const succssmesage = this.claimDetails.length + " Records Found ";
            this.showTopCenter("success", "Success", succssmesage);
          });
      }
    } else if (chkshowall === false) {
      this.claimDetails = [];
    }
  }

  showTopCenter(severity = "success", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
      life: 1000,
    });
  }

  handleFormCustomerClaims() {
    this.myFormCustomerClaims = this.formbuilder.group({
      searchFormControl: new FormControl(""),
      dateFormControl: new FormControl(""),
    });
  }
}
