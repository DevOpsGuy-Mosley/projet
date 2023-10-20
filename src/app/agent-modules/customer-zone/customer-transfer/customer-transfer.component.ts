import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-customer-transfer',
  templateUrl: './customer-transfer.component.html',
  styleUrls: ['./customer-transfer.component.scss'],
})
export class CustomerTransferComponent implements OnInit {
  customerTransferForm: FormGroup;
  constructor(private formBuilder: FormBuilder,  public dialogRef: MatDialogRef<any>,) {
    this.handleForm();
  }

  ngOnInit() {}

  onCancel(){
    this.dialogRef.close(CustomerTransferComponent);
  }

  handleChecked(value:any){
    console.log('value',value)
  }

  handleSubmit(){}

  handleForm() {
    this.customerTransferForm = this.formBuilder.group({
      customerName: ['', Validators.required],
      recipientRegion: ['', Validators.required],
    });
  }
}
