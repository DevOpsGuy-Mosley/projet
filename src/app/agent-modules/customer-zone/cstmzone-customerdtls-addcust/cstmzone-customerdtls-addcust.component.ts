import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-cstmzone-customerdtls-addcust',
  templateUrl: './cstmzone-customerdtls-addcust.component.html',
  styleUrls: ['./cstmzone-customerdtls-addcust.component.scss']
})
export class CstmzoneCustomerdtlsAddcustComponent implements OnInit {

  hideRequired="true";

  newCustomerForm:FormGroup

  constructor(private formBuilder: FormBuilder,public dialogRef: MatDialogRef<any>) { 
    this.handleForm()
  }
 
  ngOnInit(): void {}

  onCancel(){
    this.dialogRef.close(CstmzoneCustomerdtlsAddcustComponent)
  }

handleForm(){
 this.newCustomerForm = this.formBuilder.group({
  firstName: ['', Validators.required],
  lastName: ['',Validators.required],
  dob:['',Validators.required],
  phoneNumber:['',Validators.required],
  emailId:['',Validators.required],
  address_ln1:[''],
  address_ln2:[''],
  region:[''],
  country:[''],
  coments:[''],
  contract_no:[''],
  productName: [''],
  plan_name:['']
  });
}

}
