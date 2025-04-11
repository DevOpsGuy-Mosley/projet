import { TranslationService } from "&app/@core/utils";
import { AfterViewInit, Component, Input } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatStepperModule } from "@angular/material/stepper";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-partner-infos",
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    TranslateModule,
    MatButtonModule,
    MatStepperModule,
  ],
  templateUrl: "./partner-infos.component.html",
  styleUrl: "./partner-infos.component.scss",
})
export class PartnerInfosComponent implements AfterViewInit {
  @Input() autoSubscriptionForms: FormGroup;
  partnerInfoForms: FormGroup;

  constructor(private translationService: TranslationService) {
    this.translationService.handleTranslation();
  }
  ngAfterViewInit(): void {
    this.partnerInfoForms = this.autoSubscriptionForms.get(
      "partnerInfoForms",
    ) as FormGroup;
  }
}
