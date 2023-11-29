import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl, Validators } from "@angular/forms";

@Component({
  selector: "app-claim-mngclaim-init",
  templateUrl: "./claim-mngclaim-init.component.html",
  styleUrls: ["./claim-mngclaim-init.component.scss"],
})
export class ClaimMngclaimInitComponent {
  filename1 = "Sélectionnez le fichier";
  file1: File;

  filename2 = "Sélectionnez le fichier";
  file2: File;

  filename3 = "Sélectionnez le fichier";
  file3: File;

  hideRequired = true;

  claimtypeselection: string;
  ngSelect = "Total redemption";

  myFormManageClaimInit = this.formBuilder.group({
    lastnameFormControl: new FormControl({ value: "", disabled: true }),
    firstnameFormControl: new FormControl({ value: "", disabled: true }),
    claimtypeFormControl: new FormControl("", [Validators.required]),
    reasonFormControl: new FormControl("", [Validators.required]),
  });

  constructor(private formBuilder: FormBuilder) {}

  onChangeIDDoc(event: any) {
    this.file1 = event.target.files[0];
    this.filename1 = this.file1.name;
  }

  onChangeMemLoss(event: any) {
    this.file2 = event.target.files[0];
    this.filename2 = this.file2.name;
  }

  onChangeAccClos(event: any) {
    this.file3 = event.target.files[0];
    this.filename3 = this.file3.name;
  }

  onClaimTypeChange(value: string) {
    this.claimtypeselection = value;
  }
}
