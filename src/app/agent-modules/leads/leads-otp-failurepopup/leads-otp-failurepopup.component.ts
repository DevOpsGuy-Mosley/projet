import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-leads-otp-failurepopup',
  templateUrl: './leads-otp-failurepopup.component.html',
  styleUrls: ['./leads-otp-failurepopup.component.scss']
})
export class LeadsOtpFailurepopupComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef<any>) { }

  ngOnInit(): void {
  }
  onDone(){
    this.dialogRef.close(LeadsOtpFailurepopupComponent)
  }
}
