import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-punctalpay-summary-validation',
  templateUrl: './punctalpay-summary-validation.component.html',
  styleUrls: ['./punctalpay-summary-validation.component.scss']
})
export class PunctalpaySummaryValidationComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef<any>) { }

  ngOnInit(): void {
  }
  btnClose(){
    this.dialogRef.close(PunctalpaySummaryValidationComponent);
  }


}
