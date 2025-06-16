import { Component, Input } from "@angular/core";
import { AutoSubscriptionSteperForms } from "../../models/chap-chap-auto.modules";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatToolbarModule } from "@angular/material/toolbar";
import { TranslateModule } from "@ngx-translate/core";
import { MatIconModule } from "@angular/material/icon";
import { UploadFilesService } from "&app/@core/services/upload-files/upload-files.service";
import { Files } from "&app/agent-modules/models/subscriptionDS";

@Component({
  selector: "app-subscription-forms",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatToolbarModule,
    TranslateModule,
    MatIconModule,
  ],
  templateUrl: "./subscription-forms.component.html",
  styleUrl: "./subscription-forms.component.scss",
})
export class SubscriptionFormsComponent {
  @Input() subscriptionChapChapForms: FormGroup<AutoSubscriptionSteperForms>;
  scanVehicleRegistrationDoc = "scan_vehicle_registration_document";

  constructor(private uploadFilesService: UploadFilesService) {}

  async handleDownloadVehicleRegistrationDoc(event: Event) {
    console.log("event", event);
    try {
      const tempfiles: Files =
        await this.uploadFilesService.uploadFileByAsync(event);
      tempfiles.content = tempfiles.content.split(",")[1];
      console.log("tempfiles==>", tempfiles);
    } catch (err) {
      console.error("File upload failed:", err);
    }
  }
}
