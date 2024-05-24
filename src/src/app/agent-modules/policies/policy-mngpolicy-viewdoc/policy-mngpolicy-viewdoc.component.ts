import { uploadFile } from "&app/@core/utils/upload-file";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { Component } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";

@Component({
  selector: "app-policy-mngpolicy-viewdoc",
  templateUrl: "./policy-mngpolicy-viewdoc.component.html",
  styleUrls: ["./policy-mngpolicy-viewdoc.component.scss"],
})
export class PolicyMngpolicyViewdocComponent {
  filename1 = "Sélectionnez le fichier";
  file1: Files;

  filename2 = "Sélectionnez le fichier";
  file2: Files;

  filename3 = "Sélectionnez le fichier";
  file3: Files;

  myFormViewDoc = this.formBuilder.group({
    regdocFormControl: new FormControl(""),
    taxcertFormControl: new FormControl(""),
    addressproofFormControl: new FormControl(""),
  });

  constructor(private formBuilder: FormBuilder) {}

  onChangeVehicleDoc(event: Event) {
    const file: Files = uploadFile(event);
    this.filename1 = file.name;
  }

  onChangeTaxCert(event: Event) {
    const file: Files = uploadFile(event);
    this.file2 = file;
    this.filename2 = this.file2.name;
  }

  onChangeAddressProof(event: Event) {
    const file: Files = uploadFile(event);
    this.file3 = file;
    this.filename3 = this.file3.name;
  }
}
