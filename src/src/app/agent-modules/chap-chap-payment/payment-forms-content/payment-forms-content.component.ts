import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { motorcycleGranties } from "&app/@core/utils/motorcycleGuarantees";
import { MotorsOverallConditionComponent } from "&app/@shares/components/motors-overall-condition/motors-overall-condition.component";
import { PaymentProcessModalesComponent } from "&app/@shares/components/payment-process-modales/payment-process-modales.component";
import { SouscriptionMotorsCorrectInfosComponent } from "&app/@shares/components/souscription-motors-correct-infos/souscription-motors-correct-infos.component";
import { PaymentMethodeResponse } from "&app/@shares/models/payment.module";
import { StartMobilePaymentDto } from "&app/@shares/models/sycapay";
import { MotorTotalValuse } from "&app/agent-modules/models";
import { CotationMotorcycleResp } from "&app/agent-modules/models/chap-chap.model";
import { Component, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";

@Component({
  selector: "app-payment-forms-content",
  templateUrl: "./payment-forms-content.component.html",
  styleUrls: ["./payment-forms-content.component.scss"],
})
export class PaymentFormsContentComponent {
  @Input() chapChapForms: FormGroup;
  @Input() isSubmited: boolean;

  paymentmethodeData: PaymentMethodeResponse;
  startPaymentData: StartMobilePaymentDto;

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

  constructor(
    public formateNumbeService: FormateNumbeService,
    private dialog: MatDialog,
  ) {}

  handlePaymentView(cotationMotorcycles: CotationMotorcycleResp) {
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
    console.log("form payment value", this.chapChapForms.value);
    const formValues = this.chapChapForms.value;
    const data = {
      formValues,
      paymentmethodeData: this.paymentmethodeData,
    };
    const dialogRef = this.dialog.open(PaymentProcessModalesComponent, {
      data,
      width: "35%",
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe(() => {
      console.log("afterClosed...");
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
