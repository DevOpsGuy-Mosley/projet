import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-policy-mngpolicy-view-sucesspopup',
  templateUrl: './policy-mngpolicy-view-sucesspopup.component.html',
  styleUrls: ['./policy-mngpolicy-view-sucesspopup.component.scss']
})
export class PolicyMngpolicyViewSucesspopupComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef<any>,public router:Router) { }

  ngOnInit(): void {
  }
  onDone(){
this.router.navigate(['/Policies/ManagePolicies']);
    this.dialogRef.close(PolicyMngpolicyViewSucesspopupComponent)
     }

}
