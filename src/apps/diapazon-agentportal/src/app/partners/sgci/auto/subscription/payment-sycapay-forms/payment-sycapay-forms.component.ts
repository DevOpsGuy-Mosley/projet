import { ThousandsSeparatorModule } from "&app/@core/directives/thousands-separator/thousands-separator.module";
import { DatePipeTransformService } from "&app/@core/services/datePipe-transform-service";
import { changeDateSeparator } from "&app/@core/utils/format-date";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { Payment } from "&app/agent-modules/agent-sales/models/chap-chap.model";
import {
  BuypolicyDocuments,
  Driving,
} from "&app/agent-modules/models/subscriptionDS";
import {
  AutoSubscriptionFormsSteperForms,
  SaveBeforePaymentSGCIAuto,
  SGCIAutoQuote,
} from "&app/partners/sgci/modules/auto.modules";
import { AutoService } from "&app/partners/sgci/services/auto/auto.service";
import { CommonModule, DatePipe } from "@angular/common";
import { Component, Input } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatOptionModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatStepperModule } from "@angular/material/stepper";
import { ActivatedRoute, Router } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-payment-sycapay-forms",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    TranslateModule,
    MatDatepickerModule,
    MatOptionModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    ThousandsSeparatorModule,
    MatStepperModule,
  ],
  templateUrl: "./payment-sycapay-forms.component.html",
  styleUrl: "./payment-sycapay-forms.component.scss",
})
export class PaymentSycapayFormsComponent {
  @Input() autoSubscriptionForms: FormGroup<AutoSubscriptionFormsSteperForms>;
  @Input() viewAutoQuoteResp: SGCIAutoQuote;

  isSubmitedLoading = false;

  minDate = new Date();
  customerId: number;
  quoteId: string;

  paymentmethods = [{ value: "MP002", label: "VISA", type: 2 }];

  constructor(
    private datePipeTransformService: DatePipeTransformService,
    private datepipe: DatePipe,
    private autoService: AutoService,
    private basicLoaderService: BasicLoaderService,
    private route: ActivatedRoute,

    private router: Router,
  ) {
    const navigation = this.router.getCurrentNavigation();
    console.log("navigation", navigation);
    this.customerId = navigation?.extras?.state?.["customerId"];
    this.quoteId = this.route.snapshot.paramMap.get("quoteId");
  }

