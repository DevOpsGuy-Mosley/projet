import { SubscriptionMoloMoloForms } from "&app/agent-modules/models/molo-molo.module";
import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatStepperModule } from "@angular/material/stepper";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-molo-molo-sommary-forms",
  standalone: true,
  imports: [
    CommonModule,
    MatExpansionModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    TranslateModule,
    MatStepperModule,
  ],
  templateUrl: "./molo-molo-sommary-forms.component.html",
  styleUrl: "./molo-molo-sommary-forms.component.scss",
})
export class MoloMoloSommaryFormsComponent {
  @Input() subscriptionMoloMoloForms: FormGroup<SubscriptionMoloMoloForms>;

  @Output() EditEvent = new EventEmitter<number>();

  handleEdition(value: number) {
    this.EditEvent.emit(value);
  }
}
