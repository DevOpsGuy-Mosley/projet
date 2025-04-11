import { Component, Input } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-driver-information",
  standalone: true,
  imports: [
    TranslateModule,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
  ],
  templateUrl: "./driver-information.component.html",
  styleUrl: "./driver-information.component.scss",
})
export class DriverInformationComponent {
  @Input() autoSubscriptionForms: FormGroup;
}
