import {
  Component,
  EventEmitter,
  Inject,
  Input,
  OnDestroy,
  Output,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { QuoteMngquoteBuyBenfdtlsAddpopupComponent } from "../quote-mngquote-buy-benfdtls-addpopup/quote-mngquote-buy-benfdtls-addpopup.component";
import { QuoteMngquoteBuyBenfdtlsEditpopupComponent } from "../quote-mngquote-buy-benfdtls-editpopup/quote-mngquote-buy-benfdtls-editpopup.component";

import { DatePipe } from "@angular/common";
import { Beneficiary } from "&app/agent-modules/models/commonDS";
import { BeneficiaryType } from "&app/agent-modules/models/subscriptionDS";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";

@Component({
  selector: "app-quote-mngquote-buy-benfdtls",
  templateUrl: "./quote-mngquote-buy-benfdtls.component.html",
  styleUrls: ["./quote-mngquote-buy-benfdtls.component.scss"],
  providers: [DatePipe],
})
export class QuoteMngquoteBuyBenfdtlsComponent implements OnDestroy {
  @Output() handleSumaryInitialValue = new EventEmitter<boolean>();

  isBeneficiaire = false;
  artblBenificiary: Beneficiary[] = [];
  ngSelect = "LEGAL";

  isPercentageReached = false;

  @Input() quoteManagerSteperForms: FormGroup;

  constructor(
    private dialog: MatDialog,
    private quoteBuyServiceService: QuoteBuyServiceService,
    private commonToasterService: CommonToasterService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this._locale = "fr";
    this._adapter.setLocale(this._locale);
  }

  AddBenefy() {
    let beneficiarypercentage = 0;

    const dialogRef = this.dialog.open(
      QuoteMngquoteBuyBenfdtlsAddpopupComponent,
    );

    dialogRef.afterClosed().subscribe(() => {
      if (sessionStorage.getItem("arbenificiarylife") !== null) {
        this.artblBenificiary = JSON.parse(
          sessionStorage.getItem("arbenificiarylife") || "",
        );
      }

      this.artblBenificiary.forEach((element) => {
        beneficiarypercentage += element.percentageOfDistribution;
      });

      if (beneficiarypercentage === 100) {
        this.isPercentageReached = false;
      } else if (beneficiarypercentage > 100) {
        this.showToast();
        this.isPercentageReached = true;
      } else {
        this.isPercentageReached = true;
      }
    });
  }

  showToast() {
    this.commonToasterService.showToast({
      messageKey: "Capital_percentage_warning",
      title: "Infos!",
      type: "warning",
    });
  }
  onbenefchange(value: string) {
    if (value === BeneficiaryType.LEGAL) {
      this.isBeneficiaire = false;
      this.isPercentageReached = false;

      this.artblBenificiary = [];
      sessionStorage.setItem("setornot", "true");
    } else if (value === BeneficiaryType.BENEFICIAIRE) {
      this.isBeneficiaire = true;
      this.isPercentageReached = true;
      sessionStorage.setItem("setornot", "false");
    }
  }

  btnDelete(firstname: string, lastname: string) {
    let beneficiarypercentage = 0;

    this.artblBenificiary.forEach((element, index) => {
      if (element.firstname === firstname && element.lastname === lastname) {
        this.artblBenificiary.splice(index, 1);
      }
      beneficiarypercentage += element.percentageOfDistribution;
    });
    if (beneficiarypercentage === 100) {
      this.isPercentageReached = false;
    } else {
      this.isPercentageReached = true;
    }
    sessionStorage.setItem(
      "arbenificiarylife",
      JSON.stringify(this.artblBenificiary ?? ""),
    );
  }

  btnEdit(email: string, firstname: string, lastname: string) {
    this.isPercentageReached = true;
    this.quoteBuyServiceService.setemail(email);
    this.quoteBuyServiceService.setfirstname(firstname);
    this.quoteBuyServiceService.setlastname(lastname);

    let beneficiarypercentage = 0;
    this.artblBenificiary.forEach((element) => {
      beneficiarypercentage += element.percentageOfDistribution;
    });

    const dialogRef = this.dialog.open(
      QuoteMngquoteBuyBenfdtlsEditpopupComponent,
    );

    dialogRef.afterClosed().subscribe(() => {
      if (sessionStorage.getItem("arbenificiarylife") !== null) {
        this.artblBenificiary = JSON.parse(
          sessionStorage.getItem("arbenificiarylife") || "",
        );
      }

      if (beneficiarypercentage === 100) {
        this.isPercentageReached = false;
      } else {
        this.isPercentageReached = true;
      }
    });
  }

  onSubmitBeneficiary() {
    this.quoteManagerSteperForms.get("beneficiaryInfoForms")?.patchValue({
      beneficiariesData: this.artblBenificiary,
    });
    this.handleSumaryInitialValue.emit();

    if (this.artblBenificiary.length > 0) {
      sessionStorage.setItem("setornot", "true");
    } else {
      sessionStorage.setItem("setornot", "false");
    }
  }

  ngOnDestroy() {
    sessionStorage.removeItem("arbenificiarylife");
  }
}
