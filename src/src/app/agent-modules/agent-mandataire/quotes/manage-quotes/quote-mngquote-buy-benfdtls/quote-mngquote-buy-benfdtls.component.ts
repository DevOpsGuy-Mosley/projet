import {
  Component,
  EventEmitter,
  Inject,
  Input,
  OnDestroy,
  Output,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { QuoteMngquoteBuyBenfdtlsAddpopupComponent } from "../quote-mngquote-buy-benfdtls-addpopup/quote-mngquote-buy-benfdtls-addpopup.component";

import { DatePipe } from "@angular/common";
import { Beneficiary } from "&app/agent-modules/models/commonDS";
import { BeneficiaryType } from "&app/agent-modules/models/subscriptionDS";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import {
  BENEFICIARE_TABLE_COLUNMS,
  BENEFICIARE_TABLE_CLICKABLE_FIELDS,
  BENEFICIARE_TABLE_SORT_FIELD,
} from "&app/@shares/constants/beneficiair";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { formatGender } from "&app/@core/utils/formatGender";
import { getRelationshipDescription } from "&app/@core/utils/getRelationshipDescription";

@Component({
  selector: "app-quote-mngquote-buy-benfdtls",
  templateUrl: "./quote-mngquote-buy-benfdtls.component.html",
  styleUrls: ["./quote-mngquote-buy-benfdtls.component.scss"],
  providers: [DatePipe],
})
export class QuoteMngquoteBuyBenfdtlsComponent implements OnDestroy {
  @Output() handleSumaryInitialValue = new EventEmitter<boolean>();

  ngSelect = "LEGAL";
  colunms = BENEFICIARE_TABLE_COLUNMS;
  clickableFields = BENEFICIARE_TABLE_CLICKABLE_FIELDS;
  sortField = BENEFICIARE_TABLE_SORT_FIELD;

  isBeneficiaire = false;
  artblBenificiary: Beneficiary[] = [];
  isPercentageReached = false;

  @Input() quoteManagerSteperForms: FormGroup;

  constructor(
    private quoteBuyServiceService: QuoteBuyServiceService,
    private commonToasterService: CommonToasterService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
    private _dialogService: DialogService,
  ) {
    this._locale = "fr";
    this._adapter.setLocale(this._locale);
  }

  AddBenefy() {
    const dialogRef = this._dialogService.showDialog(
      QuoteMngquoteBuyBenfdtlsAddpopupComponent,
    );

    dialogRef.afterClosed().subscribe((isUpdateData) => {
      if (isUpdateData) {
        this.artblBenificiary = JSON.parse(
          sessionStorage.getItem("arbenificiarylife") || "",
        );
        if (this.artblBenificiary.length !== 0) {
          let beneficiarypercentage = 0;

          this.artblBenificiary.map((element) => {
            beneficiarypercentage += element?.percentageOfDistribution;
            element.gender = formatGender(element?.gender);
            element.relationshipCode = getRelationshipDescription(
              element?.relationshipCode,
            );
            return element;
          });

          if (beneficiarypercentage === 100) {
            this.isPercentageReached = false;
          } else if (beneficiarypercentage > 100) {
            this.showToast();
            this.isPercentageReached = true;
          } else {
            this.isPercentageReached = true;
          }
        }
      }
    });
  }

  handleFieldClick(beneficiarySelected: { item: Beneficiary; field: string }) {
    console.log("beneficiarySelected", beneficiarySelected);
    if (beneficiarySelected.field === "edit") {
      this.btnEdit(beneficiarySelected.item);
    } else if (beneficiarySelected.field === "delete") {
      this.btnDelete(beneficiarySelected.item);
    }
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

  btnDelete(fquoteDetailsSelected: Beneficiary) {
    let beneficiarypercentage = 0;
    this.artblBenificiary = this.artblBenificiary.filter(
      (element) => element.id !== fquoteDetailsSelected.id,
    );

    this.artblBenificiary.map((element) => {
      beneficiarypercentage += element?.percentageOfDistribution;
      element.gender = formatGender(element?.gender);
      element.relationshipCode = getRelationshipDescription(
        element?.relationshipCode,
      );
      return element;
    });

    if (beneficiarypercentage === 100) {
      this.isPercentageReached = false;
    } else {
      this.isPercentageReached = true;
    }

    sessionStorage.setItem(
      "arbenificiarylife",
      JSON.stringify(this.artblBenificiary),
    );
  }

  btnEdit(quoteDetailsSelected: Beneficiary) {
    this.isPercentageReached = true;
    this.quoteBuyServiceService.setemail(quoteDetailsSelected.email);
    this.quoteBuyServiceService.setfirstname(quoteDetailsSelected.firstname);
    this.quoteBuyServiceService.setlastname(quoteDetailsSelected.lastname);

    const dialogRef = this._dialogService.showDialog(
      QuoteMngquoteBuyBenfdtlsAddpopupComponent,
      quoteDetailsSelected,
    );

    dialogRef.afterClosed().subscribe((isUpdateData) => {
      if (isUpdateData) {
        this.artblBenificiary = JSON.parse(
          sessionStorage.getItem("arbenificiarylife") || "",
        );
        if (this.artblBenificiary.length !== 0) {
          let beneficiarypercentage = 0;

          this.artblBenificiary.map((element) => {
            beneficiarypercentage += element?.percentageOfDistribution;
            element.gender = formatGender(element?.gender);
            element.relationshipCode = getRelationshipDescription(
              element?.relationshipCode,
            );
            return element;
          });

          if (beneficiarypercentage === 100) {
            this.isPercentageReached = false;
          } else if (beneficiarypercentage > 100) {
            this.showToast();
            this.isPercentageReached = true;
          } else {
            this.isPercentageReached = true;
          }
        }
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
