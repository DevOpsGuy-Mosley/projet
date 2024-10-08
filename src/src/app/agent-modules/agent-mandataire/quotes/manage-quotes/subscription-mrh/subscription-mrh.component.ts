import { TranslationService } from "&app/@core/utils";
import { CustomerInfos } from "&app/@shares";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

@Component({
  selector: "app-subscription-mrh",
  templateUrl: "./subscription-mrh.component.html",
  styleUrls: ["./subscription-mrh.component.scss"],
})
export class SubscriptionMrhComponent implements OnInit {
  subscriptionSteperForms: FormGroup;
  customer: CustomerInfos;

  constructor(
    private fb: FormBuilder,
    private translationService: TranslationService,
  ) {}

  ngOnInit() {
    this.translationService.handleTranslation();
    this.handlesubscriptionSteperFormsForms();
  }

  handlesubscriptionSteperFormsForms() {
    this.subscriptionSteperForms = this.fb.group({
      agentInfoForms: this.fb.group({
        agentcode: ["", Validators.required],
      }),

      insuredInformationForms: this.fb.group({
        title: ["", Validators.required],
        fullName: ["", Validators.required],
        phone: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        email: ["", [Validators.required, Validators.email]],
        BirthOfDate: ["", Validators.required],
        commune: ["", Validators.required],
        ExactLocation: ["", Validators.required],
        PartType: ["", Validators.required],
        PartNo: ["", Validators.required],
        rectoPart: ["", Validators.required],
        backPart: ["", Validators.required],
      }),

      // formsSummary: this.fb.group({
      //   effectiveDate: ["", Validators.required],
      //   agentcode: [""],
      //   passportNumber: [""],
      //   contact: [""],
      //   postalAddress: [""],
      //   iddocumentNameRecto: [""],
      //   startDate: [""],
      //   returnDate: [""],
      //   expirationDate: [""],
      //   contLength: [""],
      //   full_name: [""],
      //   dob: [],
      //   destination: [],
      //   telephoneNo: [],
      //   passportNo: [""],
      //   premiumPayable: [""],
      //   beneficiaries: [""],
      //   accptFormControl: ["", Validators.required],
      //   chkAcceptCorrectInfo: ["", Validators.required],
      //   sign: ["", Validators.required],
      // }),

      // paySummaryForms: this.fb.group({
      //   productName: ["", Validators.required],
      //   amount: ["", [Validators.required]],
      //   operatorFee: [""],
      //   totalAmount: ["", [Validators.required]],
      //   agencyCode: ["", Validators.required],
      //   reciptId: [""],
      //   datePaymnt: ["", Validators.required],
      //   paymentMethod: ["", Validators.required],
      //   phnPhoneNo: [
      //     "",
      //     [
      //       Validators.required,
      //       Validators.pattern("^[0-9]*$"),
      //       Validators.minLength(10),
      //       Validators.maxLength(10),
      //     ],
      //   ],
      // }),
    });
  }
}
