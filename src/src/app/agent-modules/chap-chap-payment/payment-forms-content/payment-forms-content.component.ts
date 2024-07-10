import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { UserService } from "&app/@core/services/user-service";
import { motorcycleGranties } from "&app/@core/utils/motorcycleGuarantees";
import { UserModule } from "&app/@shares";
import { MotorsOverallConditionComponent } from "&app/@shares/components/motors-overall-condition/motors-overall-condition.component";
import { PaymentProcessModalesComponent } from "&app/@shares/components/payment-process-modales/payment-process-modales.component";
import { SouscriptionMotorsCorrectInfosComponent } from "&app/@shares/components/souscription-motors-correct-infos/souscription-motors-correct-infos.component";
import { PaymentMethodeResponse } from "&app/@shares/models/payment.module";
import { StartMobilePaymentDto } from "&app/@shares/models/sycapay";
import { MotorTotalValuse } from "&app/agent-modules/models";
import {
  ChapChapSaveBeforPaymentDto,
  CotationMotorcycleResp,
} from "&app/agent-modules/models/chap-chap.model";
import { SubscriptionService } from "&app/agent-modules/services/chap-chap/subscription/subscription.service";
import { DatePipe } from "@angular/common";
import { AfterViewInit, Component, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { CheckedValableAcountModaleComponent } from "../checked-valable-acount-modale/checked-valable-acount-modale.component";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";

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
  startSaveBeforPaymentData: ChapChapSaveBeforPaymentDto;
  isValidPhoneNumber: boolean;
  isMethodeSelected: boolean;
  isWave: boolean;
  totalPremium: number;
  items = [
    {
      label: "gurant_incld",
      itemValues: {
        firstValue: "public_liability",
        secondValue: "def_appeal",
      },
    },
    {
      label: "General_conditions",
      itemValues: {
        firstValue: "public_liability",
        secondValue: "def_appeal",
      },
    },
  ];
  expandedIndex = 0;
  totalValuseSlected: MotorTotalValuse;
  agentDtls: UserModule;
  paymentDate: string;

  constructor(
    public formateNumbeService: FormateNumbeService,
    private dialog: MatDialog,
    private subscriptionService: SubscriptionService,
    private userService: UserService,
    private datepipe: DatePipe,
    private quoteBuyService: QuoteBuyServiceService,
  ) {}

  ngAfterViewInit(): void {
    this.agentDtls = this.userService.getUserInfos();

    this.paymentDate = this.datepipe.transform(new Date(), "yyyy-MM-dd") || "";
  }

  checkedValableAcount() {
    const { reseauPaiement, numeroPaiement } = this.userService.getUserInfos();

    const isNumeroPaiementValid = numeroPaiement && numeroPaiement !== "N/D";

    const isReseauPaiementValid = reseauPaiement && reseauPaiement !== "N/D";

    if (!isNumeroPaiementValid && !isReseauPaiementValid) {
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
    const field = this.chapChapForms?.get("paymentForms").get("paymentNumber");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      } else if (field.errors?.["pattern"]) {
        return "allow_only_number_warning";
      } else if (field.errors?.["minlength"]) {
        return "phone_number_warning";
      }
    }
    return;
  }

  onSubmitPayment() {
    const formValues = this.chapChapForms.value;

    this.startSaveBeforPaymentData = {
      inputsChapChapSuscription: {
        numeroCotation: "",
        email: "",
        payment: {
          paymentID: "",
          amount: 0,
          date: "",
          status: "",
          channelCode: "",
        },
      },
      CustomerEmail: this.agentDtls.nameid,
      ...this.cotationMotorcyclesResp,
    };

    this.subscriptionService
      .postSaveBeforePaymentChapChapMotor(this.startSaveBeforPaymentData)
      .subscribe({
        next: (response) => {
          const paymentProcessData = {
            formValues,
            premiumTotalPayer: this.cotationMotorcyclesResp.premiumTotalPayer,
            numeroCotation: this.cotationMotorcyclesResp.cotationNumber,
            response: response.details,
            paymentmethodeData: this.paymentmethodeData,
          };
          const dialogRef = this.dialog.open(PaymentProcessModalesComponent, {
            data: paymentProcessData,
            width: "35%",
            disableClose: true,
          });

          dialogRef.afterClosed().subscribe(() => {
            console.log("afterClosed...");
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
    return this.chapChapForms?.valid && !!this.paymentmethodeData;
  }
}
