import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ClaimMngclaimInitactiveAccdntAddinjuredComponent } from '../claim-mngclaim-initactive-accdnt-addinjured/claim-mngclaim-initactive-accdnt-addinjured.component';
import { ClaimMngclaimInitactiveAccdntAddphotosComponent } from '../claim-mngclaim-initactive-accdnt-addphotos/claim-mngclaim-initactive-accdnt-addphotos.component';

@Component({
  selector: 'app-claim-mngclaim-initactive-accdnt',
  templateUrl: './claim-mngclaim-initactive-accdnt.component.html',
  styleUrls: ['./claim-mngclaim-initactive-accdnt.component.scss']
})
export class ClaimMngclaimInitactiveAccdntComponent implements OnInit {

  hideRequired: boolean = true;

  myFormClaimInitClaimActiveAccident = this.formBuilder.group({

    contractnumFormControl: new FormControl(''),
    productnameFormControl: new FormControl(''),
    regFormControl: new FormControl(''),
    vehiclebrandFormControl: new FormControl(''),
   

  });


  constructor(private formBuilder: FormBuilder, private dialog: MatDialog) { }

  ngOnInit(): void {
  }

  onAddInjured(){
 this.dialog.open(ClaimMngclaimInitactiveAccdntAddinjuredComponent)
  }

  onAddPhotos(){
    this.dialog.open(ClaimMngclaimInitactiveAccdntAddphotosComponent)

  }

}
