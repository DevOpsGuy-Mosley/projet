import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-policy-mngpolicy-viewvhcl-modify',
  templateUrl: './policy-mngpolicy-viewvhcl-modify.component.html',
  styleUrls: ['./policy-mngpolicy-viewvhcl-modify.component.scss']
})
export class PolicyMngpolicyViewvhclModifyComponent implements OnInit {

  filename:string="Sélectionnez le fichier";
  file: File; 
  hideRequired: boolean = true;
  constructor(private dialog: MatDialogRef<any>) { }

  ngOnInit(): void {
  }

  onChange(event:any) {
    this.file = event.target.files[0];
    this.filename=this.file.name;
}

OnCancel(){
  this.dialog.close(PolicyMngpolicyViewvhclModifyComponent)
}

}
