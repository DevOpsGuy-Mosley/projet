import { TranslationService } from "&app/@core/utils";
import { Component, OnInit, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatStepper } from "@angular/material/stepper";

@Component({
  selector: "app-subscription-voyage",
  templateUrl: "./subscription-voyage.component.html",
  styleUrls: ["./subscription-voyage.component.scss"],
})
export class SubscriptionVoyageComponent implements OnInit {
  @ViewChild("stepper") myStepper: MatStepper;
  selectedIndex = 0;
  subscriptionSteperForms: FormGroup;

  constructor(
    private translationService: TranslationService,
    private fb: FormBuilder,
  ) {
    this.handlesubscriptionSteperFormsForms();
  }

  ngOnInit(): void {
    this.translationService.handleTranslation();
  }

  handlesubscriptionSteperFormsForms() {
    this.subscriptionSteperForms = this.fb.group({
      agentInfoForms: this.fb.group({
        agentcode: ["", Validators.required],
      }),

      travelerInformationForms: this.fb.group({
        passportNumber: [""],
        contact: [""],
        postalAddress: [""],
        // iddocumentNameVerso: ["", Validators.required],
        iddocumentNameRecto: [""],
      }),

      contractInfoForms: this.fb.group({
        numAnualPremium: [""],
        numGuranteedCapital: [""],
        ddnEffectiveDate: [""],
        ddnDueDate: [""],
      }),

      formsSummary: this.fb.group({
        txtAgent: [""],
        txtTitle: [""],
        txtFirstname: [""],
        txtLastname: [""],
        txtGender: [""],
        txtIddoc: [""],
        txtDocno: [""],
        iddocumentNameVerso: [""],
        iddocumentNameRecto: [""],
        numAnualPremium: [""],
        numGuaranteedCapital: [""],
        dateEffective: [""],
        dateDue: [""],
        numHeight: [""],
        numWeight: [""],
        numBP: [""],
        txtCancer: [""],
        txtHeartDisease: [""],
        txtCommonDisease: [""],
        txtPulmonaryDisease: [""],
        txtHiv: [""],
        txtBenf: [""],
        txtAccpt: ["", Validators.required],
        sign: [""],
      }),

      paySummaryForms: this.fb.group({
        txtProductName: ["", Validators.required],
        numAmount: ["", [Validators.required]],
        numMembershipFee: ["", [Validators.required]],
        numOperatorFee: ["", Validators.required],
        numTotalAmount: ["", [Validators.required]],
        txtAgencyCode: ["", Validators.required],
        txtReciptId: [""],
        datePaymnt: ["", Validators.required],
        ddnPaymentMethod: ["", Validators.required],
        phnPhoneNo: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
      }),
    });
  }
}
