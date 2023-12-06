import { Component } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";

@Component({
  selector: "app-policy-mngpolicy-viewdoc",
  templateUrl: "./policy-mngpolicy-viewdoc.component.html",
  styleUrls: ["./policy-mngpolicy-viewdoc.component.scss"],
})
export class PolicyMngpolicyViewdocComponent {
  filename1 = "Sélectionnez le fichier";
  file1: File;

  filename2 = "Sélectionnez le fichier";
  file2: File;

  filename3 = "Sélectionnez le fichier";
  file3: File;

  myFormViewDoc = this.formBuilder.group({
    regdocFormControl: new FormControl(""),
    taxcertFormControl: new FormControl(""),
    addressproofFormControl: new FormControl(""),
  });

  constructor(private formBuilder: FormBuilder) {}

  onChangeVehicleDoc(event: Event) {
    const target = event.target as HTMLInputElement;
    const file: File = (target.files as FileList)[0];
    this.filename1 = file.name;
  }

  onChangeTaxCert(event: Event) {
    const target = event.target as HTMLInputElement;
    const file: File = (target.files as FileList)[0];
    this.file2 = file;
    this.filename2 = this.file2.name;
  }

  onChangeAddressProof(event: Event) {
    const target = event.target as HTMLInputElement;
    const file: File = (target.files as FileList)[0];
    this.file3 = file;
    this.filename3 = this.file3.name;
  }
}
