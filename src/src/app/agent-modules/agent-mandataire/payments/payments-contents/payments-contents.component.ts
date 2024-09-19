import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { PaymentValueFrmForms } from "&app/agent-modules/models/subscriptionDS";
import { AfterViewInit, Component, Input } from "@angular/core";

@Component({
  selector: "app-payments-contents",
  templateUrl: "./payments-contents.component.html",
  styleUrls: ["./payments-contents.component.scss"],
})
export class PaymentsContentsComponent implements AfterViewInit {
  @Input() isStartMobilePaymentSucess: boolean;
  @Input() sycapayPaymentValueFrmForms: PaymentValueFrmForms;
  @Input() telephoneErrors: string;
  @Input() isOrangePaymentformSubmited: boolean;

  totalMont: number;
  montant: number;
  membershipFeeMont: number;

  constructor(public formateNumbeService: FormateNumbeService) {}

  ngAfterViewInit(): void {
    const { totamt, membershipFee, montant } = this
      .sycapayPaymentValueFrmForms as PaymentValueFrmForms;

    this.totalMont = Number(totamt);
    this.membershipFeeMont = Number(membershipFee);
    this.montant = montant;
  }
}
