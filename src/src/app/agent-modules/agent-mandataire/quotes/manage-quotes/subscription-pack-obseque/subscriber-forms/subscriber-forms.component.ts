import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { SubscriptionPackObsequeForms } from "&app/agent-modules/models/pack-obseque.module";
import { CommonModule } from "@angular/common";
import { Component, Inject, Input } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import {
  DateAdapter,
  MAT_DATE_LOCALE,
  MatOptionModule,
} from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatToolbarModule } from "@angular/material/toolbar";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-subscriber-forms",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TranslateModule,
    MatFormFieldModule,
    MatInputModule,
    MatToolbarModule,
    MatSelectModule,
    MatOptionModule,
    MatDatepickerModule,
    MatDatepickerModule,
    MatButtonModule,
  ],
  templateUrl: "./subscriber-forms.component.html",
  styleUrl: "./subscriber-forms.component.scss",
})
export class SubscriberFormsComponent {
  @Input()
  subscriptionPackObsequeForms: FormGroup<SubscriptionPackObsequeForms>;

  uploadIdDocumentName = "download_docs";

  constructor(
    private dateAdapter: DateAdapter<Date>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
    public validateDateOfBirthService: ValidateDateOfBirthService,
  ) {
    this._locale = "fr";
    this.dateAdapter.setLocale(this._locale);
  }

  handleUploadIdDocument(event: Event) {
    console.log("Upload ID Document triggered", event);
  }
}
