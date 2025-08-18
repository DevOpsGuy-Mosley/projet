import { TranslationService } from "&app/@core/utils";
import { FILES } from "&app/@shares/constants";
import { SubscriptionPackObsequeForms } from "&app/agent-modules/models/pack-obseque.module";
import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

@Component({
  selector: "app-subscription-pack-obseque",
  templateUrl: "./subscription-pack-obseque.component.html",
  styleUrl: "./subscription-pack-obseque.component.scss",
})
export class SubscriptionPackObsequeComponent {
  subscriptionPackObsequeForms: FormGroup<SubscriptionPackObsequeForms>;

  constructor(
    private translationService: TranslationService,
    private fb: FormBuilder,
  ) {
    this.translationService.handleTranslation();

    this.handledSubscriptionPackObsequeForms();
  }

  handledSubscriptionPackObsequeForms() {
    this.subscriptionPackObsequeForms = this.fb.group({
      subscriberForms: this.fb.group({
        identityDocType: ["", Validators.required],
        identityDoc: [FILES, Validators.required],
        subscriberFullname: ["", Validators.required],
        subscriberPhone: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        subscriberEmail: ["", [Validators.required, Validators.email]],
        subscriberPartNumber: ["", Validators.required],
        subscriberDateOfBirth: ["", Validators.required],
        subscriberProfesion: ["", Validators.required],
      }),
    });
  }
}
