import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { CustomerDetails } from '../models/AgentPoliciesDS';
import { CustomerServiceService } from '../services/customer-service.service';

@Component({
  selector: 'app-cstmzone-customerdtls-viewpopup',
  templateUrl: './cstmzone-customerdtls-viewpopup.component.html',
  styleUrls: ['./cstmzone-customerdtls-viewpopup.component.scss']
})
export class CstmzoneCustomerdtlsViewpopupComponent implements OnInit {
  hideRequired: boolean = true;
  customerlist: CustomerDetails[] = [];
  idDiapazon: string = '';

  FGviewCustomer = this.formBuilder.group({
    txtFirstName: new FormControl({ value: '', disabled: true }),
    txtLastName: new FormControl({ value: '', disabled: true }),
    txtGender: new FormControl({ value: '', disabled: true }),
    txtDob: new FormControl({ value: '', disabled: true }),
    numPhone: new FormControl({ value: '', disabled: true }),
    txtEmail: new FormControl({ value: '', disabled: true })
  });

  constructor(
    private CustomerService: CustomerServiceService,
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<any>,
    public datepipe: DatePipe
  ) {}

  ngOnInit(): void {
    this.idDiapazon = this.CustomerService.getId();
    this.customerlist = this.CustomerService.getCustomerList();

    this.customerlist.forEach(element => {
      if (element.idDiapazon == this.idDiapazon) {
        this.FGviewCustomer.patchValue({
          txtFirstName: element.firstname,
          txtLastName: element.lastname,
          txtGender: element.gender,
          numPhone: element.phone,
          txtEmail: element.email,
          txtDob: this.datepipe.transform(element.birthdate, 'dd-MM-yyyy')
        });
      }
      console.log(this.customerlist);
    });
  }

  onCancel() {
    this.dialogRef.close(CstmzoneCustomerdtlsViewpopupComponent);
  }
}
