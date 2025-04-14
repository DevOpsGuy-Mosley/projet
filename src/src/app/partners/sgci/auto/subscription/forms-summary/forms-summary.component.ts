import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatStepperModule } from "@angular/material/stepper";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-forms-summary",
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatExpansionModule,
    TranslateModule,
    MatStepperModule,

    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule,
  ],
  templateUrl: "./forms-summary.component.html",
  styleUrl: "./forms-summary.component.scss",
})
export class FormsSummaryComponent {
  @Input() autoSubscriptionForms: FormGroup;
  @Output() EditEvent = new EventEmitter<number>();

  isUsualdriver = false;
  isCorrectInfoAccepted = false;
  isAccepted = false;

  handleEdition(value: number) {
    this.EditEvent.emit(value);
  }

  chkAcceptCorrectInfo(checkaccept: boolean) {
    console.log("checkaccept", checkaccept);
  }
  chkaccept(checkaccept: boolean) {
    console.log("checkaccept", checkaccept);
  }
  linkCorrectInfo() {}

  linkTerms() {}
  messageReceptionChoice(value: string) {
    console.log("value", value);
  }
}
