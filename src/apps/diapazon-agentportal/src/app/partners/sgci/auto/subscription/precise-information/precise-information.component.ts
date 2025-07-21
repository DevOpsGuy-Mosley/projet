import { Component } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatDialogRef } from "@angular/material/dialog";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-precise-information",
  standalone: true,
  imports: [MatButtonModule, TranslateModule],
  templateUrl: "./precise-information.component.html",
  styleUrl: "./precise-information.component.scss",
})
export class PreciseInformationComponent {
  constructor(public dialogRef: MatDialogRef<unknown>) {}

  btnClose() {
    this.dialogRef.close(PreciseInformationComponent);
  }
}
