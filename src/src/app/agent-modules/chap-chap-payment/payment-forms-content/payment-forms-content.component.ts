import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { PaymentProcessModalesComponent } from "&app/@shares/components/payment-process-modales/payment-process-modales.component";
import { PaymentMethodeResponse } from "&app/@shares/models/payment.module";
import { StartMobilePaymentDto } from "&app/@shares/models/sycapay";
import { QuoteMngquoteBuyAutoCorrectinfoComponent } from "&app/agent-modules/qoutes/manage-quotes/quote-mngquote-buy-auto-correctinfo/quote-mngquote-buy-auto-correctinfo.component";
import { QuoteMngquoteBuyAutoTermsComponent } from "&app/agent-modules/qoutes/manage-quotes/quote-mngquote-buy-auto-terms/quote-mngquote-buy-auto-terms.component";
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

  constructor(
    public formateNumbeService: FormateNumbeService,
    private dialog: MatDialog,
  ) {}

  chkaccept(checkaccept: boolean) {}

  linkCorrectInfo() {
    this.dialog.open(QuoteMngquoteBuyAutoCorrectinfoComponent);
  }

  linkTerms() {
    this.dialog.open(QuoteMngquoteBuyAutoTermsComponent);
  }

  get paymentNumberErrors() {
    const field = this.chapChapForms?.get("paymentForms").get("paymentNumber");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      } else if (field?.errors?.["pattern"]) {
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
  }

  isValidForm() {
    console.log(
      "this.chapChapForms?.valid && !this.paymentmethodeData",
      this.chapChapForms?.valid && !!this.paymentmethodeData,
    );
    console.log("!this.paymentmethodeData", !!this.paymentmethodeData);
    console.log("this.chapChapForms?.valid ", this.chapChapForms?.valid);
    return this.chapChapForms?.valid && !!this.paymentmethodeData;
  }
}
