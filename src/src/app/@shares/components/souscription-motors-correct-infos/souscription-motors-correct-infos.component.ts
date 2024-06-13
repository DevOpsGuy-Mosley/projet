import { Component } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-souscription-motors-correct-infos",
  templateUrl: "./souscription-motors-correct-infos.component.html",
  styleUrls: ["./souscription-motors-correct-infos.component.scss"],
})
export class SouscriptionMotorsCorrectInfosComponent {
  constructor(public dialogRef: MatDialogRef<unknown>) {}

  btnClose() {
    this.dialogRef.close(SouscriptionMotorsCorrectInfosComponent);
  }
}
