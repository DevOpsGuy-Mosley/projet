import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  Output,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { QuoteMngquoteBuyBenfdtlsAddpopupComponent } from "../quote-mngquote-buy-benfdtls-addpopup/quote-mngquote-buy-benfdtls-addpopup.component";
import { QuoteMngquoteBuyBenfdtlsEditpopupComponent } from "../quote-mngquote-buy-benfdtls-editpopup/quote-mngquote-buy-benfdtls-editpopup.component";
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
  ngSelect = BeneficiaryType.LEGAL;
  isPercentageReached = false;

  constructor(
    private dialog: MatDialog,
    private quoteBuyServiceService: QuoteBuyServiceService,
    private commonToasterService: CommonToasterService
  ) {}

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
    const dialogRef = this.dialog.open(
      QuoteMngquoteBuyBenfdtlsAddpopupComponent
    );

    dialogRef.afterClosed().subscribe(() => {
      this.artblBenificiary = JSON.parse(
        sessionStorage.getItem("arbenificiarylife") || ""
      );

      let beneficiarypercentage = 0;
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
      message:
        "Le Pourcentage du capitale à verser doit etre inferieur ou égale à 100 ",
      title: "Infos!",
      type: "warning",
    });
  }

  btnEdit(email: string, firstname: string, lastname: string) {
    this.quoteBuyServiceService.setemail(email);
    this.quoteBuyServiceService.setfirstname(firstname);
    this.quoteBuyServiceService.setlastname(lastname);
    const dialogRef = this.dialog.open(
      QuoteMngquoteBuyBenfdtlsEditpopupComponent
    );

    dialogRef.afterClosed().subscribe(() => {
      this.artblBenificiary = JSON.parse(
        sessionStorage.getItem("arbenificiarylife") || ""
      );
      let beneficiarypercentage = 0;
      this.artblBenificiary.forEach((element) => {
        beneficiarypercentage += element.percentageOfDistribution;
      });

      if (beneficiarypercentage === 100) {
        this.isPercentageReached = false;
      } else {
        this.isPercentageReached = true;
      }
    });
  }

  btnDelete(email: string, firstname: string, lastname: string) {
    this.artblBenificiary.forEach((element, index) => {
      if (
        element.email === email &&
        element.firstname === firstname &&
        element.lastname === lastname
      )
        this.artblBenificiary.splice(index, 1);
    });

    let beneficiarypercentage = 0;
    this.artblBenificiary.forEach((element) => {
      beneficiarypercentage += element.percentageOfDistribution;
    });

    if (beneficiarypercentage === 100) {
      this.isPercentageReached = false;
    } else {
      this.isPercentageReached = true;
    }

    sessionStorage.setItem(
      "arbenificiarylife",
      JSON.stringify(this.artblBenificiary)
    );
  }

  handleBeneficiary() {
    this.handleSumaryInitialValue.emit();
    if (this.artblBenificiary.length > 0) {
      sessionStorage.setItem("setornot", "true");
    } else {
      sessionStorage.setItem("setornot", "false");
    }
    if (sessionStorage.getItem("apabuyreq")) {
      this.apinamerq = JSON.parse(sessionStorage.getItem("apabuyreq") || "");
    }

    this.apinamerq.inputAPA.beneficiaries = this.artblBenificiary;
    this.apinamerq.inputAPA.typeBeneficiaire =
      this.quoteApaSteperForms.value.beneficiaryInfoForms.selctbenfFormControl;

    sessionStorage.setItem("apabuyreq", JSON.stringify(this.apinamerq));
  }

  btnBenfDtls() {
    if (this.artblBenificiary.length > 0) {
      sessionStorage.setItem("setornot", "true");
    } else {
      sessionStorage.setItem("setornot", "false");
    }
    this.apinamerq = JSON.parse(sessionStorage.getItem("apabuyreq") || "");
    this.apinamerq.inputAPA.beneficiaries = this.artblBenificiary;
    this.apinamerq.inputAPA.typeBeneficiaire =
      this.quoteApaSteperForms.value.beneficiaryInfoForm.selctbenfFormControl;

    sessionStorage.setItem("apabuyreq", JSON.stringify(this.apinamerq));
  }

  ngOnDestroy() {
    sessionStorage.removeItem("arbenificiarylife");
  }
}
