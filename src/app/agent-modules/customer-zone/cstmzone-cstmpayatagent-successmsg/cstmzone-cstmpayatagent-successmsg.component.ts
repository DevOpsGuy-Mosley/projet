import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-cstmzone-cstmpayatagent-successmsg',
  templateUrl: './cstmzone-cstmpayatagent-successmsg.component.html',
  styleUrls: ['./cstmzone-cstmpayatagent-successmsg.component.scss']
})
export class CstmzoneCstmpayatagentSuccessmsgComponent implements OnInit {
  policyNumber: string = "";
  productName:string="";
  constructor(public dialogRef: MatDialogRef<any>) { }

  ngOnInit(): void {

    this.policyNumber=sessionStorage.getItem('PaidPolicyNumber') || '';
    this.productName=sessionStorage.getItem('ProductName') || '';
  }

  onDone() {
    this.dialogRef.close(CstmzoneCstmpayatagentSuccessmsgComponent);

  }

}
