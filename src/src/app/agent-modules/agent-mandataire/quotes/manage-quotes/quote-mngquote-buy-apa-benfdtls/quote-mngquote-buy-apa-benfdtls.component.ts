import {
  Component,
  EventEmitter,
  Inject,
  Input,
  OnDestroy,
  Output,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/quotes/manage-quotes/quote-mngquote-buy-apa-benfdtls/quote-mngquote-buy-apa-benfdtls.component.ts
=======
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/qoutes/manage-quotes/quote-mngquote-buy-apa-benfdtls/quote-mngquote-buy-apa-benfdtls.component.ts
import { QuoteMngquoteBuyBenfdtlsAddpopupComponent } from "../quote-mngquote-buy-benfdtls-addpopup/quote-mngquote-buy-benfdtls-addpopup.component";
import { Beneficiary } from "&app/agent-modules/models/commonDS";
import {
  BuypolicyDocuments,
  ApaUnderwriter,
  Payment,
  InputApa,
  GetPolicyContractnoApaReq,
  BeneficiaryType,
} from "&app/agent-modules/models/subscriptionDS";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import {
  BENEFICIARE_TABLE_CLICKABLE_FIELDS,
  BENEFICIARE_TABLE_COLUNMS,
  BENEFICIARE_TABLE_SORT_FIELD,
} from "&app/@shares/constants/beneficiair";
import { formatGender } from "&app/@core/utils/formatGender";
import { getRelationshipDescription } from "&app/@core/utils/getRelationshipDescription";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";

@Component({
  selector: "app-quote-mngquote-buy-apa-benfdtls",
  templateUrl: "./quote-mngquote-buy-apa-benfdtls.component.html",
  styleUrls: ["./quote-mngquote-buy-apa-benfdtls.component.scss"],
})
export class QuoteMngquoteBuyApaBenfdtlsComponent implements OnDestroy {
  @Output() handleSumaryInitialValue = new EventEmitter<boolean>();
  @Input() quoteApaSteperForms: FormGroup;

  isBeneficiary = false;

  hideRequired = true;
  buypolicyDocuments: BuypolicyDocuments = {
    files: [],
    sign: "",
  };
  apaUnderwriter: ApaUnderwriter = {
    categorySP: "",
    classSP: "",
    deathCapital: 0,
    disabilityCapital: 0,
    medicalFees: 0,
    deathPremium: 0,
    permanentDisabilityPremium: 0,
    medicalExpensesPremium: 0,
    annualPremium: 0,
    accessoryCompany: 0,
    tax: 0,
    premiumPaid: 0,
    effectiveDate: "",
    endDate: "",
    cotationNumber: "",
    ageSouscripteur: "",
  };
  payment: Payment = {
    paymentID: "",
    amount: 0,
    date: "",
    status: "",
    channelCode: "",
  };
  artblBenificiary: Beneficiary[] = [];

  inputApa: InputApa = {
    email: "",
    payment: this.payment,
    apaUnderwriter: this.apaUnderwriter,
    sign: "",
    typeBeneficiaire: "",
    beneficiaries: [],
    codeAgent: "",
  };

  apinamerq: GetPolicyContractnoApaReq = {
    customerEmail: "",
    productCode: "",
    subscriptionProductType: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    inputAPA: this.inputApa,
    quoteid: "",
  };
  isPercentageReached = false;

  ngSelect = BeneficiaryType.LEGAL;

  colunms = BENEFICIARE_TABLE_COLUNMS;
  clickableFields = BENEFICIARE_TABLE_CLICKABLE_FIELDS;
  sortField = BENEFICIARE_TABLE_SORT_FIELD;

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

  onBeneficiarySelected(value: string) {
    if (value === BeneficiaryType.LEGAL) {
      this.isBeneficiary = false;
      this.artblBenificiary = [];
      this.isPercentageReached = false;
      sessionStorage.setItem("setornot", "true");
    } else if (value === BeneficiaryType.BENEFICIAIRE) {
      this.isBeneficiary = true;
      this.isPercentageReached = true;
      sessionStorage.setItem("setornot", "false");
    }
  }

  onBeneficiaryAdded() {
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

  showToast() {
    this.commonToasterService.showToast({
      messageKey: "Capital_percentage_warning",
      title: "Infos!",
      type: "warning",
    });
  }

  handleFieldClick(beneficiarySelected: { item: Beneficiary; field: string }) {
    if (beneficiarySelected.field === "edit") {
      this.btnEdit(beneficiarySelected.item);
    } else if (beneficiarySelected.field === "delete") {
      this.btnDelete(beneficiarySelected.item);
    }
  }

  btnEdit(quoteDetailsSelected: Beneficiary) {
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

  btnDelete(quoteDetailsSelected: Beneficiary) {
    console.log("artblBenificiary", this.artblBenificiary);
    this.artblBenificiary = this.artblBenificiary.filter(
      (element) => element.id !== quoteDetailsSelected.id,
    );

    let beneficiarypercentage = 0;
    console.log("artblBenificiary ===>>", this.artblBenificiary);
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

  handleBeneficiary() {
    this.handleSumaryInitialValue.emit();
    if (this.artblBenificiary.length > 0) {
      sessionStorage.setItem("setornot", "true");
    } else {
      sessionStorage.setItem("setornot", "false");
    }

    this.quoteApaSteperForms.get("beneficiaryInfoForms")?.patchValue({
      artblBenificiary: this.artblBenificiary,
    });
  }

  ngOnDestroy() {
    sessionStorage.removeItem("setornot");
    sessionStorage.removeItem("arbenificiarylife");
  }
}
