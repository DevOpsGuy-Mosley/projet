import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-policy-mngpolicy-viewgaran-modify',
  templateUrl: './policy-mngpolicy-viewgaran-modify.component.html',
  styleUrls: ['./policy-mngpolicy-viewgaran-modify.component.scss']
})
export class PolicyMngpolicyViewgaranModifyComponent implements OnInit {


  hideRequired: boolean = true;

  constructor(private formBuilder: FormBuilder,public dialogRef: MatDialogRef<any>,) { }


  myFormModifyFormula = this.formBuilder.group({

    reasonFormControl: new FormControl('', [Validators.required],),
    RespFormControl:new FormControl('',),
    DefenseFormControl:new FormControl('',),
    IncenFormControl:new FormControl('',),
    AssurFormControl:new FormControl('',),
    AcessFormControl:new FormControl('',),
      
    });
  ngOnInit(): void {
  }
  OnCancel(){
    this.dialogRef.close(PolicyMngpolicyViewgaranModifyComponent);
  }
}
