import { DatePipe } from "@angular/common";
import { Component, Inject, OnInit, TrackByFunction } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/quotes/manage-quotes/quote-mngquote-buy-benfdtls-addpopup/quote-mngquote-buy-benfdtls-addpopup.component.ts
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
=======
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/qoutes/manage-quotes/quote-mngquote-buy-benfdtls-addpopup/quote-mngquote-buy-benfdtls-addpopup.component.ts

import {
  Beneficiary,
  BuypolicyDocuments,
  Files,
  GetPolicyContractnoLifeReq,
  LifeSubscriptionDTO,
  Payment,
} from "&app/agent-modules/models/subscriptionDS";
import { beneficiaryValidators } from "&app/@core/utils";

@Component({
  selector: "app-quote-mngquote-buy-benfdtls-addpopup",
  templateUrl: "./quote-mngquote-buy-benfdtls-addpopup.component.html",
  styleUrls: ["./quote-mngquote-buy-benfdtls-addpopup.component.scss"],
})
export class QuoteMngquoteBuyBenfdtlsAddpopupComponent implements OnInit {
  payment: Payment = {
    paymentID: "",
    amount: 0,
    date: "",
    status: "",
    channelCode: "",
  };
  arbeneficiary: Beneficiary[] = [];
  lifeSubscriptionRequest: LifeSubscriptionDTO = {
    subscriberEmail: "",
    planCode: 0,
    bankCode: "",
    bankBranchCode: "",
    accountNumber: "",
    monthlyContribution: 0,
    annualDeathPremium: 0,
    guaranteedCapital: 0,
    periodicity: "",
    durationOfContribution: 0,
    retirementAge: 0,
    insureds: [],
    beneficiaries: this.arbeneficiary,
    payment: this.payment,
    representativeAgentCode: "",
  };

  file: Files[] = [
    {
      content: "",
      doctype: 0,
      name: "",
    },
  ];

  buypolicyDocuments: BuypolicyDocuments = {
    files: this.file,
    sign: "",
  };
  getPolicyContractnoLifeReq: GetPolicyContractnoLifeReq = {
    customerEmail: "",
    productCode: "",
    buypolicyDocuments: this.buypolicyDocuments,
    subscriptionProductType: 0,
    lifeSubscriptionRequest: this.lifeSubscriptionRequest,
    quoteid: "",
  };

  productcode: string;
  hideRequired = true;
  beneficiaryForms: FormGroup;
  maxDate: Date = new Date();

  relationShips: { value: string; label: string }[] = [
    { value: "R011", label: "wife" },
    { value: "R012", label: "husband" },
    { value: "R005", label: "aunt" },
    { value: "R006", label: "uncle" },
    { value: "R001", label: "mother" },
    { value: "R002", label: "father" },
    { value: "R003", label: "sister" },
    { value: "R004", label: "brother" },
    { value: "R007", label: "f_cousin" },
    { value: "R008", label: "cousin" },
    { value: "R009", label: "g_mother" },
    { value: "R010", label: "g_father" },
    { value: "R013", label: "daughter" },
    { value: "R014", label: "son" },
    { value: "R015", label: "niece" },
    { value: "R016", label: "nephew" },
    { value: "R017", label: "g_daughter" },
    { value: "R018", label: "g_son" },
    { value: "R019", label: "othr" },
  ];

  percentMax = 100;

  constructor(
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<unknown>,
    private datepipe: DatePipe,
    private dateAdapter: DateAdapter<Date>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
    @Inject(MAT_DIALOG_DATA)
    public data: { component: unknown; data: Beneficiary },
  ) {
    this.handleBenefiaryForms();
    this.dateAdapter.setLocale("en-GB");
  }
  ngOnInit(): void {
    const { data } = this.data;
    if (data) {
      const relationShipsFinded = this.relationShips.find(
        (value) => value.label === data.relationshipCode,
      );

      this.beneficiaryForms.patchValue({
        firstnameFormControl: data.firstname,
        lastnameFormControl: data.lastname,
        genderFormControl: data.gender === "male" ? "MALE" : "FEMALE",
        dobFormControl: data.birthdate,
        relationFormControl: relationShipsFinded.value,
        percentageOfDistribution: data.percentageOfDistribution,
        emailFormControl: data.email,
        phoneFormControl: data.phone,
      });
    }
  }

