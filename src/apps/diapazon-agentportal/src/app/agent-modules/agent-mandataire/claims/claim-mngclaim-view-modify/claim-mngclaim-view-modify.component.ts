import { PATH_CLAIMS } from "&app/@core/utils";
import { Component } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { Router } from "@angular/router";

@Component({
  selector: "app-claim-mngclaim-view-modify",
  templateUrl: "./claim-mngclaim-view-modify.component.html",
  styleUrls: ["./claim-mngclaim-view-modify.component.scss"],
})
export class ClaimMngclaimViewModifyComponent {
  hideRequired = true;
  myFormModify: FormGroup;
  constructor(
    private router: Router,
    private formBuilder: FormBuilder,
  ) {
    this.handleMyFormModify();
  }

  handleMyFormModify() {
    this.myFormModify = this.formBuilder.group({
      lastNameFormControl: new FormControl({ value: "", disabled: true }),
      firstNameFormControl: new FormControl({ value: "", disabled: true }),
      claimTypeFormControl: new FormControl({ value: "", disabled: true }),
      reasonFormControl: new FormControl({ value: "", disabled: true }),
      identityFormControl: new FormControl({ value: "", disabled: true }),
      declarationFormControl: new FormControl({ value: "", disabled: true }),
      closureFormControl: new FormControl({ value: "", disabled: true }),
      recvdDateFormControl: new FormControl({ value: "", disabled: true }),
      procesdDateFormControl: new FormControl({ value: "", disabled: true }),
      statusFormControl: new FormControl("", [Validators.required]),
      commentsFormControl: new FormControl("", [Validators.required]),
    });
  }

  onBack() {
    this.router.navigate([PATH_CLAIMS.manageClaims]);
  }
}
