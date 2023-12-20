import { PATH_QUOTES } from "&app/@core/utils";
import { Component } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { Router } from "@angular/router";

@Component({
  selector: "app-leads-otp-successpopup",
  templateUrl: "./leads-otp-successpopup.component.html",
  styleUrls: ["./leads-otp-successpopup.component.scss"],
})
export class LeadsOtpSuccesspopupComponent {
  constructor(
    public dialogRef: MatDialogRef<unknown>,
    private router: Router,
  ) {}

  onDone() {
    this.router.navigate([PATH_QUOTES.getQuote]);
    this.dialogRef.close(LeadsOtpSuccesspopupComponent);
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
