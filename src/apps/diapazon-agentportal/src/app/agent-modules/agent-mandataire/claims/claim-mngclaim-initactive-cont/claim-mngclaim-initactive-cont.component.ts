import { Component } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";

@Component({
  selector: "app-claim-mngclaim-initactive-cont",
  templateUrl: "./claim-mngclaim-initactive-cont.component.html",
  styleUrls: ["./claim-mngclaim-initactive-cont.component.scss"],
})
export class ClaimMngclaimInitactiveContComponent {
  hideRequired = true;

  filename = "Sélectionnez le fichier";
  file: File;

  myFormClaimInitClaimActiveCont: FormGroup;

  constructor(private formBuilder: FormBuilder) {
    this.handleFormClaimInitClaimActiveCont();
  }

  onChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.file = (target.files as FileList)[0];
    this.filename = this.file.name;
  }

  handleFormClaimInitClaimActiveCont() {
    this.myFormClaimInitClaimActiveCont = this.formBuilder.group({
      contractnumFormControl: new FormControl(""),
      productnameFormControl: new FormControl(""),
      regFormControl: new FormControl(""),
      vehiclebrandFormControl: new FormControl(""),
    });
  }
}