  get phoneNoFormControlErrors() {
    const field = this.autoSubscriptionForms
      ?.get("paymentBySycapayForms")
      ?.get("phoneNo");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      } else if (field.errors?.["pattern"]) {
        return "allow_only_number_warning";
      } else if (field.errors?.["minlength"]) {
        return "phone_number_warning";
      }
    }
    return undefined;
  }

  onSaveSubmited() {
    const formData = this.autoSubscriptionForms.value;
    this.basicLoaderService.handleBundleLoading(true);
    console.log("formData", formData);

    const saveBepaymentAutoData = this.handleFormatSaveBepaymentAutoData();

    this.autoService.postSGCISaveBeforePay(saveBepaymentAutoData).subscribe({
      next: (response) => {
        this.router.navigate(["/Partners/SGCI/Auto/sycapayPayment"], {
          queryParams: {
            paymentPage: response.paymentPage,
          },
        });
        this.basicLoaderService.handleBundleLoading(false);
      },
      error: () => {
        this.basicLoaderService.handleBundleLoading(false);
      },
    });
  }

  handleFormatSaveBepaymentAutoData(): SaveBeforePaymentSGCIAuto {
    const { driverInfoForms, formsSummary, paymentBySycapayForms } =
      this.autoSubscriptionForms.value;

    const buypolicyDocuments = this.preparePolicyDocuments(
      formsSummary,
      driverInfoForms,
    );

    const datepay = this.transformDate(paymentBySycapayForms.paymentDate);
    const effdateFormControl = this.transformDate(formsSummary.effectiveDate);

    const receivedDate = this.transformReceivedDate(
      driverInfoForms?.dateObtained,
    );

    const driving = this.prepareDrivingDetails(driverInfoForms, receivedDate);

    const paymentValue = this.preparePaymentDetails(
      paymentBySycapayForms,
      datepay,
    );
    const inputMotorData = this.prepareInputMotorData(
      formsSummary,
      effdateFormControl,
    );

    const underwriter = this.prepareUnderwriterDetails();

    const inputMotorSubscriptionV3 = this.prepareInputMotorSubscriptionV3(
      inputMotorData,
      paymentValue,
      driving,
      underwriter,
    );

    return {
      CutomerId: this.customerId,
      ProductCode: 0,
      PhoneNumberForPayment: paymentBySycapayForms.phoneNo,
      TotalpaymentAmount: paymentBySycapayForms.totamt,
      QuoteID: Number(this.quoteId),
      DocandSign: buypolicyDocuments,
      InputMotorSubscriptionV3Obj: inputMotorSubscriptionV3,
    };
  }

  private preparePaymentDetails(
    paymentBySycapayForms: any,
    datepay: string,
  ): Payment {
    return {
      paymentID: paymentBySycapayForms?.reeciptid ?? "",
      amount: paymentBySycapayForms.totamt,
      date: datepay,
      status: "SUCCESS",
      channelCode: paymentBySycapayForms?.paymentmethod,
    };
  }

  private prepareUnderwriterDetails(): any {
    const partnerClient = this.viewAutoQuoteResp.partnerClient;
    return {
      address: "",
      birthdate: partnerClient.birthdate ?? "",
      birthplace: "",
      email: partnerClient.email ?? "",
      employer: "",
      firstname: partnerClient.firstname ?? "",
      gender: "",
      idCardType: "",
      idNumber: "",
      lastname: "",
      phone: partnerClient.phone ?? "",
      postalAddress: partnerClient.address ?? "",
      profession: "",
      rib: "",
      structure: "",
      title: "",
    };
  }

  private prepareInputMotorData(
    autoSummaryForms: any,
    effdateFormControl: string,
  ): any {
    return {
      registration: autoSummaryForms?.registrationNo ?? "",
      markVehicle: autoSummaryForms?.make ?? "",
      modelVehicle: autoSummaryForms?.model ?? "",
      dateEffective: effdateFormControl ?? "",
      email: "",
      sign: autoSummaryForms.sign?.split(",")[1] ?? "",
      codeAgent: autoSummaryForms?.codePartner ?? "",
    };
  }

  private prepareDrivingDetails(
    driverInfoForms: any,
    receivedDate: string,
  ): Driving {
    return {
      categorieDriving: driverInfoForms?.drivingLicenceCategory ?? "",
      contact: driverInfoForms?.contact ?? "",
      firstNameUserLicence: driverInfoForms?.firstname ?? "",
      lastNameUserLicence: driverInfoForms?.lastname ?? "",
      numberLicence: driverInfoForms?.drivingLicenceNo ?? "",
      palceReceived: driverInfoForms?.obtainedPlace ?? "",
      receivedDate: receivedDate ?? "",
    };
  }

  private transformDate(date: Date): string {
    return this.datePipeTransformService.dateTransfom(date, "yyyy-MM-dd");
  }

  private transformReceivedDate(dateObtained: string): string {
    return changeDateSeparator(
      dateObtained ?? "",
      this.datepipe,
      "dd/MM/yyyy",
      "FR",
    );
  }
  private preparePolicyDocuments(
    autoSummaryForms: any,
    driverInfoForms: any,
  ): BuypolicyDocuments {
    return {
      files: [driverInfoForms.uploadIdentityCard],
      sign: autoSummaryForms.sign?.split(",")[1],
    };
  }

  private prepareInputMotorSubscriptionV3(
    inputMotorData: any,
    paymentValue: Payment,
    driving: Driving,
    underwriter: any,
  ): any {
    const cotationNumber =
      this.viewAutoQuoteResp.annexeQuotationMotor.cotationNumber;
    const offer = this.viewAutoQuoteResp?.underwriterMotorObj.offer;
    return {
      ...inputMotorData,
      refCotation: cotationNumber,
      indexFormule: offer.newFormules[0].codeFormule,
      indexAssistance: this.getAssistanceSelected().assistance,
      subscriptionType: "DIRECT",
      assure: underwriter,
      driving: driving,
      payment: paymentValue,
    };
  }

  getAssistanceSelected() {
    const offer = this.viewAutoQuoteResp?.underwriterMotorObj.offer;
    return offer.newFormules[0].assistance.find(
      (value) => value.indexAA === true,
    );
  }
}
