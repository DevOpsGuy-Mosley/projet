import { Component } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatDialogRef } from "@angular/material/dialog";
import { TranslateModule } from "@ngx-translate/core";
import { TableModule } from "primeng/table";

@Component({
  selector: "app-general-subscription-terms",
  standalone: true,
  imports: [MatButtonModule, TableModule, TranslateModule],
  templateUrl: "./general-subscription-terms.component.html",
  styleUrl: "./general-subscription-terms.component.scss",
})
export class GeneralSubscriptionTermsComponent {
  constructor(public dialogRef: MatDialogRef<unknown>) {}

  btnClose() {
    this.dialogRef.close(GeneralSubscriptionTermsComponent);
  }
}
