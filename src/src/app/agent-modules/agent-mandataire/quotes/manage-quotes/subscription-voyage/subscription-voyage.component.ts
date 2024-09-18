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
  ) {}

  ngOnInit(): void {
    this.translationService.handleTranslation();
    this.handlesubscriptionSteperFormsForms();
  }

  handlesubscriptionSteperFormsForms() {
    this.subscriptionSteperForms = this.fb.group({
      agentInfoForms: this.fb.group({
        agentcode: ["", Validators.required],
      }),

      travelerInformationForms: this.fb.group({
        passportNumber: ["", Validators.required],
        contact: ["", Validators.required],
        postalAddress: ["", Validators.required],
        iddocumentNameRecto: ["", Validators.required],
      }),

      contractInfoForms: this.fb.group({
        startDate: [""],
        returnDate: [""],
        expirationDate: [""],
        contLength: [""],
        full_name: [""],
        dob: [],
        destination: [],
        telephoneNo: [],
        postalAddress: [""],
        passportNo: [""],
        premiumPayable: [""],
      }),

      formsSummary: this.fb.group({
        effectiveDate: ["", Validators.required],
        agentcode: [""],
        passportNumber: [""],
        contact: [""],
        postalAddress: [""],
        iddocumentNameRecto: [""],
        startDate: [""],
        returnDate: [""],
        expirationDate: [""],
        contLength: [""],
        full_name: [""],
        dob: [],
        destination: [],
        telephoneNo: [],
        passportNo: [""],
        premiumPayable: [""],
        beneficiaries: [""],
        accptFormControl: ["", Validators.required],
        chkAcceptCorrectInfo: ["", Validators.required],
        sign: ["", Validators.required],
      }),

      paySummaryForms: this.fb.group({
        productName: ["", Validators.required],
        amount: ["", [Validators.required]],
        operatorFee: [""],
        totalAmount: ["", [Validators.required]],
        agencyCode: ["", Validators.required],
        reciptId: [""],
        datePaymnt: ["", Validators.required],
        paymentMethod: ["", Validators.required],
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
