import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-dlg-common-payment-failerstatus',
  templateUrl: './dlg-common-payment-failerstatus.component.html',
  styleUrls: ['./dlg-common-payment-failerstatus.component.scss']
})
export class DlgCommonPaymentFailerstatusComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef<any>) { }

  ngOnInit(): void {
  }
  onDone() {
    this.dialogRef.close(DlgCommonPaymentFailerstatusComponent);
  }

}
