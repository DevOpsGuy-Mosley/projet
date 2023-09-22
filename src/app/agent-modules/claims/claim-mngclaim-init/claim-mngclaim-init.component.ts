import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-claim-mngclaim-init',
  templateUrl: './claim-mngclaim-init.component.html',
  styleUrls: ['./claim-mngclaim-init.component.scss']
})
export class ClaimMngclaimInitComponent implements OnInit {

  filename1:string="Sélectionnez le fichier";
  file1: File; 

  filename2:string="Sélectionnez le fichier";
  file2: File; 

  filename3:string="Sélectionnez le fichier";
  file3: File; 

  hideRequired: boolean = true;

  claimtypeselection:string;
  ngSelect="Total redemption";

  myFormManageClaimInit = this.formBuilder.group({
    lastnameFormControl: new FormControl({ value: '', disabled: true }),
    firstnameFormControl: new FormControl({ value: '', disabled: true }),
    claimtypeFormControl: new FormControl('' , [Validators.required],),
    reasonFormControl: new FormControl('' , [Validators.required],),
  });

  constructor(private formBuilder: FormBuilder) { }

  ngOnInit(): void {
  }

  onChangeIDDoc(event:any) {
    this.file1 = event.target.files[0];
    this.filename1=this.file1.name;
}

onChangeMemLoss(event:any) {
  this.file2 = event.target.files[0];
  this.filename2=this.file2.name;
}

onChangeAccClos(event:any) {
  this.file3 = event.target.files[0];
  this.filename3 =this.file3.name;
}

onClaimInfo(){

}

onClaimTypeChange(value:string){
  this.claimtypeselection= value;
}
}
