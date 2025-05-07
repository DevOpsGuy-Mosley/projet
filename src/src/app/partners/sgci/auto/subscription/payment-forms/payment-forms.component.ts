import {
  getLastNYears,
  getMonthNames,
  yearsList,
} from "&app/@core/utils/year-list";
import { AfterViewInit, Component, Input } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatOptionModule } from "@angular/material/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatStepperModule } from "@angular/material/stepper";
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
  lastNYears = getLastNYears(20);
  months = getMonthNames("fr-FR");

  ngAfterViewInit(): void {
    const years = yearsList();
    const lastNYears = getLastNYears(20);
    const months = getMonthNames("fr-FR");
    console.log("years", years);
    console.log("lastNYears", lastNYears);
    console.log("month", months);
  }
}
