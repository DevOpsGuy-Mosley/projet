import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { UserService } from "&app/@core/services/user-service";
import { motorcycleGranties } from "&app/@core/utils/motorcycleGuarantees";
import { UserModule } from "&app/@shares";
import { MotorsOverallConditionComponent } from "&app/@shares/components/motors-overall-condition/motors-overall-condition.component";
import { PaymentProcessModalesComponent } from "&app/@shares/components/payment-process-modales/payment-process-modales.component";
import { SouscriptionMotorsCorrectInfosComponent } from "&app/@shares/components/souscription-motors-correct-infos/souscription-motors-correct-infos.component";
import { PaymentMethodeResponse } from "&app/@shares/models/payment.module";
import {
  PaymentProcessData,
  StartMobilePaymentDto,
} from "&app/@shares/models/sycapay";
import {
  MotorTotalValuse,
  SUBSCRIPTION_PRODUCT_TYPE,
} from "&app/agent-modules/models";
import {
  CotationMotorcycleResp,
  SaveBeforePaymentChapChapMotorDto,
} from "&app/agent-modules/agent-sales/models/chap-chap.model";
import { SubscriptionService } from "&app/agent-modules/services/chap-chap/subscription/subscription.service";
import { DatePipe } from "@angular/common";
import { AfterViewInit, Component, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { CheckedValableAcountModaleComponent } from "../../checked-valable-acount-modale/checked-valable-acount-modale.component";

@Component({
  selector: "app-payment-forms-content",
  templateUrl: "./payment-forms-content.component.html",
  styleUrls: ["./payment-forms-content.component.scss"],
})
export class PaymentFormsContentComponent implements AfterViewInit {
  @Input() chapChapForms: FormGroup;
  @Input() isSubmited: boolean;

  cotationMotorcyclesResp: CotationMotorcycleResp;
  paymentmethodeData: PaymentMethodeResponse;
  startPaymentData: StartMobilePaymentDto;
  startSaveBeforPaymentData: SaveBeforePaymentChapChapMotorDto;
  isValidPhoneNumber: boolean;
  isMethodeSelected: boolean;
  isWave: boolean;
  totalPremium: number;

  expandedIndex = 0;
  totalValuseSlected: MotorTotalValuse;
  agentDtls: UserModule;
  paymentDate: string;
  isRetrocommissionNumberValid = false;

  constructor(
    public formateNumbeService: FormateNumbeService,
    private readonly dialog: MatDialog,
    private readonly subscriptionService: SubscriptionService,
    private readonly userService: UserService,
    private readonly datepipe: DatePipe,
  ) {}

  ngAfterViewInit(): void {
    this.agentDtls = this.userService.getUserInfos();
    this.paymentDate = this.datepipe.transform(new Date(), "yyyy-MM-dd") || "";
  }

  checkedValableAcount() {
    const { reseauPaiement, numeroPaiement } = this.userService.getUserInfos();

    const isNumeroPaiementValid = numeroPaiement && numeroPaiement !== "N/D";

    const isReseauPaiementValid = reseauPaiement && reseauPaiement !== "N/D";
    this.isRetrocommissionNumberValid =
      isNumeroPaiementValid && isReseauPaiementValid;

    if (!this.isRetrocommissionNumberValid) {
      this.dialog.open(CheckedValableAcountModaleComponent, {
        width: "25%",
        disableClose: true,
      });
    }
  }

  handlePaymentView(cotationMotorcycles: CotationMotorcycleResp) {
    this.checkedValableAcount();
    this.cotationMotorcyclesResp = cotationMotorcycles;
    this.totalPremium = cotationMotorcycles.totalPremium;
    this.startSaveBeforPaymentData = {
      cotationNumber: cotationMotorcycles.cotationNumber,
    };

    this.totalValuseSlected = motorcycleGranties(
      cotationMotorcycles.garantie2roues,
    );
  }

  linkCorrectInfo() {
    this.dialog.open(SouscriptionMotorsCorrectInfosComponent);
  }

  linkTerms() {
    this.dialog.open(MotorsOverallConditionComponent);
  }

  get paymentNumberErrors() {
    const field = this.chapChapForms?.get("paymentForms")?.get("paymentNumber");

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

  onSubmitPayment() {
    const { paymentForms, subscriptionForms } = this.chapChapForms.value;
    this.subscriptionService
      .saveBeforePaymentChapChapMotorcyle(this.startSaveBeforPaymentData)
      .subscribe({
        next: (response) => {
          const paymentProcessData: PaymentProcessData = {
            paymentNumber: paymentForms.paymentNumber,
            fullName: subscriptionForms.fullname,
            premiumTotalPayer: this.cotationMotorcyclesResp.premiumTotalPayer,
            numeroCotation: this.cotationMotorcyclesResp.cotationNumber,
            response: response.details,
            productType: SUBSCRIPTION_PRODUCT_TYPE.CHAP_CHAP_MOTOCYCLE,
            paymentmethodeData: this.paymentmethodeData,
            comPayer: 0,
            customerID: 0,
            quoteId: 0,
          };

          console.log("paymentProcessData ===>>", paymentProcessData);

          this.dialog.open(PaymentProcessModalesComponent, {
            data: paymentProcessData,
            width: "35%",
            disableClose: true,
          });
        },
      });
  }

  getpaymentmethodeData(data: PaymentMethodeResponse) {
    this.paymentmethodeData = data;
    this.isMethodeSelected = true;
    this.isWave = this.paymentmethodeData.isWave;
    this.isValidPhoneNumber = this.paymentmethodeData.isValidPhoneNumber;
  }

  isValidForm() {
    return (
      this.chapChapForms?.valid &&
      !!this.paymentmethodeData &&
      this.isRetrocommissionNumberValid
    );
  }
}
