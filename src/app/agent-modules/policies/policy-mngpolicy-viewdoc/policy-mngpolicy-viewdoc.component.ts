import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';

@Component({
  selector: 'app-policy-mngpolicy-viewdoc',
  templateUrl: './policy-mngpolicy-viewdoc.component.html',
  styleUrls: ['./policy-mngpolicy-viewdoc.component.scss']
})
export class PolicyMngpolicyViewdocComponent implements OnInit {

  filename1:string="Sélectionnez le fichier";
  file1: File; 

  filename2:string="Sélectionnez le fichier";
  file2: File; 

  filename3:string="Sélectionnez le fichier";
  file3: File; 

  myFormViewDoc = this.formBuilder.group({

    regdocFormControl: new FormControl(''),
    taxcertFormControl: new FormControl(''),
    addressproofFormControl: new FormControl(''),

  });

  constructor(private formBuilder: FormBuilder) { }

  ngOnInit(): void {
  }

  onChangeVehicleDoc(event:any) {
    this.file1 = event.target.files[0];
    this.filename1=this.file1.name;
}

onChangeTaxCert(event:any) {
  this.file2 = event.target.files[0];
  this.filename2=this.file2.name;
}

onChangeAddressProof(event:any) {
  this.file3 = event.target.files[0];
  this.filename3 =this.file3.name;
}

}
