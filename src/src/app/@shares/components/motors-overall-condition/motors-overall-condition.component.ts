import { Component } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-motors-overall-condition",
  templateUrl: "./motors-overall-condition.component.html",
  styleUrls: ["./motors-overall-condition.component.scss"],
})
export class MotorsOverallConditionComponent {
  constructor(public dialogRef: MatDialogRef<unknown>) {}

  btnClose() {
    this.dialogRef.close(MotorsOverallConditionComponent);
  }
}
