import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';



@Component({
  selector: 'app-leads-otp-successpopup',
  templateUrl: './leads-otp-successpopup.component.html',
  styleUrls: ['./leads-otp-successpopup.component.scss']
})
export class LeadsOtpSuccesspopupComponent implements OnInit {


  constructor(public dialogRef: MatDialogRef<any>,private router:Router) { }

  ngOnInit(): void {
  }

  onDone(){

    this.router.navigate(['Quotes/GetQuote']);
      this.dialogRef.close(LeadsOtpSuccesspopupComponent)
    // this.leadConvertInfoReq.leadID=this.leadsservice.getLeadID();
    // this.leadConvertInfoReq.phoneNumber=this.leadsservice.getphoneno();

    // console.log("hi",this.leadConvertInfoReq);


    // (this.leadsservice.ConvertLead(this.leadConvertInfoReq)).subscribe(async (data) => {
    //   this.leadConvertInfoResp = data;

    //   if(this.leadConvertInfoResp.apistatus){
    //     this.dialogRef.close(LeadsOtpSuccesspopupComponent)
    //   }
    //   console.log("hiiii",this.leadConvertInfoResp);

    // });


  }

}