  relationshipTrackBy: TrackByFunction<{ value: string; label: string }> = (
    index,
    relationShip,
  ) => relationShip.value;

  onSubmited() {
    const dobFormControl: Date = this.beneficiaryForms.value.dobFormControl;
    const birthdate =
      this.datepipe.transform(dobFormControl, "yyyy-MM-dd") || "";

    const tempbeneficiary: Beneficiary = {
      id: this.data?.data?.id ?? Math.random().toString(36).substr(2, 9),
      gender: this.beneficiaryForms.value.genderFormControl,
      firstname: this.beneficiaryForms.value.firstnameFormControl,
      lastname: this.beneficiaryForms.value.lastnameFormControl,
      phone: this.beneficiaryForms.value.phoneFormControl,
      email: this.beneficiaryForms.value.emailFormControl,
      birthdate: birthdate,
      percentageOfDistribution:
        this.beneficiaryForms.value.percentageOfDistribution,
      relationshipCode: this.beneficiaryForms.value.relationFormControl,
    };

    if (sessionStorage.getItem("arbenificiarylife") != null) {
      this.arbeneficiary = JSON.parse(
        sessionStorage.getItem("arbenificiarylife") || "",
      );
    }

    if (this.data?.data?.id) {
      this.arbeneficiary.forEach((item, index) => {
        if (item.id === this.data?.data?.id) {
          item = tempbeneficiary;
          this.arbeneficiary[index] = tempbeneficiary;
        }
      });
    } else {
      this.arbeneficiary.push(tempbeneficiary);
    }

    sessionStorage.setItem(
      "arbenificiarylife",
      JSON.stringify(this.arbeneficiary),
    );

    this.dialogRef.close(true);
  }

  handlePercentValidations(event: number) {
    if (event > this.percentMax) {
      this.beneficiaryForms
        ?.get("percentageOfDistribution")
        ?.setErrors([Validators.required]);
    } else {
      this.beneficiaryForms
        ?.get("percentageOfDistribution")
        ?.updateValueAndValidity();
    }
  }

  OnCancel() {
    this.dialogRef.close(false);
  }

  get percentageOfDistributionValidators() {
    const field = this.beneficiaryForms.get("percentageOfDistribution");
    if (field?.touched || field?.dirty) {
      if (field?.errors?.["required"]) {
        return "percent_required";
      } else {
        return "percentage_warning";
      }
    }
    return;
  }

  handleBenefiaryForms() {
    if (sessionStorage.getItem("arbenificiarylife") !== null) {
      this.arbeneficiary = JSON.parse(
        sessionStorage.getItem("arbenificiarylife") || "",
      );
    }

    this.arbeneficiary.forEach((element) => {
      this.percentMax = this.percentMax - element.percentageOfDistribution;
    });
    sessionStorage.setItem("percentMax", this.percentMax.toString());

    this.beneficiaryForms = this.formBuilder.group(
      {
        firstnameFormControl: ["", Validators.required],
        lastnameFormControl: ["", Validators.required],
        genderFormControl: ["", Validators.required],
        dobFormControl: ["", Validators.required],
        relationFormControl: ["", Validators.required],
        percentageOfDistribution: ["", Validators.required],
        emailFormControl: ["", [Validators.required, Validators.email]],
        phoneFormControl: [
          "",
          [Validators.required, Validators.pattern("[0-9]\\d{9}")],
        ],
      },
      {
        validators: beneficiaryValidators(this.beneficiaryForms),
      },
    );
  }
}
