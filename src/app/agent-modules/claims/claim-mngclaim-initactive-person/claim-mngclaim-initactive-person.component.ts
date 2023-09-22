import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-claim-mngclaim-initactive-person',
  templateUrl: './claim-mngclaim-initactive-person.component.html',
  styleUrls: ['./claim-mngclaim-initactive-person.component.scss']
})
export class ClaimMngclaimInitactivePersonComponent implements OnInit {

  hideRequired: boolean = true;

  myFormClaimInitClaimActivePerson = this.formBuilder.group({

    lastnameFormControl: new FormControl(''),
    firstnameFormControl: new FormControl(''),
    nameFormControl: new FormControl(''),
    ageFormControl: new FormControl(''),
    licensenumFormControl: new FormControl(''),
    placeFormControl: new FormControl(''),
    dateFormControl: new FormControl(''),
    categoryFormControl: new FormControl(''),
    addressFormControl: new FormControl(''),
   

  });

  constructor(private formBuilder: FormBuilder, private dialog: MatDialog) { }

  ngOnInit(): void {
  }

}
