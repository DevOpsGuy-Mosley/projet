import { AddleadUploadcsvResp } from "&app/agent-modules/models/LeadsDS";
import { LeadsserviceService } from "&app/agent-modules/services/leadsservice.service";
import { Component, OnInit } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-leads-uploadlead-successpopup",
  templateUrl: "./leads-uploadlead-successpopup.component.html",
  styleUrls: ["./leads-uploadlead-successpopup.component.scss"],
})
export class LeadsUploadleadSuccesspopupComponent implements OnInit {
  filecount = "";

  addleadUploadcsvResp: AddleadUploadcsvResp;

  constructor(
    public dialogRef: MatDialogRef<unknown>,
    private leadsservice: LeadsserviceService
  ) {}

  ngOnInit(): void {
    // this.addleadUploadcsvResp=this.leadsservice.getAddleadUploadcsvResp();
    this.filecount = this.leadsservice.getfilecount();
    console.log(this.filecount);
  }
  onDone() {
    this.dialogRef.close(LeadsUploadleadSuccesspopupComponent);
  }
}
