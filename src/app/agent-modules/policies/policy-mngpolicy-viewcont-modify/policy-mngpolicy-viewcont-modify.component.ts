import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-policy-mngpolicy-viewcont-modify',
  templateUrl: './policy-mngpolicy-viewcont-modify.component.html',
  styleUrls: ['./policy-mngpolicy-viewcont-modify.component.scss']
})
export class PolicyMngpolicyViewcontModifyComponent implements OnInit {

  hideRequired: boolean = true;
  
  myFormModifyFormula = this.formBuilder.group({

    reasonFormControl: new FormControl('', [Validators.required],),
      FormulaFormControl: new FormControl('', [Validators.required],),
      
    });

  constructor(private formBuilder: FormBuilder,public dialogRef: MatDialogRef<any>,) { }


  ngOnInit(): void {
  }
  OnCancel(){
    this.dialogRef.close(PolicyMngpolicyViewcontModifyComponent);
  }

}
