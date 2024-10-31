import { PATH_CLAIMS, TranslationService } from "&app/@core/utils";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { Router } from "@angular/router";

@Component({
  selector: "app-claim-mngclaim-view",
  templateUrl: "./claim-mngclaim-view.component.html",
  styleUrls: ["./claim-mngclaim-view.component.scss"],
})
export class ClaimMngclaimViewComponent implements OnInit {
  hideRequired = true;

  MyFormModify: FormGroup;

  constructor(
    private router: Router,
    private formBuilder: FormBuilder,
    private translationService: TranslationService,
  ) {
    this.handleMyFormModify();
  }

  ngOnInit() {
    this.translationService.handleTranslation();
  }

  onModify() {
    this.router.navigate([PATH_CLAIMS.manageClaimsViewModify]);
  }

  OnBack() {
    this.router.navigate([PATH_CLAIMS.manageClaims]);
  }

  handleMyFormModify() {
    this.MyFormModify = this.formBuilder.group({
      lastNameFormControl: new FormControl({ value: "", disabled: true }),
      firstNameFormControl: new FormControl({ value: "", disabled: true }),
      claimTypeFormControl: new FormControl({ value: "", disabled: true }),
      reasonFormControl: new FormControl({ value: "", disabled: true }),
      identityFormControl: new FormControl({ value: "", disabled: true }),
      declarationFormControl: new FormControl({ value: "", disabled: true }),
      closureFormControl: new FormControl({ value: "", disabled: true }),
      recvdDateFormControl: new FormControl({ value: "", disabled: true }),
      procesdDateFormControl: new FormControl({ value: "", disabled: true }),
      statusFormControl: new FormControl({ value: "", disabled: true }),
      commentsFormControl: new FormControl({ value: "", disabled: true }),
    });
  }
}
