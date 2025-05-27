import { Component, Inject } from "@angular/core";
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from "@angular/material/dialog";
import { MatButtonModule } from "@angular/material/button";
import { BeneficiaryFormsContentData } from "&app/agent-modules/models/molo-molo.module";
import { TranslateModule } from "@ngx-translate/core";
import { CommonModule } from "@angular/common";

export interface DialogData {
  beneficiary: BeneficiaryFormsContentData;
  title: string;
  message: string;
}

@Component({
  selector: "app-dialog-delete",
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, CommonModule, TranslateModule],
  templateUrl: "./dialog-delete.component.html",
  styleUrl: "./dialog-delete.component.scss",
})
export class DialogDeleteComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: DialogData,
    public dialogRef: MatDialogRef<unknown>,
  ) {}

  onDelete() {
    this.dialogRef.close(true);
  }
  onCancel() {
    this.dialogRef.close(false);
  }
}
