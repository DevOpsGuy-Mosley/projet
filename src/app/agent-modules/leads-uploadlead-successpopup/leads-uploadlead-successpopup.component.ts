import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { AddleadUploadcsvResp } from '../models/LeadsDS';
import { LeadsserviceService } from '../services/leadsservice.service';

@Component({
  selector: 'app-leads-uploadlead-successpopup',
  templateUrl: './leads-uploadlead-successpopup.component.html',
  styleUrls: ['./leads-uploadlead-successpopup.component.scss']
})
export class LeadsUploadleadSuccesspopupComponent implements OnInit {

  filecount:string="";

  addleadUploadcsvResp: AddleadUploadcsvResp;

  constructor(public dialogRef: MatDialogRef<any>,private leadsservice: LeadsserviceService) { }

  ngOnInit(): void {

    // this.addleadUploadcsvResp=this.leadsservice.getAddleadUploadcsvResp();
    this.filecount=this.leadsservice.getfilecount();
    console.log(this.filecount);

  }
 onDone(){
this.dialogRef.close(LeadsUploadleadSuccesspopupComponent)
 }
}
