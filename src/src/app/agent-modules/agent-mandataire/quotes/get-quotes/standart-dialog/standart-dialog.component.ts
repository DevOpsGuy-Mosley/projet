import { Component, Inject } from "@angular/core";
import { MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA, MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-standart-dialog",
  templateUrl: "./standart-dialog.component.html",
  styleUrls: ["./standart-dialog.component.scss"],
})
export class StandartDialogComponent {
  alertMessage: any;
  constructor(
    public dialogRef: MatDialogRef<unknown>,
    @Inject(MAT_DIALOG_DATA) public data: { data: { name: string } },
  ) {
    this.alertMessage = data?.data?.name;
  }

  onClose() {
    this.dialogRef.close(StandartDialogComponent);
  }
}
