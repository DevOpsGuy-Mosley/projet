import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-claim-mngclaim-initactive-cont',
  templateUrl: './claim-mngclaim-initactive-cont.component.html',
  styleUrls: ['./claim-mngclaim-initactive-cont.component.scss']
})
export class ClaimMngclaimInitactiveContComponent implements OnInit {

  hideRequired: boolean = true;

  filename:string="Sélectionnez le fichier";
  file: File; 

  myFormClaimInitClaimActiveCont = this.formBuilder.group({

    contractnumFormControl: new FormControl(''),
    productnameFormControl: new FormControl(''),
    regFormControl: new FormControl(''),
    vehiclebrandFormControl: new FormControl(''),
   

  });

  constructor(private formBuilder: FormBuilder, private dialog: MatDialog) { }

  ngOnInit(): void {
  }

  
  onChange(event:any) {
    this.file = event.target.files[0];
    this.filename=this.file.name;
}


}
