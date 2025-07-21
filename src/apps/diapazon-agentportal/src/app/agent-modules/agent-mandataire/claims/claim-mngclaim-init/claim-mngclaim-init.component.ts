import { Component, Inject } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { MAT_DATE_LOCALE } from "@angular/material/core";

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

  myFormManageClaimInit: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.handleFormManageClaimInit();
  }

  onChangeIDDoc(event: Event) {
    const target = event.target as HTMLInputElement;
    this.file1 = (target.files as FileList)[0];
    this.filename1 = this.file1.name;
  }

  onChangeMemLoss(event: Event) {
    const target = event.target as HTMLInputElement;
    this.file2 = (target.files as FileList)[0];
    this.filename2 = this.file2.name;
  }

  onChangeAccClos(event: Event) {
    const target = event.target as HTMLInputElement;
    this.file3 = (target.files as FileList)[0];
    this.filename3 = this.file3.name;
  }

  onClaimTypeChange(value: string) {
    this.claimtypeselection = value;
  }

  handleFormManageClaimInit() {
    this.myFormManageClaimInit = this.formBuilder.group({
      lastnameFormControl: new FormControl({ value: "", disabled: true }),
      firstnameFormControl: new FormControl({ value: "", disabled: true }),
      claimtypeFormControl: new FormControl("", [Validators.required]),
      reasonFormControl: new FormControl("", [Validators.required]),
    });
  }
}
