import { DatePipeTransformService } from "&app/@core/services/datePipe-transform-service";
import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { changeDateSeparator } from "&app/@core/utils/format-date";
import {
  getLastNYears,
  getMonthNames,
  getNextYears,
} from "&app/@core/utils/year-list";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import {
  BuypolicyDocuments,
  Driving,
  Payment,
} from "&app/agent-modules/models/subscriptionDS";
import {
  SaveBeforePaymentSGCIAuto,
  SGCIAutoQuote,
} from "&app/partners/sgci/modules/auto.modules";
import { AutoService } from "&app/partners/sgci/services/auto/auto.service";
import { DatePipe } from "@angular/common";
import { AfterViewInit, Component, Input } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatOptionModule } from "@angular/material/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatStepperModule } from "@angular/material/stepper";
import { ActivatedRoute, Router } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-payment-forms",
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    TranslateModule,
    MatSelectModule,
    MatOptionModule,
    MatButtonModule,
    MatStepperModule,
  ],
  templateUrl: "./payment-forms.component.html",
  styleUrl: "./payment-forms.component.scss",
})
export class PaymentFormsComponent implements AfterViewInit {
  @Input() autoSubscriptionForms: FormGroup;
  @Input() viewAutoQuoteResp: SGCIAutoQuote;

  lastNYears = getLastNYears(20);
  nextYears = getNextYears(20);

  months = getMonthNames("fr-FR");
  minDate = new Date();
  customerId: number;
  quoteId: string;

  constructor(
    private autoService: AutoService,
    private basicLoaderService: BasicLoaderService,
    private route: ActivatedRoute,
    private datepipe: DatePipe,
    private router: Router,
    private datePipeTransformService: DatePipeTransformService,
    public formateNumbeService: FormateNumbeService,
  ) {
    const navigation = this.router.getCurrentNavigation();
    console.log("navigation", navigation);
    console.log(" this.route.snapshot", this.route.snapshot);

    this.customerId = this.route?.snapshot?.queryParams?.customerId;
    this.quoteId = this.route?.snapshot?.paramMap?.get("quoteId");
    console.log("customerId", this.customerId);
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      const underwriterMotorObjOffer =
        this.viewAutoQuoteResp?.underwriterMotorObj?.offer;
      const premiumTotalPayer =
        underwriterMotorObjOffer?.newFormules?.[0]?.premiumTotalPayer;

      this.autoSubscriptionForms.get("paymentForms")?.patchValue({
        totalAmount:
          this.formateNumbeService.handleFormateCurrentNumber(
            premiumTotalPayer,
          ),
        holdersName: "",
        cardNumber: "",
        expirationMonth: "",
        expirationYear: "",
        securityCode: "",
      });
    }, 2000);
  }

  onBuySubmited() {
    const formData = this.autoSubscriptionForms.value;
    this.basicLoaderService.handleBundleLoading(true);
    console.log("formData", formData);

    const saveBepaymentAutoData = this.handleFormatSaveBepaymentAutoData();

    this.autoService.postSGCISaveBeforePay(saveBepaymentAutoData).subscribe({
      next: (response) => {
        this.autoService.contractData = {
          refences: response.orderId,
          customerID: Number(this.customerId),
          orderID: response.orderId,
          subscriptionProductType: 1,
        };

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
    const {
      driverInfoForms,
      formsSummary,
      paymentBySycapayForms,
      paymentForms,
    } = this.autoSubscriptionForms.value;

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

    const paymentValue = this.preparePaymentDetails(paymentForms, datepay);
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

    const totalAmount = paymentForms.totalAmount;

    const cleanedTotalAmount = totalAmount
      .replace(/F\s*CFA|\s*CFA|F/g, "")
      .trim();
    const totalAmountNumber = parseInt(
      cleanedTotalAmount.replace(/\s+/g, ""),
      10,
    );

    return {
      CutomerId: this.customerId ?? 0,
      ProductCode: 0,
      PhoneNumberForPayment: paymentBySycapayForms.phoneNo,
      TotalpaymentAmount: totalAmountNumber,
      QuoteID: Number(this.quoteId),
      DocandSign: buypolicyDocuments,
      InputMotorSubscriptionV3Obj: inputMotorSubscriptionV3,
    };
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

  private preparePaymentDetails(paymentForms: any, datepay: string): Payment {
    const totalAmount = paymentForms.totalAmount;

    const cleanedTotalAmount = totalAmount
      .replace(/F\s*CFA|\s*CFA|F/g, "")
      .trim();
    const totalAmountNumber = parseInt(
      cleanedTotalAmount.replace(/\s+/g, ""),
      10,
    );

    return {
      paymentID: paymentForms?.cardNumber ?? "",
      amount: totalAmountNumber,
      date: datepay,
      status: "SUCCESS",
      channelCode: paymentForms?.paymentmethod,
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
