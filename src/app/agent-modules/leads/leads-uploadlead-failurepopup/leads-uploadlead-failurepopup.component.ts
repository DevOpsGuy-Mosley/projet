import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-leads-uploadlead-failurepopup',
  templateUrl: './leads-uploadlead-failurepopup.component.html',
  styleUrls: ['./leads-uploadlead-failurepopup.component.scss']
})
export class LeadsUploadleadFailurepopupComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef<any>) { }

  ngOnInit(): void {
  }

  onDone(){
    this.dialogRef.close(LeadsUploadleadFailurepopupComponent)
     }
}
