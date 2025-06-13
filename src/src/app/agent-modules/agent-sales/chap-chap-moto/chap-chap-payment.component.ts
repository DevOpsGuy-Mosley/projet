import { TranslationService } from "&app/@core/utils";
import { Component, OnInit, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatStepper } from "@angular/material/stepper";
import { PaymentFormsContentComponent } from "./payment-forms-content/payment-forms-content.component";
import { CotationMotorcycleResp } from "../../models/chap-chap.model";

@Component({
  selector: "app-chap-chap-payment",
  templateUrl: "./chap-chap-payment.component.html",
  styleUrls: ["./chap-chap-payment.component.scss"],
})
export class ChapChapPaymentComponent implements OnInit {
  @ViewChild("stepper") myStepper: MatStepper;
  @ViewChild(PaymentFormsContentComponent)
  paymentFormsContentComponent: PaymentFormsContentComponent;

  isSubmited = false;
  chapChapForms: FormGroup;

  constructor(
    private readonly translationService: TranslationService,
    private readonly fb: FormBuilder,
  ) {
    this.translationService.handleTranslation();
  }

  ngOnInit() {
    this.handleFormGroup();
  }

  aftersubmit(cotationMotorcycles: CotationMotorcycleResp) {
    if (cotationMotorcycles?.garantie2roues?.length !== 0) {
      setTimeout(() => {
        this.isSubmited = true;
        this.paymentFormsContentComponent.handlePaymentView(
          cotationMotorcycles,
        );
        this.myStepper.selectedIndex = 1;
      }, 1);
    } else {
      this.isSubmited = false;
      this.myStepper.selectedIndex = 0;
    }
  }

  handleFormGroup() {
    this.chapChapForms = this.fb.group({
      subscriptionForms: this.fb.group({
        cubcapFormControl: ["C50", Validators.required],
        contractDuration: ["YEARLY", Validators.required],
        registrationNumber: ["", Validators.required],
        modelMotor: ["", Validators.required],
        makeMotor: ["", Validators.required],
        fullName: ["", Validators.required],
        // uploadFiles: ["", Validators.required],
        ownerContact: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        effDate: ["", Validators.required],
      }),

      paymentForms: this.fb.group({
        acceptConditions: [""],
        acceptCorrectInfo: [""],
        paymentNumber: [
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
