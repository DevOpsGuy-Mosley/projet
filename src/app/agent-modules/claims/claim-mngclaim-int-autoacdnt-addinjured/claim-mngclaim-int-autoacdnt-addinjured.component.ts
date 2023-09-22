import { BasicAutoClaimInfo, SubmitAutoClaimInfo, SubmitClaimInfoResp } from '&app/agent-modules/models/InfoServiceDS';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-claim-mngclaim-int-autoacdnt-addinjured',
  templateUrl: './claim-mngclaim-int-autoacdnt-addinjured.component.html',
  styleUrls: ['./claim-mngclaim-int-autoacdnt-addinjured.component.scss']
})
export class ClaimMngclaimIntAutoacdntAddinjuredComponent implements OnInit {

  basicAutoClaimInfo:BasicAutoClaimInfo={
    registration: '',
    age: '',
    vehiclebrand: '',
    formula: '',
    licensenumber: '',
    conductName: '',
    category: '',
    addressResidence: '',
    typeAccident: '',
    date: '',
    time: '',
    location: '',
    circumstances: '',
    visibledamage: '',
    anyoneElseInjured: false,
    nameAddressInjuredlist: [],
    firstName: '',
    lastName: '',
    reasonforClaim: '',
    agency: '',
    dateIAD: '',
    bankAccountNumber: ''
  }

  submitAutoClaimInfo:SubmitAutoClaimInfo={
    customerID: 0,
    customerEmailID: '',
    customerComments: '',
    policyNo: '',
    policyProductName: '',
    relationType: 0,
    claimType:9,
    productName: 4,
    sLACategory: 0,
    files: [],
    basicClaimInfo: this.basicAutoClaimInfo
  }

  submitClaimInfoResp:SubmitClaimInfoResp;

  hideRequired: boolean = true;
  
  myFormAddInjuredDtls = this.formBuilder.group({

    nameFormControl: new FormControl('', [Validators.required],),
    addressFormControl: new FormControl('', [Validators.required],),
      
    });

  constructor(private formBuilder: FormBuilder,public dialogRef: MatDialogRef<any>) { }

  ngOnInit(): void {
  }

  btnCancel(){
    this.dialogRef.close(ClaimMngclaimIntAutoacdntAddinjuredComponent);
  }

  btnAdd(){
    if(this.myFormAddInjuredDtls.valid){
      this.submitAutoClaimInfo.basicClaimInfo.nameAddressInjuredlist=this.myFormAddInjuredDtls.value.nameFormControl;
      this.submitAutoClaimInfo.basicClaimInfo.nameAddressInjuredlist=this.myFormAddInjuredDtls.value.addressFormControl;
    }
  }

}
